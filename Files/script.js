// Typing Effect
const roles = ["Java Full Stack Developer", "Spring Boot Backend Developer", "DSA Problem Solver", "SQL & Database Enthusiasts"];
let i = 0, j = 0;
const typingSpan = document.querySelector(".typing");

function typingEffect() {
    if (j < roles[i].length) {
        typingSpan.textContent += roles[i][j];
        j++;
        setTimeout(typingEffect, 100);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {
    if (j > 0) {
        typingSpan.textContent = roles[i].substring(0, j - 1);
        j--;
        setTimeout(eraseEffect, 50);
    } else {
        i = (i + 1) % roles.length;
        setTimeout(typingEffect, 200);
    }
}

typingEffect();


// Scroll animation
const items = document.querySelectorAll(".timeline-item");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

items.forEach(item => observer.observe(item));


// Fade-in animation when in viewport
const cards = document.querySelectorAll('.project-card');

const observer1 = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.2 });

cards.forEach(card => observer1.observe(card));


// Scroll Animation for timeline
const contents = document.querySelectorAll('.content');

window.addEventListener('scroll', checkBoxes);

function checkBoxes() {
    const triggerBottom = window.innerHeight * 0.85;

    contents.forEach(box => {
        const boxTop = box.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            box.classList.add('show');
        } else {
            box.classList.remove('show');
        }
    });
}

checkBoxes();




function rearrangeHero() {
  const hero = document.querySelector(".hero");
  const heroText = hero.querySelector(".hero-text");
  const heroImg = hero.querySelector(".hero-img");
  const heroH1 = heroText.querySelector("h1");

  if (window.innerWidth <= 1200) {
    // 👇 If hero-img is still outside, move it inside hero-text after <h1>
    if (hero && heroText && heroImg && heroH1 && heroImg.parentElement !== heroText) {
      heroText.insertBefore(heroImg, heroH1.nextSibling);
    }
  } else {
    // 👇 If hero-img is inside hero-text, move it back outside
    if (hero && heroText && heroImg && heroImg.parentElement === heroText) {
      hero.appendChild(heroImg);
    }
  }
}

// Run on load and resize
window.addEventListener("DOMContentLoaded", rearrangeHero);
window.addEventListener("resize", rearrangeHero);


const hamburger = document.getElementById('hamburger');
const navItems = document.getElementById('nav-items');

hamburger.addEventListener('click', () => {
  navItems.classList.toggle('show');
});
