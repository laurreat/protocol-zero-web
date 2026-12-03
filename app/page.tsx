import BootSequence from "@/components/BootSequence";
import CapturesGallery from "@/components/CapturesGallery";
import ControlsPanel from "@/components/ControlsPanel";
import MissionConsole from "@/components/MissionConsole";
import TelemetryStrip from "@/components/TelemetryStrip";
import {
  GameDescriptionSection,
  Hero,
  ImprovementsSection,
  LinksSection,
  RunStepsSection,
  SiteFooter,
  SiteHeader,
  TeamSection,
} from "@/components/StaticSections";

export default function Home() {
  return (
    <>
      <BootSequence />
      <SiteHeader />
      <main>
        <Hero />
        <TelemetryStrip />

        <GameDescriptionSection />

        <section className="pz-section" id="mision">
          <div className="pz-section__head">
            <p className="pz-eyebrow">01 / PROGRESIÓN</p>
            <h2>Cinco objetivos para salir del Sector 01</h2>
            <p>Selecciona un objetivo y márcalo como completado: la consola refleja el cambio de estado de la red y de seguridad.</p>
          </div>
          <MissionConsole />
        </section>

        <RunStepsSection />
        <ImprovementsSection />

        <section className="pz-section pz-section--alt" id="controles">
          <div className="pz-section__head">
            <p className="pz-eyebrow">03 / ENTRADA</p>
            <h2>Controles del juego</h2>
            <p>Pulsa una acción para ver sus teclas. La tarjeta de controles también aparece dentro del juego al empezar.</p>
          </div>
          <ControlsPanel />
        </section>

        <section className="pz-section" id="galeria">
          <div className="pz-section__head">
            <p className="pz-eyebrow">04 / REGISTRO VISUAL</p>
            <h2>Capturas del motor real</h2>
            <p>Filtra por categoría y abre cualquier imagen para ampliarla. Usa las flechas y Escape en el visor.</p>
          </div>
          <CapturesGallery />
        </section>

        <TeamSection />

        <LinksSection />
      </main>
      <SiteFooter />
    </>
  );
}
