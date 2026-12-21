import { Section } from "@/components/aq/layout";

import { useReducedMotion } from "motion/react"
import { Reveal } from "@/components/aq/reveal"

const skills = [
  "Azure",
  "GitHub Actions",
  "Solidity",
  "Foundry",
  "Hardhat",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "Threat Modeling",
  "CI/CD",
  "AWS",
  "Terraform",
  "Docker",
  ".NET",
  "Vue",
]

export function SkillsMarquee() {
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <Section className="skills-marquee-section overflow-hidden border-b border-border" aria-label="Skills">
        <div className="flex w-full flex-wrap justify-center gap-2 px-4 md:px-8" role="list">
          {skills.map((skill) => (
            <span key={skill} role="listitem" className="rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-sm text-muted-foreground backdrop-blur-sm">
              {skill}
            </span>
          ))}
        </div>
      </Section>
    )
  }

  return (
    <Section className="skills-marquee-section relative overflow-hidden border-b border-border" aria-label="Skills">
      <Reveal variant="fade-up" className="w-full">
        <div className="w-full overflow-hidden">
          <div
            className="flex w-max gap-2"
            role="list"
            aria-label="Technologies and skills"
            style={{
              animation: "marquee 30s linear infinite",
              willChange: "transform",
            }}
          >
            {skills.map((skill) => (
              <span
                key={skill}
                role="listitem"
                className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border/50 bg-background/60 px-3 py-1 font-mono text-sm text-foreground/80 backdrop-blur-sm transition-colors duration-300 hover:border-brand/30 hover:bg-brand/10 hover:text-brand"
              >
                {skill}
              </span>
            ))}
            {skills.map((skill) => (
              <span
                key={`${skill}-duplicate`}
                role="listitem"
                className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border/50 bg-background/60 px-3 py-1 font-mono text-sm text-foreground/80 backdrop-blur-sm transition-colors duration-300 hover:border-brand/30 hover:bg-brand/10 hover:text-brand"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </Section>
  )
}