import React, { useEffect, useRef } from "react";

// A CSS-projected 3D sphere: every chip is placed with a Fibonacci
// distribution, rotated in JS, then billboarded with a depth-based scale and
// opacity. No WebGL and no 3D runtime, so the hero stays lightweight.
export const TECHNOLOGIES = [
  "C++",
  "Python",
  "SQL",
  "JavaScript",
  "TypeScript",
  "React",
  "HTML",
  "CSS",
  "Git",
  "AWS",
  "MongoDB",
  "Linux",
  "Vite",
];

const points = TECHNOLOGIES.map((label, i) => {
  const y = 1 - (i / (TECHNOLOGIES.length - 1)) * 2;
  const ring = Math.sqrt(Math.max(0, 1 - y * y));
  const angle = i * Math.PI * (3 - Math.sqrt(5));
  return {
    label,
    x: Math.cos(angle) * ring,
    y,
    z: Math.sin(angle) * ring,
  };
});

export default function TechGlobe({ paused = false }) {
  const host = useRef(null);
  const chips = useRef([]);
  // The animation loop is started once; pause state is read from a ref so
  // toggling it never tears down and rebuilds the whole scene.
  const pausedRef = useRef(paused);
  const controls = useRef(null);

  useEffect(() => {
    pausedRef.current = paused;
    controls.current?.(paused);
  }, [paused]);

  useEffect(() => {
    const node = host.current;
    const elements = chips.current.filter(Boolean);
    if (!node || !elements.length) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tilt = -0.18;
    let width = node.clientWidth;
    let height = node.clientHeight;
    let yaw = 0.6;
    let frame = 0;
    let previous = 0;
    let visible = true;
    let still = motionQuery.matches;

    const paint = () => {
      // A slightly tighter sphere on very narrow screens keeps chips inside
      // the panel instead of clipping their labels at the edges.
      const radius = Math.min(width, height) * (width < 300 ? 0.34 : 0.37);
      if (!radius) return;

      const cosTilt = Math.cos(tilt);
      const sinTilt = Math.sin(tilt);
      const cosYaw = Math.cos(yaw);
      const sinYaw = Math.sin(yaw);

      elements.forEach((element, i) => {
        const point = points[i];
        const x = point.x * cosYaw - point.z * sinYaw;
        const z = point.x * sinYaw + point.z * cosYaw;
        const y = point.y * cosTilt - z * sinTilt;
        const depthZ = point.y * sinTilt + z * cosTilt;
        const depth = (depthZ + 1) / 2;
        const scale = 0.74 + depth * 0.42;

        element.style.transform =
          `translate(-50%, -50%) translate3d(${(x * radius).toFixed(1)}px, ${(
            y * radius
          ).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        element.style.opacity = (0.44 + depth * 0.56).toFixed(2);
        element.style.zIndex = String(Math.round(depth * 100));
      });
    };

    const tick = (now) => {
      if (!visible || document.hidden || still || pausedRef.current) {
        frame = 0;
        return;
      }
      if (!previous) previous = now;
      const delta = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      yaw += delta * 0.28;
      paint();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      paint();
      if (still || frame || pausedRef.current) return;
      previous = 0;
      frame = requestAnimationFrame(tick);
    };

    controls.current = (isPaused) => {
      if (isPaused) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else {
        start();
      }
    };

    const resize = new ResizeObserver(() => {
      width = node.clientWidth;
      height = node.clientHeight;
      paint();
    });
    resize.observe(node);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
      },
      { threshold: 0.05 },
    );
    observer.observe(node);

    const onVisibility = () => {
      if (!document.hidden) start();
    };
    const onMotionChange = () => {
      still = motionQuery.matches;
      cancelAnimationFrame(frame);
      frame = 0;
      paint();
      if (!still) start();
    };

    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);

    paint();
    start();

    return () => {
      controls.current = null;
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  const label = `3D globe of technologies: ${TECHNOLOGIES.join(", ")}`;

  return (
    <div className="globe" ref={host} role="img" aria-label={label}>
      <span className="globe-glow" aria-hidden="true" />
      <span className="globe-ring globe-ring--outer" aria-hidden="true" />
      <span className="globe-ring globe-ring--inner" aria-hidden="true" />
      {points.map((point, i) => (
        <span
          key={point.label}
          className="globe-chip"
          aria-hidden="true"
          ref={(element) => {
            chips.current[i] = element;
          }}
        >
          <i />
          {point.label}
        </span>
      ))}
    </div>
  );
}
