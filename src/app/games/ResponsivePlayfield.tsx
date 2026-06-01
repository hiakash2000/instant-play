"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  width: number;
  height: number;
  className?: string;
  // When true, the playfield grows to fill its container (scale can exceed 1),
  // maximizing the play area on desktop. Width is bounded by the container and
  // height by the viewport, then the board is centered. When false (default) it
  // only ever scales down to fit, never past its native width.
  maximize?: boolean;
  children: React.ReactNode;
};

// In maximize mode the board may grow taller than its native size; cap its
// height at this fraction of the viewport so it stays (mostly) on screen
// instead of running off the bottom of the page.
const MAX_VIEWPORT_FRACTION = 0.82;

export default function ResponsivePlayfield({
  width,
  height,
  className,
  maximize = false,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w <= 0) return;
      if (!maximize) {
        setScale(Math.min(1, w / width));
        return;
      }
      const maxH = window.innerHeight * MAX_VIEWPORT_FRACTION;
      setScale(Math.min(w / width, maxH / height));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [width, height, maximize]);

  // Maximize: a full-width measurer holds a centered, viewport-bounded board.
  if (maximize) {
    return (
      <div ref={ref} className={className} style={{ width: "100%", minWidth: 0 }}>
        <div
          style={{
            width: width * scale,
            height: height * scale,
            maxWidth: "100%",
            marginLeft: "auto",
            marginRight: "auto",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width,
              height,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        width: "100%",
        maxWidth: width,
        minWidth: 0,
        height: height * scale,
        position: "relative",
        overflow: "hidden",
        marginLeft: "auto",
        marginRight: "auto",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
}
