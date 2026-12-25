export const profile = {
  name: "Hariram N",
  role: "Full Stack Developer",
  tagline: "Full Stack | React | Next.js | Node.js",
  degree: "B.E. Computer Science & Engineering",
  college: "Jaya Engineering College",
  cgpa: "8.5 CGPA",
  location: "Tholudhur, Cuddalore, India",
  email: "hariramhariramn2004@gmail.com",
  phone: "+91 9025489048",
  photo: "/profile.jpeg",
  aboutPhoto: "/profilie1.jpg.jpg",
  resume: "/Hariram_N%20Resume_pdf.pdf",
  portfolioUrl: "https://hariram-n-portfolio.vercel.app",
  languages: ["English", "Tamil"],
  github: "https://github.com/Hariram1508",
  linkedin: "https://www.linkedin.com/in/hariram-hariram-024308296/",
  instagram: "https://www.instagram.com/raavanan__7/",
  facebook:
    "https://www.facebook.com/people/Hari-Ram/pfbid0AvLAxo6Hx1fcuMhJyGAC92dnvDRFDj1kJEeY8huExE3sqpD3q9kkyyyQKJj6LyVil/?rdid=XiCPBh0QACAgTklf&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CH4vjdn8J%2F",
  twitter: "https://x.com/NHariram4",
  aboutText:
    "I am Hariram N, a passionate Computer Science and Engineering graduate (2022–2026) and Full Stack Developer who grows by building real-world web and mobile applications. I enjoy solving problems, creating meaningful digital solutions, and continuously developing my skills across both frontend interfaces and backend APIs with a strong focus on usability and performance.",
};

export const educationCards = [
  {
    title: "School",
    lines: [
      "Rainbow International Matric Hr. Sec. School (HSC · 64%, 2022)",
      "St Annai Therasa Matriculation School (SSLC · 78%, 2020)",
    ],
  },
  {
    title: "University",
    lines: [
      "B.E. CSE · CGPA: 8.5",
      "Jaya Engineering College",
      "2022 – 2026",
    ],
  },
];

export const internships = [
  {
    role: "Full Stack Development Intern",
    company: "The Mind IT",
    period: "June 2025 – July 2025",
    points: [
      "Built front-end interfaces using HTML, CSS, JavaScript, and React.",
      "Practiced back-end development with Node.js, Flask, and Spring Boot.",
      "Improved Git version control and team collaboration workflows.",
      "Built a mini project: Student Marks Management System.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Technova Private Solutions",
    period: "June 2025 – Sep 2025",
    points: [
      "Designed responsive websites using HTML, CSS, and Bootstrap.",
      "Built interactive web features with JavaScript and React.",
      "Connected front-end UI with back-end services via API integration.",
      "Worked in a team to deliver a mini web application.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML", level: "Experienced" },
      { name: "CSS & Bootstrap", level: "Experienced" },
      { name: "Tailwind CSS", level: "Experienced" },
      { name: "JavaScript", level: "Experienced" },
      { name: "TypeScript", level: "Intermediate" },
      { name: "React JS", level: "Experienced" },
      { name: "Next JS", level: "Experienced" },
      { name: "React Native", level: "Intermediate" },
      { name: "Redux Toolkit", level: "Intermediate" },
    ],
  },
  {
    title: "Backend & Databases",
    skills: [
      { name: "Node.js", level: "Experienced" },
      { name: "Express.js", level: "Intermediate" },
      { name: "MongoDB", level: "Experienced" },
      { name: "MySQL / SQL", level: "Intermediate" },
      { name: "REST APIs", level: "Experienced" },
      { name: "C Programming", level: "Intermediate" },
    ],
  },
  {
    title: "Tools & Design",
    skills: [
      { name: "Git & GitHub", level: "Experienced" },
      { name: "VS Code & Cursor", level: "Experienced" },
      { name: "Postman", level: "Intermediate" },
      { name: "Vercel", level: "Experienced" },
      { name: "Figma", level: "Experienced" },
      { name: "Canva & Adobe XD", level: "Experienced" },
      { name: "MS Office", level: "Intermediate" },
    ],
  },
];

