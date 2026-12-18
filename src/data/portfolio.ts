export type ProjectCategory = "All" | "Backend & Web" | "AI & Systems" | "Hardware";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  architectureNote: string;
  stack: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
  repoUrl: string;
  liveUrl?: string;
}

export interface TechnicalFocusItem {
  id: string;
  index: string;
  title: string;
  description: string;
  capabilities: string[];
  spanClass: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  title: string;
  area: string;
  description: string;
  practices: string[];
}

export interface ExploringItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  terminalLabel: string;
  terminalLines: string[];
}

export interface TerminalCommand {
  id: string;
  command: string;
  lines: string[];
}

export const PORTFOLIO_PROFILE = {
  name: "Anmol",
  tagline: "Developer. Builder. Systems Enthusiast.",
  intro:
    "Self-taught developer with around three years of programming experience. I build backend services, manage Linux infrastructure, experiment with local AI workflows, and prototype embedded hardware.",
  email: "anmolcollection123@gmail.com",
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com",
  xUrl: "https://x.com",
};

export const TERMINAL_COMMANDS: TerminalCommand[] = [
  {
    id: "whoami",
    command: "whoami --verbose",
    lines: [
      "name: Anmol",
      "role: Self-taught Developer & Systems Enthusiast",
      "experience: ~3 years programming",
      "focus: Backend Engineering · Linux · AI · IoT",
    ],
  },
  {
    id: "stack",
    command: "cat ~/core-focus.txt",
    lines: [
      "backend: TypeScript, Node.js, Python, REST APIs, Auth",
      "infra: Linux administration, VPS deployment, DNS, Nginx",
      "ai: Local LLM runtime integration, Telegram bot pipelines",
      "hardware: Arduino, ESP32, serial & Bluetooth telemetry",
    ],
  },
  {
    id: "exploring",
    command: "ls ~/exploring/",
    lines: [
      "01-dns-infrastructure/",
      "02-self-hosted-services/",
      "03-backend-architecture/",
      "04-ai-agents/",
    ],
  },
];

export const ABOUT_STATEMENT =
  "I am a self-taught developer with around three years of programming experience. My work centers on understanding how systems fit together from the ground up — from backend APIs and authentication flows to Linux server administration, DNS routing, local AI integrations, and microcontrollers.";

