export interface SkillItem {
  name: string;
  category: "Languages" | "Full-Stack Web" | "AI / ML" | "Cloud & Tools" | "Fundamentals";
  status: "Proficient" | "Intermediate" | "Basic" | "Learning";
  notes?: string;
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  techStack: string[];
  features: string[];
  challenges: string[];
  liveUrl?: string; // Optional: Wumpus & Sokoban is not hosted yet
  githubUrl: string;
  category: "Web" | "Security" | "AI" | "AI / Game";
  status: "Completed" | "In progress";
  badge?: string;
  isFeatured?: boolean;
  notHostedYet?: boolean;
}

export interface DsaTopic {
  name: string;
  solved: number;
  total: number;
  status: "Completed" | "In Progress" | "Upcoming";
  isEstimate?: boolean;
}

export interface CloudDevopsRoadmap {
  doneUsing: {
    title: string;
    items: string[];
    description: string;
  };
  inProgress: {
    title: string;
    target: string;
    services: string[];
    description: string;
  };
  nextPhase: {
    title: string;
    label: string;
    items: string[];
    description: string;
  };
}

export interface CertificationItem {
  title: string;
  issuer: string;
  dateOrStatus: string;
  credentialId?: string;
  credentialUrl?: string;
  badge: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  university: string;
  timeline: string;
  score?: string;
}

export interface ProfileData {
  name: string;
  headline: string;
  tagline: string;
  subline: string;
  headlineRoles: string[];
  summary: string;
  aboutHonestNote: string;
  domain: string;
  email: string;
  github: string;
  linkedin: string;
  cvPath: string;
  location: string;
  spokenLanguages: { language: string; proficiency: string }[];
  stats: {
    projectsCount: number;
    skillsCount: number;
    certificationsCount: number;
    dsaSolvedCount: number;
    graduatingYear: string;
  };
  education: EducationItem[];
  priorEducation: { qualification: string; year: string; board?: string }[];
  experience: ExperienceItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  learningJourney: {
    dsaLanguage: string;
    dsaSolvedReal: number;
    dsaTopics: DsaTopic[];
    cloudDevops: CloudDevopsRoadmap;
  };
}

