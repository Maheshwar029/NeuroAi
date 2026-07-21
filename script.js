const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");
if (menuToggle && mobileNav) {
     menuToggle.addEventListener("click", () => {
          const isOpen = mobileNav.classList.toggle("open");
          menuToggle.setAttribute("aria-expanded", String(isOpen));
     });
     mobileNav.querySelectorAll("a").forEach((link) => {
          link.addEventListener("click", () => {
               mobileNav.classList.remove("open");
               menuToggle.setAttribute("aria-expanded", "false");
          });
     });
}
document.querySelectorAll('a[href^="#"]').forEach((link) => {
     link.addEventListener("click", (event) => {
          const target = document.querySelector(link.getAttribute("href"));
          if (!target) return;
          event.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
     });
});
document.querySelectorAll(".faq-item button").forEach((button) => {
     button.addEventListener("click", () => {
          const item = button.closest(".faq-item");
          const isActive = item.classList.contains("active");
          document.querySelectorAll(".faq-item").forEach((faq) => {
               faq.classList.remove("active");
          });
          if (!isActive) item.classList.add("active");
     });
});
const observer = new IntersectionObserver(
     (entries) => {
          entries.forEach((entry) => {
               if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
               }
          });
     },
     { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((element) => {
     observer.observe(element);
});
const year = document.getElementById("year");
if (year) {
     year.textContent = new Date().getFullYear();
}