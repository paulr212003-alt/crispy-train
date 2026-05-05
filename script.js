const employeeId = "3203611";

const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");
const revealCards = document.querySelectorAll(".reveal-card");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector(".password-toggle");
const strengthBar = document.querySelector(".strength-meter span");
const toast = document.querySelector(".toast");

if (menuToggle && navPanel) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navPanel.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navPanel.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navPanel.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const loginForm = document.querySelector("#login-form");

function setFieldError(field, message) {
  const errorElement = document.querySelector(`[data-error-for="${field.id}"]`);

  field.classList.toggle("input-error", Boolean(message));
  field.setAttribute("aria-invalid", String(Boolean(message)));

  if (errorElement) {
    errorElement.textContent = message;
  }
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showToast(message) {
  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function updatePasswordStrength(value) {
  if (!strengthBar) {
    return;
  }

  let score = 0;

  if (value.length >= 6) {
    score += 1;
  }

  if (/[A-Z]/.test(value)) {
    score += 1;
  }

  if (/[0-9]/.test(value)) {
    score += 1;
  }

  if (/[^A-Za-z0-9]/.test(value)) {
    score += 1;
  }

  const widths = ["0%", "28%", "52%", "76%", "100%"];
  const colors = ["#b42318", "#b42318", "#d98f35", "#126b5f", "#126b5f"];

  strengthBar.style.width = widths[score];
  strengthBar.style.backgroundColor = colors[score];
}

if (revealCards.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealCards.forEach((card) => revealObserver.observe(card));
}

if (passwordToggle && passwordInput) {
  passwordToggle.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";
    passwordToggle.textContent = isHidden ? "Hide" : "Show";
    passwordToggle.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    passwordInput.focus();
  });

  passwordInput.addEventListener("input", () => {
    updatePasswordStrength(passwordInput.value);
  });
}

if (loginForm) {
  ["username", "email", "password"].forEach((fieldName) => {
    const field = loginForm.elements[fieldName];

    field.addEventListener("input", () => {
      if (field.value.trim()) {
        setFieldError(field, "");
      }

      if (fieldName === "email" && field.value.trim() && !validateEmail(field.value.trim())) {
        setFieldError(field, "Enter a valid email address.");
      }
    });
  });

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = loginForm.elements.username;
    const email = loginForm.elements.email;
    const password = loginForm.elements.password;
    let isValid = true;

    [username, email, password].forEach((field) => setFieldError(field, ""));

    if (!username.value.trim()) {
      setFieldError(username, "Username is required.");
      isValid = false;
    }

    if (!email.value.trim()) {
      setFieldError(email, "Email is required.");
      isValid = false;
    } else if (!validateEmail(email.value.trim())) {
      setFieldError(email, "Enter a valid email address.");
      isValid = false;
    }

    if (!password.value.trim()) {
      setFieldError(password, "Password is required.");
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    showToast(`Login successful - Employee ID: ${employeeId}`);
    alert(`Login successful - Employee ID: ${employeeId}`);

    setTimeout(() => {
      window.location.href = "index.html";
    }, 700);
  });
}
