"use client";

import { useCallback, useEffect, useState } from "react";

const BOOT_LINES = [
  "> INITIALIZING PROTOCOL: ZERO ...",
  "> SECTOR 01 / GRID: OFFLINE",
  "> MEMORY BANK ... 8/8 DOCUMENTOS",
  "> SECURITY DRONES ... PATRULLA ACTIVA",
  "> LOADING MAIN MENU ... READY",
];

export default function BootSequence() {
  const [visible, setVisible] = useState(true);
  const [linesShown, setLinesShown] = useState(0);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem("pz:booted", "1");
    } catch {
      // Storage can be blocked; the sequence is still dismissible.
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("pz:booted") === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // Continue with the sequence when storage is unavailable.
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLinesShown(BOOT_LINES.length);
      return;
    }

    const timer = window.setInterval(() => {
      setLinesShown((count) => {
        if (count >= BOOT_LINES.length) {
          window.clearInterval(timer);
          return count;
        }
        return count + 1;
      });
    }, 360);

    return () => window.clearInterval(timer);
  }, []);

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
          {linesShown < BOOT_LINES.length && <p className="pz-boot__cursor">_</p>}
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