export const projects = [
  {
    title: "AI Server-Driven Website Builder",
    category: "Full Stack",
    tag: "Final Year Project",
    image: "/projects/ai-website-builder.jpg",
    description:
      "AI-assisted server-driven website builder for institution websites using Next.js, Node.js + Express (TypeScript), MongoDB, Redis caching, and Cloudinary.",
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Redis"],
    code: "https://github.com/Hariram1508/Server-Driven-DWB-",
  },
  {
    title: "CarePulse Hospital Management",
    category: "Full Stack",
    tag: "MERN · Live",
    image: "/projects/carepulse.jpg",
    description:
      "Full-stack healthcare platform with role-based JWT auth (Patient, Doctor, Admin), specialist search, appointment booking, and digital prescriptions.",
    tech: ["React 19", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    live: "https://hospital-management-system-pink-ten.vercel.app",
    code: "https://github.com/Hariram1508/hospital-management-system",
  },
  {
    title: "ShopSphere E-Commerce",
    category: "Full Stack",
    tag: "Next.js · Live",
    image: "/projects/shopsphere.jpg",
    description:
      "Responsive online storefront built with Next.js and TypeScript featuring product catalog cards, persistent cart, checkout flow, and MongoDB APIs.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    live: "https://shopsphere-ecommerce-chi-teal.vercel.app",
    code: "https://github.com/Hariram1508/shopsphere-ecommerce",
  },
  {
    title: "Vehicle Rental System",
    category: "Full Stack",
    tag: "MERN · Live",
    image: "/projects/vehicle-rental.jpg",
    description:
      "MERN vehicle rental app with search, type and price filters, date-range booking with automatic price calculation, double-booking check, and admin panel.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    live: "https://vehicle-rental-system-zbvi.vercel.app/",
    code: "https://github.com/Hariram1508/vehicle-rental-system",
  },
  {
    title: "Library Management System",
    category: "Full Stack",
    tag: "MERN · Live",
    image: "/projects/library.jpg",
    description:
      "Role-based library management platform with JWT auth, searchable book catalog, borrow/return due-date tracking, and member/admin dashboards.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    live: "https://library-management-peach-alpha.vercel.app",
    code: "https://github.com/Hariram1508/library--management",
  },
  {
    title: "Student Attendance System",
    category: "Full Stack",
    tag: "MERN · Live",
    image: "/projects/attendance.jpg",
    description:
      "Attendance tracker with daily status marking, low-attendance (<75%) alerts, date-range percentage analytics, and Excel CSV export.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    live: "https://client-seven-mu-67.vercel.app",
    code: "https://github.com/Hariram1508/student-attendance-system",
  },
  {
    title: "LIFEFLOW-BLOOD-BANK",
    category: "Full Stack",
    tag: "Full Stack · Live",
    image: "/projects/LIFEFLOW-BLOOD-BANK.jpg",
    description:
      "A comprehensive blood bank management system with donor registration, blood inventory tracking, and request management.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express 5", "MongoDB"],
    live: "https://lifeflow-blood-bank-vert.vercel.app/",
    code: "https://github.com/Hariram1508/LIFEFLOW-BLOOD-BANK",
  },
  {
    title: "Smart Restaurant Management",
    category: "Full Stack",
    tag: "MERN · Live",
    image: "/projects/restaurant.jpg",
    description:
      "Full-stack restaurant web application with authentication, menu management, table booking, and food ordering workflows.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://restaurant-management-sepia-one.vercel.app",
    code: "https://github.com/Hariram1508/Restaurant-management",
  },
  {
    title: "Smart Job Application Tracker",
    category: "Full Stack",
    tag: " Full Stack · Live",
    image: "/projects/job-tracker.svg",
    description:
      "Full-stack job application tracking platform with user authentication, job search, application management, and status updates.",
    tech: [ "vite 8", "Node.js", "Express", "MongoDB"],
    live: "https://career-ai-smart-job-application-git-main-harirams-projects.vercel.app/",
    code: "https://github.com/Hariram1508/Career-AI---Smart-Job-Application",
  },
  {
    title: "Hotel Booking System",
    category: "Full Stack",
    tag: " Full Stack · Live",
    image: "/projects/Hotel-booking-system.jpg",
    description:
      "Full-stack hotel booking platform with role-based auth (Customer & Admin), room availability search, reservation booking, and management dashboard.",
    tech: ["React 19", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    live: "https://hotel-booking-system-xi-two.vercel.app/",
    code: "https://github.com/Hariram1508/hotel-booking-system",
  },
  {
    title: "learnsphere-E-Learning Platform",
    category: "Full Stack",
    tag: "Full Stack",
    image: "/projects/elearning.jpg",
    description:
      "Full-stack online learning platform featuring structured frontend and backend services for course browsing and student learning.",
    tech: ["React", "Node.js", "Express", "JavaScript"],
    live: "https://learnsphere-elearning-platform.vercel.app/",
    code: "https://github.com/Hariram1508/learnsphere-elearning-platform",
    
  },
  {
    title: "Student Marks Management",
    category: "Full Stack",
    tag: "Internship Project",
    image: "/projects/student-marks.jpg",
    description:
      "Web app to manage student academic records using React, Node.js, and MySQL with full CRUD operations and automatic grade calculation.",
    tech: ["React", "Node.js", "Express", "MySQL"],
    code: "https://github.com/Hariram1508/student-marks-management-system",
  },
  {
    title: "Todo List Application",
    category: "Frontend",
    tag: "React App",
    image: "/projects/todo-app.jpg",
    description:
      "Interactive task management application built with React featuring add, update, delete, and mark-as-complete workflows persisted in localStorage.",
    tech: ["React", "JavaScript", "localStorage", "CSS"],
    code: "https://github.com/Hariram1508/To-Do-List",
  },
  {
    title: "netflix-clone",
    category: "Frontend",
    tag: "Vite App",
    image: "/projects/Netflix-Clone.jpg",
    description:
      "Netflix clone built with Vite and React featuring a responsive UI, movie browsing, and localStorage-based watchlist functionality.",
    tech: ["vite", "JavaScript", "localStorage", "CSS"],
    live: "https://netflix-clone-ecru-seven.vercel.app/",
    code: "https://github.com/Hariram1508/netflix-clone",
  },
   {
    title: "travel-booking",
    category: "Frontend",
    tag: "Vite App",
    image: "/projects/Travel-Booking.svg",
    description:
      "Travel booking app built with Vite and React featuring a responsive UI, destination browsing, and localStorage-based booking functionality.",
    tech: ["vite", "JavaScript", "localStorage", "CSS"],
    live: "https://travel-booking-one-drab.vercel.app/",
    code: "https://github.com/Hariram1508/travel-booking",
  },
];
