import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  smarthome,
  gas,
  smartmonitor,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "IEEE & Non-IEEE Projects",
    icon: web,
  },
  {
    title: "AI/ML, IoT, Web & Embedded Systems",
    icon: mobile,
  },
  {
    title: "Source Code, Report & PPT",
    icon: backend,
  },
  {
    title: "Viva & Documentation SupportT",
    icon: backend,
  },
  {
    title: "Research Paper Assistance",
    icon: mobile,
  },
  
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "WEB APPLICATIONS",
    icon: starbucks,
    iconBg: "#383E56",
    points: [
      "Custom business and portfolio websites",
      "Responsive design for mobile, tablet, and desktop",
      "E-commerce website development",
      "SEO-friendly and high-performance solutions",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Mobile Application Development",
    icon: tesla,
    iconBg: "#E6DEDD",
    points: [
      "Android and iOS application development",
      "User-friendly UI/UX design",
      "API and database integration",
      "App deployment and maintenance services",
    ],
  },
  {
    title: "IoT Application Development",
    icon: shopify,
    iconBg: "#383E56",
    points: [
      "Smart device monitoring and control systems",
      "Sensor integration and data acquisition",
      "Cloud connectivity and remote access",
      "Home, industrial, and agricultural automation",
      "Real-time analytics and notifications",
    ],
  },
  {
    title: "AI Product Development",
    icon: meta,
    iconBg: "#E6DEDD",
    points: [
      "Machine Learning and Deep Learning solutions",
      "AI-powered chatbots and virtual assistants",
      "Predictive analytics and recommendation systems",
      "Computer Vision and image processing",
      "Custom AI model training and deployment",
    ],
  },
  {
    title: "PCB Design",
    icon: meta,
    iconBg: "#E6DEDD",
    points: [
      "Single-layer and multi-layer PCB design",
      "Circuit schematic creation and simulation",
      "Component selection and optimization",
      "Gerber file generation for manufacturing",
      "Prototype testing and validation",
    ],
  },
  {
    title: "Hardware Product Development",
    icon: meta,
    iconBg: "#E6DEDD",
    points: [
      "Embedded system design and development",
      "Microcontroller and sensor interfacing",
      "Prototype fabrication and testing",
      "Custom electronic product development",
      "End-to-end hardware consulting",
    ],
  },
  {
    title: "3D Printing & Design",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Jan 2023 - Present",
    points: [
      "3D CAD modeling and product visualization",
      "Rapid prototyping services",
      "Functional and decorative part printing",
      "Product redesign and customization",
      "STL file preparation and optimization",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Successfully designed, developed, and delivered over 50+ innovative projects across AI, IoT, Web Development, Embedded Systems, and PCB Design, helping transform ideas into practical solutions.",
    /**name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",**/
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    /**name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",**/
  },
  {
    testimonial:
      "Trusted by 80+ clients, including students, startups, and businesses, for providing customized and efficient technology solutions.",
    /**name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",**/
  },
];

const projects = [
  {
    name: "Smarthome",
    description:
      "Web-based platform that allows users to control and monitor their smart home devices, providing a convenient and efficient solution for home automation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: smarthome,
    source_code_link: "#",
  },
  {
    name: "Gas Detection",
    description:
      "Web application that enables users to monitor gas levels in real-time, receive alerts, and manage detection devices.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: gas,
    source_code_link: "#",
  },
  {
    name: "Smart Monitor",
    description:
      "A comprehensive platform for monitoring and managing smart home devices, providing real-time insights and control over various systems.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: smartmonitor,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
