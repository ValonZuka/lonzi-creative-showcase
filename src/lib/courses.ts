import type { L } from "./i18n";

// Format, duration and status are not confirmed yet — update here when they are.
const TBC: L = { sq: "Për t'u konfirmuar", en: "To be confirmed" };

export type Course = {
  id: string;
  title: L;
  summary: L;
  topics: string[];
  format: L;
  duration: L;
  status: L;
};

export const COURSES: Course[] = [
  {
    id: "blockchain",
    title: { sq: "Blockchain", en: "Blockchain" },
    summary: {
      sq: "Kontrata inteligjente, siguria e tyre dhe ndërtimi i aplikacioneve Web3 me laboratorë praktikë.",
      en: "Smart contracts, their security and building Web3 apps through hands-on labs.",
    },
    topics: ["Solidity", "EVM", "Smart-contract security"],
    format: TBC,
    duration: TBC,
    status: TBC,
  },
  {
    id: "fintech",
    title: { sq: "FinTech", en: "FinTech" },
    summary: {
      sq: "Si funksionojnë pagesat dhe sistemet financiare digjitale — nga API-të deri te projektet reale.",
      en: "How payments and digital financial systems work — from APIs to real projects.",
    },
    topics: ["Payments", "APIs", "Digital finance"],
    format: TBC,
    duration: TBC,
    status: TBC,
  },
  {
    id: "aws",
    title: { sq: "AWS Cloud", en: "AWS Cloud" },
    summary: {
      sq: "Arkitektura cloud në praktikë: rrjeti, IAM, deploy dhe monitorim, me laboratorë në AWS.",
      en: "Practical cloud architecture: networking, IAM, deployment and monitoring, with AWS labs.",
    },
    topics: ["AWS", "IAM", "Terraform"],
    format: TBC,
    duration: TBC,
    status: TBC,
  },
];
