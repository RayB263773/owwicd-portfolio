// Efficient scroll-linked hero parallax + reveal animations + lightweight card tilt.
(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const revealSelectors = [
    ".section-kicker", ".about-grid > div", ".section-heading", ".project-card",
    ".projects-note", ".contact-card", ".detail-heading", ".detail-cover",
    ".detail-content-grid > section", ".detail-sidebar", ".detail-media",
    ".gallery-item", ".video-frame", ".project-video"
  ];

  let revealObserver = null;
  let scrollRaf = 0;
  let pointerRaf = 0;
  let activeCard = null;
  let pointerX = 0;
  let pointerY = 0;

  // Separate speeds make the decorative hero elements travel at different rates.
  const parallaxLayers = [
    [".code-window", 0.22],
    [".chip-one", 0.42],
    [".chip-two", 0.64],
    [".art-glow", 0.16],
    [".art-index", 0.82]
  ];
  let layers = [];

  function prepareReveals(root = document) {
    root.querySelectorAll(revealSelectors.join(",")).forEach((node, index) => {
      if (node.classList.contains("reveal")) return;
      node.classList.add("reveal");
      if (node.matches(".about-grid > div:first-child, .detail-content-grid > section")) {
        node.classList.add("reveal-left");
      }
      if (node.matches(".about-grid > div:last-child, .detail-sidebar")) {
        node.classList.add("reveal-right");
      }
      node.style.setProperty("--reveal-delay", `${Math.min(index % 3, 2) * 55}ms`);
      if (reducedMotion || !revealObserver) node.classList.add("revealed");
      else revealObserver.observe(node);
    });
  }

  function cacheParallaxLayers() {
    layers = parallaxLayers
      .map(([selector, speed]) => ({ element: document.querySelector(selector), speed }))
      .filter(layer => layer.element);
    updateScroll();
  }

  function updateScroll() {
    scrollRaf = 0;
    const y = window.scrollY || 0;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (y / scrollable) * 100 : 0;
    document.documentElement.style.setProperty("--scroll-progress", `${progress}%`);

    // Move only five small hero layers. No layout reads, blur animation or opacity fade.
    if (!reducedMotion) {
      for (const layer of layers) {
        const offset = Math.min(y * layer.speed, 260);
        layer.element.style.setProperty("--parallax-y", `${-offset.toFixed(1)}px`);
      }
    }
  }

  function requestScrollUpdate() {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScroll);
  }

  function resetCard(card) {
    if (!card) return;
    card.classList.remove("is-pointed");
    card.style.removeProperty("--card-rx");
    card.style.removeProperty("--card-ry");
    if (activeCard === card) activeCard = null;
  }

  function updateCardTilt() {
    pointerRaf = 0;
    const card = activeCard;
    if (!card || !card.isConnected) return;

    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = Math.max(-0.5, Math.min(0.5, (pointerX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (pointerY - rect.top) / rect.height - 0.5));
    card.style.setProperty("--card-rx", `${-ny * 4}deg`);
    card.style.setProperty("--card-ry", `${nx * 5}deg`);
  }

  function onPointerMove(event) {
    const card = event.target.closest(".project-card, .contact-card, .detail-cover, .gallery-item");
    if (activeCard && activeCard !== card) resetCard(activeCard);
    if (!card || reducedMotion) return;

    activeCard = card;
    pointerX = event.clientX;
    pointerY = event.clientY;
    card.classList.add("is-pointed");
    if (!pointerRaf) pointerRaf = requestAnimationFrame(updateCardTilt);
  }

  function onPointerOut(event) {
    const card = event.target.closest(".project-card, .contact-card, .detail-cover, .gallery-item");
    if (card && !card.contains(event.relatedTarget)) resetCard(card);
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!reducedMotion && "IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver((entries, observer) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        }
      }, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" });
    }

    prepareReveals();
    cacheParallaxLayers();
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate, { passive: true });

    if (finePointer && !reducedMotion) {
      document.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerout", onPointerOut, { passive: true });
    }

    // app.js inserts project cards asynchronously; observe only those containers.
    const dynamicRoots = [
      document.getElementById("project-grid"),
      document.getElementById("project-detail")
    ];
    for (const root of dynamicRoots) {
      if (!root || !("MutationObserver" in window)) continue;
      new MutationObserver(() => prepareReveals(root)).observe(root, {
        childList: true,
        subtree: true
      });
    }
  });
})();
