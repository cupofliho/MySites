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
initials: "LH",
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
  roles: ["Software Engineering Student"],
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
    "SQL",
    "MongoDB",
    "Docker",
    "HTML",
    "Javascript",
    "C++",
    "Python",
    "HTML",
    "CSS",
    "Github",
    "Java",
    "Assembly",
    "Arduino",
    "CI/CD",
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
  showWork: true,
  showAbout: false,
  showExperience: true,

  /* visual can be: "atlas" | "relay" | "orbit"                         */
  /* Add "wide": true to make the last project span the full row.        */
  projects: [
    {
      index: "01",
      type: "Simple Flappy Bird Game",
      title: "Flappy Bird",
      subtitle: "AI Agent Project 1",
      description:
        "Experimented with AI agent coding capabilities for the first time.",
      tags: ["JavaScript", "Canvas", "HTML"],
      result: { value: "1", label: "self-contained file" },
      visual: "atlas",
      image: "assets/projects/flappy-bird.jpg",
      video: "assets/projects/flappy-bird.mp4",
      cta: "Play Flappy Bird",
      url: "./projects/flappy-bird.html"
    },
    
    {
      index: "02",
      type: "Platformer",
      title: "Transformers Run",
      subtitle: "Transform Run",
      description:
        "Second try with testing the AI agent with making games",
      tags: ["JavaScript", "CSS", "HTML"],
      result: { value: "1", label: "self-contained game" },
      visual: "orbit",
      image: "assets/projects/optimus-prime-2.jpg",
      video: "assets/projects/transformers-run.mp4?v=3",
      url: "./projects/optimus-prime-run.html",
      cta: "Play Transformers Run"
    },
    {
      index: "03",
      type: "Dashboard",
      title: "Dashboard v2",
      subtitle: "Orbit command center",
      description:
        "Asked AI to make something specific to track sessions, event and race dashboard with live data, filters, and a dark command-center layout.",
      tags: ["JavaScript", "TypeScript", "SQL.js"],
      result: { value: "10s", label: "data refresh" },
      visual: "relay",
      image: "assets/projects/dashboard-v2.jpg",
      video: "assets/projects/dashboard-v2.mp4?v=4",
      videoFallback: "assets/projects/dashboard-v2.webm?v=4",
      hoverVideo: "assets/projects/dashboard-v2-preview.mp4?v=1",
      cta: "View demo",
      videoOnClick: true
    },
    {
      index: "04",
      type: "Interactive 3D",
      title: "Galaxy Drift",
      subtitle: "Interactive galaxy",
      description:
        "This was the project that really impressed me, I asked AI to create an interactive galaxy and within 2 interations this was the result. From then on I knew I could trust AI agents to create good interactive UI",
      tags: ["Three.js", "React", "WebGL"],
      result: { value: "1", label: "self-contained page" },
      visual: "orbit",
      image: "assets/projects/galaxy-drift.jpg",
      video: "assets/projects/galaxy-drift.mp4?v=3",
      url: "./projects/galaxy-drift.html",
      cta: "Explore Galaxy Drift"
    },
  ],

  /* ------------------------------------------------------------------ */
  /* Experience                                                          */
  /* ------------------------------------------------------------------ */
  experience: [
    {
      period: "2026 — Present",
      role: "Software Engineering Major",
      company: "Singapore Institude of Technology",
      location: "Singapore",
      summary:
        "Learning the foundations again, building projects and connections",
      tags: ["Docker","Github", "CI/CD", "OOP", "Assembly", "Arduino","C++","Assembly","SQL","Python"]
    },
    {
      period: "2024",
      role: "Full Stack Software Engineer Intern",
      company: "NOK Asia",
      location: "Singapore",
      summary:
        "Developed and shipped a full-stack inventory management web application, modernized legacy web apps across both frontend and backend, and designed mobile UIs. Also contributed to internal communications by redesigning company intranet pages and producing milestone videos using copyright-free music.",
      tags: ["C++", "HTML", "CSS","Canva", "Adobe Illustrator"]
    },
    {
      period: "2021 — 2024",
      role: "Diploma in Infocomm and Media Engineeringh",
      company: "Nanyang Polytechnic",
      location: "Singapore",
      summary:
        "Started by IT Journey by learning the fundamentals here. Along the way specialised in Software.",
      tags: ["UX", "Testing", "Java", "Javascript", "CSS", "Python", "PHP", "PHPMyAdmin","SQL","MongoDB","Typescript","Adobe Photoshop","Adobe Illustrator","Node.js","C++","Java","Javascript","Docker","Github"]
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Social links                                                        */
  /* ------------------------------------------------------------------ */
  socials: [
    { label: "GitHub", href: "https://github.com/cupofliho" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/liheng-tech/" },
  ],

  /* ------------------------------------------------------------------ */
  /* Footer                                                              */
  /* ------------------------------------------------------------------ */
  footerNote: ""
};
