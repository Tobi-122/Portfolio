const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
});

// Smooth scroll animation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
const themeToggle = document.querySelector('.theme-toggle');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});


// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}
const words = [
  'Creative Developer',
  'UI Designer',
  'Frontend Engineer',
    'Tobi Amos'
];

const typingText = document.getElementById('typing-text');

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];
  
  if (!isDeleting) {
    typingText.textContent = currentWord.slice(0, charIndex++);
    if (charIndex > currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    typingText.textContent = currentWord.slice(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();

 window.addEventListener('load', () => {
    safeExec(() => {
      document.body.classList.add('loaded');
      const loader = document.getElementById('loader');
      if (loader) {
        loader.classList.add('fade-out');
        setTimeout(() => { loader.style.display = 'none'; }, 1000);
      }
    }, 'Loader');
  });
  const form = document.getElementById('contact-form');
const sendBtn = document.getElementById('send-btn');
const statusMsg = document.getElementById('form-status');

form.addEventListener('submit', function (e) {
  e.preventDefault(); // stops page refresh

  sendBtn.textContent = 'Sending...';
  sendBtn.disabled = true;

  const formData = new FormData(form);

  fetch(form.action, {
    method: form.method,
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  })
  .then(response => {
    if (response.ok) {
      statusMsg.textContent = 'Message sent successfully ✅';
      form.reset();
    } else {
      statusMsg.textContent = 'Oops! Something went wrong ❌';
    }
  })
  .catch(() => {
    statusMsg.textContent = 'Network error. Please try again.';
  })
  .finally(() => {
    sendBtn.textContent = 'Send';
    sendBtn.disabled = false;
  });
});


