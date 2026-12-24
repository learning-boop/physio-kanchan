/**
 * Clinic details. Only add facts the clinic has confirmed.
 * Anything left empty is not shown on the site.
 */
export const clinic = {
  name: "Physio-Kanchan",
  physiotherapist: "",
  qualifications: "",
  registration: "",
  phone: "", // with country code, e.g. "+1 604 000 0000". Also receives WhatsApp bookings
  email: "", // receives bookings when there is no phone number
  address: "",
  hours: "", // e.g. "Mon to Sat, 9am to 7pm"
  fees: { assessment: "", followUp: "", package: "" },
} as const;

export const nav = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Conditions", href: "/#conditions" },
  { label: "Contact Us", href: "/#contact" },
] as const;

export const bookingHref = "/#contact";

export type Scene = {
  id: string;
  line: string;
  note: string;
  /** Room without people, and the people on their own. Both share one frame size. */
  plate: string;
  subject: string;
  alt: string;
  /** Wall or sky colour the photo fades into on small screens */
  tone: string;
};

export const scenes: [Scene, Scene, Scene] = [
  {
    id: "understand",
    line: "Every movement matters.",
    note: "",
    plate: "/images/scene-1-plate.webp",
    subject: "/images/scene-1-subject.webp",
    alt: "A woman getting up carefully from an armchair at home in the morning",
    tone: "#ead9bf",
  },
  {
    id: "care",
    line: "Care that understands you.",
    note: "We listen, look at how you move, and plan your care with you.",
    plate: "/images/scene-2-plate.webp",
    subject: "/images/scene-2-subject.webp",
    alt: "A physiotherapist guiding the same woman through an arm exercise in a clinic",
    tone: "#ecdcc4",
  },
  {
    id: "possibility",
    line: "Move towards what matters.",
    note: "An illustrative journey. Everyone’s recovery is different.",
    plate: "/images/scene-3-plate.webp",
    subject: "/images/scene-3-subject.webp",
    alt: "The woman walking along a park path with a teenager and a small child",
    tone: "#f3ead6",
  },
];

export const trust = ["Personalised Treatment", "Evidence-Based Care", "Patient-Focused Approach"] as const;
