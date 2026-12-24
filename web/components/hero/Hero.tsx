"use client";

import { useRef } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { gsap, MOTION, REEL, SplitText, STAGE, useGSAP } from "@/lib/gsap";
import { bookingHref, scenes, trust } from "@/lib/site";
import { JourneyCards } from "./JourneyCards";
import { SceneLayers } from "./SceneLayers";

/** How far the curved edge reaches sideways, as a share of the hero's width */
const REACH = 0.36;

/** The curved edge between two scenes, drawn once for a hero of w by h pixels */
function edge(w: number, h: number) {
  const at = (x: number, y: number) => `${(x * REACH * w).toFixed(1)} ${(y * h).toFixed(1)}`;
  return `M${at(0.72, 0)}C${at(1.28, 0.32)} ${at(-0.36, 0.6)} ${at(0.32, 1)}`;
}

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP((_, contextSafe) => {
    const $ = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    /* Entrance: everything is in place within 1.5 seconds */
    mm.add(MOTION, () => {
      const play = contextSafe!(() => {
        const split = SplitText.create($("[data-headline]"), { type: "lines", mask: "lines", linesClass: "split-line", aria: "none" });
        gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: () => split.revert() })
          .set($(".enter"), { animation: "none" })
          .set($("[data-headline]"), { opacity: 1 })
          .from(split.lines, { yPercent: 105, duration: 0.95, stagger: 0.1 }, 0.1)
          .fromTo($("[data-fade]"), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, clearProps: "transform" }, 0.35)
          .fromTo($("[data-line-path]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 0.35);
      });
      document.fonts.ready.then(play);
    });

    /* Scroll story: the same on every screen, with gentler movement on phones */
    mm.add({ stage: STAGE, reel: REEL }, (context) => {
      const { reel } = context.conditions!;
      const cards = $("[data-scene]") as HTMLElement[];
      const frame = $("[data-frame]")[0] as HTMLElement;
      const photo = $("[data-photo]") as HTMLElement[];
      const edges = $("[data-edge]") as unknown as SVGSVGElement[];
      const wipe = [1, 0, 0];
      let [w, h] = [0, 0];

      /*
       * Each later scene sits in a window with a fixed curved edge. The window slides in while the
       * photo inside is held still. Nothing is redrawn, so the browser only has to move layers.
       */
      const paint = () => {
        cards.forEach((card, i) => {
          card.style.visibility = wipe[i] > 0 && !((wipe[i + 1] ?? 0) >= 1) ? "visible" : "hidden";
          if (i === 0) return;
          const x = w - wipe[i] * w * (1 + REACH);
          card.style.transform = `translate3d(${x}px,0,0)`;
          (card.firstElementChild as HTMLElement).style.transform = `translate3d(${-x}px,0,0)`;
          edges[i - 1].style.transform = `translate3d(${x}px,0,0)`;
          edges[i - 1].style.visibility = wipe[i] > 0 && wipe[i] < 1 ? "visible" : "hidden";
        });
      };
      const measure = () => {
        [w, h] = [frame.offsetWidth, frame.offsetHeight];
        const d = edge(w, h);
        const full = w * (1 + REACH);
        cards.slice(1).forEach((card) => {
          card.style.width = `${full}px`;
          card.style.clipPath = `path("${d}L${full} ${h} ${full} 0Z")`;
          (card.firstElementChild as HTMLElement).style.width = `${w}px`;
        });
        /* The later photos take exactly the same place as the first one */
        photo.slice(1).forEach((box) => {
          box.style.top = `${photo[0].offsetTop}px`;
          box.style.height = `${photo[0].offsetHeight}px`;
        });
        edges.forEach((line) => line.firstElementChild!.setAttribute("d", d));
        paint();
      };
      measure();
      const resize = new ResizeObserver(measure);
      resize.observe(frame);
      resize.observe(photo[0]);

      const messages = $("[data-message]");
      const story = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top 76px", end: "bottom bottom", scrub: 0.5 },
      });

      cards.forEach((card, i) => {
        const from = i === 0 ? 0 : i * 0.4 - 0.32;
        story
          .fromTo(card.querySelector("[data-plate]"), { scale: 1.03 }, { scale: 1.1, duration: 0.62 }, from)
          .fromTo(card.querySelector("[data-subject]"), { scale: 1.02, xPercent: i === 0 ? 0 : reel ? 5 : 7 }, { scale: i === 0 ? 1.12 : 1.09, xPercent: i === 0 ? -1 : reel ? 0 : 2.5, duration: 0.62, transformOrigin: reel ? "60% 10%" : "76% 6%" }, from);
      });

      [1, 2].forEach((i) => {
        const start = i * 0.4 - 0.32;
        story
          .to(wipe, { [i]: 1, duration: 0.32, ease: "sine.inOut", onUpdate: paint }, start)
          .to(messages[i - 1], { autoAlpha: 0, y: -34, duration: 0.09 }, start + 0.04)
          .fromTo(messages[i], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.12 }, start + 0.12);
      });
      story
        .to($("[data-resting]"), { opacity: 0, duration: 0.08 }, 0.03)
        /* The next section slides over while the photo settles back */
        .to($("[data-stage-card]"), { scale: 0.93, yPercent: -3, duration: 0.22 }, 0.82)
        .to($("[data-foreground]"), { yPercent: reel ? 0 : -16, duration: 1 }, 0);

      const reset = () => {
        resize.disconnect();
        [...cards, ...photo.slice(1)].forEach((el) => el.removeAttribute("style"));
      };

      /* The pointer adds a little more depth */
      if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return reset;
      const layers = [["[data-drift='room']", 7], ["[data-drift='type']", -5]] as const;
      const drift = layers.flatMap(([s, amount]) => $(s).map((target) => [gsap.quickTo(target, "x", { duration: 0.9, ease: "power3" }), amount] as const));
      const move = (e: PointerEvent) => drift.forEach(([to, amount]) => to((e.clientX / innerWidth - 0.5) * -2 * amount));
      const el = root.current!;
      el.addEventListener("pointermove", move);
      return () => { el.removeEventListener("pointermove", move); reset(); };
    });

    /* Where the story does not play, the two later scenes open as cards when they arrive */
    mm.add(MOTION, () => {
      gsap.utils.toArray<HTMLElement>($("[data-journey]")).filter((card) => card.offsetParent).forEach((card) => {
        gsap.from(card, { clipPath: "inset(12% 8% 0% 8% round 60px)", duration: 1, ease: "expo.out", clearProps: "clipPath", scrollTrigger: { trigger: card, start: "top 88%", once: true } });
        gsap.fromTo(card.querySelector("[data-subject]"), { scale: 1 }, { scale: 1.06, ease: "none", transformOrigin: "70% 100%", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  const [first, ...later] = scenes;

  return (
    <section ref={root} id="home" aria-label="Introduction" className="relative scroll-mt-24 stage:cinema:h-[285svh] reel:h-[260svh]">
      <div className="px-3 cinema:sticky cinema:top-[76px]">
        <div data-stage-card className="relative will-change-transform">
          <div
            className="hero-card relative flex min-h-[calc(100svh-88px)] flex-col reel:h-[calc(100svh-88px)] reel:min-h-0 overflow-hidden rounded-card stage:h-[calc(100svh-88px)] stage:min-h-[540px] stage:justify-end"
            style={{ backgroundColor: first.tone }}
          >
            {/* Scenes. On small screens the photo sits below the words and fades into the wall colour. */}
            <div data-drift="room" data-photo className="relative z-0 order-2 min-h-[285px] flex-1 sm:min-h-[420px] reel:mt-1.5 reel:min-h-0 stage:absolute stage:inset-0 stage:-inset-x-2">
              <div data-scene className="hero-photo absolute inset-0 [mask-image:linear-gradient(transparent,#000_24%)] stage:[mask-image:none]">
                <SceneLayers scene={first} first />
              </div>
            </div>
            <div data-drift="room" data-frame className="absolute inset-0 z-[1] stage:-inset-x-2">
              {later.map((scene) => (
                <div key={scene.id} data-scene aria-hidden="true" className="invisible absolute inset-y-0 left-0 hidden w-full will-change-transform cinema:block">
                  <div className="relative h-full will-change-transform" style={{ backgroundColor: scene.tone }}>
                    <div data-photo className="absolute inset-x-0 overflow-hidden [mask-image:linear-gradient(transparent,#000_24%)] stage:[mask-image:none]"><SceneLayers scene={scene} /></div>
                  </div>
                </div>
              ))}
            </div>

            {/* A soft wash keeps the words clear of the photo */}
            <div className="pointer-events-none absolute inset-0 z-[2] hidden bg-[linear-gradient(90deg,#f8f3e8d9,#f8f3e899_34%,transparent_60%)] stage:block" />

            {/* The movement line: the moving edge of each scene */}
            {later.map((scene) => (
              <svg key={scene.id} data-edge fill="none" aria-hidden="true" className="pointer-events-none invisible absolute inset-y-0 left-0 z-[2] hidden h-full w-[40%] overflow-visible will-change-transform cinema:block">
                <path className="stroke-teal" strokeWidth="2.5" />
              </svg>
            ))}
            <svg data-resting viewBox="0 0 1400 800" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] hidden size-full stage:block">
              <path data-line-path pathLength="1" strokeDasharray="1" d="M-20 742C220 640 420 790 640 706S900 470 1010 560 1200 742 1420 610" className="stroke-white" strokeOpacity=".85" strokeWidth="2.5" strokeLinecap="round" />
            </svg>

            {/* Words */}
            <div data-drift="type" className="relative z-10 order-1 px-6 pt-7 reel:max-sm:pt-4 sm:px-10 sm:pt-10 stage:px-[4.2vw] stage:pb-[max(9.5svh,84px)] stage:pt-0">
              <div className="grid items-start stage:items-end">
                <div data-message className="[grid-area:1/1]">
                  <p data-fade className="enter mb-3 text-[0.75rem] reel:max-sm:mb-2 font-semibold tracking-[0.07em] text-teal sm:text-sm sm:tracking-[0.13em] stage:mb-5">PERSONALISED PHYSIOTHERAPY CARE</p>
                  <h1 data-headline className="enter text-[clamp(2.3rem,10.6vw,4.4rem)] leading-[1.03] tracking-[-0.018em] stage:text-[clamp(3rem,min(5.7vw,10.5svh),6.6rem)]">
                    {/* Fixed line breaks, so a late font can never re-wrap the headline */}
                    <span className="whitespace-nowrap">Life Is <br className="sm:hidden" />Meant to Be <br />Lived in Motion.</span>
                  </h1>
                  <p data-fade className="enter mt-4 max-w-[31em] text-[1.0625rem] leading-normal reel:max-sm:mt-2.5 reel:max-sm:text-base reel:max-sm:leading-[1.4] stage:mt-6 stage:max-w-[27em] stage:text-[clamp(1.1rem,1.35vw,1.35rem)]">
                    Helping you manage pain, restore movement and get back to doing what you love through personalised physiotherapy care.
                  </p>
                </div>
                {later.map((scene) => (
                  <div key={scene.id} data-message className="invisible hidden [grid-area:1/1] cinema:block">
                    <p className="max-w-[6.6em] font-display text-[clamp(2.6rem,12.6vw,4rem)] sm:max-w-[9em] stage:max-w-[8.4em] leading-[1.03] stage:text-[clamp(2.8rem,min(5.2vw,10svh),6rem)] tracking-[-0.018em]">{scene.line}</p>
                    <p className="mt-4 max-w-[24em] text-[1.0625rem] leading-normal stage:mt-6 stage:max-w-[27em] stage:text-[clamp(1.1rem,1.35vw,1.35rem)]">{scene.note}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3 reel:max-sm:mt-3 stage:mt-9">
                <div data-fade className="enter"><ButtonLink href={bookingHref} arrow magnetic>Book an Appointment</ButtonLink></div>
                <div data-fade className="enter max-sm:hidden"><ButtonLink href="/#services" look="plain" magnetic>Explore Our Treatments</ButtonLink></div>
              </div>
            </div>
            <p data-fade data-resting className="enter absolute bottom-[max(11svh,96px)] right-[4.2vw] z-10 hidden rounded-full bg-paper/90 px-5 py-2.5 font-display text-xl stage:block">{first.line}</p>

            <p data-resting aria-hidden="true" className="absolute bottom-11 left-6 z-10 hidden rounded-full bg-paper/90 px-4 py-2 font-display reel:block sm:left-10 sm:text-xl">{first.line}</p>

            {/* Foreground shape with the trust points. Phones that play the story show the points after it. */}
            <div className="relative z-10 order-3 bg-paper stage:absolute stage:inset-x-0 stage:bottom-0 stage:bg-transparent">
            <div data-foreground className="absolute inset-x-0 bottom-full text-paper stage:bottom-[-46px]">
              <svg viewBox="0 0 1400 110" preserveAspectRatio="none" aria-hidden="true" className="-mb-px block h-9 w-full sm:h-14 stage:mb-0 stage:h-[112px]">
                <path fill="currentColor" d="M0 62C180 18 330 8 560 26S980 64 1150 40 1330 22 1400 34V110H0Z" />
              </svg>
            </div>
            <ul data-fade className="enter relative flex justify-between gap-x-4 px-5 pb-4 pt-2 text-[0.875rem] reel:hidden font-semibold leading-tight sm:justify-start sm:gap-x-10 sm:px-10 sm:text-base stage:px-[4.2vw] stage:max-xl:gap-x-6 stage:max-xl:text-sm">
              {trust.map((point) => <li key={point}>{point}</li>)}
            </ul>
            </div>
          </div>
        </div>
      </div>
      <JourneyCards />
    </section>
  );
}
