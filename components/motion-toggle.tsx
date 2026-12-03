"use client";

import { useMotion } from "@/lib/use-motion";

export function MotionToggle() {
  const [on, setOn] = useMotion();

  return (
    <button type="button" onClick={() => setOn(!on)} className="motion-toggle cursor-pointer rounded-full border border-line px-3 py-1 font-mono text-xs text-soft hover:border-react hover:text-ink">
      {on ? "Stop animations" : "Play animations"}
    </button>
  );
}
