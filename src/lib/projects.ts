import barber from "@/assets/proj-barber.jpg.asset.json";
import code from "@/assets/proj-code.jpg.asset.json";
import healthchain from "@/assets/proj-healthchain.jpg.asset.json";
import influex from "@/assets/proj-influex.jpg.asset.json";
import pronex from "@/assets/proj-pronex.jpg.asset.json";
import sentinel from "@/assets/proj-sentinel.jpg.asset.json";
import whisk from "@/assets/proj-whisk.jpg.asset.json";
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
    image: pronex.url,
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
    image: barber.url,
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
    image: influex.url,
    note: { sq: "Privat — në prodhim", en: "Private — in production" },
  },
  {
    title: "Muranova",
    kind: "web",
    sector: { sq: "Për t'u konfirmuar", en: "To be confirmed" },
    blurb: {
      sq: "Projekt në ndërtim — detajet publikohen pas lansimit.",
      en: "In build — details will be published once it ships.",
    },
    stack: ["React"],
    image: code.url,
    note: { sq: "Së shpejti", en: "Coming soon" },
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
    image: sentinel.url,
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
    image: healthchain.url,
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
    image: whisk.url,
    href: "https://github.com/ValonZuka/Whisk-Takers",
  },
];

export const LAB_EXTRAS: LabProject[] = [
  {
    title: "Smart Contract Assessment",
    status: "prototype",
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
    status: "prototype",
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
