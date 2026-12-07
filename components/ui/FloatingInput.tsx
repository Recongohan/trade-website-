"use client";
import { forwardRef, useEffect, useRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

type Base = { label: string; error?: string; hint?: string; multiline?: boolean };
type Props = Base & InputHTMLAttributes<HTMLInputElement> & TextareaHTMLAttributes<HTMLTextAreaElement>;

// Label floats up, a gold underline draws in left to right, an error gives a gentle shake (spec §6).
const FloatingInput = forwardRef<HTMLInputElement & HTMLTextAreaElement, Props>(function FloatingInput(
  { label, error, hint, multiline, id, className = "", ...rest },
  ref,
) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!error || !box.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    box.current.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(-3px)" }, { transform: "translateX(0)" }],
      { duration: 380, easing: "ease-out" },
    );
  }, [error]);
  const fid = id ?? rest.name;
  const describedBy = [error && `${fid}-err`, hint && `${fid}-hint`].filter(Boolean).join(" ") || undefined;
  const Tag = (multiline ? "textarea" : "input") as "input";
  return (
    <div ref={box} className={`field ${error ? "has-error" : ""} ${className}`}>
      <Tag ref={ref} id={fid} placeholder=" " aria-invalid={!!error} aria-describedby={describedBy} {...rest} />
      <label htmlFor={fid} className="float">
        {label}
      </label>
      <span className="underline" aria-hidden />
      {hint && !error && (
        <p id={`${fid}-hint`} className="mt-1.5 text-sm text-ink/65">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${fid}-err`} className="mt-1.5 text-sm text-[#b3332b]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});
export default FloatingInput;
