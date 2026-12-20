// Keep portfolio copy and public destinations together for easy updates.
export const links = {
  github: "https://github.com/ahashaf",
  linkedin: "https://www.linkedin.com/in/shafeeq-ahmad-m/",
  x: "https://x.com/m_ahashaf",
  geo: "https://github.com/ahashaf/Geo-Attend",
  travel: "https://github.com/ahashaf/Travel-Explorer",
  travelDemo: "https://ahashaf.github.io/Travel-Explorer/",
  namma: "https://github.com/ahashaf/namma_seva",
  nammaDemo: "https://namma-seva.vercel.app/",
  xad: "https://github.com/auto-differentiation/xad",
  xadPr: "https://github.com/auto-differentiation/xad/pull/313",
  cradle: "https://github.com/Facelessism/cradle",
  pr1: "https://github.com/Facelessism/cradle/pull/1214",
  pr2: "https://github.com/Facelessism/cradle/pull/1223",
  pr3: "https://github.com/Facelessism/cradle/pull/1241",
  // Public Credly badge wallet shown beside the certifications.
  credly: "https://www.credly.com/users/shafeeq-ahmad-m",
};

// Three short facts, shown as a compact strip under the hero actions.
export const credibility = [
  { value: "4", label: "merged pull requests" },
  { value: "2", label: "upstream projects" },
  { value: "2nd", label: "year IT undergraduate" },
];

export const projects = [
  {
    id: "geoattend",
    title: "GeoAttend",
    kind: "Location-aware attendance prototype",
    summary:
      "A mobile attendance prototype for office, client-site and remote work: check in inside an authorised area, verify identity, and route exceptions to a manager.",
    stack: ["TypeScript", "React", "TanStack Router", "Tailwind CSS"],
    details: [
      {
        label: "Problem",
        body: "Flexible teams need attendance records that reflect where work actually happens — an office, a client site, or home — without adding another manual step.",
      },
      {
        label: "My role",
        body: "Repository owner. The project is a front-end prototype of the SIH1707 attendance flow; the geofence panel on this page is a separate illustration built for this portfolio, not an extract from the app.",
      },
      {
        label: "Approach",
        body: "A React and TypeScript interface models the attendance flow end to end: geofence entry, check-in, identity verification, break tracking and manager approval. The wider concept in the repository README also describes a Flutter client, a Node.js/FastAPI service, MongoDB storage, and ML Kit, FaceNet and MediaPipe for face and liveness checks.",
      },
      {
        label: "Key functionality",
        list: [
          "Simulated 100 m geofence with an inside/outside distance check",
          "Check-in and check-out with break tracking",
          "Approval flows for client visits and remote work",
          "HR summary view for attendance records and alerts",
        ],
      },
      {
        label: "Outcome & status",
        body: "Prototype only. The geofence panel on this page is an illustration driven by the buttons below — it does not read your GPS position, and face verification is not implemented in this repository.",
      },
    ],
    source: links.geo,
    demo: "",
    preview: "geofence",
  },
  {
    id: "namma-seva",
    title: "Namma Seva",
    kind: "AI-powered civic technology platform",
    team: "Hackathon Team Project",
    event: "RackItUp 2026",
    theme: "AI for Everyday India",
    summary:
      "Our team developed Namma Seva during RackItUp 2026 to make government schemes and public services easier to reach for Tamil Nadu residents, with multilingual help and guided recommendations.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    techLogos: [
      { name: "React", logo: "react" },
      { name: "TypeScript", logo: "typescript" },
      { name: "Vite", logo: "vite" },
      { name: "Tailwind CSS", logo: "tailwindcss" },
      { name: "Node.js", logo: "nodedotjs" },
      { name: "Express", logo: "express" },
      { name: "MongoDB", logo: "mongodb" },
    ],
    details: [
      {
        label: "Event",
        body: "RackItUp 2026 · Theme: AI for Everyday India. A hackathon prototype and not an official government service.",
      },
      {
        label: "Team",
        body: "Our team developed Namma Seva collaboratively during the hackathon. The work shown here is shared team work, not an individual contribution claim.",
      },
      {
        label: "Problem",
        body: "Government schemes and everyday public services are hard to navigate when information is scattered, eligibility rules are complex, and help is not available in the language people think in.",
      },
      {
        label: "Approach",
        body: "A React and TypeScript front end talks to an Express API backed by MongoDB. A rule-based eligibility engine checks schemes against the citizen profile; a configured language model can rank and explain matches, and the assistant falls back to rule-based answers when no model is available.",
      },
      {
        label: "Key functionality",
        list: [
          "Scheme recommendations and preliminary eligibility checks",
          "Assistant in English, Tamil and Tanglish",
          "Digital Document Hub for readiness tracking and document checklists",
          "AI Civic Lens guided grievance reporting with photo, location and status tracking",
          "Citizen dashboard and municipal officer console for complaints",
          "Ration issue reporting and LPG refill requests",
        ],
      },
      {
        label: "Outcome & status",
        body: "Hackathon prototype with a working live deployment. Eligibility guidance is preliminary and should be checked against official sources. The Civic Lens photo analysis in the bundled-data demo is illustrative and does not verify a photo’s authenticity, location or capture time.",
      },
    ],
    source: links.namma,
    sourceLabel: "GitHub repository",
    demo: links.nammaDemo,
    preview: "namma",
  },
  {
    id: "travel-explorer",
    title: "Travel Explorer",
    kind: "Responsive travel agency website",
    summary:
      "A complete responsive travel site: filter six destinations, open a booking request, validate the form, and browse the gallery on any screen size.",
    stack: ["HTML5", "CSS3", "Vanilla JavaScript", "Flexbox & Grid"],
    details: [
      {
        label: "Problem",
        body: "Practise building a full site rather than isolated exercises: consistent layout, navigation, filtering and form feedback across phone, tablet and desktop.",
      },
      {
        label: "My role",
        body: "Front-end build — structure, styling, interactions and validation, with no framework or build step.",
      },
      {
        label: "Approach",
        body: "Semantic HTML, CSS Grid and Flexbox for layout, and vanilla JavaScript for DOM updates. Destination data and controls use data attributes; the booking modal and gallery lightbox share one small set of helpers instead of a library.",
      },
      {
        label: "Key functionality",
        list: [
          "Filterable destination cards for six destinations",
          "Booking modal with client-side form validation",
          "Gallery lightbox, sticky navigation and mobile menu",
          "Labelled fields, visible focus states and ARIA attributes",
        ],
      },
      {
        label: "Outcome & status",
        body: "Live static site, front end only. Booking and contact actions hand off to WhatsApp or the visitor's email app, so no requests or personal data are stored.",
      },
    ],
    source: links.travel,
    demo: links.travelDemo,
    preview: "travel",
  },
];

