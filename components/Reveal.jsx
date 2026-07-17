"use client";
import { useEffect, useRef, useState } from "react";

// Scroll-linked reveal: slides in when entering the viewport (from bottom, left or
// right), stays while in view, resets when it leaves — so it replays on the way
// back up too. Respects prefers-reduced-motion via CSS.
export default function Reveal({ children, delay = 0, from = "up", as: Tag = "div", className = "", style, ...rest }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal from-${from} ${inView ? "in" : ""} ${className}`}
      style={{ "--d": `${delay}s`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
