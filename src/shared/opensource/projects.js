// Import images
import dataScienceImg from "../../assets/images/project1.png";
import whatsappImg from "../../assets/images/project2.png";
// import auctionImg from "../../assets/images/project3.jpg";
// import twitterImg from "../../assets/images/project4.jpg";

const projects = {
  data: [
   {
      id: "worknet-syr-01",
      name: "WorkNetSYR (Forsa)",
      createdAt: "2024", 
      url: "https://github.com/RanaAbuarabDev/forsa.git",
      coverImage: dataScienceImg, 
      description: [
        "Secure RESTful API for a job-matching platform using Laravel 10.",
        "Advanced professional profiles with CV management and real-time notifications.",
        "Service-based architecture with JWT authentication & OTP verification.",
        "Integrated role-based access control (RBAC) and automated mailing system."
      ],
      isFork: false,
      languages: [
        { name: "PHP", iconifyClass: "logos-php" },
        { name: "Laravel", iconifyClass: "logos-laravel" },
        { name: "MySQL", iconifyClass: "logos-mysql" },
        { name: "JWT", iconifyClass: "logos-jwt-icon" }
      ]
    },
    {
      id: "shopy-ecommerce-02",
      name: "Shopy E-commerce System",
      createdAt: "2024", 
      url: "https://github.com/RanaAbuarabDev/shopy.git",
      coverImage: whatsappImg, 
      description: [
        "Multi-user E-commerce platform with Role-Based Access Control (Admin, Merchant, Customer).",
        "Integrated Filament Admin Panel for efficient management and Stripe for secure payments.",
        "Hybrid architecture combining RESTful APIs with Blade-based dashboards.",
        "Advanced features: Order tracking, automated background jobs, and service-based business logic."
      ],
      isFork: false,
      languages: [
        { name: "PHP", iconifyClass: "logos-php" },
        { name: "Laravel", iconifyClass: "logos-laravel" },
        { name: "Filament", iconifyClass: "simple-icons:laravel" }, // Filament often uses Laravel icon
        { name: "MySQL", iconifyClass: "logos-mysql" },
        { name: "Stripe", iconifyClass: "logos-stripe" }
      ]
    },
  ]
};

export default projects;