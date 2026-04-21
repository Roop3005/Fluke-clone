gsap.registerPlugin(ScrollTrigger);

const motionState = {
  lenis: null,
  introTimeline: null,
  scrollTimelines: [],
  isMobile: window.matchMedia("(max-width: 767px)").matches,
};

function initLenis() {
  const lenis = new Lenis({
    smoothWheel: true,
    smoothTouch: true,
    lerp: 0.075,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.15,
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  motionState.lenis = lenis;
  return lenis;
}

function revealTimeline(target, children) {
  const items = children || target.querySelectorAll("[data-stagger] > *, .hover-card, h2, p");
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: target,
      start: "top 85%",
      once: true,
    },
  });

  timeline.fromTo(
    items,
    { opacity: 0, y: 60, scale: 0.95 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: motionState.isMobile ? 0.62 : 0.82,
      ease: "power3.out",
      stagger: motionState.isMobile ? 0.04 : 0.075,
    }
  );

  motionState.scrollTimelines.push(timeline);
  return timeline;
}

function initHeroAnimation() {
  const lines = gsap.utils.toArray(".hero-line");
  const navItems = gsap.utils.toArray(".site-header, .hero-description");
  const introTimeline = gsap.timeline({ defaults: { ease: "expo.out" } });

  gsap.set(lines, { yPercent: 100, opacity: 0 });
  gsap.set(navItems, { y: 26, opacity: 0 });
  gsap.set(".hero-accent", { yPercent: 130, opacity: 0, rotate: -45 });

  introTimeline
    .to(lines, {
      yPercent: 0,
      opacity: 1,
      duration: 1.05,
      stagger: motionState.isMobile ? 0.07 : 0.1,
    })
    .to(
      ".hero-accent",
      {
        yPercent: 0,
        opacity: 1,
        rotate: 0,
        duration: 1.05,
      },
      0.08
    )
    .to(
      navItems,
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
      },
      0.48
    );

  gsap.to(".hero-accent", {
    rotate: 360,
    duration: 18,
    ease: "none",
    repeat: -1,
  });

  motionState.introTimeline = introTimeline;
}

