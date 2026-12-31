
// Replace the placeholder URLs below with your actual profile, repository and paper links.
export const profile = {
  name: "Aditya Raj Singh",
  role: "Software Developer · AI/ML · Applied Research",
  location: "India",
  email: "aditya003rs@gmail.com",
  phone: "917351907179",
  github: "https://github.com/Aditya-prog-git",
  linkedin: "https://www.linkedin.com/in/aditya-singh-86176a346/",
  scholar: "https://scholar.google.com/citations?user=u569uwQAAAAJ&hl=en",
  leetcode: "https://leetcode.com/u/aditya_rs003/",
  codingNinjas: "https://www.naukri.com/code360/profile/ninjaAditya",
  resume: "../../public/Aditya Raj Singh - AI & Software Developer Resume.pdf",
};

export const skills = [
  {
    title: "Programming languages",
    description: "Languages used across software development, problem solving and data work.",
    items: ["Python", "C++", "JavaScript", "SQL"],
  },
  {
    title: "Frontend development",
    description: "Building responsive interfaces and managing client-side application state.",
    items: ["React.js", "Redux Toolkit", "HTML", "CSS"],
  },
  {
    title: "Backend development",
    description: "Developing APIs, application logic and service-oriented backends.",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "LLM & AI Application Development",
    description:
      "Currently exploring retrieval-augmented generation and agentic workflows for building LLM-powered applications.",
    items: [
      "RAG",
      "AI Agents",
      "LangChain",
      "LangGraph"
    ],
  },
  {
    title: "Libraries & frameworks",
    description: "Tools used for data processing, modelling and experimentation.",
    items: ["NumPy", "Pandas", "Scikit-learn", "TensorFlow", "PyTorch", "Transformers"],
  },
  {
    title: "Databases & fundamentals",
    description: "Data persistence and core computer science concepts.",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Data Structures & Algorithms", "System Design Patterns", "High-Level Design"],
  },
];

export const projects = [
  {
    number: "01",
    category: "BACKEND ENGINEERING",
    type: "Microservices",
    title: "Airline Booking System",
    description:
      "Designed a microservices-based backend with separate Booking and Flight services. Implemented transactional seat booking with row-level locking to prevent race conditions and overbooking.",
    stack: ["Node.js", "Express", "MySQL", "Sequelize", "REST APIs"],
    links: [{ label: "GitHub repository", href: "https://github.com/Aditya-prog-git/AirlineBooking" }],
  },
  {
    number: "02",
    category: "REINFORCEMENT LEARNING",
    type: "Research",
    title: "Smart EV Charging Optimization",
    description:
      "Developed a Q-learning framework for intelligent EV charging and discharging, integrating solar photovoltaic generation, battery management and Vehicle-to-Grid (V2G) energy management. The framework aims to optimize charging decisions, reduce grid dependency and improve renewable energy utilization.",
    stack: ["Python", "NumPy", "Pandas", "Q-learning", "Reinforcement Learning"],
    links: [
      {
        label: "Research paper",
        href: "https://ieeexplore.ieee.org/abstract/document/11731936",
      },
    ],
  },
  {
    number: "03",
    category: "FULL-STACK DEVELOPMENT",
    type: "Software engineering",
    title: "Shop-IT — E-commerce Platform",
    description:
      "Developed a full-stack e-commerce application with secure authentication, role-based access, product management and payment integration. Built the frontend using React and Redux Toolkit, with a Node.js and Express backend.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Redux Toolkit", "Stripe"],
    links: [{ label: "GitHub repository", href: "https://github.com/Aditya-prog-git/ShopIT" }],
  },
  {
    number: "04",
    category: "DATA-DRIVEN OPTIMIZATION",
    type: "AI / ML Implementation",
    title: "EV Charging Optimization — Data-Driven Implementation",
    description:
      "Developed a data-driven Q-learning implementation for EV charging optimization using 30,000+ charging-station records, incorporating solar generation, battery state, charging demand and electricity pricing.",
    stack: ["Python", "NumPy", "Pandas", "Q-learning"],
    links: [
      { label: "Research paper", href: "https://ieeexplore.ieee.org/abstract/document/11255579" },
    ],
  },
  {
    number: "05",
    category: "NATURAL LANGUAGE PROCESSING",
    type: "Research",
    title: "Semantic Sentence Similarity",
    description:
      "Evaluated transformer architectures for semantic sentence similarity using contextual embedding approaches, cosine similarity and semantic evaluation metrics.",
    stack: ["Python", "Transformers", "NLP", "Deep Learning"],
    links: [{ label: "Research paper", href: "https://ieeexplore.ieee.org/abstract/document/11256279" }],
  },
  {
    number: "06",
    category: "COMPUTER VISION",
    type: "Research",
    title: "Video Super Resolution and Temporal Reconstruction",
    description:
      "Explored latent-space machine learning approaches for super-resolution temporal reconstruction in video enhancement.",
    stack: ["Machine Learning", "Computer Vision", "Deep Learning"],
    links: [{ label: "Research paper", href: "https://ieeexplore.ieee.org/abstract/document/11256411" }],
  },
];

