/* ==========================================================================
   EDIT ONLY THIS FILE to change your website.
   Everything marked EXAMPLE is sample text: replace it with your own truth.
   Delete any block you do not need (an empty list hides that part of the site).
   Keep the quotes " " and commas , exactly as they are.
   ========================================================================== */
window.PROFILE = {

  /* ---- Colours (any hex colour). Try: #f43f5e, #f59e0b, #22c55e ---- */
  theme: { accent1: "#6366f1", accent2: "#06b6d4", accent3: "#ec4899" },

  /* ---- Basics ---- */
  name: "Berven Zhakata",
  initials: "BZ",
  badge: "Final-year BSc Honours student · National University of Science and Technology",
  greeting: "Hi, I'm",
  roles: [                                                     // typed out one after another
    "Operations Research & Statistics student",
    "Optimisation and decision-analysis enthusiast",
    "Aspiring researcher"
  ],
  tagline: "I turn messy real-world decisions into clear, data-driven answers.",
  photo: "assets/photo.jpg",          // put your picture in the assets folder with this name
  cv: "assets/CV.pdf",                // put your CV PDF in the assets folder with this name
  location: "Bulawayo, Zimbabwe",
  email: "zhakataberven@gmail.com",

  /* ---- Social links (leave "" to hide an icon) ---- */
  socials: {
    github:   "https://github.com/zhakataberven-rgb",
    linkedin: "https://www.linkedin.com/in/zhakataberven",
    scholar:  "https://scholar.google.com/citations",
    orcid:    "https://orcid.org/0009-0003-4749-1388"
  },

  /* ---- Scrolling keyword strip under the hero ---- */
  keywords: ["Linear Programming", "Decision Analysis", "Statistics", "Python", "R", "Simulation",
             "Bayesian Thinking", "Data Visualisation", "Git & GitHub", "LaTeX", "Research"],

  /* ---- Animated numbers ---- */
  stats: [
    { value: 5,  suffix: "+", label: "Projects built" },
    { value: 3,  suffix: "",  label: "Programming tools" },
    { value: 1,  suffix: "",  label: "Research project" },
    { value: 100, suffix: "%", label: "Curiosity" }
  ],

  /* ---- About ---- */
  about: [
    "I am a final-year student in Operations Research and Statistics at the **National University of Science and Technology (NUST)**. I enjoy problems where mathematics meets decisions: routing, scheduling, allocation, forecasting and risk.",
    "My final-year project focuses on **Hidden Markov Models for Longitudinal Dietary Patterns**, using advanced statistical methods to analyze how dietary habits change over time. Outside class I build small tools in Python and R, and I am looking for **MSc / PhD / graduate opportunities** in Data Science, Biostatistics, Machine Learning, or Quantitative Finance, "
  ],
  aboutCards: [
    { title: "Currently",  text: "Final-year project on HMMs and honours coursework." },
    { title: "Interested in", text: "Optimisation, Bayesian methods, machine learning, decision science." },
    { title: "Looking for", text: "Scholarships, Research assistantships, Masters' Study." }
  ],

  /* ---- Journey: three tabs ---- */
  education: [
    { date: "2023 – 2027", place: "Bulawayo, Zimbabwe", title: "National University of Science and Technology", org: "BSc Honours in Operations Research and Statistics",
      text: "Final-year student. Key courses: Decision Analysis, Case Studies in OR, Statistical Inference, Regression, Financial Mathematics, Stochastic Processes, Econometrics." },
    { date: "2021 – 2022", place: "Bindura, Zimbabwe", title: "The Salvation Army Bradley High School", org: "Advanced (A) Level",
      text: "Graduated with 14/15 Points. Courses: Advanced level Statistics (A), Business Studies (B), Economics (A)." },
    { date: "2017 – 2020", place: "Gweru, Zimbabwe", title: "Lower Gwelo Adventist High School", org: "Ordinary (O) Level",
      text: "Graduated with 12/12 Courses. Key courses: Mathematics (A), English (A), Ordinary Level Statistics (A), Combined Science (A), Commerce (A)." }
  ],
  experience: [
    { date: "Dec 2026 – Present", place: "Harare, Zimbabwe", title: "Part-time Data Analyst", org: "Brinancy Cleaning Services",
      text: "Project Scheduling and Resource Allocation, Dashboard construction and Reporting, Costs Analysis." },
    { date: "Jul 2025 – Sept 2026", place: "Harare, Zimbabwe", title: "Data Analyst Intern", org: "Morecast Financial Services",
      text: ["Data Cleaning and Analysis in Excel and Python,
            "Financial & Statistical Analysis: Cost-Benefit Analysis (CBA), Cost Estimation, Variance Analysis, Sensitivity Analysis, Regression Modeling."] },
    { date: "Feb 2023 – Sept 2023", place: "Bindura, Zimbabwe", title: "A-Level Tutor", org: "The Salvation Army Bradley High School",
      text: "Assisted A-Level candidates in Statistics and Economics studies." }
  ],
  leadership: [
    { date: "Jan 2022 – Sept 2022", place: "Harare", title: "Member, Leadership Training Society", org: "Student Connect Trust (SCOT)",
      text: "Helped organise workshops and peer-learning sessions, team-building training." }
  ],

  /* ---- Projects ---- (category must be one of the names you list in projectFilters) */
  projectFilters: ["All", "Optimisation", "Statistics", "Data"],
  projects: [
    { title: "Transportation Problem Solver",
      desc: "Python tool that solves balanced and unbalanced transportation problems with the Least Cost Method and MODI, with step-by-step output.",
      category: "Optimisation", tags: ["Python", "NumPy", "Operations Research"],
      links: { github: "https://github.com/zhakataberven-rgb/transportation-solver" } },
    { title: "Critical Path Method (CPM) Calculator",
      desc: "Computes earliest/latest times, floats and the critical path of a project network and draws the network diagram.",
      category: "Optimisation", tags: ["Python", "NetworkX", "Scheduling"],
      links: { github: "https://github.com/zhakataberven-rgb/cpm-calculator" } },
    { title: "Decision Analysis Toolkit",
      desc: "Payoff tables, Hurwicz and minimax-regret criteria, EMV decision trees and value of information in one notebook.",
      category: "Statistics", tags: ["Python", "Decision Theory"],
      links: { github: "https://github.com/zhakataberven-rgb/decision-toolkit" } },
    { title: "Exploratory Analysis of a Public Dataset",
      desc: "A reproducible R Markdown report: cleaning, visualisation, modelling and plain-language conclusions.",
      category: "Data", tags: ["R", "ggplot2", "R Markdown"],
      links: { github: "https://github.com/zhakataberven-rgb/eda-report" } }
  ],

  /* ---- Skills (level is 0 to 100; be honest, it builds trust) ---- */
  skills: [
    { title: "Programming", items: [ { name: "Python", level: 70 }, { name: "R", level: 65 }, { name: "SQL", level: 40 } ] },
    { title: "Methods", items: [ { name: "Linear programming", level: 80 }, { name: "Regression & GLMs", level: 70 }, { name: "Simulation", level: 55 } ] },
    { title: "Tools", items: [ { name: "Git & GitHub", level: 60 }, { name: "LaTeX / Overleaf", level: 65 }, { name: "Excel / Power BI", level: 70 } ] }
  ],

  /* ---- Recognition: three tabs ---- */
  awards: [
    { year: "2022", title: "Product Development", issuer: "Emergination Africa", text: "Won the 2nd Position." }
  ],
  courses: [
    { title: "Python for Everybody", provider: "Coursera", year: "2026", link: "https://www.coursera.org" },
    { title: "Statistical Thinking in R", provider: "DataCamp / Kaggle Learn", year: "2026", link: "https://www.kaggle.com/learn" }
  ],
  publications: [
    // { title: "Your paper or poster title", venue: "Conference / Journal / arXiv", year: "2027", type: "Poster", link: "https://..." }
  ]
};
