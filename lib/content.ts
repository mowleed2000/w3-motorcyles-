export type IconName = "mot" | "service" | "tyre" | "brake" | "diag" | "repair" | "chain" | "book" | "drop" | "ride";

export type ServiceCard = {
  title: string;
  line: string;
  price: string;
  href: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  icon: IconName;
  included: string[];
};

const stock = (file: string) => `/images/stock/${file}`;
const shop = (file: string) => `/images/shop/${file}`;

export const SERVICE_CARDS: ServiceCard[] = [
  {
    title: "MOT testing",
    line: "Class 1 and 2. Fee paid at the workshop.",
    price: "£29.65",
    href: "/book?service=mot",
    image: shop("triumph-765.webp"),
    alt: "A Triumph motorcycle in the workshop",
    width: 1200,
    height: 1100,
    icon: "mot",
    included: ["Class 1 and Class 2 tests", "Fee paid at the workshop", "Allow about 45 minutes if you wait"],
  },
  {
    title: "Servicing",
    line: "Priced on inspection, before any work starts.",
    price: "Quote first",
    href: "/book?service=service",
    image: shop("triumph-scrambler.webp"),
    alt: "A Triumph Scrambler in the showroom",
    width: 900,
    height: 675,
    icon: "service",
    included: ["Interim or major service", "Oil, filters and a safety check", "Quote agreed before work starts"],
  },
  {
    title: "Tyres",
    line: "Checked and replaced when you agree the quote.",
    price: "Quote first",
    href: "/book?service=repair",
    image: stock("tyre.webp"),
    alt: "Motorcycle rear wheel and tyre",
    width: 900,
    height: 600,
    icon: "tyre",
    included: ["Tread, damage and pressures", "Replacement when you agree", "Priced before fitting"],
  },
  {
    title: "Brakes",
    line: "Pads, discs and fluid. Quoted before fitting.",
    price: "Quote first",
    href: "/book?service=repair",
    image: stock("brakes.webp"),
    alt: "Motorcycle front brake disc and caliper",
    width: 800,
    height: 1202,
    icon: "brake",
    included: ["Pads, discs and fluid", "Lever and pedal feel", "Quoted before fitting"],
  },
  {
    title: "Diagnostics",
    line: "We find the fault, then tell you the cost.",
    price: "Quote first",
    href: "/book?service=repair",
    image: stock("diagnostics.webp"),
    alt: "Motorcycle speedometer",
    width: 800,
    height: 1200,
    icon: "diag",
    included: ["Fault finding on the bike", "Cause explained before repair", "No work until you agree"],
  },
  {
    title: "Repairs",
    line: "Engine and running repairs, agreed in advance.",
    price: "Quote first",
    href: "/book?service=repair",
    image: stock("repair.webp"),
    alt: "Close-up of a motorcycle engine",
    width: 800,
    height: 1200,
    icon: "repair",
    included: ["Engine and running repairs", "Scope agreed in advance", "Collect when the work is done"],
  },
  {
    title: "Chain and sprockets",
    line: "Adjustment or replacement, priced before we start.",
    price: "Quote first",
    href: "/book?service=repair",
    image: stock("chain.webp"),
    alt: "Motorcycle chain and rear sprocket",
    width: 900,
    height: 602,
    icon: "chain",
    included: ["Slack and wear checked", "Adjustment or replacement", "Price agreed before we start"],
  },
  {
    title: "Sidecar MOT",
    line: "Motorcycle MOT with a sidecar.",
    price: "£37.80",
    href: "/book?service=mot",
    image: shop("vespa-sidecar-card.webp"),
    alt: "A scooter with a sidecar outside the shop",
    width: 900,
    height: 840,
    icon: "mot",
    included: ["Motorcycle and sidecar tested together", "Fee paid at the workshop", "Book the same way as a standard MOT"],
  },
];

export const GALLERY = [
  { src: shop("yamaha-r1.webp"), alt: "A Yamaha R1 outside the shop", width: 1200, height: 900 },
  { src: shop("indian-scout.webp"), alt: "An Indian Scout outside the shop", width: 1200, height: 900 },
  { src: shop("yamaha-r6.webp"), alt: "A Yamaha R6 outside the shop", width: 900, height: 675 },
  { src: shop("triumph-scrambler.webp"), alt: "A Triumph Scrambler in the showroom", width: 900, height: 675 },
  { src: shop("honda-shadow.webp"), alt: "A Honda Shadow in the showroom", width: 900, height: 675 },
  { src: shop("vulcan.webp"), alt: "A Kawasaki Vulcan outside the shop", width: 900, height: 675 },
];

