export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'Distributed Systems' | 'AI & ML' | 'Real-Time' | 'Full-Stack';
  period: string;
  technologies: string[];
  metrics: { label: string; value: string }[];
  description: string;
  bullets: string[];
  architectureHighlights: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  benchmark?: {
    throughput?: string;
    p95Latency?: string;
    concurrency?: string;
    successRate?: string;
  };
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  metrics: string[];
  skills: string[];
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  badge: string;
  highlight: string;
  rank?: string;
  scale?: string;
  category: 'hackathon' | 'competitive-programming' | 'innovation';
  certificateUrl?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: { name: string; level: number; highlight?: string }[];
}

export const PERSONAL_INFO = {
  name: "Jyoti Sharma",
  role: "Software Development Engineer",
  tagline: "I build high-throughput distributed systems and backend architectures that don't fall over under load.",
  bio: "B.Tech IT student at JSS Academy of Technical Education (CGPA 8.6), Codeforces Specialist (1501), and CodeChef 5★ (2084). Former SDE Intern at Roaming Duniya where I shaved 25% off API latency and scaled core booking services. Passionate about low-latency systems, Go microservices, distributed queues, and algorithmic problem-solving.",
  location: "Sector 62, Noida, India",
  email: "jyotish0428@gmail.com",
  phone: "+91-9084590951",
  github: "https://github.com/JyotiBhardwajj",
  githubUsername: "JyotiBhardwajj",
  linkedin: "https://linkedin.com/in/jyoti-sharma-04279728b",
  codechef: "https://codechef.com/users/jyotiisharma",
  codeforces: "https://codeforces.com/profile/jyotiisharma",
  leetcode: "https://leetcode.com/jyotiisharma",
  resumeUrl: "/Jyoti_Sharma_Resume.pdf",
  avatarUrl: "/profile.jpg",
  status: "Available for SDE Roles & Internships",
  quickStats: [
    { label: "DSA Solved", value: "500+" },
    { label: "Codeforces", value: "1501 (Specialist)" },
    { label: "CodeChef", value: "2084 (5★)" },
    { label: "Peak Throughput", value: "2450+ req/s" },
    { label: "Latency Cut", value: "25%" },
    { label: "Academic CGPA", value: "8.6 / 10" }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: "linkpulse",
    title: "LinkPulse",
    tagline: "High-throughput URL shortening & analytics platform built with Clean Architecture in Go",
    category: "Distributed Systems",
    period: "Jun 2026 – Jul 2026",
    technologies: ["Go", "Gin", "PostgreSQL", "Redis", "Docker", "Prometheus", "Swagger", "JWT", "Clean Architecture"],
    metrics: [
      { label: "Throughput", value: "2,450+ req/sec" },
      { label: "P95 Latency", value: "< 954 ms" },
      { label: "Concurrent VUs", value: "500+" },
      { label: "Success Rate", value: "99.8%" }
    ],
    benchmark: {
      throughput: "2450+ req/sec",
      p95Latency: "954 ms",
      concurrency: "500+ virtual users",
      successRate: "99.8%"
    },
    description: "Engineered a production-grade URL shortening and link intelligence platform capable of handling intense write/read bursts. Implemented Redis caching layers, PostgreSQL connection pooling, asynchronous worker pools, and Clean Architecture.",
    bullets: [
      "Engineered a production-grade URL shortening platform using Go, PostgreSQL, Redis, JWT authentication, asynchronous worker pools, and Clean Architecture, supporting 2450+ requests/sec at 500+ concurrent virtual users with P95 latency below 954 ms.",
      "Integrated 20+ production-grade engineering features, including Docker, GitHub Actions CI/CD, Swagger/OpenAPI, Prometheus monitoring, automatic SQL migrations, Railway deployment, health probes, structured logging, and security hardening, achieving 99.8% API success rate under load testing."
    ],
    architectureHighlights: [
      "Clean Architecture with strict Domain, Use-Case, Repository, and Delivery separation",
      "Tiered cache-aside pattern: Sub-millisecond Redis hit path with write-behind sync to PostgreSQL",
      "Bounded asynchronous worker pools for telemetry aggregation and geo-analytics without blocking request threads",
      "Prometheus metric collectors instrumenting P50/P90/P99 latencies, cache ratios, and connection pool saturations"
    ],
    githubUrl: "https://github.com/JyotiBhardwajj/LinkPulse",
    featured: true
  },
  {
    id: "arsu",
    title: "ARSU — Streaming Engine",
    tagline: "Distributed adaptive video streaming architecture supporting 10,000+ concurrent viewers",
    category: "Real-Time",
    period: "Dec 2025 – Jan 2026",
    technologies: ["React.js", "Spring Boot", "Node.js", "Kafka", "RabbitMQ", "Redis", "MongoDB", "Docker", "HLS"],
    metrics: [
      { label: "Concurrent Viewers", value: "10,000+" },
      { label: "Load Time Reduction", value: "50%" },
      { label: "Streaming Protocol", value: "Adaptive HLS" },
      { label: "Architecture", value: "Microservices" }
    ],
    description: "Designed and implemented an end-to-end adaptive video streaming platform capable of serving 10,000+ concurrent viewers with seamless multi-bitrate HLS playback, event-driven pipelines, and distributed caching.",
    bullets: [
      "Designed a scalable video streaming platform supporting 10,000+ concurrent users, using HLS and a microservices architecture with Node.js and Spring Boot to improve scalability and system reliability.",
      "Enhanced system performance through Redis caching and tuned Kafka/RabbitMQ message pipelines, reducing load times by 50% and enabling resilient asynchronous communication."
    ],
    architectureHighlights: [
      "Adaptive HTTP Live Streaming (HLS) transcoding chunked into multi-resolution segments (1080p, 720p, 480p)",
      "Hybrid microservices split: Spring Boot handles CPU-bound transcoding & rights; Node.js handles real-time viewer presence & chat",
      "Dual messaging queues: Apache Kafka for high-throughput video ingestion streams, RabbitMQ for transactional notifications",
      "Distributed Redis cluster caching hot video manifests and segment lookups to protect origin storage"
    ],
    githubUrl: "https://github.com/JyotiBhardwajj/ARSU-The-Streaming-Application",
    liveUrl: "https://arsu-the-streaming-application.vercel.app",
    featured: true
  },
  {
    id: "investicore",
    title: "InvestiCore AI",
    tagline: "Agentic crime investigation & forensic intelligence platform with Gemini 2.0 Flash VLM & GNNs",
    category: "AI & ML",
    period: "Mar 2026 – Apr 2026",
    technologies: ["Next.js", "TypeScript", "Gemini 2.0 Flash VLM", "Pinecone", "TensorFlow.js", "Twilio", "Resend", "Graph Algorithms"],
    metrics: [
      { label: "Deduplication Accuracy", value: "95%+" },
      { label: "Processing Speedup", value: "Hours ➔ <30s" },
      { label: "Alert Latency", value: "< 30s" },
      { label: "System Uptime", value: "99.8%" }
    ],
    description: "Built an agentic threat profiling and forensic intelligence engine using Gemini 2.0 Flash Vision-Language Model and client-side TensorFlow.js to flag visual crime incidents and de-duplicate criminal identities across complex multi-source data.",
    bullets: [
      "Built an agentic threat profiling engine using Gemini 2.0 Flash VLM and client-side TensorFlow.js, flagging incidents and triggering multi-channel alerts via Twilio/Resend within 30s with 99.8% uptime.",
      "Developed an alias resolution pipeline with Pinecone vector search and graph-based matching, de-duplicating profiles with 95%+ accuracy and reducing processing time from hours to under 30s."
    ],
    architectureHighlights: [
      "Multimodal video surveillance processing combining client-side TensorFlow.js pre-filtering with Gemini 2.0 Flash VLM reasoning",
      "Vector embedding RAG pipeline powered by Pinecone with cosine similarity and metadata filtering",
      "Graph-based alias resolution identifying disguised identities across aliases, vehicle tags, and phone nodes in sub-minute time",
      "Automated webhook dispatcher fanning out emergency notifications via SMS (Twilio) and transactional email (Resend)"
    ],
    githubUrl: "https://github.com/JyotiBhardwajj/InvestiCoreAi",
    featured: true
  },
  {
    id: "abusegraph",
    title: "AbuseGraph",
    tagline: "Graph neural network baseline for detecting coordinated promotion and refund-abuse fraud rings",
    category: "AI & ML",
    period: "Aug 2026 – Sep 2026",
    technologies: ["Python", "FastAPI", "LightGBM", "Graph Neural Networks", "Conformal Prediction", "React Flow", "Docker"],
    metrics: [
      { label: "Detection Engine", value: "Two-Stage GNN" },
      { label: "FPR Guarantee", value: "Split-Conformal" },
      { label: "Auditability", value: "Human-in-the-Loop" },
      { label: "Risk Engine", value: "Financial Cost Model" }
    ],
    description: "Developed an enterprise fraud defense engine targeting coordinated promotion exploitation and organized refund rings using graph topology, conformal prediction false positive boundaries, and financial risk models.",
    bullets: [
      "Detects coordinated promotion and refund-abuse rings using a two-stage graph neural baseline with LightGBM feature ensembles.",
      "Implements split-conformal false-positive rate guarantees ensuring mathematically sound operational thresholds.",
      "Prices fraud risk with dynamic financial cost models and enforces human-in-the-loop audit ledgers visualized via React Flow."
    ],
    architectureHighlights: [
      "Two-stage detection pipeline fusing dense tabular transaction attributes with topological neighborhood embeddings",
      "Conformal risk control providing distribution-free statistical bounds on false alarm rates",
      "FastAPI microservice with asynchronous inference workers and auditable decision ledger"
    ],
    githubUrl: "https://github.com/JyotiBhardwajj/AbuseGraph",
    featured: true
  },
  {
    id: "trendlyai",
    title: "TrendlyAI",
    tagline: "Agentic customer support orchestrator with Gemini API, tool calling, and policy grounding",
    category: "AI & ML",
    period: "Aug 2026",
    technologies: ["Python", "FastAPI", "Gemini API", "Tool Calling", "Policy Grounding", "Pydantic"],
    metrics: [
      { label: "Agentic Architecture", value: "Tool Calling" },
      { label: "Framework", value: "FastAPI" },
      { label: "Safety", value: "Policy Grounded" }
    ],
    description: "An AI-powered customer support assistant built for e-commerce workflows. Leverages Gemini models with strict tool calling, order reconciliation workflows, and grounded policy validation.",
    bullets: [
      "Constructed an intelligent customer assistant using Gemini LLM tool calling to interact with order databases and refund APIs.",
      "Engineered policy-grounded guardrails to prevent hallucinations and strictly adhere to commercial return/exchange rules."
    ],
    architectureHighlights: [
      "Function calling schema mapping natural language user queries directly to deterministic backend handlers",
      "Session-state management preserving conversation context across complex multi-step order resolutions"
    ],
    githubUrl: "https://github.com/JyotiBhardwajj/TrendlyAI",
    featured: false
  },
  {
    id: "hoodchat",
    title: "HoodChat",
    tagline: "Real-time communication suite handling 1,000+ daily messages and 200+ concurrent sessions",
    category: "Real-Time",
    period: "Sep 2025 – Oct 2025",
    technologies: ["JavaScript", "React.js", "Node.js", "Express.js", "Socket.io", "MongoDB", "Tailwind CSS"],
    metrics: [
      { label: "Daily Messages", value: "1,000+" },
      { label: "Concurrent Users", value: "200+" },
      { label: "Engagement Boost", value: "+40%" }
    ],
    description: "Full-stack real-time messaging application with persistent chat histories, bi-directional socket connections, online presence indicators, and interactive audio-visual feedback.",
    bullets: [
      "Built a real-time chat application using the MERN stack and Socket.io, efficiently handling 1,000+ daily messages and supporting 200+ concurrent users.",
      "Added notification sounds and real-time online user tracking, boosting engagement by 40% through a more interactive user experience."
    ],
    architectureHighlights: [
      "Bi-directional event-driven architecture using Socket.io rooms and broadcast namespaces",
      "Optimized MongoDB indexing on chat thread timestamps for instant sub-20ms message history pagination"
    ],
    githubUrl: "https://github.com/JyotiBhardwajj/HoodChat",
    featured: false
  },
  {
    id: "iot-sensor",
    title: "Real-Time IoT & Occupancy Analytics",
    tagline: "Distributed streaming pipeline ingesting environmental metrics with Spark, Kafka & ELK Stack",
    category: "Distributed Systems",
    period: "Aug 2026",
    technologies: ["Python", "Apache Kafka", "Apache Spark", "Elasticsearch", "Kibana", "Docker", "Machine Learning"],
    metrics: [
      { label: "Data Pipeline", value: "Kafka + Spark" },
      { label: "Visualization", value: "Kibana ELK" },
      { label: "Model", value: "Occupancy Detection" }
    ],
    description: "Ingests, processes, and visualizes real-time office building environmental telemetry (CO2, Temperature, Humidity, Light) with machine learning occupancy prediction models.",
    bullets: [
      "Implemented a real-time IoT sensor data analytics and prediction system that ingests and processes high-frequency metrics.",
      "Integrated Docker, Apache Kafka, Apache Spark, Elasticsearch, and Kibana (ELK stack) with an ML pipeline for live occupancy inference."
    ],
    architectureHighlights: [
      "Kafka topic partitioning ensuring fault-tolerant ingestion from distributed IoT publisher streams",
      "Spark Structured Streaming computing sliding window aggregations into Elasticsearch indexers"
    ],
    githubUrl: "https://github.com/JyotiBhardwajj/Real_Time_IoT_sensor_and-_Prediction",
    featured: false
  }
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Roaming Duniya",
    role: "Software Development Engineer (SDE) Intern",
    period: "Jun 2025 – Aug 2025",
    location: "Noida, India",
    type: "Internship",
    highlights: [
      "Optimized RESTful APIs with Redis caching and asynchronous middleware using Node.js/Express.js, reducing API response time by 25%.",
      "Implemented scalable backend services for authentication and booking workflows using JWT-based authentication, supporting 1,000+ active users.",
      "Accelerated database performance by indexing high-frequency fields and refining MongoDB queries, reducing read latency by 25% under concurrent workloads."
    ],
    metrics: [
      "-25% API Response Latency",
      "1,000+ Active Concurrent Users",
      "-25% Database Read Latency"
    ],
    skills: ["Node.js", "Express.js", "Redis", "MongoDB", "JWT", "REST APIs", "Query Optimization"]
  },
  {
    company: "Entrepreneurship Development Cell (EDC)",
    role: "Technical & Marketing Member",
    period: "Feb 2024 – May 2025",
    location: "JSSATE, Noida",
    type: "Leadership & Campus Initiative",
    highlights: [
      "Secured sponsorships with 5+ prominent brands, driving a +25% increase in annual event revenue.",
      "Architected and launched the official EDC website using React, Express.js, and MongoDB, serving 5,000+ student users during flagship events."
    ],
    metrics: [
      "5+ Brand Sponsorships",
      "+25% Revenue Growth",
      "5,000+ Student Users Served"
    ],
    skills: ["React.js", "Node.js", "MongoDB", "Leadership", "Event Tech", "Sponsorships"]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "sih-2025",
    title: "Smart India Hackathon (SIH) 2025",
    subtitle: "Grand Finale Finalist",
    date: "2025",
    badge: "Top 1% Nationwide",
    highlight: "Selected among the top 5 teams out of 500+ competing teams across India in the Grand Finale.",
    scale: "500+ Teams Nationwide",
    rank: "Top 5 Teams",
    category: "hackathon"
  },
  {
    id: "algoqueen-2026",
    title: "ICPC AlgoQueen 2026",
    subtitle: "Top 4.5% Globally",
    date: "2026",
    badge: "International Rank",
    highlight: "Ranked among the Top 4.5% internationally in the premier competitive programming contest for women in computing.",
    scale: "Global Participation",
    rank: "Top 4.5%",
    category: "competitive-programming"
  },
  {
    id: "codeforces-specialist",
    title: "Codeforces Specialist",
    subtitle: "Rating: 1501 | 500+ Problems",
    date: "Active",
    badge: "Specialist",
    highlight: "Achieved Specialist rank (Peak 1501) with consistent performance in Div. 2 / Div. 3 rounds and 500+ DSA algorithmic solutions.",
    rank: "1501 Peak",
    category: "competitive-programming"
  },
  {
    id: "codechef-5star",
    title: "CodeChef 5-Star Coder",
    subtitle: "Rating: 2084 | Top Competitive Tier",
    date: "Active",
    badge: "5-Star Rating",
    highlight: "Ranked 5★ on CodeChef with a peak rating of 2084, consistently excelling in data structures, graph theory, and dynamic programming.",
    rank: "2084 Peak",
    category: "competitive-programming"
  },
  {
    id: "wiegnite",
    title: "WIEgnite 2.0 @ IGDTUW",
    subtitle: "1st Runner-Up",
    date: "2025",
    badge: "Podium Finish",
    highlight: "Secured 1st Runner-Up position in a high-stakes hackathon against 1,500+ registered student developers.",
    scale: "1,500+ Registrations",
    rank: "1st Runner-Up",
    category: "hackathon"
  },
  {
    id: "avensis",
    title: "Avensis HackFormers",
    subtitle: "2nd Runner-Up",
    date: "2025",
    badge: "Podium Finish",
    highlight: "Awarded 2nd Runner-Up for designing and deploying a scalable, real-world prototype out of 1,500+ participants.",
    scale: "1,500+ Registrations",
    rank: "2nd Runner-Up",
    category: "hackathon"
  },
  {
    id: "india-innovation",
    title: "India Innovation '26",
    subtitle: "Top 10 Finalist",
    date: "2026",
    badge: "Top 10",
    highlight: "Selected into the prestigious Top 10 innovators among a competitive pool of 26,000+ national registrations.",
    scale: "26,000+ Registrations",
    rank: "Top 10 Finalist",
    category: "innovation"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Core languages for high-performance systems and competitive algorithmic coding",
    icon: "code",
    skills: [
      { name: "C++", level: 92, highlight: "Competitive Programming & STL" },
      { name: "Go (Golang)", level: 86, highlight: "Goroutines, Channels & Gin" },
      { name: "Python", level: 85, highlight: "FastAPI, Automation & ML" },
      { name: "JavaScript / TypeScript", level: 90, highlight: "Async/Await, Types & ESNext" },
      { name: "Java", level: 80, highlight: "OOP & Spring Boot" },
      { name: "C", level: 82, highlight: "Pointers & Memory Architecture" }
    ]
  },
  {
    title: "Backend & Systems Architecture",
    description: "Building resilient microservices, low-latency REST APIs, and asynchronous message workers",
    icon: "server",
    skills: [
      { name: "Go Gin", level: 88, highlight: "High Concurrency & Clean Arch" },
      { name: "Node.js & Express.js", level: 92, highlight: "Event Loop & Middleware" },
      { name: "FastAPI", level: 82, highlight: "Async Endpoints & Pydantic" },
      { name: "Microservices", level: 85, highlight: "Decoupled Service Topologies" },
      { name: "REST APIs & Swagger", level: 94, highlight: "OpenAPI Spec & Contract First" },
      { name: "Spring Boot", level: 78, highlight: "Enterprise Java Services" },
      { name: "Gemini API & LLMs", level: 85, highlight: "VLM, Tool Calling & RAG" }
    ]
  },
  {
    title: "Databases, Caching & Messaging",
    description: "State persistence, high-speed in-memory caching, and asynchronous event streams",
    icon: "database",
    skills: [
      { name: "Redis", level: 90, highlight: "Cache-Aside & Worker Queues" },
      { name: "PostgreSQL", level: 88, highlight: "Relational Queries & Indexing" },
      { name: "MongoDB", level: 90, highlight: "Aggregation & High-Freq Indexing" },
      { name: "Apache Kafka", level: 82, highlight: "Event Log & Consumer Groups" },
      { name: "RabbitMQ", level: 80, highlight: "Message Brokering & Routing" },
      { name: "Pinecone", level: 82, highlight: "Vector Indexing & Semantic Search" },
      { name: "MySQL & SQLite", level: 84, highlight: "ACID Transactions & Schemas" }
    ]
  },
  {
    title: "Cloud, DevOps & Tools",
    description: "Modern containerization, CI/CD automated deployment, and observability",
    icon: "wrench",
    skills: [
      { name: "Docker", level: 86, highlight: "Multi-Stage Builds & Compose" },
      { name: "Git & GitHub Actions", level: 92, highlight: "CI/CD Pipelines & Versioning" },
      { name: "Linux & Bash", level: 86, highlight: "Server Administration & CLI" },
      { name: "Prometheus Monitoring", level: 80, highlight: "Metrics & Grafana Telemetry" },
      { name: "TensorFlow.js", level: 75, highlight: "Client-Side Inferences" },
      { name: "Socket.io", level: 88, highlight: "Bi-directional WebSocket Streams" }
    ]
  },
  {
    title: "Core Computer Science Fundamentals",
    description: "The mathematical and foundational pillars underpinning scalable software systems",
    icon: "cpu",
    skills: [
      { name: "Data Structures & Algorithms", level: 95, highlight: "500+ Solved, Codeforces 1501" },
      { name: "System Design", level: 84, highlight: "Distributed Systems & Scalability" },
      { name: "Database Management (DBMS)", level: 88, highlight: "Normalization, Locks & WAL" },
      { name: "Operating Systems", level: 85, highlight: "Concurrency, Threads & Memory" },
      { name: "Computer Networks", level: 84, highlight: "TCP/IP, HTTP/2, DNS & WebSockets" },
      { name: "Object Oriented Programming", level: 92, highlight: "SOLID & Design Patterns" }
    ]
  }
];

export const EDUCATION = [
  {
    institution: "JSS Academy of Technical Education",
    degree: "B.Tech in Information Technology (IT)",
    location: "Sector 62, Noida, India",
    period: "Oct 2023 – Present",
    score: "CGPA: 8.6 / 10",
    badge: "Current Degree",
    description: "Comprehensive coursework in Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, and Distributed Computing. Active participant in national hackathons and coding societies."
  },
  {
    institution: "NR Public Senior Secondary School",
    degree: "Senior Secondary (Class XII - Physics, Chemistry, Mathematics)",
    location: "Khurja, Bulandshahr, India",
    period: "Apr 2021 – Jul 2022",
    score: "Percentage: 95.2%",
    badge: "CBSE Distinction",
    description: "Focused on advanced Mathematics and Physical Sciences with top academic honors."
  },
  {
    institution: "NR Public Senior Secondary School",
    degree: "Secondary School (Class X - CBSE)",
    location: "Khurja, Bulandshahr, India",
    period: "Apr 2019 – Jul 2020",
    score: "Percentage: 97.0%",
    badge: "CBSE Distinction",
    description: "Ranked among top academic performers with foundational excellence in Science and Mathematics."
  }
];
