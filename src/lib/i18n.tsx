import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

export type Locale = "en" | "sq"

const translations: Record<string, string> = {
  "Studio · Academy · Labs": "Studio · Akademia · Labs",
  "Software engineering, cloud & security systems — and practical tech education.": "Inxhinieri softuerike, cloud dhe sisteme sigurie — si dhe edukim praktik në teknologji.",
  "We build production web applications and business software for local and international teams, and train the next wave of engineers through hands-on online cohorts in Blockchain, FinTech, and AWS Cloud.": "Ndërtojmë aplikacione web dhe softuer biznesi për ekipe vendore e ndërkombëtare, si dhe përgatisim gjeneratën e ardhshme të inxhinierëve përmes trajnimeve praktike online në Blockchain, FinTech dhe AWS Cloud.",
  "Explore Academy": "Eksploro Akademinë",
  "163+ Websites Made": "163+ Uebfaqe të realizuara",
  "Kosovo · Remote": "Kosovë · Në distancë",
  "Blockchain Fundamentals Cohort 1 · Jan 2027 (Online)": "Blockchain Fundamentals Grupi 1 · Janar 2027 (Online)",
  "Practical online courses with live labs & Polygon certification": "Kurse praktike online me laboratorë interaktivë dhe certifikim Polygon",
  "Learn by building: weekly hands-on labs in our interactive platform, with nine live tools, weekly assignments, and a final project presentation.": "Mëso duke ndërtuar: laboratorë praktikë çdo javë në platformën tonë interaktive, me nëntë mjete live, detyra javore dhe prezantim të projektit final.",
  "Reserve your place (Early Bird)": "Rezervo vendin tënd (Early Bird)",
  "hours": "orë",
  "per course": "për kurs",
  "tools": "mjete",
  "live": "aktive",
  "levels": "nivele",
  "certification": "certifikim",
  "Course bundles": "Paketat e kurseve",
  "Course note": "Shënim për kursin",
  "Two-tier": "Me dy nivele",
  "Verifiable on Polygon PoS": "I verifikueshëm në Polygon PoS",
  "Verification flow": "Procesi i verifikimit",
  "Deploy": "Publiko",
  "Verify": "Verifiko",
  "Share link": "Shpërndaj linkun",
  "Problem": "Problemi",
  "What I built": "Çfarë ndërtova",
  "View source": "Shiko kodin",
  "Live demo": "Demo live",
  "Let's work together": "Të punojmë së bashku",
  "Contact": "Kontakti",
  "Online": "Online",
  "Call directly": "Telefono direkt",
  "Professional network & updates": "Rrjeti profesional dhe përditësimet",
  "Open source & project repos": "Open source dhe projektet",
  "Based in": "Lokacioni",
  "Availability": "Disponueshmëria",
  "Response time": "Koha e përgjigjes",
  "Remote-friendly worldwide": "Punë në distancë, globalisht",
  "Flexible for global clients": "Fleksibil për klientë globalë",
  "Direct email, no bots": "Email direkt, pa automatizime",
  "Ready to start?": "Gati për të filluar?",
  "Start a conversation": "Fillo një bisedë",
  "Built in Prishtina · Serving worldwide": "Krijuar në Prishtinë · Shërbime në gjithë botën",
  "Let's talk": "Të bisedojmë",
  "Academy": "Akademia",
  "Studio & Labs": "Studio & Labs",
  "Services": "Shërbimet",
  "About": "Rreth nesh",
  "Experience & credentials": "Përvoja dhe certifikimet",
  "Track Record": "Përvoja",
  "Founder Certifications": "Certifikimet e themeluesit",
  "Engineering First": "Inxhinieria në radhë të parë",
  "Learn by Building": "Mëso duke ndërtuar",
  "Security by Default": "Siguria si standard",
  "Local Roots, Global Reach": "Rrënjë lokale, shtrirje globale",
  "For a better experience, switch to desktop.": "Për përvojë më të mirë, përdor versionin desktop.",
  "Fastest response — I read every message": "Përgjigjja më e shpejtë — i lexoj çdo mesazh",
  "Send a brief — I’ll reply with a plan and timeline within 24 hours.": "Dërgo një përshkrim — do të përgjigjem me plan dhe afat brenda 24 orëve.",
  "Engineering-first software studio and tech academy built in Prishtina.": "Studio softuerike dhe akademi teknologjike me fokus në inxhinieri, e ndërtuar në Prishtinë.",
  "Core stack & focus": "Teknologjitë dhe fushat kryesore",
  "Founded in Kosovo by an engineer who builds and teaches.": "Themeluar në Kosovë nga një inxhinier që ndërton dhe ligjëron.",
  "Three pillars under one roof": "Tri shtylla nën një kulm",
  "Products & client systems": "Produkte dhe sisteme për klientë",
  "Full-stack business software, security & Web3 engineering, plus over 163 websites made for local businesses across Kosovo.": "Softuer biznesi full-stack, inxhinieri sigurie dhe Web3, si dhe mbi 163 uebfaqe për biznese lokale në Kosovë.",
  "Local sectors where we built a digital presence": "Sektorët lokalë ku kemi krijuar prezencë digjitale",
  "Request live examples / a quote": "Kërko shembuj live / ofertë",
  "View all repositories on GitHub": "Shiko të gjitha projektet në GitHub",
  "Send a brief — I'll reply with a plan and timeline within 24 hours.": "Dërgo një përshkrim — do të përgjigjem me plan dhe afat brenda 24 orëve.",
}

type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (english: string) => string
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en")

  useEffect(() => {
    const saved = window.localStorage.getItem("aquilynx-locale")
    if (saved === "en" || saved === "sq") setLocale(saved)
  }, [])

  useEffect(() => {
    window.localStorage.setItem("aquilynx-locale", locale)
    document.documentElement.lang = locale
  }, [locale])

  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    setLocale,
    t: (english) => locale === "sq" ? translations[english] ?? english : english,
  }), [locale])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error("useLocale must be used inside LocaleProvider")
  return value
}
