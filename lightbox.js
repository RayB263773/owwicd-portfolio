
document.addEventListener("DOMContentLoaded", () => {
  const images = [...document.querySelectorAll(".gallery-item img")];

  if (!images.length) return;

  let currentIndex = 0;

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";

  lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Закрыть">×</button>
    <button class="lightbox-arrow lightbox-prev" aria-label="Предыдущий">‹</button>
    <img class="lightbox-image" alt="">
    <button class="lightbox-arrow lightbox-next" aria-label="Следующий">›</button>
    <div class="lightbox-counter"></div>
  `;

  document.body.appendChild(lightbox);

  const image = lightbox.querySelector(".lightbox-image");
  const counter = lightbox.querySelector(".lightbox-counter");

  function showImage(index) {
    currentIndex = (index + images.length) % images.length;

    image.src = images[currentIndex].src;
    image.alt = images[currentIndex].alt;
    counter.textContent = `${currentIndex + 1} / ${images.length}`;
  }

  function open(index) {
    showImage(index);
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function close() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }

  function next() {
    showImage(currentIndex + 1);
  }

  function previous() {
    showImage(currentIndex - 1);
  }

  images.forEach((img, index) => {
    img.addEventListener("click", () => open(index));
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", close);
  lightbox.querySelector(".lightbox-next").addEventListener("click", next);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", previous);

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) close();
  });

  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") close();
    if (event.key === "ArrowRight") next();
    if (event.key === "ArrowLeft") previous();
  });
});