// Two upstream projects, ordered by how much technical depth the work shows.
export const openSource = [
  {
    id: "xad",
    featured: true,
    name: "XAD",
    repo: "auto-differentiation/xad",
    url: links.xad,
    description:
      "A C++ automatic-differentiation library used for optimisation and machine learning. Header-only, template-heavy, and tested across several compilers and language standards.",
    programme: "",
    stack: "C++ · Template metaprogramming · CMake",
    prs: [
      {
        number: 313,
        title: "Add std::format support for AReal and FReal",
        url: links.xadPr,
        merged: "Merged 23 Nov 2026",
      },
    ],
    points: [
      "Added feature-detected std::formatter specialisations for AReal and FReal, delegating parsing and formatting to the innermost scalar type.",
      "Resolved nested automatic-differentiation types such as AReal<FReal<double>> through the library's existing ExprTraits and value() utilities.",
      "Guarded <format> with C++20 mode, __has_include(<format>) and __cpp_lib_format so C++11/14/17 builds and standard libraries without std::format are unaffected.",
      "Revised the change after maintainer review: switched dispatch from std::is_arithmetic to ExprTraits<T>::isExpr and added coverage for StdCompatibility.hpp.",
      "Added regression tests for precision, scientific notation, width, fill, float, NaN, infinity and nested types; validated C++11, C++17 and C++20 builds.",
    ],
  },
  {
    id: "cradle",
    featured: false,
    name: "Cradle",
    repo: "Facelessism/cradle",
    url: links.cradle,
    description:
      "A collection of small browser experiments and games built with static HTML, CSS and ES modules — no framework or build step.",
    programme: "Contributions made through Code Social",
    stack: "JavaScript · Canvas 2D · CSS custom properties",
    prs: [
      {
        number: 1214,
        title: "Resolve Snake canvas text colours across themes",
        url: links.pr1,
        merged: "Merged",
      },
      {
        number: 1223,
        title: "Validate custom Snake board dimensions",
        url: links.pr2,
        merged: "Merged",
      },
      {
        number: 1241,
        title: "Local two-player Snake duel mode",
        url: links.pr3,
        merged: "Merged",
      },
    ],
    points: [
      "Canvas text colours now follow the active light or dark theme, with regression tests covering both.",
      "Custom board dimensions are validated before the game starts, preventing invalid or unplayable boards.",
      "A local duel mode adds simultaneous movement, separate keyboard controls, collision handling, and winner/draw outcomes while keeping single-player play intact.",
    ],
  },
];

