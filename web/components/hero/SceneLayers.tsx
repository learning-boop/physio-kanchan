import Image from "next/image";
import type { Scene } from "@/lib/site";

/**
 * Two photos that share one frame: the empty room, and the people cut out of it.
 * Moving them at different speeds is what gives the scene its depth.
 */
export function SceneLayers({ scene, first = false }: { scene: Scene; first?: boolean }) {
  const photo = "object-cover object-[90%_30%] stage:object-[100%_18%]";
  const load = first ? ({ preload: true, fetchPriority: "high" } as const) : ({ loading: "lazy" } as const);
  return (
    <>
      <div data-plate className="absolute inset-0 will-change-transform">
        <Image src={scene.plate} alt="" fill sizes="(min-width: 1000px) 100vw, 150vw" className={photo} {...load} />
      </div>
      <div data-subject className="absolute inset-0 will-change-transform">
        <Image src={scene.subject} alt={scene.alt} fill sizes="(min-width: 1000px) 100vw, 150vw" className={photo} {...load} />
      </div>
    </>
  );
}
