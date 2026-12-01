"use client";

import { useState } from "react";
import { missionSteps } from "@/lib/site-data";

export default function MissionConsole() {
  const [selected, setSelected] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);

  const toggle = (index: number) => {
    setCompleted((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  };

  const gridOnline = completed.includes(0);
  const security = completed.includes(4)
    ? "EXTRACCIÓN"
    : completed.includes(2)
      ? "REPARADO"
      : completed.includes(1)
        ? "PATRULLA"
        : "SIN RED";
  const current = missionSteps[selected];
  const progress = Math.round((completed.length / missionSteps.length) * 100);

  return (
    <div className="pz-console">
      <div className="pz-console__rail">
        <div className="pz-console__readout">
          <div>
            <span className="pz-label">GRID</span>
            <strong className={gridOnline ? "pz-ok" : "pz-alert"}>
              {gridOnline ? "ONLINE" : "OFFLINE"}
            </strong>
          </div>
          <div>
            <span className="pz-label">SECURITY</span>
            <strong className="pz-cyan-text">{security}</strong>
          </div>
        </div>

        <div className="pz-progress">
          <div className="pz-progress__head">
            <span className="pz-label">PROGRESO DE SESIÓN</span>
            <span>{completed.length}/{missionSteps.length}</span>
          </div>
          <div className="pz-progress__track" role="progressbar" aria-valuenow={completed.length} aria-valuemin={0} aria-valuemax={missionSteps.length} aria-label="Objetivos completados">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        <ol className="pz-steps">
          {missionSteps.map((step, index) => (
            <li key={step.id}>
              <button
                type="button"
                className={`pz-step${index === selected ? " is-selected" : ""}${completed.includes(index) ? " is-done" : ""}`}
                onClick={() => setSelected(index)}
                aria-current={index === selected ? "step" : undefined}
              >
                <span className="pz-step__code">{completed.includes(index) ? "✓" : step.code}</span>
                <span className="pz-step__title">{step.title}</span>
              </button>
            </li>
          ))}
        </ol>

        <button
          type="button"
          className="pz-reset"
          onClick={() => {
            setCompleted([]);
            setSelected(0);
          }}
        >
          ↺ REINICIAR SESIÓN
        </button>
      </div>

      <div className="pz-console__detail">
        <p className="pz-eyebrow">OBJETIVO {current.code} / 05</p>
        <h3>{current.title}</h3>
        <p className="pz-console__lead">{current.description}</p>
        <p className="pz-console__note">{current.detail}</p>

        <div className="pz-console__actions">
          <button type="button" className="pz-button pz-button--solid" onClick={() => toggle(selected)} aria-pressed={completed.includes(selected)}>
            {completed.includes(selected) ? "✓ COMPLETADO — DESMARCAR" : "MARCAR COMO COMPLETADO"}
          </button>
          <button
            type="button"
            className="pz-button pz-button--ghost"
            onClick={() => setSelected((index) => Math.min(index + 1, missionSteps.length - 1))}
          >
            SIGUIENTE →
          </button>
        </div>

        <p className="pz-console__hint">
          Esta consola reproduce la progresión real del Sector 01. Marcar pasos cambia el estado de la red y de seguridad, igual que en el juego.
        </p>
      </div>
    </div>
  );
}
