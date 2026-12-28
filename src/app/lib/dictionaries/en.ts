/**
 * English texts of the site. Approved copy: docs/copy.md; don't edit texts here without updating it.
 * The German dictionary (de.ts) has the same shape. The contact form's texts live in
 * src/app/(site)/contact/validation.ts (they are needed in the browser too).
 *
 * Rich text is a list of parts: a plain string, or { highlight } for a phrase in copper (`text-highlight`).
 * ⁠ (word joiner) keeps «Oct–Nov» on one line when the text wraps.
 */

/** Text with phrases in copper: «I design … <people like> …». */
export type RichText = (string | { highlight: string })[];

/** A quote on the About page. */
export type Testimonial = {
  name: string;
  role: string;
  /** Language of the quote when it differs from the page's, for screen readers. */
  lang?: string;
  /** The quote is a translation and gets the «Translated from Ukrainian» note. */
  translated?: boolean;
  /** The case the quote is about: its address (slug) and the link under the quote. */
  work: { slug: string; label: string };
  /** Paragraphs of the quote, with one phrase in copper. */
  quote: RichText[];
};

export const en = {
  site: {
    title: "Liudmyla Khlystun | UX/UI Designer",
    description: "Portfolio of Liudmyla Khlystun, UX/UI Designer and AI UX/UI Engineer.",
    shareImageAlt: "Liudmyla Khlystun, UX/UI Designer & AI UX/UI Engineer",
  },
  nav: {
    items: [
      { label: "About", path: "/about" },
      { label: "Works", path: "/work" },
      { label: "Contact", path: "/contact" },
    ],
    label: "Main",
    menu: "Menu",
    languages: "Language",
  },
  common: {
    /** Added for screen readers to links that open in a new tab. */
    newTab: " (opens in a new tab)",
    /** Read between the steps of a path line («Teaching → UX/UI»). */
    then: ", then ",
    allWorks: "All works",
    tags: "Tags: ",
  },
  home: {
    title: "Liudmyla Khlystun | UX/UI Designer",
    description:
      "Portfolio of Liudmyla Khlystun, UX/UI Designer and AI UX/UI Engineer: case studies of mobile apps and web services, from research to UI.",
    hero: {
      title: [
        "I design intuitive products that ",
        { highlight: "people like" },
        " and that ",
        { highlight: "work for business" },
        ".",
      ] as RichText,
      lead: [
        "UX/UI Designer & AI UX/UI Engineer with a ",
        { highlight: "teaching background" },
        ", turning complex information into ",
        { highlight: "clear digital products" },
        " for startups and tech companies.",
      ] as RichText,
      contactButton: "Get in touch",
      cvButton: "Download CV",
      /** The CV in the page's language. */
      cvHref: "/cv/CV_Liudmyla_Khlystun.pdf",
      photoAlt: "Liudmyla Khlystun",
      path: ["20 years of teaching", "UX/UI", "AI"],
    },
    cases: {
      title: "Selected works",
      /** Card texts by case address (slug); `label` is the product type on the pocket front. Order and covers: src/components/sections/Cases.tsx. */
      items: {
        "old-lion-book-app": {
          title: "Old Lion: One App for Every Book",
          label: "Mobile app",
          description: "GoIT School internship for Old Lion Publishing House · Oct⁠–⁠Nov 2026",
        },
        "fluentia-language-learning-app": {
          title: "Fluentia: Learn by Live Practice",
          label: "Mobile app",
          description: "GoIT School course project · Aug⁠–⁠Sep 2026",
        },
        "healthmate-web-service": {
          title: "HealthMate: Simple Health Tracking",
          label: "Web service",
          description: "GoIT School course project · Jun⁠–⁠Jul 2026",
        },
        "portfolio-website": {
          title: "Portfolio: Meet Me at a Glance",
          label: "Website",
          description: "GoIT School course project · Nov⁠–⁠Dec 2026",
        },
      } as Record<string, { title: string; label: string; description: string }>,
    },
    areas: {
      title: "What I do",
      label: "Areas of work",
      pause: "Pause",
      play: "Play",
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
      title: "About me",
      text: "Hi! I'm Liudmyla, a UX/UI Designer and AI UX/UI Engineer. I create digital products where design, technology and artificial intelligence come together. I design user-centred interfaces, build user flows, create wireframes and prototypes, and use AI tools to speed up research, explore ideas and improve the design process.",
      readMore: "Read more",
      /** Read after «Read more» by screen readers only. */
      readMoreHidden: " about me",
      stats: [
        { value: "20", label: "years of teaching English" },
        { value: "2026", label: "in UX/UI design since March" },
        { value: "4", label: "case studies" },
      ],
    },
    contacts: {
      label: "Get in touch",
      title: "Open to full-time roles as a UX/UI Designer or AI UX/UI Engineer",
      lead: "From startups to large tech companies.",
      groups: [
        {
          title: "Work preferences",
          items: ["Full-time", "Remote or hybrid", "Open to international opportunities", "From January 2027"],
        },
        { title: "Languages", items: ["English C1", "German C1", "Ukrainian and Russian native"] },
      ],
      moreBefore: "Other ways to reach me are on the ",
      moreLink: "Contact page",
    },
  },
  about: {
    title: "About | Liudmyla Khlystun",
    description:
      "From 20 years of teaching English to UX/UI design and AI tools: how Liudmyla Khlystun works and what she brings to a product team.",
    story: {
      label: "About me",
      thesis: ["I came from ", { highlight: "teaching" }, " to designing ", { highlight: "clear digital products" }, "."] as RichText,
      photoAlt: "Liudmyla at a viewpoint above a forest and sandstone rocks",
      steps: [
        {
          label: "Teaching",
          text: "I have over 20 years of experience teaching English. Throughout this journey, I have learned to understand people’s needs, analyse information, and explain complex ideas in a simple and accessible way.",
        },
        {
          label: "UX/UI",
          text: "Today, I apply these skills to UX/UI design, creating intuitive digital products that are clear, useful, and enjoyable to use.",
        },
        {
          label: "Growth",
          text: "I am committed to continuous growth, exploring emerging technologies, artificial intelligence, and new languages.",
        },
        {
          label: "Life",
          text: "In my free time, I enjoy running and an active lifestyle — it keeps me energised, open to new ideas, and helps me balance work, growth, and rest.",
        },
      ],
    },
    ai: {
      title: "How I work with AI",
      intro:
        "I go through the whole process, from research to interactive prototypes, and use AI tools at every step. Here is how it worked in Old Lion.",
      // The tool stands large on the card, so the sentence below it doesn't repeat the tool's name.
      stages: [
        {
          stage: "Research",
          tool: "Copilot",
          text: "Analysed reviews of competing apps and turned them into a list of user pain points.",
        },
        { stage: "Interfaces", tool: "Claude", text: "Created the app’s interfaces." },
        { stage: "Illustrations", tool: "ChatGPT, Recraft", text: "Made the illustrations." },
        { stage: "Motion", tool: "Figma Make", text: "Created the animations." },
        { stage: "Code", tool: "AI-assisted code", text: "I also build code with AI, though I’m not a professional developer." },
      ],
    },
    testimonials: {
      title: "What people say",
      /** Shown under a quote that is a translation. The originals: docs/copy.md, «Відгуки». */
      translated: "Translated from Ukrainian",
      items: [
        {
          name: "Olya Khodakovska",
          role: "Head of E-commerce, Old Lion Publishing House",
          translated: true,
          work: { slug: "old-lion-book-app", label: "Old Lion case study" },
          quote: [
            ["The work (Book Mobile App) is well structured, with carefully thought-out logic. It is vivid and dynamic, and I liked it."],
            [
              "The “Book of the Week” idea is great. It’s a good way to promote a particular book, and ",
              { highlight: "we may use something similar on the new website" },
              ".",
            ],
          ],
        },
        {
          name: "Kyrylo Tarasenko",
          role: "Design Mentor, GoIT",
          work: { slug: "old-lion-book-app", label: "Old Lion case study" },
          quote: [
            [
              "It was a pleasure to work with Liudmyla on a project for the Old Lion Publishing House. The final case combines a thoughtful user experience with ",
              { highlight: "a visual style that reflects the brand’s character" },
              ". I appreciate her attention to detail and commitment to improving the work at every stage.",
            ],
          ],
        },
        {
          name: "Liliia Pipiia",
          role: "Mentor, GoIT",
          translated: true,
          work: { slug: "portfolio-website", label: "Portfolio case study" },
          quote: [
            [
              "You worked constructively with feedback, looked for solutions and improved your project at every stage. The result is a professional portfolio website that demonstrates ",
              { highlight: "your skills in design and in working with AI" },
              ".",
            ],
          ],
        },
      ] as Testimonial[],
    },
    cta: {
      title: "Open to full-time roles from January 2027",
      text: "Remote or hybrid, open to international opportunities.",
      button: "Get in touch",
    },
  },
  contact: {
    title: "Contact | Liudmyla Khlystun",
    description:
      "Get in touch with Liudmyla Khlystun, UX/UI Designer and AI UX/UI Engineer, open to full-time roles: send a message or find her on LinkedIn and Behance.",
    intro: {
      title: "Contact",
      text: "Tell me about your project or just say hello. I reply within one business day.",
    },
    formTitle: ["Or ", { highlight: "write to me" }, " here"] as RichText,
    channels: {
      title: "Ways to reach me",
      copy: "Copy email",
      copied: "Copied",
      copiedStatus: "Email copied",
      copyFailed: "Couldn't copy the email. The address is lyudmila.et@gmail.com.",
      /** The resume in the page's language comes first; `lang` marks the other language for screen readers. */
      resumes: [
        { href: "/cv/CV_Liudmyla_Khlystun.pdf", label: "Resume (PDF)", lang: undefined as string | undefined },
        { href: "/cv/Lebenslauf_Liudmyla_Khlystun.pdf", label: "Lebenslauf (PDF, Deutsch)", lang: "de" as string | undefined },
      ],
    },
  },
  work: {
    title: "Works | Liudmyla Khlystun",
    description: "Case studies by Liudmyla Khlystun, UX/UI Designer: research, user flows, UI and design systems.",
    list: {
      title: "Works",
      intro: "Case studies of products I designed, from research to interactive prototypes.",
      empty: "Case studies are on their way. Please check back soon.",
    },
    case: {
      role: "Role",
      year: "Year",
      tags: "Tags",
      /** Name of the case text for screen readers. */
      content: "Case study",
      more: "More work",
    },
  },
};

export type Dictionary = typeof en;
