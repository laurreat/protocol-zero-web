"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { captures, type CaptureCategory } from "@/lib/site-data";

const filters: Array<"Todas" | CaptureCategory> = [
  "Todas",
  "Interfaz",
  "Mecánicas",
  "Amenaza",
];

export default function CapturesGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todas");
  const [active, setActive] = useState<number | null>(null);

  const visible =
    filter === "Todas"
      ? captures
      : captures.filter((capture) => capture.category === filter);

  useEffect(() => {
    if (active === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((index) => (index === null ? null : (index + 1) % visible.length));
      if (event.key === "ArrowLeft") setActive((index) => (index === null ? null : (index - 1 + visible.length) % visible.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, visible.length]);

  const current = active === null ? null : visible[active];

  return (
    <>
      <div className="pz-filters" role="group" aria-label="Filtrar capturas">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            className={filter === item ? "is-active" : ""}
            onClick={() => {
              setFilter(item);
              setActive(null);
            }}
            aria-pressed={filter === item}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="pz-gallery">
        {visible.map((capture, index) => (
          <button
            type="button"
            key={capture.id}
            className="pz-capture"
            onClick={() => setActive(index)}
            aria-label={`Ampliar captura: ${capture.title}`}
          >
            <span className="pz-capture__frame">
              <Image
                src={capture.src}
                alt={`Captura real del juego: ${capture.title}`}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                className="pz-capture__image"
              />
            </span>
            <span className="pz-capture__meta">
              <span className="pz-capture__code">{capture.code}</span>
              <span className="pz-capture__title">{capture.title}</span>
            </span>
          </button>
        ))}
      </div>

      {current && (
        <div className="pz-lightbox" role="dialog" aria-modal="true" aria-label={current.title}>
          <button type="button" className="pz-lightbox__close" onClick={() => setActive(null)} autoFocus>
            ✕ CERRAR [ESC]
          </button>
          <div className="pz-lightbox__image">
            <Image src={current.src} alt={`Captura ampliada: ${current.title}`} fill sizes="90vw" className="pz-lightbox__asset" />
          </div>
          <div className="pz-lightbox__bar">
            <button type="button" onClick={() => setActive(((active ?? 0) - 1 + visible.length) % visible.length)}>← ANTERIOR</button>
            <div>
              <strong>{current.title}</strong>
              <p>{current.description}</p>
            </div>
            <button type="button" onClick={() => setActive(((active ?? 0) + 1) % visible.length)}>SIGUIENTE →</button>
          </div>
        </div>
      )}
    </>
  );
}
