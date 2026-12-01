"use client";

import { useCallback, useEffect, useState } from "react";

const BOOT_LINES = [
  "> INITIALIZING PROTOCOL: ZERO ...",
  "> SECTOR 01 / GRID: OFFLINE",
  "> MEMORY BANK ... 8/8 DOCUMENTOS",
  "> SECURITY DRONES ... PATRULLA ACTIVA",
  "> LOADING MAIN MENU ... READY",
];

const LINE_INTERVAL_MS = 360;
// Pause at 100 % so the final line and full meter are readable before closing.
const HOLD_AFTER_COMPLETE_MS = 700;
const REDUCED_MOTION_HOLD_MS = 400;

export default function BootSequence() {
  const [visible, setVisible] = useState(true);
  const [linesShown, setLinesShown] = useState(0);
  const complete = linesShown >= BOOT_LINES.length;

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem("pz:booted", "1");
    } catch {
      // Storage can be blocked; the sequence still closes.
    }
    setVisible(false);
  }, []);

  // Skip the sequence entirely when it already ran in this session.
  useEffect(() => {
    try {
      if (sessionStorage.getItem("pz:booted") === "1") {
        setVisible(false);
      }
    } catch {
      // Storage unavailable: play the sequence.
    }
  }, []);

  // Reveal one line at a time.
  useEffect(() => {
    if (!visible || complete) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setLinesShown(BOOT_LINES.length);
      return;
    }

    const timer = window.setInterval(() => {
      setLinesShown((count) => Math.min(count + 1, BOOT_LINES.length));
    }, LINE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [visible, complete]);

  // Close automatically once the bar is full.
  useEffect(() => {
    if (!visible || !complete) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = reduced ? REDUCED_MOTION_HOLD_MS : HOLD_AFTER_COMPLETE_MS;
    const timer = window.setTimeout(dismiss, hold);

    return () => window.clearTimeout(timer);
  }, [visible, complete, dismiss]);

  // ESC (or click) still skips manually.
  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, dismiss]);

  if (!visible) return null;

  return (
    <div className="pz-boot" role="dialog" aria-modal="true" aria-label="Secuencia de arranque del sistema">
      <div className="pz-boot__frame">
        <p className="pz-boot__brand">PROTOCOL: ZERO <span>// BOOT SEQUENCE</span></p>
        <div className="pz-boot__lines" aria-live="polite">
          {BOOT_LINES.slice(0, linesShown).map((line) => (
            <p key={line}>{line}</p>
          ))}
          {!complete && <p className="pz-boot__cursor">_</p>}
        </div>
        <div className="pz-boot__meter" aria-hidden="true">
          <span style={{ width: `${(linesShown / BOOT_LINES.length) * 100}%` }} />
        </div>
        <button type="button" className="pz-boot__skip" onClick={dismiss}>
          OMITIR SECUENCIA <span>[ESC]</span>
        </button>
      </div>
    </div>
  );
}
