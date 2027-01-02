import { chromium } from "playwright";

const base = process.env.CALENDAR_CHECK_URL || "http://127.0.0.1:3210";
const staffPassword = process.env.STAFF_PASSWORD || "";
const staffPin = process.env.STAFF_PIN || "";
const sessionFile = process.env.PPT_SESSION_FILE || "";
if ((!staffPassword || !staffPin) && !sessionFile) {
  console.error("Set STAFF_PASSWORD and STAFF_PIN, or PPT_SESSION_FILE, for this check.");
  process.exit(1);
}
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

try {
  const failed = [];
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  page.on("console", (msg) => { if (msg.type() === "error" && !/Failed to load resource/.test(msg.text())) errors.push(msg.text()); });
  page.on("response", (res) => { if (res.url().includes("/api/") && res.status() >= 400) failed.push(res.status() + " " + res.url()); });
  if (sessionFile) {
    const token = (await import("node:fs")).readFileSync(sessionFile, "utf8").trim();
    await page.context().addCookies([{ name: "ppt_session", value: token, url: base }]);
    await page.goto(base + "/", { waitUntil: "domcontentloaded" });
  } else {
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
      gridOverflowX: getComputedStyle(grid).overscrollBehaviorX,
      gridOverflowY: getComputedStyle(grid).overscrollBehaviorY,
      snap: getComputedStyle(grid).scrollSnapType,
    };
  });

  if (before.docY > 1 || before.docX > 1) throw new Error("Calendar page can scroll: " + JSON.stringify(before));
  if (before.htmlOverflow !== "hidden" || before.bodyOverflow !== "hidden") throw new Error("Calendar html/body still scroll: " + JSON.stringify(before));
  if (before.scrollers.length !== 1 || before.scrollers[0] !== "calScroll") throw new Error("Calendar has extra scrollers: " + JSON.stringify(before));
  if (before.gridOverflowX !== "none" || before.gridOverflowY !== "none") throw new Error("Calendar overscroll is not locked: " + JSON.stringify(before));
  if (!String(before.snap).includes("x")) throw new Error("Calendar day snap is off: " + JSON.stringify(before));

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

  for (const [view, count] of [["3", 3], ["7", 7], ["month", 0]]) {
    await page.click(`[data-act="calview"][data-v="${view}"]`);
    await page.waitForSelector("#calScroll");
    const shown = await page.evaluate(() => document.querySelectorAll(".pday").length);
    if (view !== "month" && shown !== count) throw new Error(view + " view showed " + shown + " days");
    if (view === "month" && (shown < 28 || shown > 31)) throw new Error("Month view showed " + shown + " days");
    if (view === "month" && await page.locator(".pcap").count() !== shown) throw new Error("Month capacity row is missing");
  }
  await page.click('[data-act="calview"][data-v="7"]');
  await page.waitForSelector("#calScroll");
  await page.waitForTimeout(200);
  const gridBox = await page.locator("#calScroll").boundingBox();
  if (!gridBox) throw new Error("Week planner is missing");
  const start = await page.evaluate(() => {
    const grid = document.getElementById("calScroll");
    grid.scrollLeft = 0;
    grid.scrollTop = 40;
    return { left: grid.scrollLeft, top: grid.scrollTop, pitch: (() => {
      const days = grid.querySelectorAll(".pday");
      return days.length > 1 ? days[1].offsetLeft - days[0].offsetLeft : 76;
    })() };
  });
  const originX = gridBox.x + Math.min(gridBox.width - 30, 220);
  const originY = gridBox.y + Math.min(gridBox.height - 40, 180);
  const cdp = await page.context().newCDPSession(page);
  const swipe = async (x1, y1, x2, y2) => {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x1, y: y1 }] });
    for (let i = 1; i <= 10; i++) {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x1 + (x2 - x1) * i / 10, y: y1 + (y2 - y1) * i / 10 }] });
    }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  };
  await swipe(originX, originY, originX - 150, originY + 46);
  await page.waitForTimeout(800);
  const sideways = await page.evaluate(() => {
    const grid = document.getElementById("calScroll");
    const lab = grid.querySelector(".plab").getBoundingClientRect();
    const days = [...grid.querySelectorAll(".pday")];
    const gap = Math.min(...days.map((day) => Math.abs(day.getBoundingClientRect().left - lab.right)));
    return { left: grid.scrollLeft, top: grid.scrollTop, gap };
  });
  if (sideways.left < start.pitch * 0.5) throw new Error("Horizontal swipe did not move the week: " + JSON.stringify({ start, sideways }));
  if (sideways.left < 8) throw new Error("Week swipe snapped back to the start: " + JSON.stringify({ start, sideways }));
  const weekAlign = await page.evaluate(() => {
    const grid = document.getElementById("calScroll");
    const day = grid.querySelector(".pday").getBoundingClientRect();
    const cell = grid.querySelector(".pcells").children[0].getBoundingClientRect();
    return { dayLeft: Math.round(day.left), cellLeft: Math.round(cell.left) };
  });
  if (Math.abs(weekAlign.dayLeft - weekAlign.cellLeft) > 2) throw new Error("7-day header drifted from the cells: " + JSON.stringify(weekAlign));

  const beforeUp = await page.evaluate(() => document.getElementById("calScroll").scrollTop);
  await swipe(originX, originY, originX + 28, originY - 140);
  await page.waitForTimeout(500);
  const upward = await page.evaluate(() => {
    const grid = document.getElementById("calScroll");
    return { left: grid.scrollLeft, top: grid.scrollTop };
  });
  if (upward.top <= beforeUp + 8) throw new Error("Vertical swipe did not move the kennel rows: " + JSON.stringify({ beforeUp, upward }));

  for (const view of ["3", "month"]) {
    await page.click(`[data-act="calview"][data-v="${view}"]`);
    await page.waitForSelector("#calScroll");
    const state = await page.evaluate(() => {
      const doc = document.scrollingElement;
      const grid = document.getElementById("calScroll");
      const lab = grid.querySelector(".plab").getBoundingClientRect();
      const days = [...grid.querySelectorAll(".pday")];
      const gap = Math.min(...days.map((day) => Math.abs(day.getBoundingClientRect().left - lab.right)));
      return { docY: doc.scrollHeight - doc.clientHeight, snap: getComputedStyle(grid).scrollSnapType, overscroll: getComputedStyle(grid).overscrollBehavior, gap, days: days.length };
    });
    if (state.docY > 1) throw new Error(view + " view let the page scroll");
    if (!String(state.snap).includes("x") || state.overscroll !== "none") throw new Error(view + " view lost snap or overscroll lock: " + JSON.stringify(state));
    if (view === "3" && state.gap > 8) throw new Error("3 day view is not aligned: " + JSON.stringify(state));
  }

  await page.click('[data-act="calview"][data-v="month"]');
  await page.waitForSelector("#calScroll");
  await page.evaluate(() => { document.getElementById("calScroll").scrollLeft = 99999; });
  await page.waitForTimeout(250);
  const monthEnd = await page.evaluate(() => {
    const grid = document.getElementById("calScroll");
    const box = grid.getBoundingClientRect();
    const lab = grid.querySelector(".plab").getBoundingClientRect();
    const visible = [...grid.querySelectorAll(".pday")].filter((day) => {
      const rect = day.getBoundingClientRect();
      return rect.right > lab.right + 2 && rect.left < box.right - 2;
    }).map((day) => day.dataset.d);
    const day = grid.querySelector(".pday").getBoundingClientRect();
    const cell = grid.querySelector(".pcells").children[0].getBoundingClientRect();
    const cap = grid.querySelector(".pcap").getBoundingClientRect();
    return { visible, dayLeft: Math.round(day.left), cellLeft: Math.round(cell.left), capLeft: Math.round(cap.left), max: grid.scrollWidth - grid.clientWidth, left: grid.scrollLeft };
  });
  if (!monthEnd.visible.some((day) => day.endsWith("-30")) || !monthEnd.visible.some((day) => day.endsWith("-31"))) {
    const reachable = await page.evaluate(() => {
      const grid = document.getElementById("calScroll");
      const seen = new Set();
      for (let left = 0; left <= grid.scrollWidth; left += 40) {
        grid.scrollLeft = left;
        const box = grid.getBoundingClientRect();
        const lab = grid.querySelector(".plab").getBoundingClientRect();
        [...grid.querySelectorAll(".pday")].forEach((day) => {
          const rect = day.getBoundingClientRect();
          if (rect.right > lab.right + 2 && rect.left < box.right - 2) seen.add(day.dataset.d);
        });
      }
      return [...seen];
    });
    if (!reachable.some((day) => day.endsWith("-30")) || !reachable.some((day) => day.endsWith("-31"))) {
      throw new Error("Month view cannot reach the last days: " + JSON.stringify({ monthEnd, reachable }));
    }
  }
  if (Math.abs(monthEnd.dayLeft - monthEnd.cellLeft) > 2 || Math.abs(monthEnd.capLeft - monthEnd.cellLeft) > 2) {
    throw new Error("Month header, capacity and cells are misaligned: " + JSON.stringify(monthEnd));
  }

  await page.evaluate(() => { const grid = document.getElementById("calScroll"); grid.scrollLeft = 220; grid.scrollTop = 30; });
  const monthBox = await page.locator("#calScroll").boundingBox();
  const beforeJump = await page.evaluate(() => document.getElementById("calScroll").scrollLeft);
  await swipe(monthBox.x + 240, monthBox.y + 220, monthBox.x + 70, monthBox.y + 250);
  await page.waitForTimeout(450);
  const afterJump = await page.evaluate(() => {
    const grid = document.getElementById("calScroll");
    const day = grid.querySelector(".pday").getBoundingClientRect();
    const cell = grid.querySelector(".pcells").children[0].getBoundingClientRect();
    const cap = grid.querySelector(".pcap").getBoundingClientRect();
    return { left: grid.scrollLeft, dayLeft: Math.round(day.left), cellLeft: Math.round(cell.left), capLeft: Math.round(cap.left) };
  });
  if (afterJump.left + 24 < beforeJump) throw new Error("Month scroll jumped back after a slight vertical move: " + JSON.stringify({ beforeJump, afterJump }));
  if (Math.abs(afterJump.dayLeft - afterJump.cellLeft) > 2 || Math.abs(afterJump.capLeft - afterJump.cellLeft) > 2) {
    throw new Error("Month header lost alignment after scroll: " + JSON.stringify(afterJump));
  }

  await page.click("#monthPill");
  await page.waitForSelector('.mbtn[data-d="2027-02-01"]');
  await page.locator('.mbtn[data-d="2027-02-01"]').first().click();
  await page.waitForTimeout(120);
  const picked = await page.locator("#monthPill").innerText();
  if (!picked.includes("February")) throw new Error("Month picker did not open February: " + picked);
  await page.click('[data-act="caltoday"]');
  await page.waitForTimeout(120);
  const todayState = await page.evaluate(() => ({
    pill: document.getElementById("monthPill")?.textContent || "",
    days: [...document.querySelectorAll(".pday")].map((day) => day.dataset.d),
  }));
  if (!todayState.days.some((day) => day.startsWith("2027-01"))) throw new Error("Today did not return to the current month: " + JSON.stringify(todayState));

  for (let i = 0; i < 5; i++) {
    await page.click('[data-act="calshift"][data-n="1"]');
    await page.click('[data-act="calshift"][data-n="-1"]');
    await page.click('[data-act="calview"][data-v="3"]');
    await page.click('[data-act="calview"][data-v="7"]');
    await page.click('[data-act="calview"][data-v="month"]');
  }
  const afterNav = await page.evaluate(() => {
    const grid = document.getElementById("calScroll");
    const day = grid.querySelector(".pday").getBoundingClientRect();
    const cell = grid.querySelector(".pcells").children[0].getBoundingClientRect();
    return { days: grid.querySelectorAll(".pday").length, dayLeft: Math.round(day.left), cellLeft: Math.round(cell.left), scrollers: document.querySelectorAll("#calScroll").length };
  });
  if (afterNav.days < 28 || Math.abs(afterNav.dayLeft - afterNav.cellLeft) > 2 || afterNav.scrollers !== 1) {
    throw new Error("Repeated navigation left the planner misaligned: " + JSON.stringify(afterNav));
  }
  if (errors.length) throw new Error("Console errors: " + errors.join(" | "));
  if (failed.length) throw new Error("Failed requests: " + failed.join(" | "));

  console.log("calendar scroll check passed", { before, kept, after, sideways, upward, monthEnd, afterJump, todayState, afterNav });
} finally {
  await browser.close();
}
