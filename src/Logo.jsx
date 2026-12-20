import React from "react";

// Official Simple Icons marks (public/logos) tinted with their brand colours.
// The adjacent text carries the name, so the mark itself is decorative.
const colors = {
  cplusplus: "#5aa0d8",
  python: "#4b8bbe",
  html5: "#e34f26",
  css: "#3b82f6",
  javascript: "#f7df1e",
  typescript: "#4f9bea",
  react: "#61dafb",
  tailwindcss: "#38bdf8",
  git: "#f05032",
  github: "#f5f5f5",
  amazonwebservices: "#ff9900",
  mongodb: "#47a248",
  linux: "#fcc624",
  nodedotjs: "#5fa04e",
  express: "#64748b",
  credly: "#ff6b4a",
};

export default function Logo({ name, size = 18, className = "" }) {
  if (!name) return null;
  const url = `url(./logos/${name}.svg)`;
  return (
    <span
      aria-hidden="true"
      className={`logo ${className}`}
      style={{
        "--brand": colors[name] ?? "currentColor",
        width: size,
        height: size,
        background: "var(--brand)",
        WebkitMask: `${url} center / contain no-repeat`,
        mask: `${url} center / contain no-repeat`,
      }}
    />
  );
}
