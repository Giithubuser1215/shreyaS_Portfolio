
// TYPEWRITER EFFECT
const roles = ["Computer Engineering Student", "Python Developer", "Tech Enthusiast"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingText = document.querySelector('.typewriter-text');

function type() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 75 : 150;

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(type, 1000);
});

// SCROLL REVEAL (INTERSECTION OBSERVER)
const observerOptions = {
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// MOBILE MENU TOGGLE
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// CONTACT FORM RESET
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Message Cast into the Ocean! 🌊');
        contactForm.reset();
    });
}

// ── Resume Toggle ──────────────────────
function toggleResume() {
  const card    = document.getElementById('resumeCard');
  const btn     = document.getElementById('resumeToggleBtn');
  const arrow   = document.getElementById('resumeArrow');
  const isOpen  = card.classList.contains('open');

  if (isOpen) {
    card.classList.remove('open');
    btn.classList.remove('active');
    arrow.classList.remove('rotated');
  } else {
    card.classList.add('open');
    btn.classList.add('active');
    arrow.classList.add('rotated');
    // Smooth scroll to card after it opens
    setTimeout(() => {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  }
}

// ── Lightbox Open ──────────────────────
function openLightbox() {
  const overlay = document.getElementById('lightboxOverlay');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // prevent background scroll
}

// ── Lightbox Close ─────────────────────
function closeLightbox() {
  const overlay = document.getElementById('lightboxOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Close lightbox on Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeLightbox();
});

// Mobile tap-to-flip for cert cards
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('click', function () {
    // Only activate tap-flip on touch devices
    if (window.matchMedia('(hover: none)').matches) {
      this.classList.toggle('flipped');
    }
  });
});
