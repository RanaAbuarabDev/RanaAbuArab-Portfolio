const experience = {
  title: "Experience",
  subtitle: "Internships & Projects",
  description:
    "I have practical experience building full-stack and backend systems through intensive internships and academic projects. I specialize in Laravel, focusing on API development, payment integrations, and scalable database design.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Internships",
      experiences: [
        {
          title: "Backend Developer Intern",
          company: "CICP",
          company_url: "", // يمكنك وضع رابط الشركة إذا وجد
          logo_path: "cicp_logo.png", // تأكدي من وضع شعارهم في مجلد images
          duration: "Period of Internship", // مثلاً: July 2024 - Sept 2024
          location: "Syria", 
          description:
            "Worked on a high-level E-commerce project using Laravel. Developed a complete Admin Dashboard for product and order management. Integrated Stripe payment gateway for secure transactions and built robust RESTful APIs for mobile application integration.",
          color: "#0879bf",
        },
      ],
    },
    {
      title: "Academic Projects",
      experiences: [
        {
          title: "Graduation Project Developer",
          company: "University Project",
          company_url: "",
          logo_path: "uni_logo.png",
          duration: "Final Year",
          location: "University",
          description:
            "Engineered a comprehensive system for my 4th-year project. Handled the full development lifecycle from database schema design to backend implementation using Laravel. Focused on clean architecture and efficient data handling.",
          color: "#9b1578",
        },
      ],
    },
  ],
};

export { experience };