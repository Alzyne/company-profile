(() => {
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");
  const companyEmail = document.getElementById("company-email");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const closeMobileMenu = () => {
    if (!navToggle || !siteNav) return;
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });

  if (copyEmailBtn && companyEmail && copyFeedback) {
    copyEmailBtn.addEventListener("click", async () => {
      const emailText = companyEmail.textContent.trim();
      try {
        await navigator.clipboard.writeText(emailText);
        copyFeedback.textContent = `Alamat ${emailText} berhasil disalin.`;
      } catch {
        copyFeedback.textContent = `Silakan salin manual: ${emailText}`;
      }
    });
  }

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const service = contactForm.elements.service.value;
      const message = contactForm.elements.message.value.trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailValid || !message) {
        formStatus.className = "form-status is-error";
        formStatus.textContent = "Mohon lengkapi nama, email yang valid, dan ringkasan kebutuhan.";
        return;
      }

      formStatus.className = "form-status is-success";
      formStatus.textContent = `Terima kasih, ${name}. Draft pesan untuk layanan "${service}" siap (mode contoh statis).`;
      contactForm.reset();
    });
  }
})();
