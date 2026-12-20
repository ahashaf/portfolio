import React, { useEffect, useRef, useState } from "react";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const INTERACTIVE =
  "a, button, summary, [role='button'], input, textarea, select, label";

// A small accent dot with a soft trailing ring. It turns on only for fine
// pointers when motion is allowed, and leaves the native cursor alone
// everywhere else.
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia(FINE_POINTER);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduce.matches);
    sync();
    fine.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let x = -100;
    let y = -100;
    let ringX = -100;
    let ringY = -100;
    let scale = 1;
    let targetScale = 1;
    let hover = false;
    let down = false;
    let frame = 0;

    const setState = (state) => {
      if (root.dataset.cursor !== state) root.dataset.cursor = state;
    };

    const paint = () => {
      ringX += (x - ringX) * 0.2;
      ringY += (y - ringY) * 0.2;
      scale += (targetScale - scale) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${scale.toFixed(3)})`;
      }
      frame = requestAnimationFrame(paint);
    };

    const onMove = (event) => {
      if (event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      const target = event.target instanceof Element ? event.target : null;
      hover = Boolean(target?.closest(INTERACTIVE));
      targetScale = down ? 0.8 : hover ? 1.55 : 1;
      setState(down ? "down" : hover ? "hover" : "idle");
    };

    const onDown = (event) => {
      if (event.pointerType === "touch") return;
      down = true;
      targetScale = 0.8;
      x = event.clientX;
      y = event.clientY;
      setState("down");
    };

    const onUp = () => {
      down = false;
      targetScale = hover ? 1.55 : 1;
      setState(hover ? "hover" : "idle");
    };

    const onLeave = () => root.removeAttribute("data-cursor");
    const onEnter = () => setState("idle");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    frame = requestAnimationFrame(paint);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      root.classList.remove("has-custom-cursor");
      root.removeAttribute("data-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <span ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <span ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
