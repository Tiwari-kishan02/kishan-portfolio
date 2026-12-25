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
  pitch: "B.Sc. IT student building Python-based web applications and security tools with Flask, FastAPI and AWS.",
  summary:
    "B.Sc. Information Technology student (graduating June 2027) seeking a software engineering internship or entry-level role. Builds and deploys Python-based web applications and security-focused tools using Flask, FastAPI, JavaScript and machine-learning libraries. Project experience includes GitHub-integrated code security scanning, digital scam detection and phishing-URL analysis. Solved 50 Data Structures and Algorithms problems on LeetCode in C++; familiar with Linux, Git/GitHub and AWS fundamentals.",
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
    projectsCount: 5, // 3 CV featured + 2 kept existing projects
    skillsCount: 18, // 18 deduplicated skills from updated CV
    certificationsCount: 3,
    dsaSolvedCount: 50, // Real value: 50 LeetCode problems solved
    graduatingYear: "2027",
  },

  education: [
    {
      degree: "B.Sc. Information Technology",
      institution: "Rajiv Gandhi College, Vashi",
      university: "University of Mumbai",
      timeline: "Expected Jun 2027",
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
      period: "Apr 2026 – Jul 2026",
      description: [
        "Managed background-verification case data with attention to accuracy and timely turnaround.",
        "Handled sensitive candidate information carefully while following defined verification processes.",
      ],
    },
  ],

  // Grouped into categories from updated CV. Deduplicated JavaScript.
  // Only AWS fundamentals and DSA carry the "Learning" status badge.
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
    { name: "Text classification", category: "AI / ML" },
    { name: "Phishing detection", category: "AI / ML" },
    { name: "AI fundamentals", category: "AI / ML" },

    // Cloud & Tools
    { name: "AWS fundamentals", category: "Cloud & Tools", status: "Learning", notes: "CLF-C02 exam preparation" },
    { name: "Linux", category: "Cloud & Tools" },
    { name: "Git", category: "Cloud & Tools" },
    { name: "GitHub", category: "Cloud & Tools" },

    // Fundamentals
    { name: "Data Structures & Algorithms", category: "Fundamentals", status: "Learning", notes: "C++, 50 LeetCode problems solved" },
  ],

  projects: [
    {
      id: 1,
      slug: "pipeguard",
      title: "PipeGuard",
      tagline: "GitHub CI/CD Security Scanner",
      description:
        "A GitHub-connected security scanner that analyses repositories for exposed secrets, vulnerable dependencies and insecure Docker/CI configurations, presenting findings with security and code-quality scores.",
      problem:
        "Exposed secrets, vulnerable dependencies and insecure Docker or CI configurations can slip into repositories before review.",
      solution:
        "Integrates with GitHub to scan repositories, store scan history, handle webhooks and generate reviewable auto-fix Pull Requests before merging.",
      techStack: ["Python", "FastAPI", "PostgreSQL", "GitHub API", "HTMX"],
      features: [
        "Developed a GitHub-connected security scanner that analyses repositories for exposed secrets, vulnerable dependencies and insecure Docker/CI configurations, presenting findings with security and code-quality scores.",
        "Implemented scan history, webhook support and reviewable auto-fix Pull Requests, allowing developers to inspect proposed code changes before merging.",
      ],
      challenges: [], // Not listed in CV; intentionally left empty
      liveUrl: "https://pipeguard.kishantech.me",
      // githubUrl not in CV: safely omitted so UI links to GitHub Profile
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
        "SafetyNet+ helps users check suspicious phone numbers and accounts and analyse potentially fraudulent SMS/OTP messages and phishing emails using Scikit-learn text-classification models.",
      problem:
        "Everyday internet users frequently encounter deceptive SMS/OTP messages, suspicious accounts and phishing emails.",
      solution:
        "A Flask-based digital safety platform integrating Scikit-learn text-classification models for spam and fraud detection behind a straightforward web interface.",
      techStack: ["Python", "Flask", "Scikit-learn", "HTML", "CSS", "JavaScript"],
      features: [
        "Built a Flask-based digital safety platform to check suspicious phone numbers and accounts and analyse potentially fraudulent SMS/OTP messages and phishing emails.",
        "Integrated Scikit-learn text-classification models for spam and fraud detection, presenting results through a straightforward web interface.",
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
        "Chitti is a phishing-URL detection service that exposes a machine-learning model through a FastAPI backend, with planned Docker containerisation and AWS CI/CD deployment.",
      problem:
        "Programmatic threat evaluation systems require high-speed URL analysis APIs capable of assessing inbound web links rapidly.",
      solution:
        "FastAPI backend serving a machine-learning phishing-URL detection model, with Docker containerisation and automated CI/CD deployment on AWS planned next.",
      techStack: ["Python", "FastAPI", "Machine Learning", "Docker", "CI/CD", "AWS"],
      features: [
        "Developing a phishing-URL detection service that exposes a machine-learning model through a FastAPI backend.",
        "Planned next phase: containerise the service with Docker and establish an automated CI/CD deployment workflow on AWS.",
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
      isFeatured: false,
      screenshots: [],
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
      title: "AWS Cloud Practitioner (CLF-C02)",
      issuer: "Amazon Web Services",
      dateOrStatus: "Exam preparation",
      badge: "Exam Preparation",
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
        target: "Exam preparation",
        description:
          "AWS Cloud Practitioner (CLF-C02) exam preparation. Actively studying core AWS services.",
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
