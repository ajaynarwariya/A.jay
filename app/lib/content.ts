// ---------------------------------------------------------------------------
// Single source of truth for all portfolio content.
// Edit anything here and it updates across every page.
// ---------------------------------------------------------------------------

export const site = {
  name: "Ajay Narwariya",
  role: "Software Developer & ML Engineer",
  tagline:
    "I build automated data-extraction systems, responsive web apps, and ML models — turning complex problems into scalable, efficient software.",
  location: "Bhopal, India",
  email: "ajaynarwariya1972@gmail.com",
  phone: "+91 9109771955",
  resumeUrl: "", // optional: drop a PDF in /public and set e.g. "/Ajay_Narwariya.pdf"
} as const;

export const socials = [
  { label: "GitHub", href: "https://github.com/ajaynarwariya", handle: "ajaynarwariya" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ajay-narwariya-460526202/",
    handle: "ajay-narwariya",
  },
  { label: "Email", href: `mailto:${site.email}`, handle: site.email },
] as const;

// "My Story" — shown on Home + About.
export const story = [
  "I'm a Software Developer skilled in Python, Next.js, React, web scraping, and workflow automation. I build automated data-extraction systems, responsive web applications, and API integrations.",
  "I also have a strong foundation in machine learning, data analysis, and predictive modeling. With tools like N8N, GitLab, and modern web technologies, I'm passionate about building scalable, efficient software solutions.",
];

// "My Stack" — grouped skills.
export const stack: { category: string; items: string[] }[] = [
  { category: "Languages", items: ["Python", "JavaScript", "SQL"] },
  {
    category: "Frontend",
    items: ["Next.js", "React.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design"],
  },
  {
    category: "Machine Learning",
    items: ["Scikit-learn", "Pandas", "NumPy", "Data Analysis", "Data Preprocessing"],
  },
  {
    category: "Automation",
    items: ["Web Scraping", "N8N", "Workflow Automation", "Data Extraction"],
  },
  {
    category: "Tools",
    items: ["Git", "GitLab", "GitHub", "VS Code", "Jupyter Notebook", "Swagger", "MS Excel"],
  },
];

export const experience = [
  {
    role: "IT Intern",
    company: "Sidhhanth AIU Pvt Ltd",
    location: "Full Time · Noida",
    period: "Apr 2026 — Jun 2026",
    highlights: [
      "Built Python web-scraping and browser-automation solutions for High Court websites, automating data extraction and document retrieval.",
      "Designed N8N workflows for process automation, script execution, and business workflow optimization.",
      "Built and enhanced responsive UIs with Next.js, React, HTML, CSS, and JavaScript from Figma designs.",
      "Improved functionality through API integrations, feature work, bug fixes, and UI/UX optimizations across multiple modules.",
      "Collaborated via GitLab for version control, code reviews, testing, debugging, and deployment.",
    ],
  },
  {
    role: "Machine Learning Intern",
    company: "Bharat Intern",
    location: "Remote",
    period: "Nov 2023 — Dec 2023",
    highlights: [
      "Designed classification and regression models achieving up to 92% accuracy.",
      "Worked across Scikit-learn, NumPy, Pandas, TensorFlow, Keras, and PyTorch.",
      "Improved model performance by 15% using Random Forest and Gradient Boosting.",
      "Performance-tested models on real-world data for scalability and reliability.",
    ],
  },
];

export const projects = [
  {
    slug: "credit-risk-modeling",
    title: "Credit Risk Modeling",
    summary:
      "An end-to-end pipeline that classifies borrowers into credit-risk tiers (P1–P4) using statistically selected features and gradient-boosted models.",
    tech: ["Python", "XGBoost", "Random Forest", "Scikit-Learn", "Pandas"],
    highlights: [
      "Merged datasets, handled missing values, and selected features with chi-square, VIF, and ANOVA.",
      "Encoded categorical features via ordinal and one-hot encoding.",
      "Compared Random Forest, Decision Tree, and XGBoost — XGBoost performed best.",
      "Tuned XGBoost with feature scaling and hyperparameter search to classify risk into P1–P4.",
    ],
    link: "",
    featured: true,
  },
  {
    slug: "car-price-prediction",
    title: "Car Price Prediction",
    summary:
      "A regression model that estimates used-car prices from historical data, reaching 95% accuracy with Random Forest.",
    tech: ["Python", "Scikit-learn", "Random Forest", "XGBoost", "CatBoost"],
    highlights: [
      "Performed data cleaning, EDA, and feature engineering to improve data quality.",
      "Trained and evaluated Random Forest, XGBoost, and CatBoost on historical vehicle data.",
      "Achieved 95% prediction accuracy with a tuned Random Forest model.",
      "Built and evaluated the solution with Python, Scikit-learn, Pandas, and VS Code.",
    ],
    link: "",
    featured: true,
  },
];

export const certifications = [
  { name: "Introduction to Cybersecurity", issuer: "Cisco" },
  { name: "Cybersecurity Essentials", issuer: "Cisco" },
  { name: "Machine Learning and Pattern Recognition", issuer: "Samatrix.io" },
  { name: "Probability Modelling Using Python", issuer: "Samatrix.io" },
  { name: "Data Analysis with Python", issuer: "IBM" },
];

export const education = [
  { degree: "Master of Computer Application", school: "LNCT University, Bhopal", year: "2025" },
  { degree: "Bachelor of Computer Application", school: "LNCT University, Bhopal", year: "2023" },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
