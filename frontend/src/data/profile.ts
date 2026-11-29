export interface SkillItem {
  name: string;
  category: "Languages" | "Full-Stack Web" | "AI / ML" | "Cloud & Tools" | "Fundamentals";
  status?: "Learning"; // Only AWS and DSA show a "Learning" badge; others have no status badge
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
  liveUrl?: string; // Optional: empty if live demo is not hosted/available
  githubUrl?: string; // Optional: falls back to user profile if empty
  category: "Web" | "AI" | "Security" | "Games";
  status: "Completed" | "In progress";
  badge?: string;
  isFeatured?: boolean;
  notHostedYet?: boolean;
  isTeamProject?: boolean;
  screenshots?: string[]; // Optional: for lazy-loaded gallery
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

export interface ProofImageItem {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  dateOrStatus: string;
  credentialId?: string;
  badgeId?: string;
  credentialUrl?: string;
  certificateImage?: string;
  certificateAlt?: string;
  proofImages?: ProofImageItem[];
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
  pitch: string;
  summary: string;
  aboutHonestNote: string;
  domain: string;
  email: string;
  github: string;
  linkedin: string;
  leetcode: string;
  cvPath: string;
  location: string;
  spokenLanguages: string[];
  stats: {
    projectsCount: number;
    skillsCount: number;
    certificationsCount: number;
    dsaSolvedCount: number;
    graduatingYear: string;
  };
  education: EducationItem[];
  priorEducationSummary: string;
  priorEducation: { qualification: string; year: string; location: string }[];
  experience: ExperienceItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  learningJourney: {
    dsaLanguage: string;
    dsaSolvedReal: number;
    dsaTopics?: DsaTopic[];
    leetcodeUrl?: string;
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
  pitch: "B.Sc. IT student building full-stack web applications with Python, Flask, FastAPI and AWS.",
  summary:
    "B.Sc. IT student (graduating June 2027) seeking a software engineer internship or entry-level role. Builds and deploys end-to-end web applications with Python, Flask, FastAPI and JavaScript, and integrates machine-learning models into them, including a women-safety platform and an ML-based scam and phishing detector. Has solved 50 Data Structures and Algorithms problems on LeetCode in C++, and works comfortably with Linux, Git/GitHub and AWS fundamentals.",
  aboutHonestNote:
    "Also interested in cloud and DevOps practices, and currently learning AWS.",
  domain: "kishantech.me",
  email: "tiwarikishan702@gmail.com",
  github: "https://github.com/Tiwari-kishan02",
  linkedin: "https://www.linkedin.com/in/kishan-tiwari785b2a3b1",
  leetcode: "https://leetcode.com/u/KishanOps/",
  cvPath: "/Kishan_Tiwari_CV.pdf",
  location: "Mumbai, India",

  spokenLanguages: ["English", "Hindi", "Marathi (Basic)"],

  stats: {
    projectsCount: 4,
    skillsCount: 17, // 17 deduplicated skills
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

  priorEducationSummary: "HSC (2024), SSC (2022), Maharashtra",
  priorEducation: [
    { qualification: "HSC", year: "2024", location: "Maharashtra" },
    { qualification: "SSC", year: "2022", location: "Maharashtra" },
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

  // Grouped into categories. Deduplicated JavaScript.
  // Only AWS and DSA carry the "Learning" status badge.
  skills: [
    // Languages
    { name: "Python", category: "Languages" },
    { name: "JavaScript", category: "Languages" },
    { name: "C++", category: "Languages" },
    { name: "SQL", category: "Languages" },

    // Full-Stack Web
    { name: "HTML", category: "Full-Stack Web" },
    { name: "CSS", category: "Full-Stack Web" },
    { name: "Flask", category: "Full-Stack Web" },
    { name: "FastAPI", category: "Full-Stack Web" },
    { name: "REST APIs", category: "Full-Stack Web" },

    // AI / ML
    { name: "Scikit-learn", category: "AI / ML" },
    { name: "Text Classification", category: "AI / ML" },
    { name: "AI Fundamentals", category: "AI / ML" },

    // Cloud & Tools
    { name: "AWS", category: "Cloud & Tools", status: "Learning", notes: "AWS fundamentals & CLF-C02 preparation" },
    { name: "Linux", category: "Cloud & Tools" },
    { name: "Git", category: "Cloud & Tools" },
    { name: "GitHub", category: "Cloud & Tools" },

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
      techStack: ["Email Login", "Live Location"], // Exact verified tags only
      features: [
        "Built a safety web app with email login and one-tap access to Cab, Police and Ambulance services from the home screen.",
        "Shares the user's live location with the nearest police station when an emergency is triggered.",
      ],
      challenges: [
        "Ensuring precise GPS coordinate resolution without delaying emergency alert broadcast.",
        "Handling network dropouts smoothly between active mobile connection and offline states.",
      ],
      liveUrl: "https://aegis.kishantech.me",
      githubUrl: "https://github.com/Tiwari-kishan02/aegis-her",
      category: "Security",
      status: "Completed",
      badge: "Featured",
      isFeatured: true,
      screenshots: [],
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
      techStack: ["Python", "Flask", "Scikit-learn", "HTML", "CSS", "JavaScript"],
      features: [
        "Built a Flask web application that checks scam phone numbers and accounts and detects fake OTP messages and phishing emails.",
        "Trained and integrated Scikit-learn models for spam and fraud text classification behind a simple, user-friendly interface.",
      ],
      challenges: [
        "Mitigating false positives on authentic transactional banking SMS messages.",
        "Minimizing model inference latency for real-time text analysis.",
      ],
      liveUrl: "https://safety.kishantech.me",
      githubUrl: "https://github.com/Tiwari-kishan02/Safety-Net-",
      category: "Security",
      status: "Completed",
      badge: "Featured",
      isFeatured: true,
      screenshots: [],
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
      ],
      challenges: [
        "Optimizing lexical feature extraction for URLs without relying on slow external DNS lookups.",
        "Structuring modular microservice code to prepare for upcoming Dockerized deployment.",
      ],
      liveUrl: "https://chitti.kishantech.me",
      githubUrl: "https://github.com/Tiwari-kishan02/Chitti",
      category: "AI",
      status: "In progress",
      badge: "In Progress",
      isFeatured: true,
      screenshots: [],
    },
    {
      id: 4,
      slug: "wumpus-sokoban-ai",
      title: "Wumpus World & Sokoban AI Game",
      tagline: "Indian mythology-themed puzzle and search agent game",
      description:
        "A hybrid game combining Sokoban puzzle mechanics and knowledge-based Wumpus World deduction, wrapped in an Indian mythological theme with search and reasoning logic.",
      problem:
        "Classic AI search algorithm demonstrations (A*, BFS, DFS) are often disconnected from engaging, creative gameplay.",
      solution:
        "A puzzle game integrating search algorithms and propositional reasoning with Indian mythological lore and dynamic level state evaluation.",
      techStack: ["Python", "Flask", "HTML", "CSS", "JavaScript", "Git & GitHub"],
      features: [
        "Built an AI-driven game demonstrating navigation, logical decision-making and game-state handling, with a Python backend and JavaScript game logic.",
        "Managed the codebase with Git and GitHub and shipped the project as both a web application and an Android APK.",
      ],
      challenges: [
        "Balancing heuristic search pathfinding with responsive browser gameplay.",
      ],
      // NOT hosted yet: liveUrl is omitted
      githubUrl: "https://github.com/Tiwari-kishan02/Safety-Navigation-AI",
      category: "Games",
      status: "Completed",
      badge: "Not hosted yet",
      isFeatured: false,
      notHostedYet: true,
      screenshots: [],
    },
  ],

  certifications: [
    {
      title: "AWS Certified Cloud Practitioner (CLF-C02)",
      issuer: "Amazon Web Services",
      dateOrStatus: "Expected December 2026",
      badge: "Expected Dec 2026",
      // credentialUrl omitted: show View Credential only when real URL is confirmed
    },
    {
      title: "AWS Generative AI Certificate",
      issuer: "Amazon Web Services",
      dateOrStatus: "Completed",
      badge: "Certificate", // Exact wording: "Certificate", not "AWS Certified"
      credentialUrl: "https://www.credly.com/badges/2406fe21-6df7-49f2-b60c-4de208f7f53f/public_url",
    },
    {
      title: "AI Classroom Foundation Course",
      issuer: "Jio Institute / JioPC",
      dateOrStatus: "August 2026",
      credentialId: "gcsGBE8rBWDf",
      badgeId: "KsPda50u9jWm",
      badge: "Jio Institute", // No stray AWS tag
      proofImages: [
        {
          label: "Certificate",
          src: "/certificates/jio-ai-classroom.webp",
          alt: "AI Classroom Foundation Course certificate awarded to Kishan Tiwari, Jio Institute / JioPC, August 2026",
          width: 1177,
          height: 792,
        },
        {
          label: "Digital badge",
          src: "/certificates/jio-ai-badge.webp",
          alt: "Jio AI Classroom AI Foundation Course digital badge completed by Kishan Tiwari",
          width: 765,
          height: 773,
        },
      ],
      credentialUrl: "", // Optional, left empty
    },
  ],

  learningJourney: {
    dsaLanguage: "C++",
    dsaSolvedReal: 50, // Real total: 50 LeetCode problems solved
    // Per-topic numbers removed (invented). Empty by default until user fills real counts.
    dsaTopics: [], // TODO: confirm topic breakdown when ready
    leetcodeUrl: "https://leetcode.com/u/KishanOps/",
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
