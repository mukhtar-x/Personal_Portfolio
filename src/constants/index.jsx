import project3 from "../assets/projects/project1.png";
import project4 from "../assets/projects/logo.png";

export const PERSON = {
  name: "Mukhtar Shaikh",
  role: "MERN Stack Architect",
  tagline:
    "I build immersive digital experiences by combining elegant front-end aesthetics with highly efficient, scalable architectural design. High-performance MERN applications are my forte.",
  email: "mukhtarshaikh.official@gmail.com",
  location: "Worldwide",
};

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const SOCIALS = [
  { name: "GitHub", link: "https://github.com/mukhtar-x", icon: "github" },
  { name: "LinkedIn", link: "https://www.linkedin.com/in/mukhtar-shaikh-5a827129b/", icon: "linkedin" },
  { name: "Instagram", link: "https://www.instagram.com/its.cha0s._/", icon: "instagram" },
  { name: "X", link: "https://x.com/_MukhtarShaikh", icon: "twitter" },
];

export const PROJECT_CATEGORIES = [
  { label: "All", icon: "layers" },
  { label: "Web Dev", icon: "code" },
  { label: "UI/UX", icon: "palette" },
  { label: "Mobile", icon: "smartphone" },
  { label: "Automation", icon: "git" },
  { label: "Open Source", icon: "git" },
];

export const PROJECTS = [
  {
    title: "Uni-School (Educational App)",
    category: "Mobile",
    image:
      "https://play-lh.googleusercontent.com/335xE8XsV3DduW4fwUQtlnPNaI6igL95Eru6ixuKSuhYxxqICAQvYPEViMSGASbLX2CO=w240-h480-rw",
    description:
      "An application for helping you choose your career option with ease, and get you where you belong to.",
    technologies: ["React-Native", "Firebase"],
    link: "/",
  },
  {
    title: "Dife-Holdings (Business Website)",
    category: "Web Dev",
    image: project4,
    description:
      "An application for helping you to boost your business with ease, and get you perfect guidance.",
    technologies: ["React", "Firebase"],
    link: "https://difeholdings.com/",
  },
  {
    title: "SilkShine WebApp",
    category: "Web Dev",
    image: "https://i.ibb.co/99wRLCKD/logo.jpg",
    description:
      "SilkShine is a sales webapp designed to selling Oils and cosmetics.",
    technologies: ["React", "TailwindCss", "Firebase", "Firestore", "Twilio"],
    link: "https://silkshine.site/",
  },
  {
    title: "Trego Rent App",
    category: "Mobile",
    image:
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0a/ba/4d/0aba4d91-e268-c963-981c-87d645a639c1/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/230x0w.webp",
    description:
      "Trego is a rental and sales app designed to simplify the process of renting and selling real estate and vehicles. It offers features like integrated messaging, one-click booking, personal accounts, and an interactive map to easily find listings near you.",
    technologies: ["React", "React-Native", "NodeJs", "Firestore", "Twilio"],
    link: "https://play.google.com/store/apps/details?id=com.trego",
  },
  {
    title: "Bid&Go WebApp",
    category: "Web Dev",
    image: "https://join.bidandgo.it/static/media/logo.802edc1ecaba27563d59.png",
    description:
      "Bid&Go is sales WebApp designed to simplify the process of Auction. It offers features like integrated messaging, one-click Bidding, personal accounts, and an interactive map to easily find listings near you.",
    technologies: ["React", "Firebase", "NodeJs", "Firestore", "Twilio"],
    link: "https://join.bidandgo.it/",
  },
  {
    title: "LeadScrapers",
    category: "Automation",
    image: "https://images.unsplash.com/photo-1633356122544-1346d242f5d6?w=800&q=80",
    description:
      "Automated lead generation pipeline that scrapes business data at scale, enriches records, and exports structured leads for outreach workflows.",
    technologies: ["Python", "Web Scraping", "Automation", "n8n"],
    link: "https://github.com/mukhtar-x/LeadScrapers",
  },
  {
    title: "Monitoring Script",
    category: "Automation",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    description:
      "A server monitoring and alerting automation tool that tracks uptime, resource usage, and anomalies — sending real-time notifications when thresholds are breached.",
    technologies: ["Node.js", "Cron", "Automation", "Redis"],
    link: "https://github.com/mukhtar-x/Monitoring_Script",
  },
  {
    title: "Node Initializer",
    category: "Automation",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4689e47f8?w=800&q=80",
    description:
      "A CLI workflow tool that scaffolds production-ready Node.js projects with pre-configured linting, CI pipelines, and boilerplate — eliminating repetitive setup.",
    technologies: ["Node.js", "CLI", "Workflow", "Automation"],
    link: "https://github.com/mukhtar-x/Node_Initializer",
  },
];

