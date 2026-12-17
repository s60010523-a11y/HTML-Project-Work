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

// 3. Contact form validation
// only runs on the contact page (other pages don't have the form)
const form = document.getElementById("contactForm");

if (form) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const charCount = document.getElementById("charCount");
  const formMsg = document.getElementById("formMsg");

  function showError(input, message) {
    const group = input.parentElement;
    group.classList.add("invalid");
    group.classList.remove("valid");
    group.querySelector(".error").textContent = message;
  }

  function showValid(input) {
    const group = input.parentElement;
    group.classList.add("valid");
    group.classList.remove("invalid");
    group.querySelector(".error").textContent = "";
  }

  function isEmail(text) {
    // simple check: something@something.something
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(text);
  }

  // live character counter for the message box
  messageInput.addEventListener("input", function () {
    charCount.textContent = messageInput.value.length + " / 500";
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading
    let isOk = true;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name.length < 2) {
      showError(nameInput, "Please enter your name.");
      isOk = false;
    } else {
      showValid(nameInput);
    }

    if (email === "") {
      showError(emailInput, "Email is required.");
      isOk = false;
    } else if (!isEmail(email)) {
      showError(emailInput, "That email doesn't look right.");
      isOk = false;
    } else {
      showValid(emailInput);
    }

    if (subjectInput.value === "") {
      showError(subjectInput, "Please choose a subject.");
      isOk = false;
    } else {
      showValid(subjectInput);
    }

    if (message.length < 10) {
      showError(messageInput, "Your message should be at least 10 characters.");
      isOk = false;
    } else {
      showValid(messageInput);
    }

    if (isOk) {
      formMsg.textContent = "Thanks " + name + "! Your message has been received. I'll get back to you soon.";
      formMsg.className = "form-msg success";
      form.reset();
      charCount.textContent = "0 / 500";

      // remove the green borders after reset
      const groups = form.querySelectorAll(".form-group");
      groups.forEach(function (group) {
        group.classList.remove("valid");
      });
    } else {
      formMsg.className = "form-msg";
    }
  });
}

// 4. Dark mode
// the choice is saved in localStorage so the site remembers it
const themeBtn = document.getElementById("themeBtn");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light mode";
  } else {
    document.body.classList.remove("dark");
    themeBtn.textContent = "Dark mode";
  }
}

// load the saved theme when the page opens
const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme);

themeBtn.addEventListener("click", function () {
  let newTheme = "dark";
  if (document.body.classList.contains("dark")) {
    newTheme = "light";
  }
  applyTheme(newTheme);
  localStorage.setItem("theme", newTheme);
});

// 5. Project filter (projects page)
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    // move the "active" style to the button that was clicked
    filterBtns.forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    projectCards.forEach(function (card) {
      const categories = card.dataset.category.split(" ");
      if (filter === "all" || categories.includes(filter)) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  });
});

// 6. Back to top button - shows up after scrolling down a bit
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    toTop.classList.add("show");
  } else {
    toTop.classList.remove("show");
  }
});

toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 7. Random fun fact (home page)
const factBtn = document.getElementById("factBtn");
const factText = document.getElementById("factText");

const facts = [
  "The first version of this website was just one heading and a list. You can see it in my first commit!",
  "I hate clowns.",
  "I like cats.",
  "I like to read novels",
  "I play basket ball, football and volley ball.",
];

let lastIndex = -1;

if (factBtn) {
  factBtn.addEventListener("click", function () {
    let index = Math.floor(Math.random() * facts.length);

    // make sure we don't show the same fact twice in a row
    while (index === lastIndex) {
      index = Math.floor(Math.random() * facts.length);
    }
    lastIndex = index;

    factText.textContent = facts[index];
  });
}
