import { chromium } from "playwright";

const base = process.env.CALENDAR_CHECK_URL || "http://127.0.0.1:3210";
const staffPassword = process.env.STAFF_PASSWORD || "";
const staffPin = process.env.STAFF_PIN || "";
if (!staffPassword || !staffPin) {
  console.error("Set STAFF_PASSWORD and STAFF_PIN for this check.");
  process.exit(1);
}
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

try {
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.fill("#staff-pass", staffPassword);
  await page.click('[data-act="dologin"]');
  await page.click('[data-act="pickstaff"][data-email="stuart@premierpettravel.com"]');
  if (await page.locator("#pin-new").count()) {
    await page.fill("#pin-new", staffPin);
    await page.fill("#pin-again", staffPin);
    await page.click('[data-act="pinsetup"]');
  } else if (await page.locator("#staff-pin").count()) {
    await page.fill("#staff-pin", staffPin);
    await page.click('[data-act="pinpick"]');
  }
  await page.click('[data-view="cal"]');
  await page.waitForSelector("#calScroll");

  const before = await page.evaluate(() => {
    const doc = document.scrollingElement;
    const grid = document.getElementById("calScroll");
    const scrollers = [...document.querySelectorAll("*")].filter((el) => {
      const style = getComputedStyle(el);
      const y = (style.overflowY === "auto" || style.overflowY === "scroll") && el.scrollHeight > el.clientHeight + 1;
      const x = (style.overflowX === "auto" || style.overflowX === "scroll") && el.scrollWidth > el.clientWidth + 1;
      return y || x;
    }).map((el) => el.id || el.className);
    return {
      docY: doc.scrollHeight - doc.clientHeight,
      docX: doc.scrollWidth - doc.clientWidth,
      htmlOverflow: getComputedStyle(document.documentElement).overflow,
      bodyOverflow: getComputedStyle(document.body).overflow,
      scrollers,
      gridOverflow: getComputedStyle(grid).overscrollBehavior,
      snap: getComputedStyle(grid).scrollSnapType,
    };
  });

  if (before.docY > 1 || before.docX > 1) throw new Error("Calendar page can scroll: " + JSON.stringify(before));
  if (before.htmlOverflow !== "hidden" || before.bodyOverflow !== "hidden") throw new Error("Calendar html/body still scroll: " + JSON.stringify(before));
  if (before.scrollers.length !== 1 || before.scrollers[0] !== "calScroll") throw new Error("Calendar has extra scrollers: " + JSON.stringify(before));
  if (before.snap !== "none") throw new Error("Calendar scroll snap is on");

  await page.evaluate(() => {
    const grid = document.getElementById("calScroll");
    grid.scrollLeft = 240;
    grid.scrollTop = 180;
  });
  const kept = await page.evaluate(() => {
    const grid = document.getElementById("calScroll");
    return { left: grid.scrollLeft, top: grid.scrollTop };
  });
  await page.evaluate(async () => {
    await fetch("/api/data");
  });
  await page.evaluate(() => {
    const button = document.querySelector('[data-view="cal"]');
    button.click();
  });
  await page.waitForTimeout(400);
  const after = await page.evaluate(() => {
    const grid = document.getElementById("calScroll");
    const doc = document.scrollingElement;
    return { left: grid.scrollLeft, top: grid.scrollTop, docY: doc.scrollHeight - doc.clientHeight };
  });
  if (Math.abs(after.left - kept.left) > 2 || Math.abs(after.top - kept.top) > 2) {
    throw new Error("Calendar scroll reset: " + JSON.stringify({ kept, after }));
  }
  if (after.docY > 1) throw new Error("Calendar page scrolled after refresh");
  console.log("calendar scroll check passed", { before, kept, after });
} finally {
  await browser.close();
}
