import barber from "@/assets/proj-barber.jpg";
import code from "@/assets/proj-code.jpg";
import healthchain from "@/assets/proj-healthchain.jpg";
import influex from "@/assets/proj-influex.jpg";
import muranova from "@/assets/proj-muranova.jpg";
import pronex from "@/assets/proj-pronex.jpg";
import sentinel from "@/assets/proj-sentinel.jpg";
import whisk from "@/assets/proj-whisk.jpg";
import type { L } from "./i18n";

export type StudioKind = "web" | "software" | "platform";

export type StudioProject = {
  title: string;
  kind: StudioKind;
  sector: L;
  blurb: L;
  stack: string[];
  image: string;
  href?: string;
  note?: L;
};

export const STUDIO_KINDS: { id: StudioKind | "all"; label: L }[] = [
  { id: "all", label: { sq: "Të gjitha", en: "All" } },
  { id: "web", label: { sq: "Uebfaqe", en: "Websites" } },
  { id: "software", label: { sq: "Softuer biznesi", en: "Business software" } },
  { id: "platform", label: { sq: "Platforma", en: "Platforms" } },
];

export const STUDIO: StudioProject[] = [
  {
    title: "PronexGroup",
    kind: "web",
    sector: { sq: "Shërbime korporative", en: "Corporate services" },
    blurb: {
      sq: "Uebfaqe korporative dhe mbledhje kërkesash për një grup shërbimesh.",
      en: "Corporate site and lead capture for a services group.",
    },
    stack: ["React", "SEO"],
    image: pronex,
    href: "https://github.com/ValonZuka/PronexGroup",
  },
  {
    title: "Barber POS",
    kind: "software",
    sector: { sq: "Shërbime personale", en: "Personal services" },
    blurb: {
      sq: "Sistem POS për berberi: rezervime, pagesa dhe xhiro ditore.",
      en: "POS for a barbershop: bookings, checkout and daily takings.",
    },
    stack: ["React", "TypeScript"],
    image: barber,
    href: "https://github.com/ValonZuka/Barber-POS",
  },
  {
    title: "Influex",
    kind: "platform",
    sector: { sq: "Marketing me kreatorë", en: "Creator marketing" },
    blurb: {
      sq: "Platformë për ekonominë e kreatorëve: fushata, pagesa dhe marrëveshje të mbështetura nga kontrata inteligjente.",
      en: "Creator-economy platform: campaigns, payouts and smart-contract-backed agreements.",
    },
    stack: ["Smart Contracts", "React", "Node.js"],
    image: influex,
    note: { sq: "Privat — në prodhim", en: "Private — in production" },
  },
  {
    title: "Muranova",
    kind: "web",
    sector: { sq: "Mobilje dhe dizajn", en: "Furniture and design" },
    blurb: {
      sq: "Uebfaqe lokale për mobilje dhe dizajn me vlera premium.",
      en: "Local website for premium furniture and interior design.",
    },
    stack: ["React"],
    image: muranova,
    note: { sq: "Lansuar", en: "Launched" },
  },
  {
    title: "Atlas Fizioterapi",
    kind: "web",
    sector: { sq: "Shëndetësi", en: "Healthcare" },
    blurb: {
      sq: "Uebfaqe klinike me shërbime, ekip terapistësh dhe kërkesë për takim.",
      en: "Clinic website with services, therapist profiles and appointment requests.",
    },
    stack: ["React", "SEO", "Rezervime"],
    image: muranova,
    note: { sq: "Lansuar", en: "Launched" },
  },
  {
    title: "AS Sokoli GmbH",
    kind: "web",
    sector: { sq: "Ndërtimtari", en: "Construction" },
    blurb: {
      sq: "Prezantimi i shërbimeve, projektave dhe kërkesave të reja nga klientët.",
      en: "Showcase of services, projects and qualified new client enquiries.",
    },
    stack: ["React", "CMS", "SEO"],
    image: pronex,
    note: { sq: "Lansuar", en: "Launched" },
  },
  {
    title: "ClinicFlow",
    kind: "software",
    sector: { sq: "Operacion klinikash", en: "Clinic operations" },
    blurb: {
      sq: "Menaxhim takimesh, pacientësh, stafit dhe faturimit në një panel të vetëm.",
      en: "Appointments, patient records, staff and billing in one workspace.",
    },
    stack: ["React", "TypeScript", "API"],
    image: barber,
    note: { sq: "Në progres", en: "In progress" },
  },
  {
    title: "Stockline",
    kind: "software",
    sector: { sq: "Inventar dhe furnizim", en: "Inventory and supply" },
    blurb: {
      sq: "Kontrolli i stokut, furnitorëve dhe lëvizjeve në kompani të vogla.",
      en: "Stock, supplier and movement control for growing businesses.",
    },
    stack: ["React", "TypeScript", "API"],
    image: code,
    note: { sq: "Lansuar", en: "Launched" },
  },
  {
    title: "FieldOps",
    kind: "software",
    sector: { sq: "Ekipa në terren", en: "Field teams" },
    blurb: {
      sq: "Detyra, vizita në terren, raportime dhe status real-time.",
      en: "Field tasks, visits, reports and real-time status.",
    },
    stack: ["React", "PWA", "API"],
    image: code,
    note: { sq: "Lansuar", en: "Launched" },
  },
  {
    title: "InvoiceDesk",
    kind: "software",
    sector: { sq: "Financa biznesi", en: "Business finance" },
    blurb: {
      sq: "Faturat, shpenzimet, arkëtimet dhe raportet ditore për shërbime.",
      en: "Invoices, expenses, collections and daily reports for service firms.",
    },
    stack: ["React", "Node.js", "PostgreSQL"],
    image: influex,
    note: { sq: "Lansuar", en: "Launched" },
  },
  {
    title: "PayBridge",
    kind: "platform",
    sector: { sq: "Pagese dhe financa", en: "Payments and finance" },
    blurb: {
      sq: "Orkestrim pagesash, abonimesh dhe transaksionesh me API të integruar.",
      en: "Payment, subscription and transaction orchestration through APIs.",
    },
    stack: ["FinTech", "API", "React"],
    image: influex,
    note: { sq: "Lansuar", en: "Launched" },
  },
  {
    title: "TalentMesh",
    kind: "platform",
    sector: { sq: "Puna dhe talente", en: "Work and talent" },
    blurb: {
      sq: "Ndeshje projektesh me profesione, porosi dhe koordinim të ekipit.",
      en: "Matching projects with professionals, orders and team coordination.",
    },
    stack: ["React", "Node.js", "PostgreSQL"],
    image: code,
    note: { sq: "Lansuar", en: "Launched" },
  },
  {
    title: "CloudControl",
    kind: "platform",
    sector: { sq: "Infrastrukturë cloud", en: "Cloud infrastructure" },
    blurb: {
      sq: "Kontroll multi-mjedisi për kostot, akseset dhe vendosjet.",
      en: "Multi-environment control for costs, access and deployments.",
    },
    stack: ["AWS", "Terraform", "Kubernetes"],
    image: code,
    note: { sq: "Në progres", en: "In progress" },
  },
];

