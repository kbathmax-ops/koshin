"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Lock } from "lucide-react";
import { unlockDreams, type UnlockState } from "@/app/dreams/actions";

const initial: UnlockState = { error: null };

export function DreamsLock() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(unlockDreams, initial);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="absolute right-4 md:right-6 top-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Enter code"
        aria-expanded={open}
        className="h-10 w-10 flex items-center justify-center bg-[var(--paper-sunk)]/75 backdrop-blur-xl shadow-[0_10px_30px_rgb(var(--ink-rgb)_/_0.05)] text-[var(--ink)]/60 hover:text-[var(--ink)] transition-colors duration-200"
      >
        <Lock className="h-3.5 w-3.5" />
      </button>

      {open && (
        <form
          action={formAction}
          className="absolute right-0 mt-2 w-64 bg-[var(--paper-sunk)]/95 backdrop-blur-xl shadow-[0_10px_30px_rgb(var(--ink-rgb)_/_0.08)] p-4"
        >
          <label htmlFor="dreams-code" className="sr-only">
            Code
          </label>
          <div className="flex gap-2">
            <input
              ref={inputRef}
              id="dreams-code"
              name="code"
              type="password"
              autoComplete="off"
              placeholder="Code"
              required
              className="min-w-0 flex-1 bg-[var(--paper)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink)]/40 outline-none shadow-[inset_0_0_0_1px_rgb(var(--ink-rgb)_/_0.12)] focus:shadow-[inset_0_0_0_1px_rgb(var(--ink-rgb)_/_0.4)]"
            />
            <button
              type="submit"
              disabled={pending}
              className="px-3 py-2 text-sm font-medium bg-[var(--ink)] text-[var(--paper)] disabled:opacity-50 transition-opacity"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {pending ? "…" : "Enter"}
            </button>
          </div>
          {state.error && (
            <p className="mt-2 text-xs text-[var(--ink)]/60" role="alert">
              {state.error}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
