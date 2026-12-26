/* ==========================================================================
   PORTFOLIO — SITE CONFIGURATION
   -------------------------------------------------------------------------
   This is the only file you need to edit to make the site yours.
   Replace the example details (name, email, projects, experience, links)
   with your own. Then refresh the browser — no build step required.

   TIPS
   • Keep URLs absolute (https://...) for social links.
   • Set "url" to a real case-study URL, or use "#" for now.
   • Add or remove projects/experience entries freely — the layout adapts.
   • For a profile photo, drop an image into assets/profile.jpg and set
     "profile" in the config below (see the "profile" field).
   ========================================================================== */

window.SITE = {
  /* ------------------------------------------------------------------ */
  /* Basic info                                                          */
  /* ------------------------------------------------------------------ */
  name: "Chong Li Heng",
  role: "Aspiring Software Engineer",
  title: "Chong Li Heng — Aspiring Software Engineer",
  description:
    "Aspiring Software engineer looking to make use of the latest technologies of today to bring better systems to our clients",
  /* Short front-page description shown under the profile name. */
  shortBio:
    "A Y1 Information and Communication System student Majoring in Software Engineering @ SIT",
  location: "Singapore",
  email: "lihengpc@gmail.com",
  availability: "Available for new projects",
  availabilityShort: "Studying @ SIT",

  /* Set to "assets/profile.jpg" to show a photo in the hero circle and About portrait. */
  profile: "",

  /* ------------------------------------------------------------------ */
  /* Hero                                                                */
  /* ------------------------------------------------------------------ */
  headline: ["I build software", "that feels", "exactly like how you want it"],
  lede: "I'm have been building software for a combined 4 years of learning, turning complex ideas into fast, accessible products. I care about the details users never see — while chasing for systems that never break.",
  roles: ["Full-stack engineer"],
  meta: [
    { label: "Based in", value: "Singapore" },
    { label: "Focus", value: "Effective Systems" },
    { label: "Experience", value: "0 years" }
  ],

  /* ------------------------------------------------------------------ */
  /* Tech marquee                                                        */
  /* ------------------------------------------------------------------ */
  tech: [
    "TypeScript",
    "React",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "HTML",
    "Javascript",
    "C++",
    "C",
    "Python",
    "HTML",
    "CSS",
    "Github",
    "Java",
    "MongoDB"
  ],

  /* ------------------------------------------------------------------ */
  /* Stats                                                               */
  /* ------------------------------------------------------------------ */
  stats: [
    { value: 6, suffix: "+", label: "Years shipping products" },
    { value: 30, suffix: "+", label: "Projects delivered" },
    { value: 8, label: "Product teams supported" }
  ],

  /* ------------------------------------------------------------------ */
  /* About                                                               */
  /* ------------------------------------------------------------------ */
  about: {
    titleLines: ["Detail is a feature,", "not an afterthought."],
    lead: "I like problems in the messy middle: a feature that sounds simple but touches auth, data, performance and a dozen edge cases. I start with the user, then reach for the simplest system that can carry it.",
    paragraphs: [
      "Over the past six years I've worked across product and engineering teams, shipping dashboards, developer tools and consumer experiences. My sweet spot is the boundary between design and engineering — turning a fuzzy brief into interfaces that feel obvious and code that's easy to change.",
      "These days I lean toward product engineering: close to the design, comfortable in a codebase, and happiest when a release quietly happens without a war room. I write a lot of tests, a lot of documentation, and very few clever one-liners."
    ],
    values: [
      {
        index: "01",
        title: "Clarity over cleverness",
        text: "Readable code and clear communication move faster than impressive abstractions."
      },
      {
        index: "02",
        title: "Measure, then decide",
        text: "I'd rather ship a small thing, watch how it's used, and iterate with evidence."
      },
      {
        index: "03",
        title: "Own the whole path",
        text: "From first sketch to monitoring and maintenance, I stay close to the outcome."
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* Projects                                                            */
  /* ------------------------------------------------------------------ */
  /* Set any of these to false to hide that section and its links.       */
  showWork: false,
  showAbout: false,
  showExperience: false,

  /* visual can be: "atlas" | "relay" | "orbit"                         */
  /* Add "wide": true to make the last project span the full row.        */
  projects: [
    {
      index: "01",
      type: "SaaS platform",
      title: "Atlas",
      subtitle: "Analytics",
      description:
        "A real-time analytics workspace for teams who need to spot signal in noisy data. Designed for dense tables, fast filtering and a calm reading experience.",
      tags: ["TypeScript", "Go", "React", "PostgreSQL"],
      result: { value: "2.4M", label: "events / day" },
      visual: "atlas",
      url: "#"
    },
    {
      index: "02",
      type: "Realtime collaboration",
      title: "Relay",
      subtitle: "Design tools",
      description:
        "A collaborative canvas where multiple people can edit, comment and move ideas together without the screen ever feeling stuck.",
      tags: ["WebSockets", "CRDT", "React", "TypeScript"],
      result: { value: "<160ms", label: "sync latency" },
      visual: "relay",
      url: "#"
    },
    {
      index: "03",
      type: "Developer platform",
      title: "Orbit",
      subtitle: "API infrastructure",
      description:
        "An API gateway and observability layer that gives teams one place to manage traffic, quotas and alerts without writing bespoke glue.",
      tags: ["Go", "GraphQL", "Kubernetes", "OpenTelemetry"],
      result: { value: "99.99%", label: "uptime" },
      visual: "orbit",
      wide: true,
      url: ""
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Experience                                                          */
  /* ------------------------------------------------------------------ */
  experience: [
    {
      period: "2023 — Present",
      role: "Senior Software Engineer",
      company: "Northwind Labs",
      location: "Berlin · Remote",
      summary:
        "Lead the product engineering team for a B2B analytics platform. Shaped the migration to a shared design system, cut release friction and mentored three engineers.",
      tags: ["Leadership", "TypeScript", "Go", "Product"]
    },
    {
      period: "2021 — 2023",
      role: "Software Engineer",
      company: "Kite",
      location: "Remote",
      summary:
        "Built realtime collaboration features and internal tooling. Owned the front-end architecture for a design tool used by 40k weekly users.",
      tags: ["WebSockets", "React", "Performance"]
    },
    {
      period: "2019 — 2021",
      role: "Full-stack Developer",
      company: "Studio Halo",
      location: "Lisbon",
      summary:
        "Delivered marketing sites and customer portals end to end, from database schema to deployment pipeline.",
      tags: ["Node.js", "Rails", "CSS"]
    },
    {
      period: "2017 — 2019",
      role: "Engineering Intern",
      company: "Fractal Systems",
      location: "Munich",
      summary:
        "Worked on internal tooling and automated the test suite, reducing release time by half.",
      tags: ["Python", "Testing", "CI"]
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Social links                                                        */
  /* ------------------------------------------------------------------ */
  socials: [
    { label: "GitHub", href: "https://github.com/yourhandle" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/yourhandle" },
    // { label: "X", href: "https://x.com/yourhandle" }
  ],

  /* ------------------------------------------------------------------ */
  /* Footer                                                              */
  /* ------------------------------------------------------------------ */
  footerNote: "Built as a template. Edit config.js to make it yours."
};
