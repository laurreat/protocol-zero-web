"use client";

import { useEffect, useState } from "react";

export default function TelemetryStrip() {
  const [clock, setClock] = useState("--:--:--");

  useEffect(() => {
    const update = () =>
      setClock(
        new Intl.DateTimeFormat("es-ES", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date()),
      );

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="pz-telemetry" aria-label="Estado del sistema">
      <span><i className="pz-dot pz-dot--live" /> LINK: ESTABLE</span>
      <span>SECTOR: 01</span>
      <span>RENDER: GL COMPATIBILITY</span>
      <span>OBJETIVOS: 05</span>
      <span className="pz-telemetry__clock">SYS TIME: {clock}</span>
    </div>
  );
}
