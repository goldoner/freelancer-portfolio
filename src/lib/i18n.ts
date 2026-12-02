export type Lang = "en" | "de";

// Text wrapped in **double asterisks** is rendered highlighted (see RichText).
export const translations = {
  en: {
    nav: {
      about: "About",
      stack: "Skills",
      experience: "Experience",
      contact: "Contact",
      cta: "Get in touch",
      hintLight: "Try light mode ☀️",
      hintDark: "Try dark mode 🌙",
    },
    hero: {
      badge: "Open to Tech Lead opportunities · Vienna, Austria",
      desc:
        "7 years building backend and full-stack systems with Java & Spring Boot. Now Senior Software Engineer and acting technical lead at **Wüstenrot**, specialising in",
      focus: "Microservices · Kafka · OpenShift",
      cta: "Get in touch",
      scroll: "Scroll to explore",
    },
    about: {
      label: "About",
      title: "The story behind the engineer",
      stats: [
        { label: "Years with Java & Spring Boot" },
        { label: "Engineers in the team I help lead" },
        { label: "Industries: insurance, automotive & energy" },
        { label: "From legacy to the latest Java" },
      ],
      paragraphs: [
        "I studied Computer Science at the **University of Salzburg** and quickly gravitated toward backend systems — the invisible machinery that makes everything else work.",
        "I started out on Fiverr, building messenger bots and small backends for international clients. At **GridData** in Germany I built CI/CD pipelines, a tool that turns messy customer grid data into structured input, and algorithms for network topology processing.",
        "At **Porsche Informatik** in Vienna I worked on DasWeltAuto, the VW Group's used-car platform. I cut vehicle search to millisecond response times, split a monolith into Spring Boot microservices along DDD boundaries, and moved delivery from Jenkins to OpenShift.",
        "Since 2025 I build insurance platforms at **Wüstenrot**: I introduced Kafka-based event-driven integration, lead the migration from IBM DB2 to PostgreSQL, and act as technical lead in a 12-person team — growing toward a Tech Lead role.",
      ],
      highlightLocation: "Location",
      highlightDegree: "Degree",
      highlightLanguages: "Languages",
      highlightFocus: "Focus",
      focusValue: "Backend & Full-Stack",
      setsApart: "What I bring to a team",
      usps: [
        {
          title: "Technical leadership",
          desc: "Acting tech lead in a 12-person team — mentoring and onboarding developers, shaping architectural decisions, and setting code-review and architecture guidelines.",
        },
        {
          title: "Modernisation at scale",
          desc: "Monolith-to-microservices migrations with DDD-based boundaries, IBM DB2 to PostgreSQL, and keeping services on the latest Java and Spring Boot releases.",
        },
        {
          title: "Event-driven architecture",
          desc: "Apache Kafka and RabbitMQ to decouple core systems in insurance and automotive retail — on OpenShift, Kubernetes and Docker.",
        },
        {
          title: "AI-assisted development",
          desc: "Claude Code, Codex and Qwen are part of my daily workflow — faster iteration, with the same review discipline applied to every change.",
        },
      ],
    },
    stack: {
      label: "Skills",
      title: "Tools of the trade",
      subtitle: "The stack I use in production, grouped by domain.",
      coreLegend: "Core skills",
      categories: [
        { label: "Languages" },
        { label: "Backend" },
        { label: "Architecture" },
        { label: "Frontend" },
        { label: "Databases" },
        { label: "Cloud & DevOps" },
        { label: "Security & Quality" },
        { label: "AI-Assisted Development" },
      ],
    },
    experience: {
      label: "Experience",
      title: "Where I've worked",
      fullTime: "Full-time",
      freelance: "Freelance",
      current: "Current",
      education: "Education, Training & Conferences",
      university: "University",
      degree: "BSc Computer Science",
      school: "University of Salzburg · 2019–2023",
      conference: "Conference",
      jobs: [
        {
          location: "Vienna, Austria",
          period: "Jan 2025 – Present",
          domain: "Insurance & internal platforms",
          bullets: [
            "Build backend services and Angular frontends for insurance products and internal platforms (Java 21/25, Spring Boot 3.5/4, OpenShift)",
            "Introduced event-driven integration with **Apache Kafka**, decoupling core insurance systems",
            "Lead the migration of legacy data and services from **IBM DB2 to PostgreSQL**",
            "Upgraded services to the latest Java and Spring Boot releases",
            "Act as technical lead in a **12-person team**: mentor and onboard developers, shape architectural decisions, and set code-review and architecture guidelines",
          ],
        },
        {
          location: "Vienna, Austria",
          period: "Jan 2023 – Jan 2025",
          domain: "Automotive retail (VW Group)",
          bullets: [
            "Developed **DasWeltAuto**, the used-car platform of the VW Group",
            "Cut vehicle search response times on DasWeltAuto to **milliseconds** through query optimisation",
            "Migrated a monolith to Spring Boot microservices with DDD-based service boundaries and RabbitMQ messaging; moved delivery from Jenkins to OpenShift",
            "Delivered the new DasWeltAuto website design end to end, from backend APIs to the Angular frontend",
            "Mentored junior developers, ran code reviews, and strengthened test coverage with JUnit",
          ],
        },
        {
          location: "Traunstein, Germany",
          period: "Apr 2021 – Dec 2022",
          domain: "Energy grid software",
          bullets: [
            "Built and maintained CI/CD pipelines with GitLab CI, Jenkins and Docker",
            "Developed a tool that parses and structures unorganised customer grid data for further processing",
            "Implemented and adapted algorithms for network topology data processing",
            "Developed custom software for Raspberry Pi-based devices",
          ],
        },
        {
          location: "Remote",
          period: "Nov 2019 – Mar 2021",
          domain: "International clients",
          bullets: [
            "Built messenger bots and small backend applications for international clients",
            "Contributed to open-source projects",
          ],
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Let's talk",
      subtitle:
        "Looking for a Tech Lead or senior engineer — or just want to talk Java, architecture or event-driven systems? I'd love to hear from you.",
      emailLabel: "Email",
      locationLabel: "Location",
      locationValue: "Vienna, Austria",
      send: "Send me a message",
      footer: "Aleksandr Grek · Vienna, Austria",
    },
  },

  de: {
    nav: {
      about: "Über mich",
      stack: "Skills",
      experience: "Erfahrung",
      contact: "Kontakt",
      cta: "Kontakt aufnehmen",
      hintLight: "Hellmodus probieren ☀️",
      hintDark: "Dunkelmodus probieren 🌙",
    },
    hero: {
      badge: "Offen für Tech-Lead-Positionen · Wien, Österreich",
      desc:
        "7 Jahre Entwicklung von Backend- und Full-Stack-Systemen mit Java & Spring Boot. Heute Senior Software Engineer und technischer Lead bei **Wüstenrot**, mit Schwerpunkt auf",
      focus: "Microservices · Kafka · OpenShift",
      cta: "Kontakt aufnehmen",
      scroll: "Scrollen zum Entdecken",
    },
    about: {
      label: "Über mich",
      title: "Die Geschichte hinter dem Engineer",
      stats: [
        { label: "Jahre mit Java & Spring Boot" },
        { label: "Entwickler:innen in meinem Team" },
        { label: "Branchen: Versicherung, Automobil & Energie" },
        { label: "Von Legacy zum neuesten Java" },
      ],
      paragraphs: [
        "Ich habe Informatik an der **Universität Salzburg** studiert und mich schnell für Backend-Systeme begeistert — die unsichtbare Maschinerie, die alles andere am Laufen hält.",
        "Angefangen habe ich auf Fiverr mit Messenger-Bots und kleinen Backends für internationale Kunden. Bei **GridData** in Deutschland baute ich CI/CD-Pipelines, ein Tool, das unstrukturierte Netzdaten von Kunden aufbereitet, sowie Algorithmen zur Verarbeitung von Netztopologien.",
        "Bei **Porsche Informatik** in Wien arbeitete ich an DasWeltAuto, der Gebrauchtwagenplattform des VW-Konzerns. Ich brachte die Fahrzeugsuche auf Antwortzeiten im Millisekundenbereich, zerlegte einen Monolithen entlang von DDD-Grenzen in Spring-Boot-Microservices und stellte die Auslieferung von Jenkins auf OpenShift um.",
        "Seit 2025 entwickle ich Versicherungsplattformen bei **Wüstenrot**: Ich habe Kafka-basierte, event-getriebene Integration eingeführt, leite die Migration von IBM DB2 zu PostgreSQL und agiere als technischer Lead in einem 12-köpfigen Team — mit dem Ziel einer Tech-Lead-Rolle.",
      ],
      highlightLocation: "Standort",
      highlightDegree: "Abschluss",
      highlightLanguages: "Sprachen",
      highlightFocus: "Schwerpunkt",
      focusValue: "Backend & Full-Stack",
      setsApart: "Was ich ins Team einbringe",
      usps: [
        {
          title: "Technische Führung",
          desc: "Technischer Lead in einem 12-köpfigen Team — Mentoring und Onboarding von Entwickler:innen, Architekturentscheidungen sowie Richtlinien für Code-Reviews und Architektur.",
        },
        {
          title: "Modernisierung im großen Maßstab",
          desc: "Migrationen vom Monolithen zu Microservices mit DDD-basierten Grenzen, von IBM DB2 zu PostgreSQL und auf die neuesten Java- und Spring-Boot-Versionen.",
        },
        {
          title: "Event-getriebene Architektur",
          desc: "Apache Kafka und RabbitMQ zur Entkopplung von Kernsystemen in Versicherung und Automobilhandel — auf OpenShift, Kubernetes und Docker.",
        },
        {
          title: "KI-gestützte Entwicklung",
          desc: "Claude Code, Codex und Qwen sind Teil meines Arbeitsalltags — schnellere Iteration bei gleicher Review-Disziplin für jede Änderung.",
        },
      ],
    },
    stack: {
      label: "Skills",
      title: "Werkzeuge des Handwerks",
      subtitle: "Mein Produktions-Stack, nach Bereichen gegliedert.",
      coreLegend: "Kernkompetenzen",
      categories: [
        { label: "Sprachen" },
        { label: "Backend" },
        { label: "Architektur" },
        { label: "Frontend" },
        { label: "Datenbanken" },
        { label: "Cloud & DevOps" },
        { label: "Sicherheit & Qualität" },
        { label: "KI-gestützte Entwicklung" },
      ],
    },
    experience: {
      label: "Erfahrung",
      title: "Meine berufliche Laufbahn",
      fullTime: "Vollzeit",
      freelance: "Freiberuflich",
      current: "Aktuell",
      education: "Ausbildung, Weiterbildung & Konferenzen",
      university: "Universität",
      degree: "BSc Informatik",
      school: "Universität Salzburg · 2019–2023",
      conference: "Konferenz",
      jobs: [
        {
          location: "Wien, Österreich",
          period: "Jan. 2025 – heute",
          domain: "Versicherung & interne Plattformen",
          bullets: [
            "Entwicklung von Backend-Services und Angular-Frontends für Versicherungsprodukte und interne Plattformen (Java 21/25, Spring Boot 3.5/4, OpenShift)",
            "Einführung event-getriebener Integration mit **Apache Kafka** zur Entkopplung zentraler Versicherungssysteme",
            "Leitung der Migration von Legacy-Daten und -Services von **IBM DB2 zu PostgreSQL**",
            "Aktualisierung der Services auf die neuesten Java- und Spring-Boot-Versionen",
            "Technischer Lead in einem **12-köpfigen Team**: Mentoring und Onboarding, Mitgestaltung von Architekturentscheidungen sowie Richtlinien für Code-Reviews und Architektur",
          ],
        },
        {
          location: "Wien, Österreich",
          period: "Jan. 2023 – Jan. 2025",
          domain: "Automobilhandel (VW-Konzern)",
          bullets: [
            "Entwicklung von **DasWeltAuto**, der Gebrauchtwagenplattform des VW-Konzerns",
            "Fahrzeugsuche auf DasWeltAuto durch Query-Optimierung auf Antwortzeiten im **Millisekundenbereich** gebracht",
            "Migration eines Monolithen zu Spring-Boot-Microservices mit DDD-basierten Service-Grenzen und RabbitMQ; Umstellung der Auslieferung von Jenkins auf OpenShift",
            "Umsetzung des neuen DasWeltAuto-Webdesigns end-to-end, von Backend-APIs bis zum Angular-Frontend",
            "Mentoring von Junior-Entwickler:innen, Code-Reviews und höhere Testabdeckung mit JUnit",
          ],
        },
        {
          location: "Traunstein, Deutschland",
          period: "Apr. 2021 – Dez. 2022",
          domain: "Software für Energienetze",
          bullets: [
            "Aufbau und Betrieb von CI/CD-Pipelines mit GitLab CI, Jenkins und Docker",
            "Entwicklung eines Tools, das unstrukturierte Netzdaten von Kunden für die Weiterverarbeitung aufbereitet",
            "Implementierung und Anpassung von Algorithmen zur Verarbeitung von Netztopologiedaten",
            "Entwicklung individueller Software für Raspberry-Pi-basierte Geräte",
          ],
        },
        {
          location: "Remote",
          period: "Nov. 2019 – März 2021",
          domain: "Internationale Kunden",
          bullets: [
            "Entwicklung von Messenger-Bots und kleinen Backend-Anwendungen für internationale Kunden",
            "Beiträge zu Open-Source-Projekten",
          ],
        },
      ],
    },
    contact: {
      label: "Kontakt",
      title: "Lassen Sie uns sprechen",
      subtitle:
        "Sie suchen einen Tech Lead oder Senior Engineer — oder möchten sich über Java, Architektur oder event-getriebene Systeme austauschen? Ich freue mich auf Ihre Nachricht.",
      emailLabel: "E-Mail",
      locationLabel: "Standort",
      locationValue: "Wien, Österreich",
      send: "Nachricht senden",
      footer: "Aleksandr Grek · Wien, Österreich",
    },
  },
};

export type Translations = typeof translations.en;