// Skills are grouped by purpose. Logos are official Simple Icons marks stored
// locally in public/logos; items without a logo use a Lucide icon.
export const skills = [
  {
    icon: "code",
    title: "Programming languages",
    body: "Data structures and algorithms in C++, applied language features, and SQL for querying relational data.",
    items: [
      { name: "C++", logo: "cplusplus" },
      { name: "Python", logo: "python" },
      { name: "SQL", icon: "database" },
    ],
  },
  {
    icon: "screen",
    title: "Frontend development",
    body: "Responsive layouts, semantic markup, and form interactions are the foundations of my web projects.",
    items: [
      { name: "HTML5", logo: "html5" },
      { name: "CSS3", logo: "css" },
      { name: "JavaScript", logo: "javascript" },
      { name: "TypeScript", logo: "typescript" },
      { name: "React", logo: "react" },
      { name: "Tailwind CSS", logo: "tailwindcss" },
    ],
  },
  {
    icon: "database",
    title: "Backend & databases",
    body: "Coursework in document databases and the data layer behind the GeoAttend prototype.",
    items: [{ name: "MongoDB", logo: "mongodb" }],
  },
  {
    icon: "cloud",
    title: "Cloud & infrastructure",
    body: "Cloud fundamentals and operations through AWS Academy coursework.",
    items: [{ name: "AWS", logo: "amazonwebservices" }],
  },
  {
    icon: "branch",
    title: "Tools & collaboration",
    body: "Branches, tests, and pull-request review alongside project maintainers.",
    items: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "Linux", logo: "linux" },
      { name: "Vite", logo: "vite" },
    ],
  },
  {
    icon: "book",
    title: "Currently learning",
    learning: true,
    body: "What I am practising now, outside finished projects.",
    items: [
      { name: "Data structures & algorithms in C++", icon: "code" },
      { name: "Machine learning for NLP", icon: "sparkles" },
      { name: "Cloud operations", icon: "cloud" },
    ],
  },
];

export const experience = [
  {
    icon: "branch",
    date: "Dec 2026 – present · Remote",
    title: "Open-source contributor",
    place: "Social Winter of Code (SWoC 2027)",
    body: "Contributing to open-source projects through the SWoC 2027 cohort: picking up repository issues, opening pull requests, and revising changes until maintainers merge them.",
  },
  {
    icon: "pullRequest",
    date: "Nov 2026 – present",
    title: "Contributor",
    place: "Code Social",
    body: "Three merged pull requests in Cradle: theme-aware Snake canvas colours (#1214), custom board dimension validation (#1223), and a local two-player duel mode (#1241).",
  },
  {
    icon: "briefcase",
    date: "June 2026",
    title: "Student intern · Makinus",
    body: "Applied semantic HTML, Flexbox, and Grid in responsive webpages.",
  },
  {
    icon: "languages",
    date: "Community teaching",
    title: "Volunteer English teacher",
    body: "Two years teaching through Projeto Aprender and community classes.",
  },
];

export const education = [
  {
    icon: "graduation",
    date: "2025 – 2029 · expected",
    title: "B.Tech, Information Technology",
    place: "St. Joseph’s College of Engineering",
  },
  {
    icon: "school",
    date: "2022 – 2025",
    title: "High school diploma",
    place: "Escola Bilíngue Pueri Domus",
  },
];

export const credentials = [
  { name: "GitHub Foundations", issuer: "GitHub" },
  { name: "MongoDB Basics for Students", issuer: "MongoDB" },
  {
    name: "AWS Academy Graduate · Cloud Foundations",
    issuer: "AWS Academy",
  },
  { name: "AWS Academy Graduate · Cloud Operations", issuer: "AWS Academy" },
  {
    name: "AWS Academy Graduate · Machine Learning for Natural Language Processing",
    issuer: "AWS Academy",
  },
];
