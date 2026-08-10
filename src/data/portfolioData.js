export const portfolioData = {
  personal: {
    name: "VASANTHRAJ S",
    title: "ECE Student | Embedded Systems | IoT | Full-Stack Developer",
    intro: "Electronics and Communication Engineering student passionate about building intelligent embedded, IoT, and full-stack solutions that connect hardware, software, and real-world applications.",
    email: "vasanthraj.s2024ece@sece.ac.in",
    phone: "+91 6382762614",
    location: "India",
    resumeUrl: "/24EC180.PDF",
    linkedin: "https://www.linkedin.com/in/vasanthraj-raj-7aa17b366/",
    github: "https://github.com/vasanthraj24",
    leetcode: "https://leetcode.com/",
    skillrack: "https://www.skillrack.com/",
  },
  about: {
    degree: "B.E. Electronics and Communication Engineering",
    college: "Sri Eshwar College of Engineering",
    duration: "2024–2028",
    cgpa: "8.24",
    cgpaPeriod: "up to 4th semester",
    interests: ["Embedded Systems", "IoT", "Artificial Intelligence", "Full-Stack Development", "Microcontrollers", "Hardware-software integration"],
    stats: [
      { label: "CGPA", value: "8.24", detail: "Up to 4th semester" },
      { label: "SkillRack Problems", value: "600+", detail: "Problems solved" },
      { label: "LeetCode Problems", value: "10+", detail: "Coding practice" },
      { label: "Major Projects", value: "2", detail: "Student engineering projects" },
      { label: "MERN Internship", value: "1", detail: "Capstone internship" }
    ]
  },
  skills: [
    {
      category: "Programming",
      items: [
        { name: "C" },
        { name: "SQL" },
        { name: "Java" },
        { name: "Python (Basics)" }
      ]
    },
    {
      category: "Web Development",
      items: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "JavaScript" }
      ]
    },
    {
      category: "Core Concepts",
      items: [
        { name: "DSA" },
        { name: "8051" },
        { name: "Arduino" },
        { name: "ESP32" },
        { name: "8085" }
      ]
    },
    {
      category: "Development Tools / IDE",
      items: [
        { name: "VS Code" },
        { name: "Keil" },
        { name: "STM32CubeIDE" },
        { name: "Arduino IDE" }
      ]
    },
    {
      category: "Simulation & Engineering Tools",
      items: [
        { name: "Proteus" },
        { name: "MATLAB" },
        { name: "ModelSim" },
        { name: "Multisim" },
        { name: "Tinkercad" }
      ]
    }
  ],
  projects: [
    {
      title: "Wind Energy Harvesting System using Reciprocating Electromagnetic Generator",
      description: "Designed and developed a prototype that converts wind-driven rotational motion into reciprocating motion using a crank mechanism. Generated AC voltage through electromagnetic induction using a neodymium magnet and copper coil, and experimentally evaluated the effects of wind speed, magnet strength, and coil turns for low-power energy harvesting.",
      technologies: ["Electromagnetic Generator", "Copper Coil", "Neodymium Magnet", "Mechanical Crank Mechanism", "Energy Harvesting"],
      features: ["Crank-based mechanical conversion", "Magnetic induction voltage generation", "Low-power energy concept validation", "Experimental performance observation"],
      imageType: "engineering",
      githubUrl: "https://github.com/vasanthraj24",
      demoUrl: "#projects",
    },
    {
      title: "Smart Garbage Monitoring System",
      description: "Built a smart garbage monitoring system using ESP32-CAM and IoT to detect dustbin overflow in public areas. The system captures images and uses AI/ML to analyze garbage levels, sending real-time alerts to authorities when bins are full.",
      technologies: ["ESP32-CAM", "Arduino C", "Python", "OpenCV", "TensorFlow", "Firebase", "HTML", "CSS", "JavaScript", "Google Maps API"],
      features: ["ESP32-CAM image capture", "AI/ML garbage-level detection", "Real-time alerts", "Mobile-responsive application", "Camera location mapping", "Truck driver ID tracking", "IoT-based monitoring"],
      imageType: "iot",
      githubUrl: "https://github.com/vasanthraj24",
      demoUrl: "#contact",
    }
  ],
  experience: {
    title: "MERN Stack Internship with Capstone Project",
    company: "digri.ai",
    year: "2025",
    description: "Completed a MERN Stack Internship with Capstone Project, gaining hands-on experience in full-stack web development using MongoDB, Express.js, React.js, and Node.js while building real-world web applications.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    certificateUrl: "#contact"
  },
  codingProfiles: [
    {
      platform: "SkillRack",
      solved: "600+ problems solved",
      achievements: "104+ Bronze achievements",
      url: "https://www.skillrack.com/",
      cta: "Visit SkillRack"
    },
    {
      platform: "LeetCode",
      solved: "10+ problems solved",
      achievements: "Coding practice",
      url: "https://leetcode.com/",
      cta: "Visit LeetCode"
    }
  ],
  certifications: [
    { title: "Mastering Data Structure and Algorithms Using C and C++", platform: "Udemy", year: "2025", icon: "⎔" },
    { title: "The Complete Java Programmer: From Scratch to Advanced", platform: "Udemy", year: "2025", icon: "☕" },
    { title: "SQL for Beginners", platform: "Udemy", year: "2025", icon: "▦" },
    { title: "Design Thinking – A Primer", platform: "NPTEL", year: "2026", icon: "✦" },
    { title: "Introduction To ARM Cortex M3 And M4 Processors", platform: "Udemy", year: "2026", icon: "ARM" },
    { title: "Arduino Programming for Absolute Beginners", platform: "Udemy", year: "2026", icon: "▣" }
  ],
  education: [
    {
      program: "B.E. Electronics and Communication Engineering",
      institution: "Sri Eshwar College of Engineering",
      period: "2024–2028",
      detail: "CGPA: 8.24 up to 4th semester"
    },
    {
      program: "HSC",
      institution: "S D SION Matric Hr Sec School",
      period: "2022–2024",
      detail: "89%"
    },
    {
      program: "SSLC",
      institution: "S D SION Matric Hr Sec School",
      period: "2021–2022",
      detail: "78%"
    }
  ]
};
