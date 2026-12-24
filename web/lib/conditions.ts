export type Condition = {
  slug: string;
  name: string;
  short: string;
  image: string;
  alt: string;
  focus: string;
  intro: string;
  looksLike: string[];
  care: string[];
};

export const conditions: Condition[] = [
  {
    slug: "back-pain", name: "Back Pain", short: "Stiffness, aches or pain that travels down the leg.",
    image: "/images/back.webp", alt: "A physiotherapist treating a patient’s lower back", focus: "70% 45%",
    intro: "Back pain can come on suddenly or build up over years. An assessment helps us understand what may be contributing to it and which activities matter most to you.",
    looksLike: ["Stiffness when you get up or sit for long", "Pain when bending, lifting or turning", "Pain, tingling or numbness that travels down the leg"],
    care: ["Movement, strength and nerve checks", "Hands-on treatment chosen to suit your symptoms", "Exercises for your back and hips, progressed as you are ready"],
  },
  {
    slug: "neck-pain", name: "Neck Pain", short: "Tight, sore or hard to turn, often after desk work.",
    image: "/images/neck.webp", alt: "A physiotherapist checking a seated man’s neck and shoulder position", focus: "55% 40%",
    intro: "Neck pain is often linked to how we sit, sleep and work, and it can also follow an injury such as a car crash. We look at your neck, upper back and shoulders together.",
    looksLike: ["Trouble turning your head", "Aching across the tops of the shoulders", "Headaches that come with neck stiffness"],
    care: ["Neck, upper back and shoulder assessment", "Hands-on treatment and gentle movement", "Workstation and sleep position advice"],
  },
  {
    slug: "shoulder-pain", name: "Shoulder Pain", short: "Reaching, lifting or sleeping on it has become difficult.",
    image: "/images/shoulder.webp", alt: "A physiotherapist’s hands supporting a patient’s arm", focus: "60% 45%",
    intro: "The shoulder moves more freely than any other joint, so many different structures can be involved when it hurts. We test each movement to guide the plan.",
    looksLike: ["Pain when reaching up or behind you", "Weakness when lifting or carrying", "Discomfort lying on that side"],
    care: ["Range, strength and control testing", "Hands-on treatment where it is suitable", "A graded strengthening plan"],
  },
  {
    slug: "knee-pain", name: "Knee Pain", short: "Stairs, squats or getting out of a chair hurt.",
    image: "/images/knee.webp", alt: "A physiotherapist examining a patient’s knee", focus: "42% 55%",
    intro: "Knee pain can follow an injury, a change in activity or arthritis. We look at the knee along with the hip and ankle, because they work together.",
    looksLike: ["Pain on stairs or when squatting", "Swelling or stiffness after activity", "A feeling that the knee may give way"],
    care: ["Knee, hip and ankle assessment", "Strength and balance exercises", "Advice on pacing walking, stairs and sport"],
  },
  {
    slug: "sports-injuries", name: "Sports Injuries", short: "Sprains, strains and overuse injuries.",
    image: "/images/sport.webp", alt: "An athlete balancing on one leg beside a physiotherapist", focus: "50% 45%",
    intro: "Rehabilitation after a sports injury is planned around your injury, your sport and your goals, with agreed steps for returning to training.",
    looksLike: ["Ankle or wrist sprains", "Pulled or strained muscles", "Tendon pain that returns with training"],
    care: ["Assessment of the injury and your training load", "Sport-specific strength and control work", "Step-by-step return to training"],
  },
  {
    slug: "movement-and-mobility", name: "Movement and Mobility Problems", short: "Walking, balance or recovery after surgery.",
    image: "/images/mobility.webp", alt: "A man walking between parallel bars beside a physiotherapist", focus: "48% 45%",
    intro: "Surgery, illness, a crash or time spent less active can all affect how you move. We work on the everyday movements that matter to you, at a pace that suits you.",
    looksLike: ["Feeling unsteady when walking or turning", "Stiffness or weakness after surgery", "Avoiding activities you used to manage"],
    care: ["Walking, balance and strength assessment", "Guided practice of everyday movements", "Rehabilitation alongside your surgeon’s advice"],
  },
];
