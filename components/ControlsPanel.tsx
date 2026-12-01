"use client";

import { useState } from "react";
import { controls } from "@/lib/site-data";

export default function ControlsPanel() {
  const [active, setActive] = useState(0);
  const current = controls[active];

  return (
    <div className="pz-controls">
      <div className="pz-controls__list">
        {controls.map((control, index) => (
          <button
            type="button"
            key={control.action}
            className={index === active ? "is-active" : ""}
            onClick={() => setActive(index)}
            aria-pressed={index === active}
          >
            <span className="pz-controls__keys">
              {control.keys.map((key) => (
                <kbd key={key}>{key}</kbd>
              ))}
            </span>
            <span className="pz-controls__action">{control.action}</span>
          </button>
        ))}
      </div>

      <div className="pz-controls__preview" aria-live="polite">
        <p className="pz-label">ACCIÓN SELECCIONADA</p>
        <div className="pz-controls__giant">
          {current.keys.map((key) => (
            <kbd key={key}>{key}</kbd>
          ))}
        </div>
        <h3>{current.action}</h3>
        <p>{current.detail}</p>
      </div>
    </div>
  );
}