function initScrollAnimations() {
  gsap.utils.toArray("[data-section]").forEach((section) => {
    const children = section.querySelectorAll("[data-stagger] > *, .hover-card, .testimonial-card");
    if (children.length) {
      revealTimeline(section, children);
    } else {
      revealTimeline(section, [section]);
    }
  });

  gsap.utils.toArray("[data-parallax]").forEach((image) => {
    if (motionState.isMobile) return;

    gsap.fromTo(
      image,
      { yPercent: -8, scale: 1.08 },
      {
        yPercent: 8,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: image,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.65,
        },
      }
    );
  });

  gsap.to(".testimonials-section", {
    backgroundColor: "#f4f2ed",
    ease: "none",
    scrollTrigger: {
      trigger: ".testimonials-section",
      start: "top 70%",
      end: "bottom top",
      scrub: true,
    },
  });

  gsap.to(".testimonial-card", {
    y: (index) => [-36, 24, -8, 42][index],
    rotate: (index) => [-2, -4, 3, -3][index],
    ease: "none",
    scrollTrigger: {
      trigger: ".testimonials-section",
      start: "top bottom",
      end: "bottom top",
      scrub: 0.8,
    },
  });

  gsap.to(".hero-copy", {
    yPercent: motionState.isMobile ? -4 : -14,
    scale: motionState.isMobile ? 0.98 : 0.94,
    opacity: 0.72,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "bottom top",
      scrub: 0.8,
    },
  });

  gsap.to(".about-line:nth-child(odd)", {
    xPercent: motionState.isMobile ? 0 : -8,
    ease: "none",
    scrollTrigger: {
      trigger: ".about-section",
      start: "top bottom",
      end: "bottom top",
      scrub: 0.9,
    },
  });

  gsap.to(".about-line:nth-child(even)", {
    xPercent: motionState.isMobile ? 0 : 8,
    ease: "none",
    scrollTrigger: {
      trigger: ".about-section",
      start: "top bottom",
      end: "bottom top",
      scrub: 0.9,
    },
  });

  gsap.to(".arrow-badge", {
    rotate: 180,
    scale: 1.08,
    ease: "none",
    scrollTrigger: {
      trigger: ".about-section",
      start: "top 75%",
      end: "bottom 35%",
      scrub: 0.6,
    },
  });

  gsap.utils.toArray(".service-card").forEach((card, index) => {
    if (motionState.isMobile) return;

    gsap.fromTo(
      card.querySelector("img"),
      { yPercent: index % 2 ? 14 : -14 },
      {
        yPercent: index % 2 ? -12 : 12,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      }
    );
  });

  gsap.to(".project-loop", {
    rotate: motionState.isMobile ? 0 : -3,
    scale: 1.04,
    ease: "none",
    scrollTrigger: {
      trigger: ".projects-section",
      start: "top 70%",
      end: "bottom top",
      scrub: 0.8,
    },
  });

  gsap.to(".stats-grid .stat-card:nth-child(odd)", {
    y: motionState.isMobile ? 0 : -38,
    ease: "none",
    scrollTrigger: {
      trigger: ".stats-section",
      start: "top bottom",
      end: "bottom top",
      scrub: 0.85,
    },
  });

  gsap.to(".stats-grid .stat-card:nth-child(even)", {
    y: motionState.isMobile ? 0 : 32,
    ease: "none",
    scrollTrigger: {
      trigger: ".stats-section",
      start: "top bottom",
      end: "bottom top",
      scrub: 0.85,
    },
  });

  ScrollTrigger.create({
    trigger: ".cta-section",
    start: "top 70%",
    onEnter: () => gsap.to(".site-header", { y: -86, opacity: 0, duration: 0.42, ease: "power3.out" }),
    onLeaveBack: () => gsap.to(".site-header", { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" }),
  });
}

function initProjectLoop() {
  const items = gsap.utils.toArray(".project-card");
  if (!items.length) return;

  const offset = motionState.isMobile ? 22 : 30;
  let currentItem = 0;

  gsap.set(items, {
    xPercent: -50,
    yPercent: -50,
    opacity: 0,
    scale: 0.82,
    transformOrigin: "center",
  });

  const updatePositions = () => {
    items.forEach((_, i) => {
      const itemIndex = (currentItem + i) % items.length;
      const item = items[itemIndex];
      const diagonalX = motionState.isMobile ? 0 : offset * i;

      gsap.to(item, {
        x: diagonalX,
        y: -offset * i * 1.5,
        zIndex: items.length - i,
        scale: 1 - i * 0.025,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
        overwrite: true,
      });
    });
  };

  ScrollTrigger.create({
    trigger: ".project-loop",
    start: "top 80%",
    once: true,
    onEnter: () => {
      updatePositions();
      gsap.delayedCall(2, function loop() {
        currentItem = (currentItem + 1) % items.length;
        updatePositions();
        gsap.delayedCall(2, loop);
      });
    },
  });
}

function initCounters() {
  gsap.utils.toArray(".counter").forEach((counter) => {
    const value = Number(counter.dataset.value || counter.textContent || 0);

    ScrollTrigger.create({
      trigger: counter.closest(".stat-card") || counter,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.fromTo(
          counter,
          { innerText: 0 },
          {
            innerText: value,
            duration: 2,
            ease: "power1.out",
            snap: { innerText: 1 },
          }
        );
      },
    });
  });
}

function initHoverEffects() {
  document.querySelectorAll(".hover-card, .button").forEach((item) => {
    item.addEventListener("pointerenter", () => {
      const baseY = Number(gsap.getProperty(item, "y")) || 0;
      const baseScale = Number(gsap.getProperty(item, "scale")) || 1;
      item.dataset.hoverBaseY = String(baseY);
      item.dataset.hoverBaseScale = String(baseScale);

      gsap.to(item, {
        scale: baseScale * (item.classList.contains("hover-card") ? 1.03 : 1.04),
        y: baseY + (item.classList.contains("hover-card") ? -10 : -2),
        duration: 0.3,
        ease: "power3.out",
        overwrite: true,
      });
    });

    item.addEventListener("pointerleave", () => {
      gsap.to(item, {
        scale: Number(item.dataset.hoverBaseScale) || 1,
        y: Number(item.dataset.hoverBaseY) || 0,
        duration: 0.3,
        ease: "power3.out",
        overwrite: true,
      });
    });
  });
}

function initMagneticInteractions() {
  if (motionState.isMobile) return;

  document.querySelectorAll(".button, .menu-button, .service-card, .stat-card, .testimonial-card").forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      const rect = item.getBoundingClientRect();
      const offsetX = event.clientX - rect.left - rect.width / 2;
      const offsetY = event.clientY - rect.top - rect.height / 2;
      const strength = item.classList.contains("button") || item.classList.contains("menu-button") ? 0.22 : 0.055;

      gsap.to(item, {
        x: offsetX * strength,
        y: (Number(item.dataset.hoverBaseY) || 0) + offsetY * strength,
        rotateX: -offsetY * 0.015,
        rotateY: offsetX * 0.015,
        duration: 0.38,
        ease: "power3.out",
        overwrite: "auto",
      });
    });

    item.addEventListener("pointerleave", () => {
      gsap.to(item, {
        x: 0,
        y: Number(item.dataset.hoverBaseY) || 0,
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.45)",
        overwrite: "auto",
      });
    });
  });
}

