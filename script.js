(() => {
  "use strict";

  const CONFIG = {
    owner: {
      name: "Md. Jesun Mahmud",
      email: "mahmud242-15-364@diu.edu.bd",
      university: "Daffodil International University",
      department: "Computer Science and Engineering"
    },
    profileImage: "assets/profile.jpg",
    cvPdf: "assets/MD_Jesun_Mahmud_CV.pdf",
    contactEndpoint: "",
    social: {
      facebook: "https://www.facebook.com/jesun.mahmud.58",
      whatsapp: "https://wa.me/8801778743640",
      linkedin: "https://www.linkedin.com/in/md-jesun-mahmud",
      telegram: "https://t.me/+8801778743640",
      github: "",
      email: "mailto:mahmud242-15-364@diu.edu.bd"
    },
    certificates: [
      { title: "HSC Result", img: "assets/hsc.jpg" },
      { title: "SSC Result", img: "assets/ssc.jpg" }
    ],
    skills: [
      {
        title: "Programming Languages",
        icon: "fa-solid fa-code",
        items: [
          ["C", "Practicing"], ["C++", "Practicing"], ["Java", "Learning"], ["JavaScript", "Learning"]
        ]
      },
      {
        title: "Computer Science",
        icon: "fa-solid fa-laptop-code",
        items: [
          ["Data Structures & Algorithms", "Practicing"],
          ["Object-Oriented Programming", "Learning"],
          ["Database Management", "Familiar"],
          ["Computer Networking", "Familiar"],
          ["Problem Solving", "Practicing"]
        ]
      },
      {
        title: "Tools & Software",
        icon: "fa-solid fa-toolbox",
        items: [
          ["Microsoft Word", "Familiar"], ["Microsoft PowerPoint", "Familiar"],
          ["Cisco Packet Tracer", "Familiar"], ["Git & GitHub", "Learning"],
          ["VS Code", "Learning"], ["Flex & Bison", "Academic Experience"]
        ]
      }
    ],
    projects: [
      {
        title: "Movie Rating Database Management System",
        category: "Database Management System",
        description: "An academic database project focused on managing movie-related information and rating data.",
        icon: "fa-solid fa-database",
        technologies: ["C", "Database Concepts"],
        status: "Academic project",
        github: ""
      },
      {
        title: "Application of Data Structures in Agri-Business Problem Solving",
        category: "Data Structures & Algorithms",
        description: "An academic project exploring the use of arrays, linked lists, trees, graphs, and hash tables in agri-business and land-management problems.",
        icon: "fa-solid fa-seedling",
        technologies: ["Data Structures", "Problem Solving"],
        status: "Academic project",
        github: ""
      },
      {
        title: "Networking Lab Activities with Cisco Packet Tracer",
        category: "Computer Networking",
        description: "Academic networking exercises covering router and switch configuration, IP addressing, subnetting, VLAN configuration, and connectivity testing.",
        icon: "fa-solid fa-network-wired",
        technologies: ["Cisco Packet Tracer", "Networking"],
        status: "Academic project",
        github: ""
      }
    ]
  };

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);

  const socialIcons = {
    facebook: "fa-brands fa-facebook-f",
    whatsapp: "fa-brands fa-whatsapp",
    linkedin: "fa-brands fa-linkedin-in",
    telegram: "fa-brands fa-telegram",
    github: "fa-brands fa-github",
    email: "fa-solid fa-envelope"
  };

  const renderSocialLinks = container => {
    Object.entries(CONFIG.social).forEach(([network, url]) => {
      if (!url) return;
      const link = document.createElement("a");
      link.href = url;
      link.title = network;
      link.setAttribute("aria-label", network);
      if (!url.startsWith("mailto:")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.innerHTML = `<i class="${socialIcons[network]}"></i>`;
      container.appendChild(link);
    });
  };

  ["#hero-social", "#contact-social"].forEach(selector => renderSocialLinks($(selector)));

  $("#skills-grid").innerHTML = CONFIG.skills.map(category => `
    <article class="glass-card skill-card reveal">
      <h3><i class="${category.icon}"></i>${escapeHtml(category.title)}</h3>
      <ul class="skill-list">
        ${category.items.map(([skill, level]) => `<li><strong>${escapeHtml(skill)}</strong><span>${escapeHtml(level)}</span></li>`).join("")}
      </ul>
    </article>
  `).join("");

  $("#projects-grid").innerHTML = CONFIG.projects.map(project => `
    <article class="glass-card project-card reveal">
      <div class="project-icon"><i class="${project.icon}"></i></div>
      <h3>${escapeHtml(project.title)}</h3>
      <p class="project-category">${escapeHtml(project.category)}</p>
      <p>${escapeHtml(project.description)}</p>
      <ul class="tech-list">${project.technologies.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <button class="text-button project-status" type="button" aria-label="About ${escapeHtml(project.title)}">${escapeHtml(project.status)} <i class="fa-solid fa-arrow-right"></i></button>
    </article>
  `).join("");

  $("#certificate-grid").innerHTML = CONFIG.certificates.map(certificate => `
    <article class="glass-card certificate-card reveal">
      <button class="certificate-open" type="button" data-src="${certificate.img}" data-title="${escapeHtml(certificate.title)}" aria-label="Open ${escapeHtml(certificate.title)} preview">
        <div class="certificate-image"><img src="${certificate.img}" alt="${escapeHtml(certificate.title)}" loading="lazy"></div>
        <h3>${escapeHtml(certificate.title)}</h3>
      </button>
    </article>
  `).join("");

  if (CONFIG.cvPdf) {
    const download = $("#resume-download");
    download.href = CONFIG.cvPdf;
    download.hidden = false;
    const view = $("#resume-view");
    view.href = CONFIG.cvPdf;
    view.hidden = false;
    const preview = $("#resume-preview");
    const previewFrame = $("#resume-frame");
    preview.classList.add("has-cv");
    previewFrame.src = CONFIG.cvPdf;
    previewFrame.hidden = false;
    $(".resume-placeholder", preview).hidden = true;
    $$(".cv-download").forEach(link => {
      link.href = CONFIG.cvPdf;
      link.hidden = false;
    });
    $("#resume-message").textContent = "View or download my latest curriculum vitae.";
  }

  const menuToggle = $(".menu-toggle");
  const navigation = $("#main-nav");
  const setMenu = open => {
    navigation.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menuToggle.innerHTML = `<i class="fa-solid ${open ? "fa-xmark" : "fa-bars"}"></i>`;
  };
  menuToggle.addEventListener("click", () => setMenu(!navigation.classList.contains("open")));
  $$(".main-nav a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => event.key === "Escape" && setMenu(false));

  const sections = $$("main section[id]");
  const navLinks = $$(".main-nav a");
  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
  sections.forEach(section => activeObserver.observe(section));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  $$(".reveal").forEach(element => revealObserver.observe(element));

  const phrases = ["CSE Student", "Aspiring Software Developer", "Programming Enthusiast", "Problem Solver"];
  const typingElement = $("#typing-text");
  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;
  const type = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      typingElement.textContent = phrases[0];
      return;
    }
    const phrase = phrases[phraseIndex];
    characterIndex += deleting ? -1 : 1;
    typingElement.textContent = phrase.slice(0, characterIndex);
    if (!deleting && characterIndex === phrase.length) {
      deleting = true;
      setTimeout(type, 1500);
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(type, 350);
    } else {
      setTimeout(type, deleting ? 40 : 75);
    }
  };
  type();

  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightbox-image");
  const lightboxTitle = $("#lightbox-title");
  const lightboxDownload = $("#lightbox-download");
  $$(".certificate-open").forEach(button => button.addEventListener("click", () => {
    lightboxImage.src = button.dataset.src;
    lightboxImage.alt = button.dataset.title;
    lightboxTitle.textContent = button.dataset.title;
    lightboxDownload.href = button.dataset.src;
    document.body.classList.add("lightbox-open");
    lightbox.showModal();
  }));
  const closeLightbox = () => {
    lightbox.close();
    document.body.classList.remove("lightbox-open");
  };
  $(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });

  const backToTop = $(".back-to-top");
  window.addEventListener("scroll", () => backToTop.classList.toggle("visible", window.scrollY > 650), { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const form = $("#contact-form");
  const status = $("#form-status");
  const sendButton = $("#send-button");
  const rules = {
    name: value => value.trim().length >= 2 ? "" : "Enter your name (at least 2 characters).",
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Enter a valid email address.",
    subject: value => value.trim().length >= 3 ? "" : "Enter a subject (at least 3 characters).",
    message: value => value.trim().length >= 10 ? "" : "Write a message (at least 10 characters)."
  };
  const validateField = field => {
    const error = rules[field.name](field.value);
    field.classList.toggle("invalid", Boolean(error));
    field.setAttribute("aria-invalid", String(Boolean(error)));
    field.parentElement.querySelector("small").textContent = error;
    return !error;
  };
  $$("input, textarea", form).forEach(field => field.addEventListener("input", () => {
    if (field.classList.contains("invalid")) validateField(field);
  }));

  form.addEventListener("submit", async event => {
    event.preventDefault();
    status.className = "form-status";
    status.textContent = "";
    const fields = $$("input, textarea", form);
    const isValid = fields.map(validateField).every(Boolean);
    if (!isValid) {
      fields.find(field => field.classList.contains("invalid")).focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    if (CONFIG.contactEndpoint) {
      sendButton.disabled = true;
      sendButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending';
      try {
        const response = await fetch(CONFIG.contactEndpoint, {
          method: "POST",
          headers: { "Accept": "application/json", "Content-Type": "application/json" },
          body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error("Submission failed");
        status.textContent = "Thank you! Your message was sent successfully.";
        status.classList.add("success");
        form.reset();
      } catch (error) {
        status.textContent = "Your message could not be sent. Please use the email link instead.";
        status.classList.add("error");
      } finally {
        sendButton.disabled = false;
        sendButton.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
      }
    } else {
      const subject = encodeURIComponent(data.subject);
      const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
      status.textContent = "No delivery service is configured. Opening your email app to send this message.";
      status.classList.add("success");
      window.location.href = `mailto:${CONFIG.owner.email}?subject=${subject}&body=${body}`;
    }
  });

  $("#year").textContent = new Date().getFullYear();
})();
