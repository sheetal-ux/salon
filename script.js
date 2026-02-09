/* =======================
   Mobile Menu Toggle
======================= */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


/* =======================
   HOME Section Animation
======================= */
const home = document.querySelector(".home");

const homeObserver = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".fade-in").forEach(el => {
        el.style.animationPlayState = "running";
      });
    }
  },
  { threshold: 0.4 }
);

if (home) {
  homeObserver.observe(home);
}


/* =======================
   SERVICES Cards Animation
======================= */
const cards = document.querySelectorAll(".fade-up");

const cardObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = "running";
        cardObserver.unobserve(entry.target); // run once (optional)
      }
    });
  },
  { threshold: 0.3 }
);

cards.forEach(card => cardObserver.observe(card));
// reuse your cardObserver
document.querySelectorAll(".fade-up").forEach(el => {
  el.style.animationPlayState = "paused";
});
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("✨ Your appointment has been booked successfully!");
  this.reset();
});
