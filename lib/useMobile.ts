"use client";
import { useEffect, useState } from "react";

// Phones and tablets: no three.js is ever loaded there (2D SVG scenes instead).
export const MOBILE_QUERY = "(max-width: 1023px), (pointer: coarse)";

export function useMobile() {
  const [mobile, setMobile] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return mobile;
}

// True once we know the visitor has not asked for reduced motion (false on the server and first paint).
export function useMotionOK() {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(!window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return ok;
}
