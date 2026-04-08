const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");
const revealItems = document.querySelectorAll(".reveal");
const projectToggles = document.querySelectorAll(".project-toggle");
const tiltCards = document.querySelectorAll(".tilt-card");
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

const pointerMedia = window.matchMedia("(pointer: fine)");
const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

if (cursorDot && cursorRing && pointerMedia.matches) {
  document.body.classList.add("cursor-active");

  const hoverTargets = document.querySelectorAll(
    "a, button, input, textarea, .project-card, .skill-chip"
  );

  let ringX = window.innerWidth / 2;
  let ringY = window.innerHeight / 2;
  let pointerX = ringX;
  let pointerY = ringY;
  let frameId = null;

  const renderRing = () => {
    const easing = motionMedia.matches ? 1 : 0.16;
    ringX += (pointerX - ringX) * easing;
    ringY += (pointerY - ringY) * easing;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    frameId = window.requestAnimationFrame(renderRing);
  };

  const showCursor = () => {
    cursorDot.classList.add("is-visible");
    cursorRing.classList.add("is-visible");
  };

  const hideCursor = () => {
    cursorDot.classList.remove("is-visible");
    cursorRing.classList.remove("is-visible");
  };

  window.addEventListener("mousemove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    cursorDot.style.left = `${pointerX}px`;
    cursorDot.style.top = `${pointerY}px`;
    showCursor();

    if (!frameId) {
      renderRing();
    }
  });

  document.addEventListener("mouseleave", hideCursor);
  document.addEventListener("mouseenter", showCursor);

  hoverTargets.forEach((target) => {
    target.addEventListener("mouseenter", () => {
      cursorRing.classList.add("is-hovering");
    });

    target.addEventListener("mouseleave", () => {
      cursorRing.classList.remove("is-hovering");
    });
  });
}

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => sectionObserver.observe(item));

const sections = [...document.querySelectorAll("main section[id]")];

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      navLinks.forEach((link) => {
        const match = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", match);
      });
    });
  },
  {
    rootMargin: "-35% 0px -45% 0px",
    threshold: 0.1,
  }
);

sections.forEach((section) => navObserver.observe(section));

projectToggles.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");
    const isOpen = card.classList.toggle("is-open");
    button.textContent = isOpen ? "Hide Details" : "View Details";
  });
});

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

if (form && formStatus) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
      formStatus.textContent = "Please fill in all fields before sending your message.";
      formStatus.className = "form-status error";
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.className = "form-status error";
      return;
    }

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n");

    const mailtoLink = `mailto:vikas@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;

    formStatus.textContent = "Your email app is opening with the message ready to send.";
    formStatus.className = "form-status success";
    form.reset();
  });
}
