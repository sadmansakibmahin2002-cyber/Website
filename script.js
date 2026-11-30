/**
 * Md Sadman Sakib Mahin — Portfolio interactions
 * Vanilla JavaScript + Bootstrap 5.3 components
 * No tracking, API, or backend dependencies.
 */
"use strict";

const PROJECTS = {
  matrimony: {
    category: "FULL-STACK WEB APPLICATION",
    title: "Matrimony Management System",
    description: "A complete database-driven matrimony website developed during a software development internship, supporting profile management and matchmaking workflows.",
    features: [
      "Built user registration, login, authentication, and profile management functionality.",
      "Implemented advanced search filters and database-driven matchmaking.",
      "Designed an administration dashboard for profile verification, user management, and system monitoring.",
      "Worked with PHP and MySQL and supported debugging and testing."
    ],
    technologies: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap", "JavaScript"],
    sourceUrl: "https://github.com/sadmansakibmahin2002-cyber/MatryMony_Website"
  },
  blood: {
    category: "WEB APPLICATION",
    title: "Blood Donation Management System",
    description: "A web-based donor information and search system designed to make it easier to find potential blood donors.",
    features: [
      "Built donor record management using PHP and MySQL.",
      "Developed blood group and location-based search features.",
      "Designed a relational database for accurate, efficient data retrieval."
    ],
    technologies: ["PHP", "MySQL", "Relational Database Design"]
  },
  student: {
    category: "WEB APPLICATION",
    title: "Student Management System",
    description: "A system for organizing student information and academic performance, with reports and visualizations.",
    features: [
      "Managed student records, grades, and academic data using PHP and MySQL.",
      "Implemented automated CGPA calculation logic.",
      "Added PDF report generation and chart-based performance visualization."
    ],
    technologies: ["PHP", "MySQL", "PDF Reports", "Charts"]
  },
  course: {
    category: "FULL-STACK WEB APPLICATION",
    title: "Course Management System",
    description: "A full-stack web application for managing courses, enrollments, and related data.",
    features: [
      "Led development of a web application using HTML, CSS, PHP, and MySQL.",
      "Designed modules for creating courses, managing enrollment, and handling course data.",
      "Coordinated frontend-backend integration and timely project delivery."
    ],
    technologies: ["HTML", "CSS", "PHP", "MySQL"]
  },
  online: {
    category: "ONLINE SHOPPING STOREFRONT",
    title: "Online Grocery Store",
    description: "A grocery storefront interface designed around product discovery, local delivery, and a simple shopping basket.",
    features: [
      "Designed a storefront with product search and clear grocery categories.",
      "Included delivery location and basket entry points in the shopping header.",
      "Highlighted delivery offers and service benefits for shoppers."
    ],
    technologies: ["E-commerce UI", "Product Search", "Shopping Cart"]
  },
  traffic: {
    category: "EMBEDDED SYSTEM",
    title: "Traffic Light & Sound System",
    description: "A microprocessor-based traffic light system with timing control and sound functionality.",
    features: [
      "Designed and implemented traffic signal timing logic.",
      "Developed circuit diagrams and performed hardware debugging and tests.",
      "Applied digital logic and embedded systems programming to improve system behavior."
    ],
    technologies: ["Microprocessors", "Digital Logic", "Embedded Systems", "Hardware Testing"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const navHeader = document.querySelector(".site-header");
  const progress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const year = document.getElementById("currentYear");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  if (year) year.textContent = String(new Date().getFullYear());

  // The profile picture is referenced from the owner's older portfolio.
  // Show a local monogram if that image ever becomes unavailable.
  const profileImage = document.querySelector(".about-profile img");
  const profileFallback = document.querySelector(".portrait-fallback");
  function showProfileFallback() {
    if (profileImage) profileImage.hidden = true;
    if (profileFallback) profileFallback.hidden = false;
  }
  profileImage?.addEventListener("error", showProfileFallback);
  if (profileImage?.complete && profileImage.naturalWidth === 0) showProfileFallback();

  // ---------- Theme: persistent dark / light toggle ----------
  function applyTheme(mode) {
    const theme = mode === "light" ? "light" : "dark";
    html.setAttribute("data-theme", theme);
    html.setAttribute("data-bs-theme", theme);
    if (themeIcon) themeIcon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
      themeToggle.setAttribute("title", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
    }
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) metaThemeColor.content = theme === "dark" ? "#08121d" : "#f7fbfa";
  }

  applyTheme(html.getAttribute("data-theme"));
  themeToggle?.addEventListener("click", () => {
    const nextTheme = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try { localStorage.setItem("mahin-portfolio-theme", nextTheme); }
    catch (error) { /* The toggle still works if localStorage is unavailable. */ }
  });

  // ---------- Scroll progress, header, back-to-top ----------
  function updateScrollUi() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (progress) progress.style.width = `${maxScroll ? (scrollTop / maxScroll) * 100 : 0}%`;
    navHeader?.classList.toggle("scrolled", scrollTop > 24);
    backToTop?.classList.toggle("visible", scrollTop > 520);
  }

  window.addEventListener("scroll", updateScrollUi, { passive: true });
  window.addEventListener("resize", updateScrollUi, { passive: true });
  updateScrollUi();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  // ---------- Close the responsive Bootstrap navigation after use ----------
  const siteNav = document.getElementById("siteNav");
  const menuToggle = document.querySelector(".menu-toggle");
  document.querySelectorAll('#siteNav .nav-link').forEach((link) => {
    link.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 1199.98px)").matches && siteNav?.classList.contains("show") && window.bootstrap?.Collapse) {
        bootstrap.Collapse.getOrCreateInstance(siteNav, { toggle: false }).hide();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && window.matchMedia("(max-width: 1199.98px)").matches && siteNav?.classList.contains("show") && window.bootstrap?.Collapse) {
      bootstrap.Collapse.getOrCreateInstance(siteNav, { toggle: false }).hide();
      menuToggle?.focus();
    }
  });

  // ---------- Reveal elements only when motion is allowed ----------
  const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !motionReduced) {
    document.body.classList.add("has-js");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12px 0px", threshold: 0.01 });
    revealElements.forEach((element) => revealObserver.observe(element));
  }

  // ---------- Highlight navigation based on the section being viewed ----------
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll("#siteNav .nav-link")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      const activeId = visible[0].target.id;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-20% 0px -55% 0px", threshold: 0 });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // ---------- Real project filters: show only selected cards ----------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-item");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      projectCards.forEach((card) => {
        card.hidden = selected !== "all" && card.dataset.category !== selected;
      });
      const filterSummary = document.getElementById("projectFilterStatus");
      const shown = [...projectCards].filter((card) => !card.hidden).length;
      if (filterSummary) filterSummary.textContent = `${shown} project${shown === 1 ? "" : "s"} shown.`;
    });
  });

  // ---------- Bootstrap project details modal populated from CV data ----------
  const projectModal = document.getElementById("projectModal");
  projectModal?.addEventListener("show.bs.modal", (event) => {
    const projectId = event.relatedTarget?.dataset.project;
    const project = PROJECTS[projectId];
    if (!project) {
      event.preventDefault();
      return;
    }
    document.getElementById("projectModalCategory").textContent = project.category;
    document.getElementById("projectModalTitle").textContent = project.title;
    document.getElementById("projectModalDescription").textContent = project.description;

    const features = document.getElementById("projectModalFeatures");
    const technologies = document.getElementById("projectModalTech");
    features.replaceChildren();
    technologies.replaceChildren();
    project.features.forEach((feature) => {
      const item = document.createElement("li");
      item.textContent = feature;
      features.append(item);
    });
    project.technologies.forEach((tech) => {
      const tag = document.createElement("span");
      tag.textContent = tech;
      technologies.append(tag);
    });

    const sourceLink = document.getElementById("projectModalSource");
    if (sourceLink) {
      sourceLink.hidden = !project.sourceUrl;
      if (project.sourceUrl) sourceLink.href = project.sourceUrl;
      else sourceLink.removeAttribute("href");
    }
  });

  // ---------- Copy email (with graceful fallback) ----------
  const copyButton = document.getElementById("copyEmail");
  const copyStatus = document.getElementById("copyStatus");
  const emailAddress = "sadmansakibmahin2002@gmail.com";

  copyButton?.addEventListener("click", async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(emailAddress);
      if (copyStatus) copyStatus.textContent = "Email address copied to clipboard.";
    } catch (error) {
      // A simple, selectable email address is better than claiming success.
      if (copyStatus) copyStatus.textContent = `Copy this email: ${emailAddress}`;
    }
  });

  // ---------- Contact form: deliver directly through FormSubmit (no mailto drafts) ----------
  // GitHub Pages has no backend; FormSubmit processes and forwards messages.
  // The recipient must approve FormSubmit's first-time activation email.
  // Native POST remains a fallback if JavaScript is disabled.
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const contactSubmit = document.getElementById("contactSubmit");
  const contactSubmitLabel = document.getElementById("contactSubmitLabel");
  const contactNotificationSubject = document.getElementById("contactNotificationSubject");

  function setFormStatus(message, state = "") {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.dataset.state = state;
  }

  contactForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (contactForm.dataset.sending === "true") return;
    contactForm.classList.add("was-validated");

    if (!contactForm.checkValidity()) {
      setFormStatus("Please complete all required fields correctly.", "error");
      contactForm.querySelector(":invalid")?.focus();
      return;
    }

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (name.length < 2 || !senderEmail || !subject || message.length < 10) {
      setFormStatus("Please provide your name, email, subject and a message of at least 10 characters.", "error");
      return;
    }

    // FormSubmit supports _subject (notification subject) and automatically
    // sets Reply-To from the visitor's email field.
    if (contactNotificationSubject) {
      contactNotificationSubject.value = `Portfolio inquiry: ${subject.replace(/[\r\n]+/g, " ").slice(0, 100)}`;
    }

    const payload = Object.fromEntries(new FormData(contactForm).entries());
    const endpoint = contactForm.action.replace(
      "https://formsubmit.co/",
      "https://formsubmit.co/ajax/"
    );

    contactForm.dataset.sending = "true";
    contactSubmit.disabled = true;
    contactSubmit.setAttribute("aria-busy", "true");
    if (contactSubmitLabel) contactSubmitLabel.textContent = "Sending…";
    setFormStatus("Sending your message…");

    // Stop waiting eventually if a phone's connection drops mid-submission.
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutId = controller ? window.setTimeout(() => controller.abort(), 20000) : null;

    // FormSubmit sometimes returns HTTP 200 even when its JSON says
    // {"success": "false", "message": "This form needs Activation..."}.
    // Always inspect BOTH the HTTP status and the JSON "success" value.
    function formServiceError(serviceMessage, status) {
      const reason = String(serviceMessage || "").trim();
      let friendlyMessage = "The email service did not accept this message. Please try again later or use the email link on this page.";

      if (/activat|confirm.{0,25}(form|email)/i.test(reason)) {
        friendlyMessage = "Contact form activation required: the site owner must open the FormSubmit verification email, click “Activate Form”, and then test the form again.";
      } else if (/web server|browsed as html|local html|file:\/\//i.test(reason)) {
        friendlyMessage = "This form cannot be submitted from a local HTML file. Test the website on its published HTTPS URL (or through a local web server).";
      } else if (/spam|captcha|bot|blocked/i.test(reason)) {
        friendlyMessage = "The email service blocked this attempt during its spam check. Please reload the page and try again.";
      } else if (/email address|invalid (email|recipient)/i.test(reason)) {
        friendlyMessage = "The form destination email address was rejected. The site owner needs to check the FormSubmit recipient configuration.";
      } else if (status === 429) {
        friendlyMessage = "Too many messages were submitted in a short time. Please try again later.";
      } else if (status >= 500) {
        friendlyMessage = "The email service is temporarily unavailable. Please try again later.";
      } else if (reason) {
        // Unknown provider errors stay available in DevTools without exposing
        // arbitrary server responses to every visitor.
        console.warn("FormSubmit rejected submission:", { status, reason });
      }

      return friendlyMessage;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
        ...(controller ? { signal: controller.signal } : {})
      });

      let result;
      try {
        result = await response.json();
      } catch (parseError) {
        console.warn("FormSubmit did not return valid JSON.", { status: response.status });
        throw new Error("The email service returned an unexpected response. Please try again later.");
      }

      if (!response.ok || !(result?.success === true || result?.success === "true")) {
        const reason = formServiceError(result?.message, response.status);
        console.warn("Form submission was not accepted.", { status: response.status, reason: result?.message || "" });
        throw new Error(reason);
      }

      setFormStatus("Thank you! Your message was accepted by the email service.", "success");
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    } catch (error) {
      // Keep all form fields on uncertain delivery. Never claim "sent".
      const message = error?.name === "AbortError"
        ? "The request timed out, so delivery could not be confirmed. Please check your connection and try again."
        : error?.name === "TypeError"
        ? "The browser could not reach the email service. Check your connection or content blockers and try again."
        : error?.message || "Your message could not be confirmed. Please try again.";
      setFormStatus(message, "error");
    } finally {
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      delete contactForm.dataset.sending;
      contactSubmit.disabled = false;
      contactSubmit.removeAttribute("aria-busy");
      if (contactSubmitLabel) contactSubmitLabel.textContent = "Send message";
    }
  });

});