export const publications = [
  {
    year: "2026",
    title: "Q-Learning Framework for Smart EV Charging with PV Integration and V2G Energy Management",
    authors: "A. R. Singh, A. Dalmia, A. N. Bhat, A. Sharma",
    venue: "2026 International Conference on Computational Intelligence Systems (ICCISD)",
    note: "Research on reinforcement learning for intelligent EV charging and energy management.",
    href: "https://ieeexplore.ieee.org/abstract/document/11731936",
  },
  {
    year: "2025",
    title: "A Systematic Framework for Evaluating Transformer Architectures in Semantic Sentence Similarity",
    authors: "A. R. Singh, S. Netra, A. Vijarnia, S. Bhambri, A. Jain",
    venue: "2025 IEEE International Conference on Contemporary Computing and Informatics (InC4)",
    note: "Evaluation of transformer architectures for semantic sentence similarity.",
    href: "https://ieeexplore.ieee.org/abstract/document/11256279",
  },
  {
    year: "2025",
    title: "Machine Learning with Latent Space for Super Resolution Temporal Reconstruction in Video Enhancement",
    authors: "A. Jain, H. Kohli, M. Shah, P. Krishnan, A. R. Singh",
    venue: "2025 IEEE International Conference on Contemporary Computing and Informatics (InC4)",
    note: "Latent-space learning and temporal reconstruction for video enhancement.",
    href: "https://ieeexplore.ieee.org/abstract/document/11256411",
  },
  {
    year: "2025",
    title: "Intelligent Dual Axis Solar Tracking System for Energy Generation Optimization in EV Charging Station",
    authors: "A. R. Singh, A. Dalmia, C. Mittal, S. Rajshree, S. Singh, A. Sharma",
    venue: "2025 IEEE 5th International Conference on Sustainable Energy and Future (SAFET)",
    note: "Solar tracking and energy generation optimization for EV charging infrastructure.",
    href: "https://ieeexplore.ieee.org/abstract/document/11255579/",
  },
  {
    year: "2026",
    title: "DELTA — Deep Ensemble Learning for Temporal Analysis",
    authors: "A. Jain, A. R. Singh, N. Sharma",
    venue: "Publication details to be confirmed",
    note: "Deep ensemble learning for temporal analysis and electricity-demand forecasting.",
    href: "https://www.researchgate.net/profile/Arnav-Jain-38/publication/404632584_DELTA_-Deep_Ensemble_Learning_for_Temporal_Analysis/links/69fd81d3eb09b81b1a2dc766/DELTA-Deep-Ensemble-Learning-for-Temporal-Analysis.pdf",
  },
];

export const certifications = [
  {
    title: "Full-Stack Web Development Bootcamp",
    issuer: "Udemy · Dr. Angela Yu",
  },
  {
    title: "Tableau Public — Data Visualization",
    issuer: "Coursera",
  },
];

export const achievements = [
  {
    title: "Top 20 teams",
    subtitle: "ACM Hackathon · Thapar Institute",
    description: "Recognized among the top 20 teams after delivering an end-to-end project under time constraints.",
  },
  {
    title: "Tech Lead",
    subtitle: "ECON Society · TIET",
    description: "Led the WDS simulation trading event involving more than 500 participants.",
  },
];