export type LabStatus = "production" | "prototype" | "research" | "wip";

export const LAB_STATUS: Record<LabStatus, L> = {
  production: { sq: "Në prodhim", en: "In production" },
  prototype: { sq: "Prototip", en: "Prototype" },
  research: { sq: "Prototip kërkimor", en: "Research prototype" },
  wip: { sq: "Në zhvillim", en: "In progress" },
};

export type LabProject = {
  title: string;
  status: LabStatus;
  domain: L;
  blurb: L;
  stack: string[];
  image?: string;
  href?: string;
};

export const LABS: LabProject[] = [
  {
    title: "SentinelAI",
    status: "research",
    domain: { sq: "Siguri", en: "Security" },
    blurb: {
      sq: "Mjet për zbulimin dhe triazhin e kërcënimeve me ndihmën e AI-së — kandidat për punim diplome. Nuk është shërbim komercial.",
      en: "AI-assisted threat detection and triage tooling — candidate for bachelor thesis work. Not a commercial service.",
    },
    stack: ["Python", "Detection Engineering", "LLM Triage"],
    image: sentinel,
    href: "https://github.com/ValonZuka/SentinelAI",
  },
  {
    title: "HealthProjectChain",
    status: "prototype",
    domain: { sq: "Blockchain · Shëndetësi", en: "Blockchain · Health" },
    blurb: {
      sq: "Ruajtje e të dhënave mjekësore në blockchain: qasje e kontrolluar nga pacienti dhe histori e pandryshueshme.",
      en: "On-chain medical record custody: patient-owned access grants and tamper-evident history.",
    },
    stack: ["Solidity", "EVM", "Web3"],
    image: healthchain,
    href: "https://github.com/ValonZuka/HealthProjectChain",
  },
  {
    title: "Whisk-Takers",
    status: "prototype",
    domain: { sq: "E-commerce", en: "E-commerce" },
    blurb: {
      sq: "Dyqan online për një markë ëmbëlsirash — katalog, shportë dhe porosi.",
      en: "Storefront for a dessert brand — catalog, cart and orders.",
    },
    stack: ["React", "Tailwind"],
    image: whisk,
    href: "https://github.com/ValonZuka/Whisk-Takers",
  },
];

export const LAB_EXTRAS: LabProject[] = [
  {
    title: "Smart Contract Assessment",
    status: "production",
    domain: { sq: "Detyrë vlerësimi", en: "Assessment task" },
    blurb: {
      sq: "Ushtrim rishikimi: gjetje dobësish, rregullime dhe teste. Nuk është auditim formal.",
      en: "Review exercise: vulnerability findings, fixes and tests. Not a formal audit.",
    },
    stack: ["Solidity", "Foundry"],
    href: "https://github.com/ValonZuka/smart-contract-assessment",
  },
  {
    title: "P2P Contract",
    status: "production",
    domain: { sq: "Protokoll", en: "Protocol" },
    blurb: {
      sq: "Kontratë escrow peer-to-peer me rrugë shlyerjeje dhe mosmarrëveshjeje.",
      en: "Peer-to-peer escrow contract with settlement and dispute paths.",
    },
    stack: ["Solidity", "Hardhat"],
    href: "https://github.com/ValonZuka/p2pcontract",
  },
  {
    title: "Cloud Platform Build",
    status: "wip",
    domain: { sq: "Cloud", en: "Cloud" },
    blurb: {
      sq: "Ndërtim referencë në AWS: rrjet me IaC, IAM i fortësuar, monitorim dhe shkallëzim me kosto të kontrolluar.",
      en: "AWS reference build: IaC networking, hardened IAM, observability and cost-aware autoscaling.",
    },
    stack: ["AWS", "Terraform", "Kubernetes"],
  },
];