export const TECHNICAL_FOCUS_ITEMS: TechnicalFocusItem[] = [
  {
    id: "backend",
    index: "01",
    title: "Backend Engineering",
    description:
      "Designing structured REST APIs, session and token authentication flows, request validation, and maintainable server-side data pipelines.",
    capabilities: ["REST APIs", "Authentication", "Data Modeling", "TypeScript & Node.js"],
    spanClass: "md:col-span-2",
  },
  {
    id: "devops",
    index: "02",
    title: "DevOps & Infrastructure",
    description:
      "Provisioning virtual private servers, configuring Linux environments, automating reverse proxies, and managing DNS records.",
    capabilities: ["VPS Deployment", "Linux Admin", "DNS & Networking", "Nginx"],
    spanClass: "md:col-span-1",
  },
  {
    id: "ai",
    index: "03",
    title: "AI & Machine Learning",
    description:
      "Connecting local language models with messaging interfaces and structured backend scripts for private, responsive automation.",
    capabilities: ["Local Inference", "Prompt Pipelines", "Bot Integrations", "Python"],
    spanClass: "md:col-span-1",
  },
  {
    id: "iot",
    index: "04",
    title: "Embedded Systems & IoT",
    description:
      "Writing firmware for Arduino and ESP32 boards, wiring motor drivers, and building wireless control interfaces over Bluetooth and Wi-Fi.",
    capabilities: ["Arduino", "ESP32", "Bluetooth Serial", "Hardware Prototyping"],
    spanClass: "md:col-span-2",
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "fullstack",
    index: "01",
    title: "Full-stack development",
    area: "Web Applications",
    description:
      "Building responsive web interfaces and pairing them with structured server logic, clean routing, and predictable state management.",
    practices: ["React & Next.js", "TypeScript", "Tailwind CSS", "Responsive Layouts"],
  },
  {
    id: "apis-auth",
    index: "02",
    title: "REST APIs and authentication",
    area: "Backend Services",
    description:
      "Structuring endpoints with clear input validation, secure session or token-based authentication, and consistent error contracts.",
    practices: ["Endpoint Design", "Auth Middleware", "Session Handling", "Error Contracts"],
  },
  {
    id: "vps-linux",
    index: "03",
    title: "VPS deployment and Linux administration",
    area: "Systems Operations",
    description:
      "Setting up Linux servers from scratch, managing systemd services, securing SSH access, and keeping processes reliable in production.",
    practices: ["Ubuntu / Debian", "systemd Services", "SSH Hardening", "Reverse Proxies"],
  },
  {
    id: "dns-networking",
    index: "04",
    title: "DNS and networking",
    area: "Network Layer",
    description:
      "Configuring DNS record propagation, subdomain routing, TLS certificates, and firewall rules for self-hosted services and web apps.",
    practices: ["DNS Records", "TLS / HTTPS", "Port & Firewall Rules", "Subdomain Routing"],
  },
  {
    id: "local-ai",
    index: "05",
    title: "Local AI integrations",
    area: "Applied AI",
    description:
      "Integrating locally hosted models with messaging bots and CLI tools so inference runs on controlled hardware without external lock-in.",
    practices: ["Local Model Runtimes", "Async Queues", "Context Management", "API Bridges"],
  },
  {
    id: "arduino-esp32",
    index: "06",
    title: "Arduino and ESP32 projects",
    area: "Hardware & Firmware",
    description:
      "Programming microcontrollers in C/C++, interfacing motor drivers and wireless modules, and debugging hardware timing over serial monitors.",
    practices: ["C / C++ Firmware", "HC-05 Bluetooth", "Motor Control", "Serial Debugging"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "cyber-rpg",
    title: "Cyber-RPG",
    category: "Backend & Web",
    summary:
      "Turn-based tactical RPG system featuring grid navigation, character state progression, and deterministic combat mechanics.",
    architectureNote:
      "Built around a modular state engine separating turn resolution, inventory rules, and map traversal from the presentation layer.",
    stack: ["TypeScript", "Game State Engine", "Web UI"],
    highlights: [
      "Deterministic turn and combat math decoupled from interface components",
      "Structured character stats, equipment modifiers, and encounter progression",
      "Keyboard-friendly terminal-inspired tactical interface",
    ],
    image: "/src/assets/images/project_cyber_rpg_1797574835316.jpg",
    imageAlt: "Cyber-RPG dark terminal dungeon grid interface on a matte charcoal monitor",
    repoUrl: "https://github.com",
  },
  {
    id: "adarsh-makeover",
    title: "Adarsh Makeover",
    category: "Backend & Web",
    summary:
      "Clean, responsive web presence crafted for a grooming and makeover studio with focused service presentation and booking inquiry flow.",
    architectureNote:
      "Designed with semantic HTML, fast asset loading, and clear mobile-first navigation so visitors can browse services and reach the studio effortlessly.",
    stack: ["React", "Tailwind CSS", "Responsive Design"],
    highlights: [
      "Editorial layout tailored to showcase services without visual clutter",
      "Accessible inquiry workflow with structured form validation",
      "Lightweight styling and responsive breakpoints across mobile and desktop",
    ],
    image: "/src/assets/images/project_adarsh_makeover_1797574836668.jpg",
    imageAlt: "Adarsh Makeover dark studio interior with mirror and grooming tools",
    repoUrl: "https://github.com",
  },
  {
    id: "local-ai-telegram-bot",
    title: "Local AI Telegram Bot",
    category: "AI & Systems",
    summary:
      "Self-hosted Telegram assistant connected to a local language model runtime, enabling private conversational queries from any device.",
    architectureNote:
      "Bridges incoming Telegram Bot API updates through a lightweight backend worker to a locally running inference server with per-chat context handling.",
    stack: ["Python", "Telegram Bot API", "Local LLM", "Linux"],
    highlights: [
      "Runs inference locally without relying on external hosted model endpoints",
      "Handles concurrent chat sessions and message length chunking cleanly",
      "Configured as a managed background service on Linux",
    ],
    image: "/src/assets/images/project_local_ai_bot_1797574832879.jpg",
    imageAlt: "Compact matte-black Linux mini-server running terminal monitoring tools",
    repoUrl: "https://github.com",
  },
  {
    id: "arduino-bluetooth-car",
    title: "Arduino Bluetooth Car",
    category: "Hardware",
    summary:
      "Wireless four-wheel robotic vehicle controlled via Bluetooth serial commands using an Arduino Uno, HC-05 transceiver, and L298N motor driver.",
    architectureNote:
      "Reads single-byte directional packets over UART from the HC-05 module and maps them to PWM motor driver signals with clean stop-state fail-safes.",
    stack: ["Arduino C++", "HC-05 Bluetooth", "L298N Driver", "UART Serial"],
    highlights: [
      "Low-latency serial command parser for directional and speed control",
      "Dedicated power isolation between logic controller and DC drive motors",
      "Clean chassis wiring and hardware pin mapping for maintainability",
    ],
    image: "/src/assets/images/project_arduino_car_1797574838113.jpg",
    imageAlt: "Overhead studio photo of Arduino Uno, HC-05 Bluetooth module, and L298N driver on a robotics chassis",
    repoUrl: "https://github.com",
  },
];

export const EXPLORING_ITEMS: ExploringItem[] = [
  {
    id: "dns-infrastructure",
    title: "DNS infrastructure",
    subtitle: "Authoritative resolution & routing",
    description:
      "Diving deeper into how authoritative nameservers, recursive resolvers, DNSSEC, and split-horizon setups govern reliability and latency across services.",
    terminalLabel: "dig +trace example.internal",
    terminalLines: [
      ";; Investigating authoritative zone delegation",
      "ZONE     example.internal.    IN  SOA   ns1.local.",
      "RECORD   api.example.internal. 300 IN  A  10.0.4.12",
      "POLICY   DNSSEC validation & low-TTL failover testing",
    ],
  },
  {
    id: "self-hosted-services",
    title: "Self-hosted services",
    subtitle: "Autonomous Linux workloads",
    description:
      "Running personal tools, reverse proxies, and isolated containers on Linux VPS nodes with predictable backups, TLS automation, and minimal resource overhead.",
    terminalLabel: "systemctl list-units --type=service",
    terminalLines: [
      "caddy.service         loaded  reverse-proxy & TLS",
      "telegram-ai.service   loaded  local model worker",
      "wireguard.service     loaded  private mesh tunnel",
      "restic-backup.timer   loaded  daily snapshot schedule",
    ],
  },
  {
    id: "backend-architecture",
    title: "Backend architecture",
    subtitle: "Clean boundaries & resilience",
    description:
      "Practicing modular service design, clear separation between domain logic and transport layers, idempotent API handlers, and structured logging.",
    terminalLabel: "src/server/architecture.map",
    terminalLines: [
      "routes/       HTTP validation & auth guards",
      "services/     Pure business & domain workflows",
      "repositories/ Typed query & persistence adapters",
      "tests/        Deterministic unit & contract checks",
    ],
  },
  {
    id: "ai-agents",
    title: "AI agents",
    subtitle: "Tool-using local workflows",
    description:
      "Exploring structured tool execution, deterministic guardrails, and bounded context loops so local models can assist with real system tasks reliably.",
    terminalLabel: "agent-loop --mode=bounded",
    terminalLines: [
      "step 1: parse user intent -> structured schema",
      "step 2: validate tool arguments before execution",
      "step 3: execute sandboxed command / API lookup",
      "step 4: return concise grounded response",
    ],
  },
];
