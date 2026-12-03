import {
  descriptionBlocks,
  gameMeta,
  improvements,
  runSteps,
  team,
  teamMeta,
} from "@/lib/site-data";

const navigation = [
  { href: "#inicio", label: "INICIO" },
  { href: "#juego", label: "JUEGO" },
  { href: "#mision", label: "MISIÓN" },
  { href: "#paso-a-paso", label: "PASO A PASO" },
  { href: "#mecanicas", label: "MECÁNICAS" },
  { href: "#controles", label: "CONTROLES" },
  { href: "#galeria", label: "GALERÍA" },
  { href: "#equipo", label: "EQUIPO" },
  { href: "#enlaces", label: "ENLACES" },
];

export function SiteHeader() {
  return (
    <header className="pz-header">
      <a className="pz-brand" href="#inicio">
        <span className="pz-brand__mark">P/Z</span>
        <span>
          <strong>PROTOCOL: ZERO</strong>
          <small>SECTOR 01 · DOSSIER DE ACCESO</small>
        </span>
      </a>
      <nav aria-label="Navegación principal">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
      </nav>
      <a className="pz-header__cta" href={gameMeta.releases} target="_blank" rel="noreferrer">
        OBTENER BUILD ↗
      </a>
    </header>
  );
}

export function Hero() {
  return (
    <section className="pz-hero" id="inicio">
      <div className="pz-hero__copy">
        <p className="pz-eyebrow"><span className="pz-dot pz-dot--live" /> PROTOCOLO DE CONTINGENCIA · 01</p>
        <h1 className="pz-glitch" data-text="PROTOCOL: ZERO">PROTOCOL: ZERO</h1>
        <p className="pz-hero__tagline">LA RED ESTÁ CAÍDA. TÚ NO RECUERDAS POR QUÉ.</p>
        <p className="pz-hero__lead">
          Una instalación tecnológica queda a oscuras tras un apagón total. Despiertas sin memoria en el Sector 01:
          restaura la energía, usa las terminales, consigue la ayuda del técnico, activa el sistema ZERO y alcanza
          la extracción mientras los drones patrullan y reaccionan al ruido.
        </p>
        <div className="pz-hero__badges">
          <span>{gameMeta.engine}</span>
          <span>{gameMeta.platform}</span>
          <span>SIGILO 2D TOP-DOWN</span>
        </div>
        <div className="pz-hero__actions">
          <a className="pz-button pz-button--solid" href="#paso-a-paso">VER PASO A PASO ↓</a>
          <a className="pz-button pz-button--ghost" href={gameMeta.releases} target="_blank" rel="noreferrer">
            DESCARGAR RELEASE ↗
          </a>
        </div>
      </div>

      <div className="pz-hero__visual" aria-hidden="true">
        <div className="pz-hero__terminal">
          <p className="pz-label">PROTOCOL_ZERO // SECTOR_01</p>
          <p><span className="pz-cyan-text">&gt;</span> grid.power ......... <span className="pz-alert">OFFLINE</span></p>
          <p><span className="pz-cyan-text">&gt;</span> memory.bank ....... <span className="pz-ok">8 / 8</span></p>
          <p><span className="pz-cyan-text">&gt;</span> security.drones ... <span className="pz-alert">ACTIVE</span></p>
          <p><span className="pz-cyan-text">&gt;</span> objective ......... <span className="pz-ok">01 / 05</span></p>
          <div className="pz-hero__radar"><span /></div>
          <p className="pz-hero__hint">PULSA JUGAR PARA INICIAR LA SESIÓN</p>
        </div>
      </div>
    </section>
  );
}

