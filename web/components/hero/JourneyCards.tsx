import { scenes } from "@/lib/site";
import { SceneLayers } from "./SceneLayers";

/** Scenes two and three as ordinary cards: phones, tablets, reduced motion and no JavaScript. */
export function JourneyCards() {
  return (
    <div className="grid gap-3 px-3 pt-3 stage:grid-cols-2 cinema:hidden">
      {scenes.slice(1).map((scene) => (
        <article key={scene.id} data-journey className="relative flex aspect-[4/5] flex-col overflow-hidden rounded-card sm:aspect-[16/11]" style={{ backgroundColor: scene.tone }}>
          <div className="relative z-10 p-7 sm:max-w-[42%] sm:p-10 sm:pr-0 stage:p-8 stage:pr-0">
            <h2 className="text-[2.2rem] sm:text-[clamp(2rem,4.6vw,3rem)] stage:text-[clamp(1.7rem,2.5vw,2.6rem)] leading-[1.05]">{scene.line}</h2>
            <p className="mt-3 max-w-[24em]">{scene.note}</p>
          </div>
          <div className="absolute inset-x-0 bottom-0 top-[34%] [mask-image:linear-gradient(transparent,#000_30%)] sm:top-0 sm:[mask-image:none]">
            <SceneLayers scene={scene} />
          </div>
        </article>
      ))}
    </div>
  );
}
