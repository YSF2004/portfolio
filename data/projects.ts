export type CaseSection = { title: string; text: string; placeholder?: boolean };

export type CaseStudy = {
  context: CaseSection[];
  research: CaseSection[];
  architecture: string[];
  decisions: CaseSection[];
  outcome: CaseSection[];
};

export type Project = {
  slug: string; name: string; tone: "caffeine" | "moqef" | "kelus" | "mimi"; summary: string; category: string;
  notes: { label: string; text: string }[]; image: string; width: number; height: number;
  demoUrl: string | null; repoUrl: string | null; featured: boolean; caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "mimi", name: "Mimi", tone: "mimi", featured: true, category: "Product design · iOS app",
    summary: "A native iPhone app that picks one dinner a day under $5 a serving, makes the grocery list by aisle, and shows where every price comes from.",
    notes: [
      { label: "My role", text: "Independent product design and iOS development, from brand and Figma prototype to a native SwiftUI build." },
      { label: "Focus", text: "Remove the nightly “what’s for dinner?” decision for budget-minded home cooks, without hiding what a meal really costs." },
      { label: "Build", text: "SwiftUI app for iOS 18 with 80 meals, cook mode, Home and Lock Screen widgets, a shopping Live Activity, and Siri shortcuts. Not on the App Store yet." },
    ],
    image: "/projects/mimi-phones.webp", width: 1920, height: 1280, demoUrl: null, repoUrl: null,
    caseStudy: {
      context: [
        { title: "Human friction", text: "Deciding what to cook is a small daily decision that people put off until the easiest choice is takeout. Recipe apps make it harder: they offer hundreds of options and rarely say what dinner will cost at the store." },
        { title: "Design constraint", text: "Every pick has to keep one promise: under $5 a serving at estimated prices, with at least 20g of protein. The numbers must be honest, everything stays on the phone, and the app must work one-handed in a kitchen or a store aisle." },
      ],
      research: [
        { title: "Design hypothesis", text: "People cook more often when the decision is made for them and the cost is visible up front, so one confident pick beats a feed of choices." },
        { title: "Price evidence", text: "Prices come from three labelled sources: U.S. city averages from the Bureau of Labor Statistics, medians of real shelf prices logged in Open Prices, and sample prices where data is thin. Automated tests fail if the data gets more than four months old." },
        { title: "Next step: research", text: "Mimi has no users yet. The next step is a one-week diary study with budget-minded home cooks: do they cook the pick, does the list match the store, and is the price label trusted?" },
      ],
      architecture: ["Mimi picks today’s dinner within the price and protein promise", "One tap makes the grocery list, sorted by aisle", "The shop continues on the Lock Screen as a Live Activity", "Cook mode walks through one step at a time", "Picks learn from what the person chooses and skips, on the device"],
      decisions: [
        { title: "One pick instead of a feed", text: "Today’s pick fills the screen with one dish, its cost and its protein. Swiping shows another, and Browse holds all 80 meals for people who want to choose. The trade-off is less choice up front in exchange for a faster decision." },
        { title: "Show the math, honestly", text: "Every price carries a small source and date label, and sample prices are never presented as live. This adds visual noise, so the label is kept to one quiet line under the price." },
        { title: "Designed for busy hands", text: "One main action per screen in tomato red, large tap targets, cook-mode timers, and a Lock Screen shopping list with a “Got it” button, so the phone rarely needs unlocking mid-task." },
      ],
      outcome: [
        { title: "Working outcome", text: "A native iPhone app with widgets, a Live Activity, Siri shortcuts, Dynamic Type, VoiceOver and Dark Mode, verified with UI tests and an accessibility audit. It runs on the simulator and on a personal device." },
        { title: "Next iteration", text: "Ship to TestFlight, run the diary study, and decide whether to expand beyond U.S. prices. Accuracy of the store estimate is the first number to measure." },
      ],
    },
  },
  {
    slug: "kelus", name: "Kelus", tone: "kelus", featured: true, category: "Product design · Learning tools",
    summary: "A study companion that turns personal notes into short active-recall sessions and an adaptive study loop.",
    notes: [
      { label: "My role", text: "Independent product design and development." },
      { label: "Focus", text: "Move learners from rereading notes toward an intentional recall habit." },
      { label: "Build", text: "A working web product with note-based recall sessions, a study-plan concept, and responsive interfaces." },
    ],
    image: "/projects/kelus-site.jpg", width: 1920, height: 1314, demoUrl: "https://kelus.me", repoUrl: "https://github.com/YSF2004/kelus",
    caseStudy: {
      context: [
        { title: "Human friction", text: "Study notes are often created with care, then revisited as static documents. The difficult moment is not storing knowledge—it is deciding what to practise next and returning to it consistently." },
        { title: "Design constraint", text: "The product needed to make an unfamiliar study method feel small, clear, and immediately actionable within an independent working build." },
      ],
      research: [
        { title: "Design hypothesis", text: "A learner is more likely to begin when the next task is singular and visible, rather than hidden behind a library of material." },
        { title: "Next step: research", text: "Run short usability sessions with five to eight students using their own notes, then follow a small group for two weeks to see who returns for a second recall session and why." },
        { title: "What to validate", text: "Whether people understand the note-to-recall transition, return for a second session, and trust an adaptive suggestion over their own manual planning." },
      ],
      architecture: ["Capture or bring in notes", "Turn notes into recall prompts", "Complete a focused recall session", "Reflect progress into the next study suggestion"],
      decisions: [
        { title: "One current action over a dense dashboard", text: "The interface prioritises the next question and next study move so the product does not become another place to organise work without doing it." },
        { title: "Local-first framing over heavy account setup", text: "The concept keeps early use lightweight. The trade-off is that richer cross-device history and collaboration would need a deliberate privacy and sync model later." },
        { title: "Progress as guidance, not pressure", text: "The study plan is designed as a suggestion loop. It avoids implying that a learner’s progress can be perfectly measured from a small amount of activity." },
      ],
      outcome: [
        { title: "Working outcome", text: "A deployed product concept that connects note capture, active recall, and planning in one understandable loop." },
        { title: "Next iteration", text: "Test with students, compare session completion and return rates, then refine how notes become recall prompts and how the study plan picks the next session." },
      ],
    },
  },
  {
    slug: "digi-moqef", name: "Digi Moqef", tone: "moqef", featured: true, category: "Service design · Home services",
    summary: "A home-services concept that clarifies the path from a household problem to a trusted booking.",
    notes: [
      { label: "My role", text: "Portfolio concept, interface design, and front-end build." },
      { label: "Focus", text: "Translate a fragmented service moment into a clear customer journey and service ecosystem." },
      { label: "Build", text: "A deployed responsive concept for browsing services and moving toward booking." },
    ],
    image: "/projects/digimoqef-hero.jpg", width: 1920, height: 1307, demoUrl: "https://digimoqef-site.vercel.app", repoUrl: "https://github.com/youssef-2420/digi2",
    caseStudy: {
      context: [
        { title: "Human friction", text: "When something breaks at home, people must quickly understand the problem, find the right trade, judge trust, and coordinate a visit—often under time pressure." },
        { title: "Service challenge", text: "The experience has to serve more than the customer. Tradespeople and dispatch also need enough context, availability, and trust signals to complete the service reliably." },
      ],
      research: [
        { title: "Design hypothesis", text: "People need help naming the service they need before they can confidently choose who should deliver it." },
        { title: "Next step: research", text: "Interview households who booked a repair recently and the tradespeople who took the job, then map where the request lost detail or trust between first contact and the visit." },
        { title: "What to validate", text: "Whether category language matches how households describe problems, and which trust cues make a first booking feel safe enough to complete." },
      ],
      architecture: ["Customer describes a need", "Service category frames the request", "Dispatch matches timing and trade context", "Tradesperson confirms and completes the visit", "Customer receives a clear service outcome"],
      decisions: [
        { title: "Need-led categories over a long directory", text: "The concept starts with the problem a household recognises, not with internal industry terminology. This reduces the burden of choosing the right specialist." },
        { title: "Trust as a service layer", text: "Trust is not only a badge on a provider card. It should travel through request clarity, confirmation, expectations, and follow-up across the journey." },
        { title: "Booking as the primary path", text: "The interface keeps booking visible, while accepting that a real service would need escalation paths for urgent issues and unclear diagnoses." },
      ],
      outcome: [
        { title: "Working outcome", text: "A deployed service concept that makes the customer-facing path from need to booking legible." },
        { title: "Next iteration", text: "Prototype the tradesperson and dispatch views, test the full handoff end to end, and find the point where customer confidence drops before a booking is confirmed." },
      ],
    },
  },
  {
    slug: "caffeine", name: "Caffeine", tone: "caffeine", featured: false, category: "Archive · Brand storytelling",
    summary: "A specialty-coffee website exploring visual direction, editorial storytelling, and a coherent multi-page brand experience.",
    notes: [
      { label: "Scope", text: "Independent visual direction and front-end development." },
      { label: "Focus", text: "Use a cream-and-espresso visual language to connect the brand story, gallery, products, and contact experience." },
      { label: "Build", text: "A deployed multi-page website with navigation and reusable visual patterns." },
    ],
    image: "/projects/caffeine-hd.jpg", width: 1440, height: 960, demoUrl: "https://caffeine-site.vercel.app", repoUrl: "https://github.com/YSF2004/caffeine",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const archiveProjects = projects.filter((project) => !project.featured);
export function getProject(slug: string) { return projects.find((project) => project.slug === slug); }
