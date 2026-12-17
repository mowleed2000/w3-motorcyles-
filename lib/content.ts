export type IconName = "mot" | "service" | "tyre" | "brake" | "diag" | "repair" | "chain" | "book" | "drop" | "ride";

export type ServiceCard = {
  title: string;
  line: string;
  price: string;
  href: string;
  image: string;
  alt: string;
  icon: IconName;
};

const base = (file: string) => `/images/stock/${file}`;

export const SERVICE_CARDS: ServiceCard[] = [
  {
    title: "MOT testing",
    line: "Class 1 and 2. Fee paid at the workshop.",
    price: "£29.65",
    href: "/book?service=mot",
    image: base("mot.jpg"),
    alt: "A mechanic inspecting a motorcycle in a workshop",
    icon: "mot",
  },
  {
    title: "Servicing",
    line: "Priced on inspection, before any work starts.",
    price: "Quote first",
    href: "/book?service=service",
    image: base("service.jpg"),
    alt: "Hands working on a motorcycle engine",
    icon: "service",
  },
  {
    title: "Tyres",
    line: "Checked and replaced when you agree the quote.",
    price: "Quote first",
    href: "/book?service=repair",
    image: base("tyre.jpg"),
    alt: "Hands checking a motorcycle tyre",
    icon: "tyre",
  },
  {
    title: "Brakes",
    line: "Pads, discs and fluid. Quoted before fitting.",
    price: "Quote first",
    href: "/book?service=repair",
    image: base("brakes.jpg"),
    alt: "Motorcycle front brake disc and caliper",
    icon: "brake",
  },
  {
    title: "Diagnostics",
    line: "We find the fault, then tell you the cost.",
    price: "Quote first",
    href: "/book?service=repair",
    image: base("diagnostics.jpg"),
    alt: "A mechanic working on a motorcycle in a workshop",
    icon: "diag",
  },
  {
    title: "Repairs",
    line: "Engine and running repairs, agreed in advance.",
    price: "Quote first",
    href: "/book?service=repair",
    image: base("repair.jpg"),
    alt: "A mechanic repairing a motorcycle engine",
    icon: "repair",
  },
  {
    title: "Chain and sprockets",
    line: "Adjustment or replacement, priced before we start.",
    price: "Quote first",
    href: "/book?service=repair",
    image: base("chain.jpg"),
    alt: "Motorcycle chain and rear sprocket",
    icon: "chain",
  },
];

export const GALLERY = [
  { src: "/images/shopfront.webp", alt: "W3 Motorcycles shopfront on The Vale" },
  { src: base("repair.jpg"), alt: "Engine work on a motorcycle" },
  { src: base("brakes.jpg"), alt: "Motorcycle brake disc" },
  { src: base("chain.jpg"), alt: "Motorcycle chain and sprocket" },
  { src: base("service.jpg"), alt: "Servicing a motorcycle engine" },
  { src: base("mot.jpg"), alt: "Workshop inspection" },
];

export type Post = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  paragraphs: string[];
};

export const POSTS: Post[] = [
  {
    slug: "what-happens-at-a-motorcycle-mot",
    title: "What happens at a motorcycle MOT",
    summary: "The checks a tester makes, and what the fee covers.",
    image: base("mot.jpg"),
    alt: "A mechanic inspecting a motorcycle",
    paragraphs: [
      "A motorcycle MOT is a safety inspection, not a service. In the UK the first test is due three years after registration, then every year.",
      "The tester checks lights, horn, brakes, tyres, steering, suspension, the chain, the frame, the exhaust and the number plate against the official manual.",
      "The maximum fee for a standard motorcycle is £29.65. VAT is not charged on the test fee. Repairs, if any are needed, are quoted separately.",
      "Allow about 45 minutes if you are waiting. Ride the bike in only if it is insured and legal for the road.",
    ],
  },
  {
    slug: "how-often-to-service-a-motorbike",
    title: "How often should you service your motorbike",
    summary: "Follow the schedule for your bike, not a guess.",
    image: base("service.jpg"),
    alt: "Hands servicing a motorcycle engine",
    paragraphs: [
      "Service intervals are set by the manufacturer. Many road bikes are due every few thousand miles, or once a year if they are used less.",
      "A shorter service usually covers oil, filters and a check of brakes, chain and tyres. A larger service goes further into what that model is due.",
      "Skipping it does not always show up straight away. It does show up in worn brakes, a dry chain and an engine that is harder to start.",
      "Ask the workshop to price the work before it starts. The cost depends on the motorcycle.",
    ],
  },
  {
    slug: "winter-motorcycle-care",
    title: "Winter motorcycle care checklist",
    summary: "A short list before the cold and the wet set in.",
    image: base("diagnostics.jpg"),
    alt: "A motorcycle in a workshop",
    paragraphs: [
      "Check tyre tread and pressures. Cold roads and standing water need the tread you still have, not the tread you remember.",
      "Clean and lubricate the chain. Winter grit wears a dry chain quickly.",
      "Look at the battery. Short trips and cold mornings are when a weak battery fails.",
      "If the bike will stand for weeks, a cover and a trickle charger are worth more than a full tank left to go stale. Book a service before you put it away if it is due.",
    ],
  },
  {
    slug: "signs-your-brakes-need-attention",
    title: "Signs your brakes need attention",
    summary: "Noise, travel and pulling are worth a look now.",
    image: base("brakes.jpg"),
    alt: "A motorcycle brake disc and caliper",
    paragraphs: [
      "A lever or pedal that travels further than it used to, or feels soft, needs checking before the next ride.",
      "Squeal can be dust or a worn pad. Grinding usually means the pad is down to metal. Stop using the bike and have it inspected.",
      "If the bike pulls to one side under braking, a caliper may be sticking. That is a workshop job, not a roadside adjustment.",
      "Brake work is priced after inspection. Do not guess pad thickness from the outside of the caliper.",
    ],
  },
  {
    slug: "chain-maintenance-basics",
    title: "Chain maintenance basics",
    summary: "Clean, lube, and know when it is finished.",
    image: base("chain.jpg"),
    alt: "A motorcycle drive chain and sprocket",
    paragraphs: [
      "A road chain needs cleaning and lubricant more often in the wet. A dry, rusty chain wears the sprockets with it.",
      "Check slack with the bike on its stand, at the tightest point, against the figure in the handbook. Too tight wears the gearbox seal. Too loose can jump.",
      "Replace the chain and both sprockets together when the chain is kinked, the rollers are worn, or the sprocket teeth are hooked.",
      "Adjustment and replacement are workshop jobs if you are not sure of the tension. The price is agreed before the work.",
    ],
  },
  {
    slug: "preparing-your-bike-for-the-mot",
    title: "Preparing your bike for the MOT",
    summary: "Six checks that avoid a wasted trip.",
    image: base("repair.jpg"),
    alt: "A mechanic working on a motorcycle engine",
    paragraphs: [
      "Lights, indicators, brake light and horn. A blown bulb is a common fail and a five-minute fix at home.",
      "Tyres: tread, cracks and the right pressures. The tester will not ignore a tyre that is down to the markers.",
      "Chain: not hanging slack, not seized. Brakes: the lever should feel firm.",
      "Number plate readable, mirrors secure, no oil leaks onto the tyre or brake. Bring the key. The old certificate helps, but the test can be done without it.",
    ],
  },
];
