export type Project = {
  slug: string
  name: string
  category: string
  problem: string
  built: string
  stack: string[]
  githubUrl: string
  liveUrl?: string
  featured: boolean
  note?: string
  image?: string
  status?: "Launched" | "Release" | "Beta" | "In progress" | "Coming soon" | "Prototype"
}

export type LocalSector = {
  sector: string
  scope: string
}

export const projects: Project[] = [
  {
    slug: "sentinelai",
    name: "SentinelAI",
    category: "AQUILYNX Labs · Security / ML",
    problem:
      "Security teams need to classify network traffic and explain why a given flow was flagged, not just receive a black-box alert.",
    built:
      "A SOC simulation platform that classifies network intrusions with XGBoost, flags anomalies with Isolation Forest, and uses SHAP to explain each decision, paired with live timelines and automated PDF incident reports.",
    stack: ["Python", "Flask", "XGBoost", "Isolation Forest", "SHAP"],
    githubUrl: "https://github.com/ValonZuka/SentinelAI",
    featured: true,
    note: "Built as an applied Big Data Security platform; educational SOC simulation.",
    image: "/projects/sentinelai.webp",
    status: "Prototype",
  },
  {
    slug: "smart-contract-assessment",
    name: "Smart Contract Security Assessment",
    category: "AQUILYNX Labs · Blockchain Security",
    problem:
      "An ERC-20 token and vesting contract had a pricing bug that could permanently brick minting, plus a supply cap bypass via burn-and-remint cycles.",
    built:
      "Fixed mint-price validation, added burn functionality with a monotonic mint counter, indexed events for observability, and built a linear-vesting contract with cliff logic and reentrancy protection (29 passing Hardhat tests).",
    stack: ["Solidity", "Hardhat", "TypeScript", "OpenZeppelin"],
    githubUrl: "https://github.com/ValonZuka/smart-contract-assessment",
    featured: true,
    image: "/projects/smart-contract.webp",
    status: "Prototype",
  },
  {
    slug: "whisk-takers",
    name: "Whisk-Takers",
    category: "AQUILYNX Studio · Full-Stack SaaS",
    problem:
      "Restaurants and production kitchens need role-separated order, product, and staff workflows without bloated enterprise ERP overhead.",
    built:
      "Full-stack business management application with role-based JWT access (Admin, Staff, Waiter, Customer), product & order CRUD, and factory-to-worker relational workflows.",
    stack: [".NET 8", "Vue 3", "Tailwind CSS", "MySQL", "EF Core", "JWT"],
    githubUrl: "https://github.com/ValonZuka/Whisk-Takers",
    featured: false,
  },
  {
    slug: "credchain",
    name: "CredChain Registry PoC",
    category: "AQUILYNX Labs · Web3 Registry",
    problem:
      "Organizations issuing digital credentials need a verifiable on-chain registry API bridging standard REST backends with Ethereum smart contracts.",
    built:
      "Dockerized ASP.NET Core Registry API integrated with a Solidity registry contract (DCAPv2) via Nethereum and local Anvil JSON-RPC.",
    stack: ["ASP.NET Core", "Solidity", "Nethereum", "Docker", "Foundry"],
    githubUrl: "https://github.com/ValonZuka",
    featured: false,
  },
  {
    slug: "pronex-group",
    name: "Pronex Group",
    category: "AQUILYNX Studio · Client Web",
    problem:
      "A private assets and legal consultancy needed a fast, credible web presence to present their services, team, and contact channels.",
    built:
      "Production marketing website built with Next.js App Router and shadcn/ui, focused on speed, clean information architecture, and SEO.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    githubUrl: "https://github.com/ValonZuka/PronexGroup",
    featured: false,
  },
  {
    slug: "barber-pos",
    name: "Barber POS",
    category: "AQUILYNX Studio · POS & Inventory",
    problem:
      "Local barber shops need a lightweight way to track product inventory and service sales without paying for heavyweight POS software.",
    built:
      "Point-of-sale system covering stock levels, service transactions without barcode hardware, and combined daily sales reporting.",
    stack: ["PHP", "Node.js", "SQLite", "JavaScript", "Tailwind CSS"],
    githubUrl: "https://github.com/ValonZuka/Barber-POS",
    featured: false,
  },
]

export const localBusinessSectors: LocalSector[] = [
  { sector: "Construction & Facades", scope: "Business websites & project galleries" },
  { sector: "Physiotherapy Clinics", scope: "Service information & contact bookings" },
  { sector: "Legal & Asset Consulting", scope: "Corporate website & SEO" },
  { sector: "Car Rental & Automotive", scope: "Vehicle catalogues & online enquiries" },
  { sector: "Barbers & Salons", scope: "Local POS, inventory & business websites" },
  { sector: "Woodworking & Manufacturing", scope: "Product catalogue & lead generation" },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const otherProjects = projects.filter((p) => !p.featured)
