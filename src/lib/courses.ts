import type { L } from "./i18n";

const SOON: L = { sq: "Së shpejti", en: "Coming soon" };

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
    format: { sq: "Online · 20 seanca teori dhe laboratorë", en: "Online · 20 theory and lab sessions" },
    duration: { sq: "40 orë · 10 javë", en: "40 hours · 10 weeks" },
    status: { sq: "Apliko tani · afati: 1 Janar 2027", en: "Apply now · deadline: January 1, 2027" },
  },
  {
    id: "fintech",
    title: { sq: "FinTech", en: "FinTech" },
    summary: {
      sq: "Si funksionojnë pagesat dhe sistemet financiare digjitale — nga API-të deri te projektet reale.",
      en: "How payments and digital financial systems work — from APIs to real projects.",
    },
    topics: ["Payments", "APIs", "Digital finance"],
    format: { sq: "Teori dhe praktikë gojore · pa teste të ndarë", en: "Theory and verbal practical work · no separate tests" },
    duration: { sq: "12 seanca · pas Blockchain", en: "12 sessions · after Blockchain" },
    status: { sq: "Pas përfundimit të Blockchain", en: "After the Blockchain course" },
  },
  {
    id: "aws",
    title: { sq: "AWS Cloud", en: "AWS Cloud" },
    summary: {
      sq: "Arkitektura cloud në praktikë: rrjeti, IAM, deploy dhe monitorim, me laboratorë në AWS.",
      en: "Practical cloud architecture: networking, IAM, deployment and monitoring, with AWS labs.",
    },
    topics: ["AWS", "IAM", "Terraform"],
    format: { sq: "Online · teori dhe laboratorë", en: "Online · theory and labs" },
    duration: { sq: "20 seanca", en: "20 sessions" },
    status: SOON,
  },
];
