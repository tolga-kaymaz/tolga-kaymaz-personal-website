export const data = {
  en: {
    header: {
      skills: "Skills",
      projects: "Projects",
      hireMe: "Hire Me",
    },

    hero: {
      name: "Tolga Kaymaz",
      title: "Creative thinker",
      subtitle: "Minimalism lover",
      description:
        "Hi, I’m Tolga. I’m a full-stack developer. If you are looking for a Developer who to craft solid and scalable frontend products with great user experiences. Let’s shake hands with me",
      buttonHire: "Hire Me",
      buttonGithub: "Github",
      buttonLinkedin: "Linkedin",
      image: "profile-image.jpg",
    },

    skills: {
      title: "Skills",
      
      skillsList: [
        {
          name: "JavaScript",
          description:
            "Modern JavaScript features for creating dynamic and interactive web experiences.",
        },
        {
          name: "React.js & Redux",
          description:
            "Component-based architecture and state management for scalable UI development.",
        },
       
        {
          name: "Tailwind CSS",
          description:
            "Designing responsive and modern UI layouts using a utility-first CSS framework.",
        },
        

       
      ],
    },

    

    profile: {
      title: "Profile",
      aboutMe: "About Me",
      aboutMeText1:
        "Hi! I'm Tolga. My journey into software began with a fascination for technology and its problem-solving potential. I'm currently focused on mastering modern web technologies. I love crafting clean, sustainable solutions to complex challenges and strive to grow with every project I undertake. I aim to create performant, user-focused digital experiences.",
      aboutMeText2: "" ,
       
      birthDate: "Birth Date",
      birthDateValue: "20.10.1991",
      city: "City",
      cityValue: "Aydın",
      education: "Education",
      educationValue:
        "Dokuz Eylul University, Geological Engineering",
      role: "Role",
      roleValue: "Full-Stack Developer",
    },

    projects: {
      title: "Projects",
      projectsList: [
        {
          name: "Favorite Movie Archive",
          description:
            "A functional movie selection app developed using React and Redux, featuring global state management, dynamic data listing, and 'add to favorites' logic.",
          technologies: [
            "react",
            "redux",
            "react Router",
            "Tailwind CSS",
          ],
          githubLink: "https://github.com/tolga-kaymaz/favori-filmler/tree/main",
          liveLink: "https://favori-filmler.vercel.app/",
        
          image: "/images/filmarsiv.png",
        },
        {
          name: "Pizza Order App",
          description:
            "A responsive pizza ordering application built during a sprint, featuring dynamic menu, order customization, and custom form validation using React hooks.",
          technologies: ["React", "Tailwind CSS", "Cypress"],
          githubLink: "https://github.com/tolga-kaymaz/s8-pizza",
          liveLink: "https://tolga-kaymaz-s8-pizza.vercel.app/",
          image: "/images/pizza.png",
        },

        {
          name: "React Calculator",
          description:
            "A functional calculator application built with React, demonstrating state management with `useReducer` and basic arithmetic operations.",
          technologies: ["React", "useReducer", "CSS"],
          githubLink: "https://github.com/tolga-kaymaz/react-reducer-calculator",
          liveLink: "https://react-reducer-calculator-six.vercel.app/",
          image: "/images/calculator.png",
        },
      ],
    },

    footer: {
      title: "Let's work together on your next project.",
      email: "tolga.kaymaz@hotmail.com",
      socialLinks: {
        github: {
          text: "Github",
          link: "https://github.com/tolga-kaymaz",
        },
        blog: {
          text: "Personal Blog",
          link: "",
        },
        linkedin: {
          text: "LinkedIn",
          link: "https://www.linkedin.com/in/tolga-kaymaz-b2b527101/",
        },
      },
    },
  },

  tr: {
    header: {
      skills: "Yetenekler",
      projects: "Projeler",
      hireMe: "Teklif Al",
    },

    hero: {
      name: "Tolga Kaymaz",
      title: "Yaratıcı düşünür",
      subtitle: "Minimalist ruhlu",
      description:
        "Merhaba, ben Tolga. Full-stack geliştiriciyim. Kaliteli kullanıcı deneyimine sahip, ölçeklenebilir frontend çözümleri üretiyorum. Birlikte çalışmaya ne dersiniz?",
      buttonHire: "Teklif Al",
      buttonGithub: "Github",
      buttonLinkedin: "Linkedin",
      image: "profile-image.jpg",
    },

    skills: {
      title: "Yetenekler",
      
      skillsList: [
        {
          name: "JavaScript",
          description:
            "Modern JavaScript sözdizimiyle dinamik, etkileşimli web arayüzleri geliştirme.",
        },
        {
          name: "React.js & Redux",
          description:
            "Bileşen tabanlı yapı ve state yönetimiyle ölçeklenebilir kullanıcı arayüzleri geliştirme.",
        },
        
        
        {
          name: "Tailwind CSS",
          description:
            "Utility-first yaklaşımıyla responsive ve modern arayüz tasarımı.",
        },
       
      ],
    },

    

    profile: {
      title: "Profil",
      aboutMe: "Hakkımda",
      aboutMeText1:
        "Merhaba! Ben Tolga, teknolojiye ve kodun gücüne duyduğum merakla yazılım dünyasına adım attım. Şu anda aktif olarak modern web teknolojileri üzerine eğitim alıyor ve kendimi geliştiriyorum. Karmaşık problemleri temiz ve sürdürülebilir kodlarla çözmekten keyif alıyor, her yeni projede öğrenme sınırlarımı zorluyorum. Amacım, kullanıcı odaklı ve performanslı dijital deneyimler inşa etmek.",
      aboutMeText2:
        "",
      birthDate: "Doğum Tarihi",
      birthDateValue: "20.10.1991",
      city: "İkamet Şehri",
      cityValue: "Aydın",
      education: "Eğitim Durumu",
      educationValue:
        "Dokuz Eylül Üniversitesi, jeoloji mühendisliği",
      role: "Rol",
      roleValue: "Full-Stack Geliştirici",
    },

    projects: {
      title: "Projeler",
      projectsList: [
        {
          name: "Favori Filmler Arşivi",
          description:
            "React ve Redux kullanılarak geliştirilen; global state yönetimi, dinamik veri listeleme ve favorilere ekleme mantığını içeren işlevsel bir film seçim uygulaması.",
          technologies: [
            "react",
            "redux",
            "react Router",
            "Tailwind CSS",
          ],
          githubLink: "https://github.com/tolga-kaymaz/favori-filmler/tree/main",
          liveLink:
            "https://favori-filmler.vercel.app/",
          image: "/images/filmarsiv.png",
        },
        {
          name: "Pizza Sipariş Uygulaması",
          description:
            "Sprint sırasında geliştirilen, dinamik menü, sipariş özelleştirme ve React hook'ları kullanarak özel form doğrulama özelliklerine sahip, duyarlı bir pizza sipariş uygulaması.",
          technologies: ["React", "Tailwind CSS", "Cypress"],
          githubLink: "https://github.com/tolga-kaymaz/s8-pizza",
          liveLink: "https://tolga-kaymaz-s8-pizza.vercel.app/",
          image: "/images/pizza.png",
        },

        {
          name: "React Hesap Makinesi",
          description:
            "React ile oluşturulmuş, `useReducer` ile durum yönetimi ve temel aritmetik işlemleri gösteren işlevsel bir hesap makinesi uygulaması.",
          technologies: ["React", "useReducer", "CSS"],
          githubLink: "https://github.com/tolga-kaymaz/react-reducer-calculator",
          liveLink: "https://react-reducer-calculator-six.vercel.app/",
          image: "/images/calculator.png",
        },
      ],
    },

    footer: {
      title: "Bir sonraki projeniz üzerinde birlikte çalışalım.",
      email: "tolga.kaymaz@hotmail.com",
      socialLinks: {
        github: {
          text: "Github",
          link: "https://github.com/tolga-kaymaz",
        },
        blog: {
          text: "Blog",
          link: "",
        },
        linkedin: {
          text: "LinkedIn",
          link: "https://www.linkedin.com/in/tolga-kaymaz-b2b527101/",
        },
      },
    },
  },
};