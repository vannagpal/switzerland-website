(() => {
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector("#primary-navigation");

  if (navToggle && primaryNav) {
    const closeMenu = () => {
      navToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    };

    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      primaryNav.classList.toggle("is-open", !isExpanded);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768 && primaryNav.classList.contains("is-open")) {
        closeMenu();
      }
    });
  }

  const inquiryForm = document.querySelector("#inquiry-form");
  const formStatus = document.querySelector("#form-status");

  if (inquiryForm && formStatus) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameField = inquiryForm.querySelector("#visitor-name");
      const emailField = inquiryForm.querySelector("#visitor-email");
      const messageField = inquiryForm.querySelector("#visitor-message");

      const fields = [nameField, emailField, messageField];
      fields.forEach((field) => field.removeAttribute("aria-invalid"));

      const errors = [];

      if (!nameField.value.trim()) {
        nameField.setAttribute("aria-invalid", "true");
        errors.push({ field: nameField, text: "Please enter your full name." });
      }

      const emailValue = emailField.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailValue || !emailPattern.test(emailValue)) {
        emailField.setAttribute("aria-invalid", "true");
        errors.push({ field: emailField, text: "Please enter a valid email address." });
      }

      if (!messageField.value.trim()) {
        messageField.setAttribute("aria-invalid", "true");
        errors.push({ field: messageField, text: "Please include a short question or note." });
      }

      if (errors.length > 0) {
        formStatus.className = "form-status is-error";
        formStatus.textContent = errors.map((item) => item.text).join(" ");
        errors[0].field.focus();
        return;
      }

      formStatus.className = "form-status is-success";
      formStatus.textContent =
        "Thank you, " +
        nameField.value.trim() +
        ". Your sample Swiss travel inquiry was validated (no server submission is performed on this static site).";
      inquiryForm.reset();
    });
  }
})();
