export type Course = {
  id: string
  code: string
  title: string
  status: "Applications open" | "Coming Next" | "Planned"
  enrollmentOpen: boolean
  duration: string
  hours: number
  format: string
  price: string
  standardPrice?: string
  earlyBird?: string
  specialPrice?: string
  summary: string
  highlights: string[]
}

export type Bundle = {
  name: string
  regularPrice: string
  bundlePrice: string
  savings: string
}

export const courses: Course[] = [
  {
    id: "blockchain-fundamentals",
    code: "01",
    title: "Blockchain Fundamentals",
    status: "Applications open",
    enrollmentOpen: true,
    duration: "10 weeks · 20 sessions",
    hours: 40,
    format: "100% Online · Theory + Lab",
    price: "297.50 €",
    standardPrice: "350 €",
    earlyBird: "Early Bird: €297.50 (15% off) for the first 20 accepted applications. Once all 20 places are filled, the 10% Holiday Discount (€315) applies through 6 January 2027.",
    summary:
      "From cryptography and UTXO to Solidity, OpenZeppelin, smart contract security, and testnet deployment in our interactive lab platform.",
    highlights: [
      "9 interactive live tools (SHA-256, Mining, Merkle, UTXO, EIP-1559, EVM ABI)",
      "Solidity I & II, Ownable, Escrow, ERC-20 on Sepolia",
      "Standard Certificate (≥50%) or Polygon Verified Honors (≥80%)",
    ],
  },
  {
    id: "fintech-blockchain",
    code: "02",
    title: "Blockchain Applications in FinTech",
    status: "Applications open",
    enrollmentOpen: true,
    duration: "6 weeks · 12 sessions",
    hours: 24,
    format: "100% Online · Theory + Lab",
    price: "212.50 €",
    standardPrice: "250 €",
    earlyBird: "Early Bird: €212.50 (15% off) for the first 20 accepted applications. Once all 20 places are filled, the 10% Holiday Discount (€225) applies through 6 January 2027.",
    specialPrice: "Alumni special price: €150 · owner-verified; no additional discounts.",
    summary:
      "Digital payments, open banking (PSD2), stablecoins, CBDC, DeFi (AMM & lending), RWA tokenization, KYC/AML, and the MiCA framework.",
    highlights: [
      "Analysis of stablecoin transactions and DeFi protocols",
      "Tokenization simulation with ERC-721 and ERC-1155",
      "Design a complete FinTech prototype architecture for the final exam",
    ],
  },
  {
    id: "aws-cloud",
    code: "03",
    title: "AWS Cloud",
    status: "Planned",
    enrollmentOpen: false,
    duration: "10 weeks · 20 sessions",
    hours: 40,
    format: "100% Online · Theory + Lab",
    price: "400 €",
    summary:
      "AWS infrastructure from fundamentals to production: EC2, S3, VPC, IAM, RDS, Docker, GitHub Actions CI/CD and blockchain architecture in the cloud.",
    highlights: [
      "VPC, Security Groups, IAM least privilege & MFA",
      "Deploy web applications with Load Balancer & CloudWatch",
      "GitHub Actions CI/CD with security scanning & secrets",
    ],
  },
]

export const bundles: Bundle[] = [
  {
    name: "Blockchain + FinTech",
    regularPrice: "600 €",
    bundlePrice: "530 €",
    savings: "Save 70 €",
  },
  {
    name: "Blockchain + AWS",
    regularPrice: "750 €",
    bundlePrice: "690 €",
    savings: "Save 60 €",
  },
  {
    name: "All three programs",
    regularPrice: "1,000 €",
    bundlePrice: "845 €",
    savings: "Save 155 €",
  },
]
