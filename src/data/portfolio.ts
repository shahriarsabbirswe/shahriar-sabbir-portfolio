export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  status?: string;
  role?: string;
  featured?: boolean;
  secondary?: boolean;
  description: string;
  researchTitle?: string;
  technologies: string[];
  highlightsLabel: string;
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  category: string;
  iconName:
    | "code"
    | "shield"
    | "search"
    | "layers"
    | "terminal"
    | "gitBranch"
    | "users";
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  details: string[];
}

export const PERSONAL_INFO = {
  fullName: "Md. Abu Shahriar Sabbir",
  displayName: "MD. ABU SHAHRIAR SABBIR",
  title: "Cybersecurity & Digital Forensics Enthusiast",
  subtitle: "B.Sc. in Software Engineering | Major in Cyber Security",
  university: "Daffodil International University",
  academicStatus: "Final-year student",
  location: "Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh",
  email: "shahriarsabbir.swe@gmail.com",
  phoneDisplay: "+880 1580-778371",
  phoneHref: "tel:+8801580778371",
  linkedin: "https://www.linkedin.com/in/shahriar-sabbir/",
  github: "https://github.com/shahriarsabbirswe",
  tryhackme: "https://tryhackme.com/p/ShahriarSabbir",
  cvPath: "/Shahriar_Sabbir_CV.pdf",
  cvAvailable: true,
  hasProfilePhoto: true,
  profilePhotoPath: "/images/profile.jpg",
  heroIntro:
    "I am a final-year Software Engineering student at Daffodil International University, majoring in Cyber Security. My interests include Digital Forensics, Cybersecurity, Vulnerability Assessment, Ethical Hacking and Secure Software Development. I enjoy developing software systems and applying technical knowledge to practical problems.",
  availabilityStatement:
    "Open to Cybersecurity & Software Engineering Internships and Entry-Level Full-Time Opportunities.",
};

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_PARAGRAPHS = [
  "I am a final-year Software Engineering student at Daffodil International University, majoring in Cyber Security, with a strong academic focus on Digital Forensics, Cybersecurity, Vulnerability Assessment, and OSINT.",
  "Through structured coursework and hands-on lab practice in Ethical Hacking and Digital Forensics, I have developed practical familiarity with digital investigation workflows, evidence handling, and security fundamentals. Alongside security studies, I have built full-stack and desktop software applications using Laravel, PHP, MySQL, Java, Python, and Flutter.",
  "In addition to technical development—covering system analysis, database design, and software documentation—I serve as the Founder & Managing Partner of Areej Al-Iman, where I oversee day-to-day operations, inventory workflows, and team coordination.",
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: "B.Sc. in Software Engineering",
    institution: "Daffodil International University",
    details: ["Major: Cyber Security", "2023 – Present", "CGPA: Ongoing"],
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Thakurgaon Government College",
    details: ["Group: Science", "GPA: 5.00/5.00", "Year: 2021"],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Amantullah Islami Academy School & College",
    details: ["Group: Science", "GPA: 5.00/5.00", "Year: 2019"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming Languages",
    iconName: "code",
    skills: ["Python", "Java", "C", "Dart", "JavaScript", "PHP", "SQL"],
  },
  {
    category: "Cybersecurity",
    iconName: "shield",
    skills: [
      "Network Security Fundamentals",
      "Web Security Fundamentals",
      "Vulnerability Assessment Fundamentals",
      "OSINT",
      "Reconnaissance",
      "Ethical Hacking Lab Practice",
    ],
  },
  {
    category: "Digital Forensics",
    iconName: "search",
    skills: [
      "Digital Investigation Concepts",
      "Evidence Handling",
      "Chain of Custody Concepts",
      "Evidence Management",
    ],
  },
  {
    category: "Frameworks and Technologies",
    iconName: "layers",
    skills: ["Laravel", "Flutter", "Firebase", "MySQL", "Java Swing"],
  },
  {
    category: "Operating Systems and Tools",
    iconName: "terminal",
    skills: [
      "Windows",
      "Linux",
      "Kali Linux",
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Cisco Packet Tracer",
      "Figma",
      "Metasploit (Academic Lab Exposure)",
    ],
  },
  {
    category: "Software Engineering",
    iconName: "gitBranch",
    skills: [
      "Software Requirements Specification (SRS)",
      "UML Modelling",
      "System Analysis and Design",
      "Database Design",
      "Debugging",
      "Technical Documentation",
    ],
  },
  {
    category: "Professional Skills",
    iconName: "users",
    skills: [
      "Team Leadership",
      "Problem Solving",
      "Communication",
      "Project Management",
      "Business Operations",
      "Team Coordination",
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "dfems",
    title: "Digital Forensic Investigation & Evidence Management System (DFEMS)",
    category: "Digital Forensics / Web Application",
    featured: true,
    description:
      "A web-based Digital Forensic Investigation and Evidence Management System developed to manage forensic cases, investigators and digital evidence records.",
    technologies: [
      "PHP",
      "Laravel 13",
      "MySQL",
      "Blade",
      "Tailwind CSS",
      "Alpine.js",
      "Chart.js",
      "DomPDF",
      "Eloquent ORM",
    ],
    highlightsLabel: "Key Implementations",
    highlights: [
      "Case registration and case identification",
      "Investigator management",
      "Case and evidence search with filtering functionality",
      "Evidence transfer records and evidence history tracking",
      "Audit log management",
    ],
  },
  {
    id: "xai-thesis",
    title: "Explainable AI Framework for Cyber Threat Detection",
    category: "Undergraduate Thesis / Machine Learning / Cybersecurity",
    status: "Undergraduate Thesis – In Progress",
    researchTitle:
      "Explainable AI Framework for Cyber Threat Detection: A SHAP-Based Machine Learning Approach for Network Intrusion Detection Using CICIDS2017",
    description:
      "Undergraduate machine learning research focused on interpretable network intrusion detection using the CICIDS2017 benchmark dataset.",
    technologies: ["Python", "scikit-learn", "XGBoost", "SHAP", "Google Colab"],
    highlightsLabel: "Research Focus",
    highlights: [
      "Network intrusion detection using CICIDS2017",
      "XGBoost and Random Forest comparison",
      "Stratified 5-fold cross-validation",
      "SHAP-based explainability",
      "False-positive and false-negative analysis",
    ],
  },
  {
    id: "areej-inventory",
    title: "Areej Al-Iman Inventory Management System",
    category: "Business Management / Web Application",
    description:
      "An inventory and sales management system developed for Areej Al-Iman to manage products, inventory and sales across multiple business locations.",
    technologies: [
      "Web Technologies",
      "Database Management",
      "Inventory and Sales Management",
    ],
    highlightsLabel: "Key Implementations",
    highlights: [
      "Inventory management and sales recording",
      "Multi-location stock management",
      "DIU Hall inventory tracking",
      "DIU Outside Stall inventory tracking",
      "Thakurgaon Shop inventory tracking",
    ],
  },
  {
    id: "skill-track",
    title: "Skill Track – AI-Driven Corporate Training Companion",
    category: "Software Engineering / Academic Project",
    role: "Team Lead & System Analyst",
    description:
      "System analysis, architectural modelling, and UI/UX prototyping for an AI-driven corporate employee training platform.",
    technologies: [
      "Python",
      "Flutter",
      "Firebase",
      "MySQL",
      "Figma",
      "UML",
      "SRS",
    ],
    highlightsLabel: "Key Contributions",
    highlights: [
      "Led the project team",
      "Prepared Software Requirements Specification (SRS)",
      "Created UML diagrams and system models",
      "Designed UI/UX prototypes in Figma",
      "Planned system architecture and workflows",
    ],
  },
  {
    id: "retail-management",
    title: "Retail Management System",
    category: "Desktop Application",
    description:
      "A desktop retail management application developed in Java to streamline store inventory, pricing, and sales operations.",
    technologies: ["Java", "Java Swing", "OOP", "File Handling"],
    highlightsLabel: "Key Features",
    highlights: [
      "Product catalogue management",
      "Pricing management",
      "Inventory management",
      "Sales management",
      "Profit tracking and sales reporting",
    ],
  },
  {
    id: "library-management",
    title: "Library Management System",
    category: "Console Application",
    description:
      "A console-based library record management system built in C with persistent text-file storage.",
    technologies: ["C", "File Handling", "Data Structures"],
    highlightsLabel: "Key Features",
    highlights: [
      "Add book records",
      "Search records",
      "Update records",
      "Delete records",
      "File-based data storage",
    ],
  },
];

export const ADDITIONAL_PROJECT: ProjectItem = {
  id: "human-following-robot",
  title: "Human-Following Robot",
  category: "Hardware / Embedded Systems",
  secondary: true,
  description:
    "An autonomous 4-wheel drive hardware project utilizing infrared sensors to detect and follow human movement.",
  technologies: ["IR Sensors", "Embedded Programming", "4WD Robot Platform"],
  highlightsLabel: "Key Highlights",
  highlights: [
    "Circuit setup",
    "IR sensor-based tracking",
    "Movement control",
    "Hardware integration",
  ],
};

export const RESEARCH_DETAILS = {
  status: "In Progress",
  title:
    "Explainable AI Framework for Cyber Threat Detection: A SHAP-Based Machine Learning Approach for Network Intrusion Detection Using CICIDS2017",
  problemStatement:
    "Modern machine learning intrusion detection models often operate as opaque black boxes, making it difficult for security analysts to validate alerts, understand feature contributions, or diagnose false positives and false negatives in network traffic classification.",
  objective:
    "To develop and evaluate an interpretable network intrusion detection workflow on the CICIDS2017 dataset by comparing ensemble classifiers and applying SHAP (SHapley Additive exPlanations) to explain model predictions and error patterns.",
  methodologyPoints: [
    "Dataset: CICIDS2017 network intrusion benchmark dataset",
    "Models: XGBoost and Random Forest classifiers",
    "Validation: Stratified 5-fold cross-validation",
    "Explainability: SHAP-based feature attribution and error analysis (false positives and false negatives)",
    "Environment & Tools: Python, scikit-learn, XGBoost, SHAP, Google Colab",
  ],
};

export const EXPERIENCE_ITEM = {
  role: "Founder & Managing Partner",
  organization: "Areej Al-Iman – Sunnah Essentials & Beyond",
  period: "November 2024 – Present",
  description:
    "Founder and Managing Partner of a Sunnah lifestyle brand focused on providing quality Sunnah essentials.",
  responsibilities: [
    "Manage day-to-day business operations.",
    "Coordinate team activities and responsibilities.",
    "Manage product inventory.",
    "Coordinate sales operations.",
    "Maintain basic financial records.",
    "Handle customer communication.",
    "Coordinate online and offline sales activities.",
  ],
};

export const LANGUAGES = [
  { language: "Bangla", proficiency: "Native" },
  { language: "English", proficiency: "Working Proficiency" },
];