export const MOT_CHECKS = [
  { title: "Lights and indicators", line: "Headlamp, tail lamp, brake light and indicators." },
  { title: "Brakes", line: "Lever, pedal, pads, discs and brake fluid." },
  { title: "Tyres and wheels", line: "Tread, damage, pressures and wheel condition." },
  { title: "Steering and suspension", line: "Head bearings, forks, shocks and free movement." },
  { title: "Chain and sprockets", line: "Wear, tension and sprocket condition." },
  { title: "Exhaust and noise", line: "Secure exhaust and excessive noise." },
  { title: "Frame and footrests", line: "Frame, footrests and the side stand." },
  { title: "Horn and mirrors", line: "Horn operation and secure mirrors." },
];

export const FAQS = [
  { q: "How much is a motorcycle MOT?", a: "£29.65 for a standard motorcycle, paid at the workshop. VAT is not charged on the test fee. A motorcycle MOT with a sidecar is £37.80." },
  { q: "How long does it take?", a: "Allow about 45 minutes if you are waiting. There is a coffee bar in the shop while the test or service is completed." },
  { q: "How are repairs priced?", a: "On inspection. We confirm the cost before any work begins." },
  { q: "Where do I leave the bike?", a: "Service and parking are at the rear of 12–14 The Vale, Acton." },
];

export type PostSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Post = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  takeaways: string[];
  sections: PostSection[];
  related: string[];
};

