// =============================================
// SADAD - Main JavaScript File
// =============================================

document.addEventListener("DOMContentLoaded", () => {
  // ---- Hamburger Menu Toggle ----
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navOverlay = document.getElementById("nav-overlay");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navMenu.classList.toggle("active");
    navOverlay.classList.toggle("active");
    document.body.classList.toggle("no-scroll");
  });

  navOverlay.addEventListener("click", () => {
    closeMenu();
  });

  function closeMenu() {
    hamburger.classList.remove("open");
    navMenu.classList.remove("active");
    navOverlay.classList.remove("active");
    document.body.classList.remove("no-scroll");
  }

  // ---- Mobile Dropdown Toggle ----
  const dropdowns = document.querySelectorAll(".dropdown");
  dropdowns.forEach((dropdown) => {
    const btn = dropdown.querySelector(".dropbtn");
    btn.addEventListener("click", (e) => {
      if (window.innerWidth <= 992) {
        e.stopPropagation();
        const content = dropdown.querySelector(".dropdown-content");
        // Close all other dropdowns
        dropdowns.forEach((d) => {
          if (d !== dropdown) {
            d.querySelector(".dropdown-content").classList.remove("show");
            d.classList.remove("open");
          }
        });
        content.classList.toggle("show");
        dropdown.classList.toggle("open");
      }
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener("click", () => {
    if (window.innerWidth <= 992) {
      dropdowns.forEach((d) => {
        d.querySelector(".dropdown-content").classList.remove("show");
        d.classList.remove("open");
      });
    }
  });

  // Close nav links on link click (mobile)
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 992) closeMenu();
    });
  });

  // ---- Sticky Header Shadow ----
  const header = document.querySelector(".header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // ---- Scroll Reveal Animation ----
  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));

  // ---- Smooth Scroll for Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // ---- Resize: reset mobile states on desktop ----
  window.addEventListener("resize", () => {
    if (window.innerWidth > 992) {
      closeMenu();
      dropdowns.forEach((d) => {
        d.querySelector(".dropdown-content").classList.remove("show");
        d.classList.remove("open");
      });
    }
  });
});
