const $ = (s) => document.querySelector(s);

const DATA = {
  typed: ["real-time apps.", "secure REST APIs.", "MERN products.", "things people use."],
  stack: ["Java","JavaScript","C","SQL","Node.js","Express.js","React","Redux","Angular","HTML","CSS","Tailwind CSS","MongoDB","Mongoose","MySQL","Socket.io","REST APIs","Git","GitHub","Cloudinary","Agile"],
  experience: [
    { date: "Feb 2025 – Mar 2025", role: "Software Engineer Intern", company: "VinylVista",
      points: ["Developed and optimized backend REST APIs using Node.js and MongoDB, improving response time by 45%.","Integrated real-time communication using Socket.io.","Collaborated with frontend developers, conducted code reviews and optimized database queries."],
      credentials: "https://www.linkedin.com/posts/dolan-dhara_softwaredevelopment-internship-vinylvista-activity-7301128956286521344-5jXR" },
    { date: "Nov 2024 – Feb 2025", role: "Web Developer Intern", company: "Aroma Brand Solutions",
      points: ["Built dynamic, responsive web pages with the MERN stack.","Implemented authentication and authorization to strengthen security.","Deployed to cloud platforms and improved load time by 60%."],
      credentials: "https://www.linkedin.com/posts/dolan-dhara_softwaredevelopment-mernstack-internship-activity-7299422925940473856-1Cf6" },
    { date: "Sep 2024 – Oct 2024", role: "Web Developer Intern", company: "MotionCut",
      points: ["Built and maintained full-stack apps using MongoDB, Express.js, React and Node.js.","Integrated Cloudinary for image processing; worked in an Agile team with daily stand-ups."],
      credentials: "https://www.linkedin.com/posts/dolan-dhara_internship-professionaldevelopment-motioncut-activity-7249048803104698368-gUFT" }
  ],
  education: [
    { date: "2025 – 2027 (Expected)", degree: "Master of Computer Applications", school: "Aliah University, Kolkata", cgpa: "8.14" },
    { date: "2022 – 2025", degree: "Bachelor of Computer Applications", school: "Aliah University, Kolkata", cgpa: "8.56" }
  ],
  projects: [
    { name: "VibeSnap", span: "s2", desc: "Social platform with follow, like, comment and direct messaging, real-time notifications via WebSockets, and Cloudinary image handling.",
      tech: ["React","Express","Node.js","Socket.io","MongoDB","Cloudinary"], live: "https://vibesnap-mn8j.onrender.com/", github: "https://github.com/dolan12/vibesnap" },
    { name: "CHASS ♟", span: "s2", desc: "Multiplayer chess with instant move updates over WebSockets, secure authentication, player profiles and persistent game state.",
      tech: ["React","Redux","Express","Socket.io","MongoDB"], live: "https://chass-iwov.onrender.com/", github: "https://github.com/dolan12/Chass" },
    { name: "RoomNest", span: "s4", desc: "Room rental platform where users add, edit and view listings, with a responsive interface across all devices.",
      tech: ["React","Redux","Express","Socket.io","MongoDB"], live: "https://roomnest-q5td.onrender.com/", github: "https://github.com/dolan12/RoomNest" }
  ]
};
