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
      script.src = "/boarding.js?v=34";
      script.async = false;
      document.body.appendChild(script);
    }, 0);
    return () => {
      cancel = true;
      window.clearTimeout(timer);
    };
  }, []);
  return (
    <div ref={ref}>
      <div className="loading" role="status" aria-live="polite">
        <div className="loader">
          <div className="mark">
            <div className="glow" aria-hidden="true" />
            <svg className="ring" viewBox="0 0 124 124" aria-hidden="true">
              <circle className="track" cx="62" cy="62" r="60" />
              <circle className="arc" cx="62" cy="62" r="60" pathLength="100" />
            </svg>
            <img className="logo" src="/ppt-loader.png" alt="" width={96} height={96} />
          </div>
          <p>Loading…</p>
        </div>
      </div>
    </div>
  );
}

export default memo(Board);
