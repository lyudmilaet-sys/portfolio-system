import type { Dictionary } from "./en";

/**
 * German texts of the site: docs/copy-de.md (draft translation, Dec 18, 2026; Liudmyla's choices recorded there:
 * KI, Projekte, Case Studies, Sie). Don't edit texts here without updating copy-de.md.
 * Same shape as en.ts; rich text parts in { highlight } are in copper.
 */
export const de: Dictionary = {
  site: {
    title: "Liudmyla Khlystun | UX/UI Designerin",
    description: "Portfolio von Liudmyla Khlystun, UX/UI Designerin und AI UX/UI Engineer.",
    shareImageAlt: "Liudmyla Khlystun, UX/UI Designerin & AI UX/UI Engineer",
  },
  nav: {
    items: [
      { label: "Über mich", path: "/about" },
      { label: "Projekte", path: "/work" },
      { label: "Kontakt", path: "/contact" },
    ],
    label: "Hauptnavigation",
    menu: "Menü",
    languages: "Sprache",
  },
  common: {
    newTab: " (öffnet in einem neuen Tab)",
    then: ", dann ",
    allWorks: "Alle Projekte",
    tags: "Tags: ",
  },
  home: {
    title: "Liudmyla Khlystun | UX/UI Designerin",
    description:
      "Portfolio von Liudmyla Khlystun, UX/UI Designerin und AI UX/UI Engineer: Case Studies zu mobilen Apps und Webservices, von der Recherche bis zum UI.",
    hero: {
      title: [
        "Ich gestalte intuitive Produkte, die ",
        { highlight: "Menschen mögen" },
        " und die ",
        { highlight: "sich für Unternehmen auszahlen" },
        ".",
      ],
      lead: [
        "UX/UI Designerin & AI UX/UI Engineer mit ",
        { highlight: "Lehrerfahrung" },
        ". Ich verwandle komplexe Informationen in ",
        { highlight: "klare digitale Produkte" },
        " für Start-ups und Tech-Unternehmen.",
      ],
      contactButton: "Kontakt aufnehmen",
      cvButton: "Lebenslauf herunterladen",
      cvHref: "/cv/Lebenslauf_Liudmyla_Khlystun.pdf",
      photoAlt: "Liudmyla Khlystun",
      path: ["20 Jahre Unterricht", "UX/UI", "KI"],
    },
    cases: {
      title: "Ausgewählte Projekte",
      items: {
        "old-lion-book-app": {
          title: "Old Lion: Eine App für jedes Buch",
          label: "Mobile App",
          description: "Praktikum bei der GoIT School für den Verlag Old Lion · Okt.⁠–⁠Nov. 2026",
        },
        "fluentia-language-learning-app": {
          title: "Fluentia: Sprachen lernen im echten Gespräch",
          label: "Mobile App",
          description: "Kursprojekt an der GoIT School · Aug.⁠–⁠Sep. 2026",
        },
        "healthmate-web-service": {
          title: "HealthMate: Gesundheit einfach im Blick",
          label: "Webservice",
          description: "Kursprojekt an der GoIT School · Juni⁠–⁠Juli 2026",
        },
        "portfolio-website": {
          title: "Portfolio: Ich auf einen Blick",
          label: "Website",
          description: "Kursprojekt an der GoIT School · Nov.⁠–⁠Dez. 2026",
        },
      },
    },
    areas: {
      title: "Was ich mache",
      label: "Arbeitsbereiche",
      pause: "Pause",
      play: "Abspielen",
      // Professional terms: German UX teams use them in English.
      items: [
        "UX/UI Design",
        "AI UX/UI Engineering",
        "UX Research",
        "Competitor Analysis",
        "User Flow",
        "Information Architecture",
        "Wireframing",
        "Prototyping",
        "UI Design",
        "Design Systems",
        "Interaction Design",
        "Figma",
        "AI Tools (Claude)",
      ],
    },
    about: {
      title: "Über mich",
      text: "Hallo! Ich bin Liudmyla, UX/UI Designerin und AI UX/UI Engineer. Ich entwickle digitale Produkte, in denen Design, Technologie und künstliche Intelligenz zusammenkommen. Ich gestalte nutzerzentrierte Interfaces, entwickle User Flows, erstelle Wireframes und Prototypen und nutze KI-Tools, um Recherchen zu beschleunigen, Ideen zu erkunden und den Designprozess zu verbessern.",
      readMore: "Mehr erfahren",
      readMoreHidden: " über mich",
      stats: [
        { value: "20", label: "Jahre Englischunterricht" },
        { value: "2026", label: "seit März im UX/UI Design" },
        { value: "4", label: "Case Studies" },
      ],
    },
    contacts: {
      label: "Kontakt aufnehmen",
      title: "Offen für Vollzeitstellen als UX/UI Designerin oder AI UX/UI Engineer",
      lead: "Von Start-ups bis zu großen Tech-Unternehmen.",
      groups: [
        {
          title: "Arbeitswünsche",
          items: ["Vollzeit", "Remote oder hybrid", "Offen für internationale Stellen", "Ab Januar 2027"],
        },
        { title: "Sprachen", items: ["Englisch C1", "Deutsch C1", "Ukrainisch und Russisch als Muttersprachen"] },
      ],
      moreBefore: "Weitere Kontaktwege finden Sie auf der ",
      moreLink: "Kontaktseite",
    },
  },
  about: {
    title: "Über mich | Liudmyla Khlystun",
    description:
      "Von 20 Jahren Englischunterricht zu UX/UI Design und KI-Tools: wie Liudmyla Khlystun arbeitet und was sie in ein Produktteam einbringt.",
    story: {
      label: "Über mich",
      thesis: ["Vom ", { highlight: "Unterrichten" }, " zum Gestalten ", { highlight: "klarer digitaler Produkte" }, "."],
      photoAlt: "Liudmyla an einem Aussichtspunkt über einem Wald und Sandsteinfelsen",
      steps: [
        {
          label: "Unterricht",
          text: "Ich habe über 20 Jahre Erfahrung als Englischlehrerin. Dabei habe ich gelernt, die Bedürfnisse von Menschen zu verstehen, Informationen zu analysieren und komplexe Inhalte einfach und verständlich zu erklären.",
        },
        {
          label: "UX/UI",
          text: "Heute setze ich diese Fähigkeiten im UX/UI Design ein und gestalte intuitive digitale Produkte, die klar, nützlich und angenehm zu bedienen sind.",
        },
        {
          label: "Entwicklung",
          text: "Ich entwickle mich ständig weiter und beschäftige mich mit neuen Technologien, künstlicher Intelligenz und neuen Sprachen.",
        },
        {
          label: "Leben",
          text: "In meiner Freizeit laufe ich gern und lebe aktiv – das gibt mir Energie, hält mich offen für neue Ideen und hilft mir, Arbeit, Weiterentwicklung und Erholung in Balance zu halten.",
        },
      ],
    },
    ai: {
      title: "Wie ich mit KI arbeite",
      intro:
        "Ich begleite den gesamten Prozess – von der Recherche bis zu interaktiven Prototypen – und nutze bei jedem Schritt KI-Tools. So hat es bei Old Lion funktioniert.",
      stages: [
        {
          stage: "Recherche",
          tool: "Copilot",
          text: "Bewertungen konkurrierender Apps analysiert und daraus eine Liste von Pain Points der Nutzer erstellt.",
        },
        { stage: "Interfaces", tool: "Claude", text: "Die Interfaces der App erstellt." },
        { stage: "Illustrationen", tool: "ChatGPT, Recraft", text: "Die Illustrationen erstellt." },
        { stage: "Motion", tool: "Figma Make", text: "Die Animationen erstellt." },
        { stage: "Code", tool: "KI-gestützter Code", text: "Mit KI schreibe ich auch Code, obwohl ich keine professionelle Entwicklerin bin." },
      ],
    },
    testimonials: {
      title: "Was andere sagen",
      /** Shown under a quote that is a translation. The originals: docs/copy.md, «Відгуки». */
      translated: "Aus dem Ukrainischen übersetzt",
      items: [
        {
          name: "Olya Khodakovska",
          role: "Head of E-Commerce, Verlag Old Lion",
          translated: true,
          quote: [
            "Die Arbeit (Book Mobile App) ist gut strukturiert und hat eine durchdachte Logik. Sie ist lebendig und dynamisch und hat mir gefallen. Besonders gefallen haben mir diese Punkte:",
            [
              "Das Banner auf der Startseite zieht sofort die Aufmerksamkeit auf sich, eine sehr gelungene Lösung.",
              "Die Idee mit dem „Buch der Woche“ ist toll. Das ist eine gute Möglichkeit, ein bestimmtes Buch zu bewerben, und vielleicht nutzen wir etwas Ähnliches auf der neuen Website.",
              "Die Farbe ist recht mutig, wirkt in der App aber stimmig.",
            ],
          ],
        },
        {
          name: "Kyrylo Tarasenko",
          role: "Design-Mentor, GoIT",
          // The author's own words, in English on both pages.
          lang: "en",
          quote: [
            "It was a pleasure to work with Liudmyla on a project for the Old Lion Publishing House. The project involved many iterations, and Liudmyla worked through the feedback consistently to bring the design to a cohesive result. The final case combines a thoughtful user experience with a visual style that reflects the brand’s character. I appreciate her attention to detail and commitment to improving the work at every stage.",
          ],
        },
        {
          name: "Liliia Pipiia",
          role: "Mentorin, GoIT",
          translated: true,
          quote: [
            "Während der Ausbildung haben Sie Verantwortungsbewusstsein, Sorgfalt im Detail und den aufrichtigen Wunsch gezeigt, sich weiterzuentwickeln. Sie sind konstruktiv mit Feedback umgegangen, haben nach Lösungen gesucht und Ihr Projekt in jeder Phase verbessert. Das Ergebnis ist eine professionelle Portfolio-Website, die Ihre Fähigkeiten im Design und in der Arbeit mit KI zeigt. Es war mir eine große Freude, Ihre Mentorin zu sein und Ihre berufliche Entwicklung zu verfolgen!",
          ],
        },
      ],
    },
    cta: {
      title: "Offen für Vollzeitstellen ab Januar 2027",
      text: "Remote oder hybrid, offen für internationale Stellen.",
      button: "Kontakt aufnehmen",
    },
  },
  contact: {
    title: "Kontakt | Liudmyla Khlystun",
    description:
      "Kontakt zu Liudmyla Khlystun, UX/UI Designerin und AI UX/UI Engineer, offen für Vollzeitstellen: Schreiben Sie eine Nachricht oder finden Sie sie auf LinkedIn und Behance.",
    intro: {
      title: "Kontakt",
      text: "Erzählen Sie mir von Ihrem Projekt oder sagen Sie einfach Hallo. Ich antworte innerhalb eines Werktags.",
    },
    formTitle: ["Oder ", { highlight: "schreiben Sie mir" }, " hier"],
    channels: {
      title: "So erreichen Sie mich",
      copy: "E-Mail kopieren",
      copied: "Kopiert",
      copiedStatus: "E-Mail-Adresse kopiert",
      copyFailed: "Die E-Mail-Adresse konnte nicht kopiert werden. Sie lautet lyudmila.et@gmail.com.",
      // German first (decision of Liudmyla, Dec 18, 2026); the English one is marked lang="en".
      resumes: [
        { href: "/cv/Lebenslauf_Liudmyla_Khlystun.pdf", label: "Lebenslauf (PDF, Deutsch)", lang: undefined },
        { href: "/cv/CV_Liudmyla_Khlystun.pdf", label: "Resume (PDF, English)", lang: "en" },
      ],
    },
  },
  work: {
    title: "Projekte | Liudmyla Khlystun",
    description: "Case Studies von Liudmyla Khlystun, UX/UI Designerin: Recherche, User Flows, UI und Designsysteme.",
    list: {
      title: "Projekte",
      intro: "Case Studies von Produkten, die ich gestaltet habe – von der Recherche bis zu interaktiven Prototypen.",
      empty: "Die Case Studies sind in Arbeit. Schauen Sie bald wieder vorbei.",
    },
    case: {
      role: "Rolle",
      year: "Jahr",
      tags: "Tags",
      content: "Case Study",
      more: "Weitere Projekte",
    },
  },
};
