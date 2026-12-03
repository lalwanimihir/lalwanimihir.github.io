"use client";

import { useSyncExternalStore } from "react";

// The script in layout.tsx sets the first value: the visitor's saved choice, or their device setting.
const isOn = () => document.documentElement.dataset.motion !== "off";

function subscribe(onChange: () => void) {
  const watch = new MutationObserver(onChange);
  watch.observe(document.documentElement, { attributeFilter: ["data-motion"] });
  return () => watch.disconnect();
}

function setOn(on: boolean) {
  document.documentElement.dataset.motion = on ? "on" : "off";
  try {
    localStorage.setItem("motion", on ? "on" : "off");
  } catch {
    // Storage can be blocked. The choice then lasts until the page is closed.
  }
}

export function useMotion() {
  return [useSyncExternalStore(subscribe, isOn, () => true), setOn] as const;
}
