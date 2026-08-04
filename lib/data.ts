export const projects = [
  {
    title: "Estatly",
    category: "Real Estate & Property App",
    tagline: "Browse, save, and tour properties with real-time listings.",
    image: "/app-realestate.png",
    features: [
      "Offline caching for instant listing browsing",
      "Map clustering with 60fps smooth scrolling",
      "Push notifications for saved-search alerts",
    ],
    tech: ["Flutter", "Dart", "BLoC", "Firebase", "Google Maps"],
    links: {
      demo: "#",
      github: "#",
      store: "#",
    },
  },
  {
    title: "Kartly",
    category: "E-Commerce Mobile Engine",
    tagline: "A blazing-fast shopping experience with secure checkout.",
    image: "/app-ecommerce.png",
    features: [
      "Optimistic cart updates with local persistence",
      "Stripe payment integration & order tracking",
      "Responsive UI across phones and tablets",
    ],
    tech: ["Flutter", "GetX", "Node.js", "Stripe", "REST API"],
    links: {
      demo: "#",
      github: "#",
      store: "#",
    },
  },
  {
    title: "Pulse Fit",
    category: "Health & Fitness Tracker",
    tagline: "Track workouts, nutrition, and progress in one place.",
    image: "/app-fitness.png",
    features: [
      "HealthKit & Google Fit native integration",
      "Local SQLite storage with background sync",
      "Custom animated charts and progress rings",
    ],
    tech: ["Flutter", "Riverpod", "SQLite", "Firebase", "Clean Arch"],
    links: {
      demo: "#",
      github: "#",
      store: "#",
    },
  },
]

export const skillGroups = [
  {
    title: "Core Mobile",
    icon: "smartphone",
    skills: ["Flutter", "Dart", "Cross-Platform Optimization", "Native Integration"],
  },
  {
    title: "State & Architecture",
    icon: "layers",
    skills: ["BLoC", "Provider", "Riverpod", "Clean Architecture", "MVVM"],
  },
  {
    title: "Backend & Data",
    icon: "database",
    skills: ["Firebase Suite", "REST APIs", "SQL", "Hive / SQLite"],
  },
  {
    title: "DevOps & Tools",
    icon: "git-branch",
    skills: ["Git", "App Store & Play Publishing", "CI/CD Pipelines"],
  },
] as const

export const stats = [
  { value: "2+", label: "Years Mobile Dev" },
  { value: "6+", label: "Production Apps Published" },
  { value: "100%", label: "Clean & Scalable Code" },
]

export const timeline = [
  {
    year: "2025",
    title: "Senior Flutter Engineer",
    org: "Freelance / Client Projects",
    description:
      "Led architecture and delivery of production apps across real estate and e-commerce verticals, shipping to both the App Store and Google Play.",
  },
  {
    year: "2024",
    title: "Mobile App Developer",
    org: "Startup Studio",
    description:
      "Built cross-platform apps from scratch using Flutter and Firebase, establishing CI/CD pipelines and reusable design systems.",
  },
  {
    year: "2023",
    title: "Started Flutter Journey",
    org: "Independent",
    description:
      "Dove into Dart and Flutter, mastering state management patterns and clean architecture through hands-on projects.",
  },
]

export const techBadges = ["Flutter", "Dart", "BLoC / Provider", "Firebase", "REST APIs"]
