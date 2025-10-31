// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: 'smooth'
      });
    }
  });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = '#2c5f2d';
    navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
  } else {
    navbar.style.background = 'linear-gradient(135deg, #2c5f2d 0%, #4a7c4a 100%)';
    navbar.style.boxShadow = 'none';
  }
});

// Auto-scroll team section every few seconds
const teamSlider = document.querySelector('.team-slider');
if (teamSlider) {
  let scrollAmount = 0;
  setInterval(() => {
    scrollAmount += 320;
    if (scrollAmount >= teamSlider.scrollWidth - teamSlider.clientWidth) {
      scrollAmount = 0;
    }
    teamSlider.scrollTo({
      left: scrollAmount,
      behavior: 'smooth'
    });
  }, 4000);
}

// Simple fade-in animation on scroll
const fadeElements = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight * 0.8;
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add('show');
    }
  });
});
