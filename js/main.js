// =============================
// main.js - Stephen's website
// =============================

// 1. Mobile menu toggle
// on small screens the nav links are hidden until you press the button
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtn.setAttribute("aria-expanded", isOpen);

  // change the icon: hamburger when closed, X when open
  if (isOpen) {
    menuBtn.innerHTML = "&times;";
  } else {
    menuBtn.innerHTML = "&#9776;";
  }
});

// 2. Footer year - so I don't have to update it every year
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
