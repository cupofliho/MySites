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
  heroGreeting: "hi im li heng",
  heroCurrently: "Currently — Information and communication technology student @ SIT, majoring in Software development",
  roles: ["Software Engineering Student"],
  meta: [
    { label: "Based in", value: "Singapore" },
    { label: "Focus", value: "Effective Systems" },
    { label: "Experience", value: "0 years" }
  ],

  /* ------------------------------------------------------------------ */
  /* Tech stack                                                          */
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
    { value: 2, label: "Institutions" },
    { value: 1, label: "Industry internship" }
  ],

  /* ------------------------------------------------------------------ */
  /* About                                                               */
  /* ------------------------------------------------------------------ */
  about: {
    titleLines: ["Hi, I'm Li Heng.", "ICT student @ SIT"],
    lead: "I am currently an Information and Communication Technology Student @ Singapore Institute of Technology, majoring in Software Engineering.",
    paragraphs: [
      "I started studying IT by learning through W3Schools, Stack Overflow and practice. In this day and age, AI has become an essential tool to speed up projects and bridge the knowledge gap. I am focused on building clean, scalable, and user-focused applications, and exploring how AI can help me produce solutions in a much quicker time span. I enjoy learning about new technologies, and I love exploring and tuning the tools I have on hand."
    ],
    values: [
      {
        index: "01",
        title: "School Prize Presentation Web App",
        text: "Final Year Project @ Nanyang Polytechnic. Built a web app that changes presentation slides according to the order students registered for attendance, makes taking attendance easy via QR code, arranges students automatically according to planned seating, assigns seats for different groups (module leads, Yr1–Yr3), and exports student attendance. [TypeScript, Node.js, MongoDB]"
      },
      {
        index: "02",
        title: "Gesture-Based Computer Controls",
        text: "Module Project @ Nanyang Polytechnic. Used ultrasonic sensors and an Arduino Uno to let gestures play games and control YouTube. [Arduino, Python]"
      },
      {
        index: "03",
        title: "Parts Order & Inventory Dashboard",
        text: "Internship Project @ NOK Asia. Redesigned an old dashboard with a fresh look, added progress bars and drop-down menus for easier data viewing, and gathered feedback in meetings before implementing it. [C++, HTML, CSS]"
      }
    ],
    focus: [
      "Building software to streamline daily tasks for me, my family and friends",
      "Taking on AWS certs and AI courses from Anthropic",
      "Exploring GitHub repositories for better AI usage",
      "Fine-tuning AI agents to produce software that is straightforward and effective",
      "Experimenting with local AI models on consumer hardware",
      "Exploring AI skills for effective token usage"
    ],
    closing: "Always looking forward to meeting with all kinds of people! Do reach out to collaborate on projects or discuss opportunities."
  },

  /* ------------------------------------------------------------------ */
  /* Projects                                                            */
  /* ------------------------------------------------------------------ */
  /* Set any of these to false to hide that section and its links.       */
  showWork: true,
  showAbout: true,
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
    {
      index: "05",
      type: "Interactive 3D",
      title: "Anatomy Atlas",
      subtitle: "Interactive anatomy explorer",
      description:
        "A searchable 3D anatomy atlas with 196 structures across muscles, organs, bones, vessels and nerves. Explore the body, inspect each structure, and run contraction and relaxation motions.",
      tags: ["Three.js", "React", "TypeScript", "WebGL"],
      result: { value: "196", label: "structures" },
      image: "assets/projects/anatomy-atlas.jpg",
      url: "./projects/anatomy-atlas/index.html",
      cta: "Explore Anatomy Atlas",
      wide: true
    },
    {
      index: "06",
      type: "Workshop game",
      title: "Bolt & Blueprint",
      subtitle: "Build your car",
      description:
        "A small Three.js workshop puzzle: walk around, collect 12 loose parts, seat them in the assembly bays, and build one of four vehicles.",
      tags: ["React", "Three.js", "TypeScript", "Vite"],
      result: { value: "12", label: "parts" },
      image: "assets/projects/bolt-and-blueprint.png",
      url: "./projects/bolt-and-blueprint/index.html",
      cta: "Play Bolt & Blueprint",
      wide: true
    }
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
        "Started my IT Journey by learning the fundamentals here. Along the way specialised in Software.",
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