export function RunStepsSection() {
  return (
    <section className="pz-section" id="paso-a-paso">
      <div className="pz-section__head">
        <p className="pz-eyebrow">01 / ARRANQUE</p>
        <h2>Cómo poner en marcha el juego</h2>
        <p>Cinco pasos, sin instalar Godot. Necesitas el ejecutable y su paquete de recursos juntos.</p>
      </div>
      <ol className="pz-runsteps">
        {runSteps.map((step) => (
          <li key={step.code}>
            <span className="pz-runsteps__code">{step.code}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ImprovementsSection() {
  return (
    <section className="pz-section pz-section--alt" id="mecanicas">
      <div className="pz-section__head">
        <p className="pz-eyebrow">02 / SISTEMAS</p>
        <h2>Lo que ves en pantalla importa</h2>
        <p>Siete mejoras de usabilidad sobre el prototipo original, sin cambiar las reglas del juego.</p>
      </div>
      <div className="pz-improvements">
        {improvements.map((item) => (
          <article key={item.code} className="pz-improvement">
            <span className="pz-improvement__code">{item.code}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function GameDescriptionSection() {
  return (
    <section className="pz-section" id="juego">
      <div className="pz-section__head">
        <p className="pz-eyebrow">00 / EL JUEGO</p>
        <h2>Qué es PROTOCOL: ZERO</h2>
        <p>Narrativa, mecánicas y público objetivo del proyecto, tal como se definieron en las tareas anteriores del curso.</p>
      </div>
      <div className="pz-description">
        {descriptionBlocks.map((block) => (
          <article key={block.code} className="pz-description__block">
            <span className="pz-improvement__code">{block.code}</span>
            <h3>{block.title}</h3>
            <p>{block.text}</p>
            <ul>
              {block.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function TeamSection() {
  return (
    <section className="pz-section pz-section--alt" id="equipo">
      <div className="pz-section__head">
        <p className="pz-eyebrow">05 / EQUIPO</p>
        <h2>Equipo de desarrollo</h2>
        <p>Grupo {teamMeta.group} del curso {teamMeta.course}, con acompañamiento del tutor asignado.</p>
      </div>
      <div className="pz-team">
        <ul className="pz-team__members">
          {team.map((member) => (
            <li key={member.name}>
              <span className="pz-team__mark">P/Z</span>
              <span>
                <strong>{member.name}</strong>
                <small>Integrante del grupo</small>
              </span>
            </li>
          ))}
        </ul>
        <div className="pz-team__meta">
          <p><span>TUTOR</span>{teamMeta.tutor}</p>
          <p><span>PROGRAMA</span>Ingeniería Multimedia</p>
          <p><span>ESCUELA</span>{teamMeta.school}</p>
          <p><span>UNIVERSIDAD</span>{teamMeta.university}</p>
        </div>
      </div>
    </section>
  );
}

export function LinksSection() {
  return (
    <section className="pz-section" id="enlaces">
      <div className="pz-section__head">
        <p className="pz-eyebrow">04 / ACCESO</p>
        <h2>Enlaces y recursos</h2>
        <p>Todo lo necesario para jugar y para verificar el trabajo detrás del prototipo.</p>
      </div>
      <div className="pz-links">
        <a className="pz-link" href={gameMeta.releases} target="_blank" rel="noreferrer">
          <span className="pz-link__tag">DESCARGA</span>
          <h3>Release de Windows</h3>
          <p>Descarga <code>PROTOCOL-ZERO.exe</code> y <code>PROTOCOL-ZERO.pck</code> en la misma carpeta.</p>
          <span className="pz-link__go">ABRIR RELEASE ↗</span>
        </a>
        <a className="pz-link" href={gameMeta.repo} target="_blank" rel="noreferrer">
          <span className="pz-link__tag">CÓDIGO</span>
          <h3>Repositorio del proyecto</h3>
          <p>Escenas, scripts, evidencias de las mejoras y el informe de implementación de la Tarea 3.</p>
          <span className="pz-link__go">ABRIR GITHUB ↗</span>
        </a>
        <a className="pz-link" href="#galeria">
          <span className="pz-link__tag">EVIDENCIA</span>
          <h3>Capturas reales</h3>
          <p>Ocho fotogramas renderizados por el propio motor: interfaz, mecánicas y dron en persecución.</p>
          <span className="pz-link__go">VER GALERÍA ↓</span>
        </a>
      </div>
      <p className="pz-disclaimer">
        Nota de versión: la build pública es la exportación vigente de Windows x86_64 (15/10/2026). Las mejoras
        CAM-01 a CAM-07 se documentan aquí con capturas del 22/11/2026; la fecha de compilación se actualizará
        cuando se exporte esa versión.
      </p>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="pz-footer">
      <div>
        <strong>PROTOCOL: ZERO</strong>
        <span>Versión mejorada · Tarea 3</span>
      </div>
      <div>
        <span>{gameMeta.engine}</span>
        <span>{gameMeta.renderer}</span>
        <span>{gameMeta.platform}</span>
      </div>
      <a href="#inicio">VOLVER ARRIBA ↑</a>
    </footer>
  );
}
