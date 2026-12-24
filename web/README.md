# Physio-Kanchan website

Next.js, React, TypeScript, Tailwind CSS, GSAP (ScrollTrigger, SplitText) and Lenis.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things are

| What | File |
|---|---|
| Clinic name, phone, email, address, hours | `lib/site.ts` |
| Menu, hero scene lines, trust points | `lib/site.ts` |
| Condition cards and their pages | `lib/conditions.ts` |
| Hero layout and scroll story | `components/hero/Hero.tsx` |
| The photo layers of one scene | `components/hero/SceneLayers.tsx` |
| Hero scenes as cards, where the story does not play | `components/hero/JourneyCards.tsx` |
| Colours, fonts, buttons, breakpoints | `app/globals.css` |

Empty clinic details are not shown. Bookings go to WhatsApp when `phone` is set, or to email when only `email` is set. Until then the form says that nothing was sent.

## Replacing the hero photos

Each scene uses two files in `public/images`:

- `scene-N-plate.webp`: the place, with nobody in it
- `scene-N-subject.webp`: the people only, on a transparent background

Rules that keep the depth effect working:

1. Both files need the same size and framing. Use 2240 x 1260 px (16:9).
2. Keep the people in the right half and the left half plain and light. The words go there.
3. Leave some space above the heads.
4. Save as WebP at about 80 quality, ideally under 150 KB each.

Only have one ordinary photo? Save it as the plate and use a fully transparent image as the subject. It still works, with less depth.

Then update `alt` and `tone` (the wall or sky colour) for the scene in `lib/site.ts`. Replace `og.jpg` (1200 x 630) too; it is the preview image for shared links.

To use video, put a muted, looping `<video>` with a `poster` in place of the plate in `SceneLayers.tsx`, and keep the still image for reduced motion.

## Motion

- The scroll story runs on desktops and on upright phones and tablets. Short phones and phones held sideways get the three scenes as cards. Scrolling is never locked.
- With "reduce motion" switched on, or without JavaScript, everything is shown as still content.
- The breakpoint is defined twice and must match: the `stage`, `reel` and `cinema` variants in `app/globals.css`, and `STAGE` and `REEL` in `lib/gsap.ts`.

## Before launch

The current photos are AI-generated and illustrative. The words follow the BC physical therapists' advertising standard (accurate, no guarantees), so check new claims against it. Have the physiotherapist approve all text.