export const SKILLS = [
  { name: "React", color: "#61DAFB" },
  { name: "Next.js", color: "#ffffff" },
  { name: "Node.js", color: "#339933" },
  { name: "Nest.js", color: "#E0234E" },
  { name: "Express", color: "#ffffff" },
  { name: "PostgreSQL", color: "#336791" },
  { name: "SQL", color: "#4479A1" },
  { name: "MongoDB", color: "#47A248" },
  { name: "Firebase", color: "#FFCA28" },
  { name: "Redux", color: "#764ABC" },
  { name: "Tailwind", color: "#06B6D4" },
  { name: "C Language", color: "#A8B9CC" },
  { name: "n8n", color: "#FF6D5A" },
  { name: "Redis", color: "#DC382D" },
  { name: "Supabase", color: "#3ECF8E" },
  { name: "Python", color: "#3776AB" },
];

export const EXPERIENCES = [
  {
    img: "https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg",
    role: "Prosper",
    type: "Client Feedback",
    description:
      "Working with Mukhtar has been an absolute pleasure. Their expertise in the MERN stack and ability to translate requirements into efficient, scalable solutions is impressive. They consistently deliver on time and exceed expectations. Highly recommended!",
    technologies: ["Javascript", "React.js", "Next.js", "mongoDB"],
  },
  {
    img: "https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg",
    role: "Senior Full Stack Developer",
    type: "Collaboration",
    description:
      "I've had the privilege of collaborating with Mukhtar on several projects. Their deep understanding of React and backend technologies, combined with their innovative problem-solving approach, makes them a standout developer. A true team player who elevates the entire team!",
    technologies: ["Javascript", "React.js", "Next.js", "mongoDB"],
  },
  {
    img: "https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg",
    role: "Salvador Desravines",
    type: "Client Feedback",
    description:
      "Designed and developed user interfaces for web applications using React. Worked closely with backend developers to integrate frontend components with Node.js APIs. Implemented responsive designs and optimized frontend performance.",
    technologies: ["HTML", "CSS", "Vue.js", "mySQL"],
  },
  {
    img: "https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg",
    role: "Full Stack Developer",
    type: "Client Feedback",
    description:
      "The web application Mukhtar built for us has transformed our business operations. Their technical skills, attention to detail, and commitment to delivering a user-friendly product were evident throughout the project. I'd gladly work with them again.",
    technologies: ["Python", "Svelte", "Three.js", "Postgres"],
  },
  {
    img: "https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg",
    role: "Software Engineer",
    type: "Collaboration",
    description:
      "Contributed to the development of web applications using JavaScript, React.js, and Node.js. Managed databases and implemented data storage solutions using MongoDB. Worked closely with product managers to prioritize features and enhancements.",
    technologies: ["Ruby", "Rails", "PHP", "Sqlite"],
  },
];

export const TIMELINE = [
  {
    period: "Present",
    role: "MERN Stack Architect",
    org: "Freelance / Remote",
    icon: "briefcase",
    description:
      "Building immersive digital experiences with React, Node.js, and scalable database architectures. Delivering high-performance applications for clients worldwide.",
  },
  {
    period: "Featured",
    role: "Full Stack Developer",
    org: "Multiple Client Projects",
    icon: "code",
    description:
      "Designed and developed user interfaces for web applications using React. Integrated frontend components with Node.js APIs and implemented responsive, optimized designs.",
  },
  {
    period: "Foundation",
    role: "Software Engineer",
    org: "Collaborative Projects",
    icon: "graduation",
    description:
      "Contributed to web applications using JavaScript, React.js, and Node.js. Managed databases with MongoDB and worked closely with product teams to prioritize features.",
  },
];

export const CONTACT = {
  address: "767 Fifth Avenue, New York, NY 10153",
  phoneNo: "",
  email: "mukhtarshaikh.official@gmail.com",
};
