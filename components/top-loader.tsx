"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const FAILSAFE_MS = 10000;
const COMPLETE_DELAY_MS = 250;

export function TopLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  // refs to avoid stale closures and leaked timers
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const failsafeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const completeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstPathnameRef = useRef(true);
  const loadingRef = useRef(false);

  const clearTimers = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (failsafeRef.current) {
      clearTimeout(failsafeRef.current);
      failsafeRef.current = null;
    }
    if (completeRef.current) {
      clearTimeout(completeRef.current);
      completeRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    clearTimers();
    loadingRef.current = false;
    setLoading(false);
    setProgress(0);
  }, [clearTimers]);

  const start = useCallback(() => {
    clearTimers();
    loadingRef.current = true;
    setLoading(true);
    setProgress(20);
    intervalRef.current = setInterval(() => {
      setProgress((p) => (p >= 90 ? 90 : Math.min(90, p + Math.random() * 10)));
    }, 200);
    failsafeRef.current = setTimeout(() => {
      // If navigation never completes, drop the bar instead of spinning forever.
      reset();
    }, FAILSAFE_MS);
  }, [clearTimers, reset]);

  // Hide loader when route changes (navigation complete)
  useEffect(() => {
    if (firstPathnameRef.current) {
      firstPathnameRef.current = false;
      return;
    }
    if (!loadingRef.current) return;
    clearTimers();
    setProgress(100);
    completeRef.current = setTimeout(() => {
      loadingRef.current = false;
      setLoading(false);
      setProgress(0);
    }, COMPLETE_DELAY_MS);
    return () => {
      if (completeRef.current) {
        clearTimeout(completeRef.current);
        completeRef.current = null;
      }
    };
  }, [pathname, search, clearTimers]);

  // Show loader on link clicks
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;
      if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (anchor.hasAttribute("download")) return;

      const targetAttr = anchor.getAttribute("target");
      if (targetAttr && targetAttr !== "_self") return;

      let url: URL;
      try {
        url = new URL(href, window.location.origin);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;

      // Ignore links opted out.
      if (anchor.dataset.noLoader === "true") return;

      start();
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimers();
    };
  }, [start, clearTimers]);

  if (!loading && progress === 0) return null;

  return (
    <div className="top-loader" aria-hidden="true">
      <div className="top-loader-bar" style={{ width: `${progress}%` }} />
    </div>
  );
}