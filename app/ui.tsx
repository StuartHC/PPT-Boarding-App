"use client";

import { memo, useEffect, useRef } from "react";
import { SHELL } from "./shell";

function Board() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let cancel = false;
    const timer = window.setTimeout(() => {
      if (cancel || host.dataset.booted) return;
      host.dataset.booted = "1";
      host.innerHTML = SHELL;
      const script = document.createElement("script");
      script.src = "/boarding.js?v=19";
      script.async = false;
      document.body.appendChild(script);
    }, 0);
    return () => {
      cancel = true;
      window.clearTimeout(timer);
    };
  }, []);
  return <div ref={ref} />;
}

export default memo(Board);
