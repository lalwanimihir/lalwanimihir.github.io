"use client";

import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/lib/use-motion";

const steps = [
  { name: "React", text: "user clicks Save" },
  { name: "FastEndpoints", text: "check the input" },
  { name: "MediatR", text: "send the command" },
  { name: "Domain", text: "apply the rules" },
  { name: "EF Core", text: "save the data" },
];

/** A web request moving through the stack. With motion off it shows the finished request. */
export function RequestFlow() {
  const [step, setStep] = useState(0);
  const [moving] = useMotion();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!moving) return;
    let visible = true;
    const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    if (box.current) watch.observe(box.current);

    const timer = setInterval(() => {
      if (visible && !document.hidden) setStep((s) => (s + 1) % (steps.length + 2));
    }, 850);

    return () => {
      clearInterval(timer);
      watch.disconnect();
    };
  }, [moving]);

  const at = moving ? step : steps.length;
  const done = at >= steps.length;

  return (
    <div ref={box} className="spot p-5 font-mono text-sm" role="img" aria-label="Animation: a request goes from React through FastEndpoints, MediatR, the domain and EF Core, then returns 201 Created.">
      <div aria-hidden="true">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span><span className="text-net">POST</span> /api/projects</span>
          <span className={done ? "text-ok" : "text-soft"}>{done ? "201 Created" : "running"}</span>
        </div>
        {steps.map(({ name, text }, i) => (
          <div key={name}>
            {i > 0 && <div className={`flow-wire ${at >= i ? "on" : ""}`} />}
            <div className={`flow-row ${at === i ? "now" : at > i ? "done" : ""}`}>
              <span className="flow-dot" />
              <span className="font-semibold">{name}</span>
              <span className="ml-auto hidden text-soft xs:inline">{text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
