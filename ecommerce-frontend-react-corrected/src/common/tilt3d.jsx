import { useRef } from "react";

// Wraps any card in a real 3D tilt that follows the cursor, with a
// spotlight highlight and a shadow that shifts opposite the tilt.
// Usage: <Tilt3D><ProductCardInner .../></Tilt3D>
export default function Tilt3D({ children, className = "", max = 10 }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0..1
    const py = (e.clientY - r.top) / r.height; // 0..1
    const rx = (0.5 - py) * max * 2; // rotateX
    const ry = (px - 0.5) * max * 2; // rotateY
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.style.setProperty("--shadow-x", `${(0.5 - px) * 24}px`);
    el.style.setProperty("--shadow-y", `${(0.5 - py) * 24 + 14}px`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
    el.style.setProperty("--shadow-x", `0px`);
    el.style.setProperty("--shadow-y", `14px`);
  };

  return (
    <div
      ref={ref}
      className={`tilt3d ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="tilt3d-inner">{children}</div>
      <div className="tilt3d-spotlight" />
    </div>
  );
}