function initLinkHoverEffects() {
  document.querySelectorAll(".nav a, .footer a, .menu-links a").forEach((link) => {
    const text = link.textContent;
    link.setAttribute("data-text", text);

    link.addEventListener("pointerenter", () => {
      gsap.to(link, { y: -3, opacity: 0.72, duration: 0.24, ease: "power2.out" });
    });

    link.addEventListener("pointerleave", () => {
      gsap.to(link, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" });
    });
  });
}

function initAmbientMotion() {
  gsap.to(".avatars img", {
    y: (index) => (index % 2 ? -7 : 7),
    duration: 1.7,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    stagger: 0.14,
  });

  gsap.to(".stat-card-dark", {
    scale: 1.025,
    duration: 2.2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });
}

function initMenus() {
  const panel = document.querySelector(".menu-panel");
  const openButton = document.querySelector(".menu-button");
  const closeButton = document.querySelector(".menu-close");
  const links = panel.querySelectorAll("a");
  const menuTimeline = gsap.timeline({ paused: true });

  menuTimeline
    .set(panel, { pointerEvents: "auto", ariaHidden: false })
    .to(panel, { x: "0%", duration: 0.62, ease: "power3.out" })
    .fromTo(
      ".menu-links a",
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.82, ease: "expo.out", stagger: 0.075 },
      "-=0.32"
    )
    .fromTo(
      ".menu-panel img",
      { opacity: 0, y: 60, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.72, ease: "power3.out" },
      "-=0.55"
    );

  const closeMenu = () => {
    document.body.classList.remove("menu-open");
    menuTimeline.reverse();
  };

  openButton.addEventListener("click", () => {
    document.body.classList.add("menu-open");
    menuTimeline.play();
  });

  closeButton.addEventListener("click", closeMenu);
  links.forEach((link) => link.addEventListener("click", closeMenu));
}

function showStep(stepIndex) {
  document.querySelectorAll(".form-step").forEach((step) => {
    const isActive = Number(step.dataset.step) === stepIndex;
    step.classList.toggle("form-step-active", isActive);
    if (isActive) {
      gsap.fromTo(
        step.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power3.out" }
      );
    }
  });
}

function initContactModal() {
  const modal = document.querySelector(".contact-modal");
  const dialog = document.querySelector(".contact-dialog");
  const openButton = document.querySelector(".contact-open");
  const closeButton = document.querySelector(".contact-close");
  let currentStep = 1;

  const openModal = () => {
    document.body.classList.add("modal-open");
    modal.setAttribute("aria-hidden", "false");
    currentStep = 1;
    showStep(currentStep);
    gsap.to(modal, { opacity: 1, pointerEvents: "auto", duration: 0.25, ease: "power2.out" });
    gsap.to(dialog, { y: 0, scale: 1, duration: 0.55, ease: "expo.out" });
  };

  const closeModal = () => {
    document.body.classList.remove("modal-open");
    modal.setAttribute("aria-hidden", "true");
    gsap.to(dialog, { y: 40, scale: 0.96, duration: 0.35, ease: "power3.inOut" });
    gsap.to(modal, { opacity: 0, pointerEvents: "none", duration: 0.28, ease: "power2.inOut" });
  };

  openButton.addEventListener("click", openModal);
  closeButton.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.querySelectorAll("[data-next]").forEach((button) => {
    button.addEventListener("click", () => {
      currentStep = Math.min(currentStep + 1, 3);
      showStep(currentStep);
    });
  });

  document.querySelectorAll("[data-back]").forEach((button) => {
    button.addEventListener("click", () => {
      currentStep = Math.max(currentStep - 1, 1);
      showStep(currentStep);
    });
  });

  document.querySelector(".contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    closeModal();
  });
}

function cycleAboutImages() {
  const images = gsap.utils.toArray(".inline-image img");
  if (!images.length) return;

  const timeline = gsap.timeline({ repeat: -1 });
  images.forEach((image, index) => {
    timeline.to(
      image,
      {
        opacity: 1,
        scale: 1.04,
        duration: 0.45,
        ease: "power2.out",
      },
      index * 1.25
    );
    timeline.to(
      image,
      {
        opacity: index === 0 ? 1 : 0,
        scale: 1,
        duration: 0.45,
        ease: "power2.inOut",
      },
      index * 1.25 + 1.05
    );
  });
}

function refreshOnResize() {
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => ScrollTrigger.refresh(), 80);
  });
}

function initApp() {
  initLenis();
  initHeroAnimation();
  initScrollAnimations();
  initProjectLoop();
  initCounters();
  initHoverEffects();
  initMagneticInteractions();
  initLinkHoverEffects();
  initAmbientMotion();
  initMenus();
  initContactModal();
  cycleAboutImages();
  refreshOnResize();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
