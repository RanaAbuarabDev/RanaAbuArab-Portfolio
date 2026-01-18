/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: true, 
};

//SEO Related settings
const seo = {
  title: "Rana Abu Arab Portfolio",
  description: "IT Engineer specializing in Software Engineering & Information Systems.",
  og: {
    title: "Rana Abu Arab Portfolio",
    type: "website",
  },
};

//Home Page
const greeting = {
  title: "Rana Abu Arab",
  logo_name: "Rana Abu Arab",
  subTitle: "I'm an IT Engineering student specializing in Software Engineering and Information Systems. I am a passionate Backend Developer with expertise in Laravel and a dedicated competitive programmer.",
  resumeLink: "#", 
};

const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/RanaAbuarabDev",
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/rana-abu-arab-235aba246",
    fontAwesomeIcon: "fa-linkedin-in",
    backgroundColor: "#0077B5",
  },
  {
    name: "Gmail",
    link: "mailto:abuarabrana@gmail.com",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
  {
    name: "WhatsApp",
    link: "https://wa.me/963998094739",
    fontAwesomeIcon: "fa-whatsapp",
    backgroundColor: "#25D366",
  },
];

const skills = {
  data: [
    {
      title: "Backend Development",
      fileName: "FullStackImg",
      skills: [
        "⚡ Developing robust and scalable backends using Laravel & PHP",
        "⚡ Designing complex database schemas and Information Systems",
        "⚡ Creating secure RESTful APIs for web and mobile applications",
      ],
      softwareSkills: [
        {
          skillName: "PHP",
          fontAwesomeClassname: "logos-php",
          style: { backgroundColor: "transparent" },
        },
        {
          skillName: "Laravel",
          fontAwesomeClassname: "logos-laravel",
          style: { backgroundColor: "transparent" },
        },
        {
          skillName: "MySQL",
          fontAwesomeClassname: "logos-mysql",
          style: { backgroundColor: "transparent" },
        },
      ],
    },
  ],
};

const competitiveSites = {
  competitiveSites: [
    {
      siteName: "Codeforces",
      iconifyClassname: "simple-icons:codeforces",
      style: { color: "#1F8ACB" },
      profileLink: "https://codeforces.com/profile/Rana_22",
    },
  ],
};

const degrees = {
  degrees: [
    {
      title: "Al-Baath University",
      subtitle: "B.Sc. in IT Engineering (Software Engineering & Information Systems)",
      logo_path: "baath_logo.png",
      alt_name: "Al-Baath University",
      duration: "2021 - 2026 (Expected)",
      descriptions: [
        "⚡ Specializing in Software Engineering and Information Systems architectures.",
        "⚡ Advanced study of SDLC, Software Design Patterns, and Database Management.",
      ],
      website_link: "https://albaath-univ.edu.sy/",
    },
  ],
};

const certifications = {
  certifications: [],
};

const experience = {
  title: "Experience",
  subtitle: "Internships and Projects",
  description: "I have worked on several backend projects using Laravel and participated in intensive programming trainings.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Projects & Training",
      experiences: [
        {
          title: "Backend Developer Intern",
          company: "CICP Training Center",
          company_url: "#",
          logo_path: "cicp_logo.png",
          duration: "2023 - 2024",
          location: "Homs, Syria",
          description: "Focused on building web applications using Laravel and database design.",
          color: "#0879bf",
        },
      ],
    },
  ],
};

const projectsHeader = {
  title: "Projects",
  description: "My projects focus on Backend systems and Information Systems management.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description: "Articles and Research.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [],
};

const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "logo2.webp",
    description: "I’m always open to new opportunities, backend collaborations, or just a friendly chat.",
  },
  blogSection: {
    title: "",
    subtitle: "Let’s turn ideas into reality.",
    link: "#",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Location",
    subtitle: "Hama, Syria",
    locality: "Hama",
    country: "Syria",
    avatar_image_path: "address_image.svg",
  },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

// أهم سطر في الملف بالكامل (تأكدي من وجوده كما هو)
export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};