export const POSTS: Post[] = [
  {
    slug: "what-happens-at-a-motorcycle-mot",
    title: "What happens at a motorcycle MOT",
    summary: "The checks a tester makes, and what the fee covers.",
    description: "What a UK motorcycle MOT covers, how long to allow, and the £29.65 test fee at W3 Motorcycles in Acton.",
    image: shop("flame-chopper.webp"),
    alt: "A custom motorcycle inside the shop",
    width: 900,
    height: 675,
    takeaways: [
      "An MOT is a safety inspection, not a service.",
      "The first test is due three years after registration, then every year.",
      "The standard fee is £29.65. A sidecar MOT is £37.80.",
      "Allow about 45 minutes if you wait at the workshop.",
    ],
    sections: [
      {
        heading: "What the test is for",
        paragraphs: [
          "A motorcycle MOT checks that the bike meets the minimum safety standard for the road. It does not replace a service. Oil, filters and worn parts that are still within the MOT limits can pass the test and still need attention.",
          "In the UK the first MOT is due three years after the motorcycle is registered. After that it is due every year. Riding without a valid MOT can affect insurance, so check the date before a long trip.",
        ],
      },
      {
        heading: "What the tester looks at",
        paragraphs: [
          "The tester follows the official motorcycle MOT manual. The inspection covers the items that keep the bike controllable, visible and legal on the road.",
        ],
        bullets: [
          "Lights, indicators, brake light and horn",
          "Brakes, including lever or pedal travel and the condition of pads and discs",
          "Tyres, wheels, steering and suspension",
          "Chain and sprockets, frame, footrests and stand",
          "Exhaust security, mirrors and the number plate",
        ],
      },
      {
        heading: "The fee and the result",
        paragraphs: [
          "The maximum fee for a standard motorcycle MOT is £29.65. VAT is not charged on the test fee. A motorcycle with a sidecar is £37.80. The fee is paid at the workshop.",
          "If the bike passes, you receive a pass certificate. If it fails, the tester records the reasons. Any repair is a separate job. At W3 Motorcycles the repair is quoted before work starts, and nothing extra is done until you agree.",
        ],
      },
      {
        heading: "On the day",
        paragraphs: [
          "Allow about 45 minutes if you are waiting. Ride the bike in only if it is insured and otherwise legal for the road. Bring the key. The previous certificate helps, but the test can be done without it.",
          "Service and parking are at the rear of 12–14 The Vale. If you wait, there is a coffee bar inside the shop.",
        ],
      },
    ],
    related: ["preparing-your-bike-for-the-mot", "signs-your-brakes-need-attention", "chain-maintenance-basics"],
  },
  {
    slug: "how-often-to-service-a-motorbike",
    title: "How often should you service your motorbike",
    summary: "Follow the schedule for your bike, not a guess.",
    description: "How to use the manufacturer service schedule, what a shorter service usually covers, and why a quote should come before the work.",
    image: shop("honda-shadow.webp"),
    alt: "A Honda Shadow in the showroom",
    width: 900,
    height: 675,
    takeaways: [
      "Use the service schedule in the handbook for your model.",
      "Many road bikes are due by mileage or once a year, whichever comes first.",
      "A service is separate from the MOT.",
      "Ask for the price before any work starts.",
    ],
    sections: [
      {
        heading: "Start with the handbook",
        paragraphs: [
          "Service intervals are set by the manufacturer. The handbook, or the service record, gives the mileage and the time limit. Many road bikes are due every few thousand miles, or once a year if they cover fewer miles. Use whichever limit comes first.",
          "A bike that is used only in summer still needs the annual items. Oil ages, brake fluid absorbs moisture, and a battery left standing can fail even when the mileage is low.",
        ],
      },
      {
        heading: "What a service usually covers",
        paragraphs: [
          "A shorter service usually covers oil, the oil filter where the model has one, and a check of brakes, chain, tyres, lights and controls. A larger service goes further into the items that model is due at that mileage, which can include valve clearances, spark plugs, air filter and brake fluid.",
          "The exact list depends on the motorcycle. Ask the workshop to confirm what is included before the work starts.",
        ],
        bullets: [
          "Engine oil and filter, where fitted",
          "Brakes, chain, tyres and lights",
          "Controls, cables and fluid levels",
          "Further items listed for that mileage",
        ],
      },
      {
        heading: "What happens if it is left",
        paragraphs: [
          "Skipping a service does not always show up on the next ride. It does show up later as a dry chain, brakes that need more lever travel, or an engine that is harder to start. Old oil also carries less protection when the bike is used in traffic and then left standing.",
          "An MOT can still be passed if those items remain inside the legal limits. Passing the test does not mean the service is up to date.",
        ],
      },
      {
        heading: "Price before the work",
        paragraphs: [
          "Servicing at W3 Motorcycles is priced on inspection. The cost depends on the motorcycle and on what the inspection finds. We confirm the price before any work begins.",
          "If the bike is also due an MOT, say so when you book. The test fee is separate: £29.65 for a standard motorcycle, paid at the workshop.",
        ],
      },
    ],
    related: ["winter-motorcycle-care", "chain-maintenance-basics", "what-happens-at-a-motorcycle-mot"],
  },
  {
    slug: "winter-motorcycle-care",
    title: "Winter motorcycle care checklist",
    summary: "A short list before the cold and the wet set in.",
    description: "Winter checks for a motorcycle: tyres, chain, battery, and what to do if the bike will stand for several weeks.",
    image: shop("rickman.webp"),
    alt: "A green Rickman motorcycle in the showroom",
    width: 900,
    height: 675,
    takeaways: [
      "Check tread and pressures before riding in the cold and wet.",
      "Clean and lubricate the chain more often in winter.",
      "A weak battery shows up on cold mornings and short trips.",
      "If the bike will stand, use a cover and a suitable charger.",
    ],
    sections: [
      {
        heading: "Tyres in the cold and wet",
        paragraphs: [
          "Check tread depth, cuts and pressures when the tyres are cold. Cold roads and standing water need the tread that is actually left, not the tread the bike had in summer. Pressures drop as the temperature falls, so check them more often.",
          "A tyre down to the wear markers, or with a cracked sidewall, should be replaced before further riding. The MOT tester will not ignore it either.",
        ],
      },
      {
        heading: "Chain, battery and lights",
        paragraphs: [
          "Winter grit wears a dry chain quickly. Clean the chain, set the slack to the figure in the handbook, and lubricate it. Wipe off excess lubricant so it does not throw onto the tyre.",
          "Short trips and cold mornings are when a weak battery fails. If the starter turns slowly, have the battery checked before it leaves you unable to start the bike.",
          "Make sure the lights, indicators and brake light work. Dark afternoons and spray from other traffic make a failed bulb more serious than it is in summer.",
        ],
        bullets: [
          "Tyre tread, damage and cold pressures",
          "Chain slack, rust and lubrication",
          "Battery and charging",
          "Lights, indicators and brake light",
        ],
      },
      {
        heading: "If the bike will stand",
        paragraphs: [
          "If the motorcycle will not be used for several weeks, a cover and a trickle charger suited to the battery are more useful than leaving a full tank to go stale. Store it where it will stay dry, and keep the tyres off a wet floor if you can.",
          "Book a service before you put the bike away if the service is due. Starting the season with overdue oil and a dry chain is harder on the bike than doing the work beforehand.",
        ],
      },
      {
        heading: "When to book a check",
        paragraphs: [
          "If the brakes feel soft, the chain is tight or slack, or the bike pulls under braking, book a workshop check rather than waiting for the MOT date. Repairs are priced after inspection, and the cost is agreed before work starts.",
        ],
      },
    ],
    related: ["chain-maintenance-basics", "how-often-to-service-a-motorbike", "signs-your-brakes-need-attention"],
  },
  {
    slug: "signs-your-brakes-need-attention",
    title: "Signs your brakes need attention",
    summary: "Noise, travel and pulling are worth a look now.",
    description: "Signs that motorcycle brakes need checking: extra lever travel, noise, pulling, and when to stop riding and book an inspection.",
    image: stock("brakes.webp"),
    alt: "A motorcycle brake disc and caliper",
    width: 800,
    height: 1202,
    takeaways: [
      "A lever or pedal that travels further than usual needs checking.",
      "Grinding usually means the pad is down to metal. Stop riding.",
      "Pulling to one side under braking can mean a sticking caliper.",
      "Brake work is priced after inspection.",
    ],
    sections: [
      {
        heading: "Changes you can feel",
        paragraphs: [
          "Brakes rarely fail without a warning. A lever or pedal that travels further than it used to, or that feels soft or spongy, needs checking before the next ride. The change can come from worn pads, air in the fluid, or a leak.",
          "Compare the feel with how the bike braked a few weeks ago. A gradual change is easy to get used to, and that is why it is worth treating as a fault rather than a new normal.",
        ],
      },
      {
        heading: "Noise and pulling",
        paragraphs: [
          "A light squeal can be dust or a glazed pad. Grinding usually means the pad material is gone and metal is touching the disc. Stop using the bike and have it inspected. Continuing to ride can damage the disc and reduce braking.",
          "If the motorcycle pulls to one side under braking, a caliper may be sticking or one side may not be releasing. That is a workshop job, not a roadside adjustment.",
        ],
        bullets: [
          "Longer lever or pedal travel",
          "A soft or spongy feel",
          "Squeal that has become a grind",
          "The bike pulling under braking",
          "Fluid level lower than usual, or a leak",
        ],
      },
      {
        heading: "What not to guess",
        paragraphs: [
          "Do not judge pad thickness only from the outside of the caliper. Some pads look acceptable from one angle and are worn on the inner face. Brake fluid also needs to be at the right level and in good condition. Dark fluid and a soft lever are reasons to book a check.",
          "The MOT includes the brakes, but a problem that affects stopping should be dealt with before the test date.",
        ],
      },
      {
        heading: "Booking the work",
        paragraphs: [
          "Brake work at W3 Motorcycles is priced after inspection. Pads, discs and fluid are quoted before fitting. If the bike cannot be ridden safely, call 07747 987017 before bringing it in.",
        ],
      },
    ],
    related: ["preparing-your-bike-for-the-mot", "what-happens-at-a-motorcycle-mot", "winter-motorcycle-care"],
  },
  {
    slug: "chain-maintenance-basics",
    title: "Chain maintenance basics",
    summary: "Clean, lube, and know when it is finished.",
    description: "How to clean, lubricate and check motorcycle chain slack, and when the chain and sprockets should be replaced together.",
    image: stock("chain.webp"),
    alt: "A motorcycle drive chain and sprocket",
    width: 900,
    height: 602,
    takeaways: [
      "Clean and lubricate the chain more often in wet weather.",
      "Check slack at the tightest point, against the handbook figure.",
      "Replace the chain and both sprockets together when they are worn.",
      "Adjustment is priced before the work starts.",
    ],
    sections: [
      {
        heading: "Why the chain needs regular care",
        paragraphs: [
          "A road chain runs exposed to rain, grit and road dirt. A dry or rusty chain wears faster and wears the sprockets with it. In wet weather, cleaning and lubrication need to be more frequent than in a dry spell.",
          "After lubricating, wipe off the excess. Oil thrown onto the rear tyre reduces grip.",
        ],
      },
      {
        heading: "Checking the slack",
        paragraphs: [
          "Check slack with the motorcycle on its stand, at the tightest point of the chain, and compare it with the figure in the handbook. Too tight loads the gearbox output seal and the suspension. Too loose can let the chain jump or slap the swingarm.",
          "If the slack changes a lot as you turn the wheel, the chain is worn unevenly. That is a reason to replace it rather than keep adjusting it.",
        ],
        bullets: [
          "Bike on the stand, in neutral",
          "Measure at the tightest point",
          "Use the handbook figure for that model",
          "Look for tight spots as the wheel turns",
        ],
      },
      {
        heading: "When replacement is due",
        paragraphs: [
          "Replace the chain and both sprockets together when the chain is kinked, the rollers are worn, or the sprocket teeth are hooked. Fitting a new chain on worn sprockets wears the new chain quickly.",
          "A worn chain is also an MOT item. If the chain is hanging slack, seized, or badly worn, have it dealt with before the test.",
        ],
      },
      {
        heading: "Workshop adjustment",
        paragraphs: [
          "Adjustment and replacement are workshop jobs if you are not sure of the tension or the wheel alignment. At W3 Motorcycles the price is agreed before the work starts. Call 07747 987017 or book a repair slot if the chain needs attention.",
        ],
      },
    ],
    related: ["winter-motorcycle-care", "preparing-your-bike-for-the-mot", "how-often-to-service-a-motorbike"],
  },
  {
    slug: "preparing-your-bike-for-the-mot",
    title: "Preparing your bike for the MOT",
    summary: "Six checks that avoid a wasted trip.",
    description: "Simple checks before a motorcycle MOT: lights, tyres, chain, brakes, number plate and fluids, so a small fault does not waste the trip.",
    image: shop("vulcan.webp"),
    alt: "A Kawasaki Vulcan outside the shop",
    width: 900,
    height: 675,
    takeaways: [
      "Check every light, the indicators and the horn.",
      "Tyres need legal tread, no serious damage, and the right pressures.",
      "The chain should be lubricated and neither slack nor tight.",
      "The number plate must be readable and the mirrors secure.",
    ],
    sections: [
      {
        heading: "Lights, horn and controls",
        paragraphs: [
          "Walk round the bike with the ignition on. Check the headlamp on both beams, the tail lamp, the brake light from the lever and the pedal, and every indicator. A blown bulb is a common fail and is often a short job at home.",
          "The horn must work. Throttle, clutch and brake levers should return cleanly. A sticking control is worth fixing before the test.",
        ],
      },
      {
        heading: "Tyres, chain and brakes",
        paragraphs: [
          "Look at both tyres for tread, cracks and cuts, and set the pressures when the tyres are cold. The tester will not ignore a tyre that is down to the markers.",
          "The chain should not be hanging slack or seized. Lubricate it and check the slack against the handbook. The brake lever and pedal should feel firm, and the bike should not pull to one side when you brake gently in a safe place.",
        ],
        bullets: [
          "Lights, indicators, brake light and horn",
          "Tyre tread, damage and pressures",
          "Chain slack and lubrication",
          "Firm brakes that do not pull",
        ],
      },
      {
        heading: "Plate, mirrors and leaks",
        paragraphs: [
          "The number plate must be readable, secure and the correct size. Mirrors should be secure and give a view behind. Look under the bike for oil or brake fluid on the tyre or the brake disc. A leak onto either is a fail and a safety problem.",
          "Bring the key. The old certificate helps the workshop, but the test can be done without it. Ride the bike in only if it is insured and legal for the road.",
        ],
      },
      {
        heading: "Booking the test",
        paragraphs: [
          "The standard motorcycle MOT fee is £29.65, paid at the workshop. A motorcycle with a sidecar is £37.80. Allow about 45 minutes if you wait. Service and parking are at the rear of 12–14 The Vale, Acton. Call 07747 987017 if you need to check a fault before you travel.",
        ],
      },
    ],
    related: ["what-happens-at-a-motorcycle-mot", "signs-your-brakes-need-attention", "chain-maintenance-basics"],
  },
];

export function postBySlug(slug: string) {
  return POSTS.find((post) => post.slug === slug);
}
