/* ==========================================
   script.js — الحركات والتفاعلات للموقع
   إعداد: رماد | صناعة سعودية
=========================================== */

// تغيير الخط لجميع العناصر
document.body.style.fontFamily = "'Cairo', sans-serif";

// هامبرغر منيو للجوال
const menuBtn = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
  menuBtn.classList.toggle("open");
});

// تكبير شريط التنقل عند التمرير
const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// تمرير ناعم عند النقر على الروابط
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetEl = document.querySelector(this.getAttribute("href"));
    targetEl.scrollIntoView({ behavior: "smooth" });

    nav.classList.remove("show");
    menuBtn.classList.remove("open");
  });
});

// Fade-in / Zoom-in عند التمرير
const faders = document.querySelectorAll(".fade-in");
const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px",
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("appear");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach((fader) => {
  appearOnScroll.observe(fader);
});

// Hero & Product Carousel
function createCarousel(carouselId, interval = 4000) {
  const carousel = document.getElementById(carouselId);
  if (!carousel) return;

  const slides = carousel.querySelectorAll("img");
  let current = 0;

  const showSlide = (index) => {
    slides.forEach((s) => s.classList.remove("active"));
    slides[index].classList.add("active");
  };

  showSlide(current);

  const prevBtn = carousel.querySelector(".prev");
  const nextBtn = carousel.querySelector(".next");

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      current = (current - 1 + slides.length) % slides.length;
      showSlide(current);
    });
    nextBtn.addEventListener("click", () => {
      current = (current + 1) % slides.length;
      showSlide(current);
    });
  }

  setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, interval);
}

createCarousel("mainCarousel", 5000);

// سلايدر المنتجات
let currentProduct = 0;
const products = document.querySelectorAll(".product-slide");

function showProduct(index) {
  products.forEach((p) => p.classList.remove("active"));
  products[index].classList.add("active");
}

function nextProduct() {
  currentProduct = (currentProduct + 1) % products.length;
  showProduct(currentProduct);
}

setInterval(nextProduct, 4000);

// عدادات الإحصائيات
const counters = document.querySelectorAll(".counter");
const speed = 100;

counters.forEach((counter) => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const inc = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + inc);
      setTimeout(updateCount, 40);
    } else {
      counter.innerText = target;
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          updateCount();
          observer.unobserve(counter);
        }
      });
    },
    { threshold: 0.5 }
  );

  observer.observe(counter);
});

// Modal عرض سريع للمنتجات
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll(".quick-view").forEach((btn) => {
  btn.addEventListener("click", () => {
    modal.setAttribute("aria-hidden", "false");
    modalImg.src = btn.getAttribute("data-img");
  });
});

modalClose.addEventListener("click", () => {
  modal.setAttribute("aria-hidden", "true");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.setAttribute("aria-hidden", "true");
});

const carousel = document.getElementById("mainCarousel");
const slides = carousel.querySelectorAll(".carousel-item");
const dotsContainer = document.getElementById("carouselDots");
let current = 0;

slides.forEach((_, index) => {
  const dot = document.createElement("span");
  if (index === 0) dot.classList.add("active");
  dot.addEventListener("click", () => {
    showSlide(index);
  });
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll("span");

function showSlide(index) {
  slides.forEach((s) => s.classList.remove("active"));
  dots.forEach((d) => d.classList.remove("active"));
  slides[index].classList.add("active");
  dots[index].classList.add("active");
  current = index;
}

setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 5000);
