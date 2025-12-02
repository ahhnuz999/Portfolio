// Toggle Mobile Menu
const menuButton = document.getElementById('menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isExpanded = navLinks.classList.contains('open');
  menuButton.setAttribute('aria-expanded', isExpanded);
  menuButton.textContent = isExpanded ? '✕' : '☰';
});

// Contact Form Handling
const contactForm = document.getElementById('contact-form-id');
const messageDiv = document.getElementById('form-message');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nameInput = document.getElementById('name').value.trim();
  const emailInput = document.getElementById('email').value.trim();

  if (nameInput === "" || emailInput === "") {
    messageDiv.textContent = "Please fill out all required fields.";
    messageDiv.style.color = "red";
  } else {
    messageDiv.textContent = "Thank you! I will get back to you shortly.";
    messageDiv.style.color = "lightgreen";
    contactForm.reset();
  }
});

// Current Year
document.getElementById("year").textContent = new Date().getFullYear();
