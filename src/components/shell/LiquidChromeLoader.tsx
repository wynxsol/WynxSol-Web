import { useEffect, useRef } from "react";

interface LiquidChromeLoaderProps {
  onComplete: () => void;
}

/**
 * Lightweight zero-WebGL metallic emblem reveal.
 * Uses pure CSS transform/opacity compositing so initial loads never trigger GPU hangs.
 */
export function LiquidChromeLoader({ onComplete }: LiquidChromeLoaderProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const params = new URLSearchParams(window.location.search);
    const loaderParam = params.get("loaderT");
    const hasFixedT =
      loaderParam !== null && !Number.isNaN(parseFloat(loaderParam)) && Number.isFinite(parseFloat(loaderParam));

    let fadeTimerId: number | null = null;
    let finishTimerId: number | null = null;
    let failSafeTimerId: number | null = null;
    let dismissed = false;
    let dismissing = false;

    const clearTimers = () => {
      if (fadeTimerId !== null) {
        window.clearTimeout(fadeTimerId);
        fadeTimerId = null;
      }
      if (finishTimerId !== null) {
        window.clearTimeout(finishTimerId);
        finishTimerId = null;
      }
      if (failSafeTimerId !== null) {
        window.clearTimeout(failSafeTimerId);
        failSafeTimerId = null;
      }
    };

    const finish = () => {
      if (dismissed) return;
      dismissed = true;
      clearTimers();
      onCompleteRef.current();
    };

    const dismissEarly = () => {
      if (hasFixedT || dismissed || dismissing) return;
      dismissing = true;
      if (fadeTimerId !== null) {
        window.clearTimeout(fadeTimerId);
        fadeTimerId = null;
      }
      if (finishTimerId !== null) {
        window.clearTimeout(finishTimerId);
        finishTimerId = null;
      }
      wrap.classList.add("is-exiting");
      finishTimerId = window.setTimeout(finish, 200);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!hasFixedT && (e.key === "Escape" || e.key === "Enter" || e.key === " ")) {
        dismissEarly();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    if (!hasFixedT) {
      window.addEventListener("pointerdown", dismissEarly, { passive: true });
      window.addEventListener("wheel", dismissEarly, { passive: true });
      window.addEventListener("touchstart", dismissEarly, { passive: true });

      const HOLD_MS = 950;
      const FADE_MS = 250;

      fadeTimerId = window.setTimeout(() => {
        if (dismissed || dismissing) return;
        dismissing = true;
        wrap.classList.add("is-exiting");
        finishTimerId = window.setTimeout(finish, FADE_MS);
      }, HOLD_MS);

      // Guaranteed hard fail-safe so body scroll can never stay locked
      failSafeTimerId = window.setTimeout(finish, 1600);
    }

    return () => {
      clearTimers();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", dismissEarly);
      window.removeEventListener("wheel", dismissEarly);
      window.removeEventListener("touchstart", dismissEarly);
    };
  }, []);

  return (
    <div className="liquid-loader" id="wynx-liquid-loader" ref={wrapRef} aria-hidden="true">
      <div className="liquid-loader__emblem">
        <img
          src="/assets/wynxsol-logo.svg"
          alt=""
          className="liquid-loader__logo"
          width={220}
          height={118}
          decoding="sync"
        />
        <span className="liquid-loader__sheen" />
      </div>
    </div>
  );
}