export const PROFILE: ProfileData = {
  name: "Kishan Tiwari",
  headline: "Aspiring Full-Stack Software Engineer",
  tagline: "Aspiring Full-Stack Software Engineer",
  subline: "Python • Flask • FastAPI • AWS",
  headlineRoles: [
    "Aspiring Full-Stack Software Engineer",
    "Python • Flask • FastAPI • AWS",
    "Machine Learning & AI Integration",
  ],
  summary:
    "B.Sc. IT student (graduating June 2027) seeking a software engineer internship or entry-level role. Builds and deploys end-to-end web applications with Python, Flask, FastAPI and JavaScript, and integrates machine-learning models into them, including a women-safety platform and an ML-based scam and phishing detector. Has solved 50 Data Structures and Algorithms problems on LeetCode in C++, and works comfortably with Linux, Git/GitHub and AWS fundamentals.",
  aboutHonestNote:
    "Also interested in cloud and DevOps practices, and currently learning AWS.",
  domain: "kishantech.me",
  email: "tiwarikishan702@gmail.com",
  github: "https://github.com/Tiwari-kishan02",
  linkedin: "https://www.linkedin.com/in/kishan-tiwari785b2a3b1",
  cvPath: "/Kishan_Tiwari_CV.pdf",
  location: "Mumbai, India",

  spokenLanguages: [
    { language: "English", proficiency: "Professional" },
    { language: "Hindi", proficiency: "Native" },
    { language: "Marathi", proficiency: "Basic" },
  ],

  stats: {
    projectsCount: 5,
    skillsCount: 18,
    certificationsCount: 3,
    dsaSolvedCount: 50, // Real value: 50 LeetCode problems solved
    graduatingYear: "2027",
  },

  education: [
    {
      degree: "B.Sc. Information Technology",
      institution: "Rajiv Gandhi College, Vashi",
      university: "University of Mumbai",
      timeline: "Expected June 2027",
      score: "CGPA: 7.50",
    },
  ],

  priorEducation: [
    { qualification: "HSC (Class XII)", year: "2024", board: "Maharashtra State Board" },
    { qualification: "SSC (Class X)", year: "2022", board: "Maharashtra State Board" },
  ],

  experience: [
    {
      role: "Data Entry & BGV Process Executive",
      company: "MIST IT Services Pvt. Ltd.",
      location: "Navi Mumbai",
      period: "April 2026 - July 2026",
      description: [
        "Managed data entry for background verification (BGV) cases with a focus on accuracy and timely turnaround.",
        "Handled sensitive candidate information carefully while following defined verification processes.",
      ],
    },
  ],

  // ONLY these skills, grouped into categories
  skills: [
    // Languages
    { name: "Python", category: "Languages", status: "Proficient" },
    { name: "JavaScript", category: "Languages", status: "Intermediate" },
    { name: "C++", category: "Languages", status: "Proficient" },
    { name: "SQL", category: "Languages", status: "Intermediate" },

    // Full-Stack Web
    { name: "HTML", category: "Full-Stack Web", status: "Proficient" },
    { name: "CSS", category: "Full-Stack Web", status: "Proficient" },
    { name: "JavaScript", category: "Full-Stack Web", status: "Intermediate" },
    { name: "Flask", category: "Full-Stack Web", status: "Intermediate" },
    { name: "FastAPI", category: "Full-Stack Web", status: "Intermediate" },
    { name: "REST APIs", category: "Full-Stack Web", status: "Intermediate" },

    // AI / ML
    { name: "Scikit-learn", category: "AI / ML", status: "Intermediate" },
    { name: "Text Classification", category: "AI / ML", status: "Intermediate" },
    { name: "AI Fundamentals", category: "AI / ML", status: "Intermediate" },

    // Cloud & Tools
    { name: "AWS", category: "Cloud & Tools", status: "Learning", notes: "AWS fundamentals & CLF-C02 preparation" },
    { name: "Linux", category: "Cloud & Tools", status: "Intermediate" },
    { name: "Git", category: "Cloud & Tools", status: "Proficient" },
    { name: "GitHub", category: "Cloud & Tools", status: "Proficient" },

    // Fundamentals
    { name: "Data Structures & Algorithms", category: "Fundamentals", status: "Learning", notes: "C++, 50 LeetCode problems solved" },
  ],

  projects: [
    {
      id: 1,
      slug: "aegis",
      title: "Aegis",
      tagline: "Full-Stack Women Safety Web Application",
      description:
        "Aegis is an emergency safety web application providing instantaneous, one-tap access to emergency assistance with live GPS telemetry dispatch.",
      problem:
        "In critical safety situations, navigating phone calls or menus costs vital seconds. Women need immediate, single-tap assistance with location broadcast.",
      solution:
        "Full-stack architecture featuring authenticated email login, large one-tap action triggers (Cab, Police, Ambulance), and automatic live location sharing with the nearest police station.",
      techStack: ["Python", "Flask", "JavaScript", "HTML/CSS", "Geolocation API", "SQLite"],
      features: [
        "Built a safety web app with email login and one-tap access to Cab, Police and Ambulance services from the home screen.",
        "Shares the user's live location with the nearest police station when an emergency is triggered.",
        "Mobile-first responsive viewport for rapid one-handed emergency operation.",
        "Zero-latency nearest station mathematical distance calculation.",
      ],
      challenges: [
        "Ensuring precise GPS coordinate resolution without delaying emergency alert broadcast.",
        "Handling network dropouts smoothly between active mobile connection and offline states.",
      ],
      liveUrl: "https://aegis.kishantech.me",
      githubUrl: "https://github.com/Tiwari-kishan02",
      category: "Web",
      status: "Completed",
      badge: "Signature Project",
      isFeatured: true,
    },
    {
      id: 2,
      slug: "safetynet",
      title: "SafetyNet+",
      tagline: "AI-Based Digital Safety Platform",
      description:
        "SafetyNet+ protects users against online scams, social engineering attempts, fraudulent OTP lures, and phishing communications using machine-learning classifiers.",
      problem:
        "Everyday internet users frequently fall victim to deceptive smishing SMS campaigns and phishing links that evade simple regex filters.",
      solution:
        "Flask web application with trained Scikit-learn NLP models analyzing message semantics and URL heuristics to identify scams with high confidence.",
      techStack: ["Python", "Flask", "Scikit-learn", "HTML", "CSS", "JavaScript", "SQLite"],
      features: [
        "Built a Flask web application that checks scam phone numbers and accounts and detects fake OTP messages and phishing emails.",
        "Trained and integrated Scikit-learn models for spam and fraud text classification behind a simple, user-friendly interface.",
        "Real-time confidence scoring and danger indicators for suspicious communication.",
        "Lightweight, clean dashboard designed for everyday accessibility.",
      ],
      challenges: [
        "Mitigating false positives on authentic transactional banking SMS messages.",
        "Minimizing model inference latency for real-time text analysis.",
      ],
      liveUrl: "https://safety.kishantech.me",
      githubUrl: "https://github.com/Tiwari-kishan02",
      category: "Security",
      status: "Completed",
      badge: "Featured",
      isFeatured: true,
    },
    {
      id: 3,
      slug: "chitti",
      title: "Chitti",
      tagline: "AI Security Assistant",
      description:
        "Chitti is an AI-powered security assistant engineered to evaluate and detect malicious phishing URLs through machine-learning inference served via FastAPI.",
      problem:
        "Programmatic threat evaluation systems require high-speed URL analysis APIs capable of assessing inbound web links rapidly.",
      solution:
        "FastAPI backend serving machine-learning phishing classification inference, with upcoming Docker containerization and AWS CI/CD automation.",
      techStack: ["Python", "FastAPI", "Machine Learning", "Docker", "CI/CD", "AWS"],
      features: [
        "Building an AI security assistant that detects phishing URLs using a machine-learning model served through a FastAPI backend.",
        "Next phase: containerizing the service with Docker and automating build and deployment through a CI/CD pipeline on AWS.",
        "Asynchronous endpoints providing rapid URL classification responses.",
        "OpenAPI interactive documentation and health monitoring.",
      ],
      challenges: [
        "Optimizing lexical feature extraction for URLs without relying on slow external DNS lookups.",
        "Structuring modular microservice code to prepare for upcoming Dockerized deployment.",
      ],
      liveUrl: "https://chitti.kishantech.me",
      githubUrl: "https://github.com/Tiwari-kishan02",
      category: "AI",
      status: "In progress",
      badge: "In Progress",
      isFeatured: true,
    },
    {
      id: 4,
      slug: "digital-saathi",
      title: "Digital Saathi",
      tagline: "Educational web app teaching basic computer skills to rural school students",
      description:
        "Digital Saathi ('Digital Companion') is an educational web application designed to bridge the digital divide for rural Indian school students through interactive, guided learning modules.",
      problem:
        "Rural students often lack access to intuitive, bilingual guidance when first learning to navigate a computer mouse, keyboard, and basic software.",
      solution:
        "A bilingual web application providing gamified, bite-sized lessons covering mouse navigation, typing mechanics, and computer fundamentals.",
      techStack: ["HTML", "CSS", "JavaScript", "Python", "Flask"],
      features: [
        "Interactive mouse navigation exercises and typing simulator.",
        "Bilingual guidance structured for first-time computer learners.",
        "Optimized for low-bandwidth environments and smooth offline-first usage.",
        "Progressive step-by-step digital literacy modules.",
      ],
      challenges: [
        "Designing an intuitive user experience for learners who have never previously interacted with a mouse or keyboard.",
      ],
      liveUrl: "https://webapp.zaiddev.me",
      githubUrl: "https://github.com/Tiwari-kishan02",
      category: "Web",
      status: "Completed",
      isFeatured: false,
    },
    {
      id: 5,
      slug: "wumpus-sokoban-ai",
      title: "Wumpus World & Sokoban AI Game",
      tagline: "Indian mythology-themed puzzle and search agent game",
      description:
        "A hybrid game combining Sokoban puzzle mechanics and knowledge-based Wumpus World deduction, wrapped in an Indian mythological theme with search and reasoning logic.",
      problem:
        "Classic AI search algorithm demonstrations (A*, BFS, DFS) are often disconnected from engaging, creative gameplay.",
      solution:
        "A puzzle game integrating search algorithms and propositional reasoning with Indian mythological lore and dynamic level state evaluation.",
      techStack: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
      features: [
        "Dual puzzle loop combining box physics and sensory hazard deduction.",
        "Indian mythological narrative and level design elements.",
        "Search algorithms exploring state spaces and path solutions.",
      ],
      challenges: [
        "Balancing heuristic search pathfinding with responsive browser gameplay.",
      ],
      // NOT hosted yet: liveUrl is omitted
      githubUrl: "https://github.com/Tiwari-kishan02",
      category: "AI / Game",
      status: "Completed",
      badge: "Not hosted yet",
      isFeatured: false,
      notHostedYet: true,
    },
  ],

  certifications: [
    {
      title: "AWS Certified Cloud Practitioner (CLF-C02)",
      issuer: "Amazon Web Services",
      dateOrStatus: "Expected December 2026",
      badge: "Target: Dec 2026",
      credentialUrl: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
    },
    {
      title: "AWS Generative AI Certificate",
      issuer: "Amazon Web Services",
      dateOrStatus: "Completed",
      badge: "AWS Certified",
      credentialUrl: "https://aws.amazon.com",
    },
    {
      title: "AI Classroom Foundation Course",
      issuer: "Jio Institute / JioPC",
      dateOrStatus: "August 2026",
      credentialId: "gcsGBE8rBWDf",
      badge: "Jio Institute",
      credentialUrl: "#",
    },
  ],

  learningJourney: {
    dsaLanguage: "C++",
    dsaSolvedReal: 50, // Real value: 50 LeetCode problems solved
    dsaTopics: [
      { name: "Arrays", solved: 10, total: 15, status: "Completed", isEstimate: true },
      { name: "Strings", solved: 8, total: 12, status: "Completed", isEstimate: true },
      { name: "Linked Lists", solved: 7, total: 12, status: "In Progress", isEstimate: true },
      { name: "Stacks", solved: 5, total: 10, status: "In Progress", isEstimate: true },
      { name: "Queues", solved: 4, total: 8, status: "In Progress", isEstimate: true },
      { name: "Trees", solved: 4, total: 12, status: "In Progress", isEstimate: true },
      { name: "Graphs", solved: 3, total: 12, status: "In Progress", isEstimate: true },
      { name: "Recursion", solved: 4, total: 8, status: "In Progress", isEstimate: true },
      { name: "Sorting & Searching", solved: 3, total: 8, status: "Completed", isEstimate: true },
      { name: "Dynamic Programming", solved: 2, total: 10, status: "Upcoming", isEstimate: true },
    ],
    cloudDevops: {
      doneUsing: {
        title: "Done / Using",
        items: ["Linux", "Git and GitHub", "AWS fundamentals"],
        description: "Hands-on tools used daily for development, version control, and cloud basics.",
      },
      inProgress: {
        title: "In Progress",
        target: "December 2026",
        description:
          "AWS Certified Cloud Practitioner (CLF-C02) exam target: December 2026. Actively studying core architectural services.",
        services: [
          "EC2",
          "S3",
          "IAM",
          "VPC",
          "RDS",
          "Lambda",
          "CloudFront",
          "Route 53",
          "CloudWatch",
        ],
      },
      nextPhase: {
        title: "Next Phase",
        label: "Next Phase",
        items: [
          "Docker containerization for Chitti",
          "CI/CD automation with GitHub Actions on AWS",
        ],
        description:
          "Next milestone: containerizing the Chitti AI assistant with Docker and automating build & deployment through an AWS CI/CD pipeline.",
      },
    },
  },
};
