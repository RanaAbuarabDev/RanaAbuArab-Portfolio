// // Projects Page
// const projectsHeader = {
//   title: "Projects",
//   description:
//     "My projects showcase a deep passion for backend development. I build smart, secure, and scalable applications by integrating databases, AI models, third-party services, and payment systems using Node.js, Express, and Laravel.",
//   avatar_image_path: "projects_image.svg",
// };

// const publicationsHeader = {
//   title: "Publications",
//   description: "Some of my published Articles, Blogs and Research.",
//   avatar_image_path: "projects_image.svg",
// };

// const publications = {
//   data: [
//     {
//       id: "neuro-symbolic-sudoku-solver",
//       name: "Neuro-Symbolic Sudoku Solver",
//       createdAt: "2023-07-02T00:00:00Z",
//       description: "Paper published in KDD KiML 2023",
//       url: "https://arxiv.org/abs/2307.00653",
//     },
//     {
//       id: "mdp-diffusion",
//       name: "MDP-Diffusion",
//       createdAt: "2023-09-19T00:00:00Z",
//       description: "Blog published in Paperspace",
//       url: "https://blog.paperspace.com/mdp-diffusion/",
//     },
//     {
//       id: "consistency-models",
//       name: "Consistency Models",
//       createdAt: "2023-10-12T00:00:00Z",
//       description: "Blog published in Paperspace",
//       url: "https://blog.paperspace.com/consistency-models/",
//     },
//   ],
// };

// export { projectsHeader, publicationsHeader, publications };




// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "My projects showcase a deep passion for backend development. I build secure, and scalable applications by integrating complex database schemas, RESTful APIs, and third-party services like Stripe and SMTP using Laravel.",
  avatar_image_path: "projects_image.svg",
};

// قسم الأبحاث تم تفريغه لأنه غير مخصص لمجالنا حالياً
const publicationsHeader = {
  title: "",
  description: "",
  avatar_image_path: "",
};

const publications = {
  data: [],
};

/* ملاحظة تقنية لكِ يا رنا: 
  في قالب قاسم، المشاريع تظهر عادةً من خلال سحب بياناتك من GitHub. 
  لذلك، تأكدي من كتابة الأوصاف التالية في الـ Description الخاص بكل مستودع (Repository) على GitHub:

  1. لمشروع Shopyfi: 
  "E-commerce Backend with Laravel: Features Stripe payment integration, secure shopping cart, order tracking system, and automated file storage for product media."

  2. لمشروع Forsa: 
  "Professional Networking Platform: A LinkedIn-like backend featuring SMTP-based OTP authentication, real-time notifications, and job-matching logic."
*/

export { projectsHeader, publicationsHeader, publications };