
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
  // close lb download menu too
  closeAllDownloadMenus();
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

// ══════════════════════════════════════════════
// RESUME DOWNLOAD — PDF / PNG / JPG
// ══════════════════════════════════════════════
function downloadResume(format) {
  closeAllDownloadMenus();

  const imgSrc = 'resume.png';
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = function () {
    const canvas = document.createElement('canvas');
    canvas.width  = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);

    if (format === 'png') {
      const link = document.createElement('a');
      link.download = 'Shreya_Sankpal_Resume.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } else if (format === 'jpg') {
      // JPG needs white background (no transparency)
      const bgCanvas = document.createElement('canvas');
      bgCanvas.width  = img.naturalWidth;
      bgCanvas.height = img.naturalHeight;
      const bgCtx = bgCanvas.getContext('2d');
      bgCtx.fillStyle = '#ffffff';
      bgCtx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);
      bgCtx.drawImage(img, 0, 0);
      const link = document.createElement('a');
      link.download = 'Shreya_Sankpal_Resume.jpg';
      link.href = bgCanvas.toDataURL('image/jpeg', 0.95);
      link.click();
    } else if (format === 'pdf') {
      // Convert PNG to PDF using jsPDF via CDN (lazy load)
      if (typeof window.jspdf === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
        script.onload = () => generatePDF(canvas, img);
        document.head.appendChild(script);
      } else {
        generatePDF(canvas, img);
      }
    }
  };
  img.onerror = () => alert('Could not load resume image. Please try PNG or JPG format.');
  img.src = imgSrc;
}

function generatePDF(canvas, img) {
  const { jsPDF } = window.jspdf;
  // A4 dimensions in mm
  const pdfW = 210, pdfH = 297;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const a4Ratio  = pdfW / pdfH;
  let finalW = pdfW, finalH = pdfH;
  if (imgRatio > a4Ratio) {
    finalH = pdfW / imgRatio;
  } else {
    finalW = pdfH * imgRatio;
  }
  const pdf = new jsPDF({ orientation: finalW > finalH ? 'landscape' : 'portrait', unit: 'mm', format: 'a4' });
  const offsetX = (pdfW - finalW) / 2;
  const offsetY = (pdfH - finalH) / 2;
  pdf.addImage(canvas.toDataURL('image/png'), 'PNG', offsetX, offsetY, finalW, finalH);
  pdf.save('Shreya_Sankpal_Resume.pdf');
}

// ── Download dropdown toggles ──
function toggleDownloadMenu() {
  const menu    = document.getElementById('downloadMenu');
  const chevron = document.getElementById('dlChevron');
  const isOpen  = menu.classList.contains('open');
  closeAllDownloadMenus();
  if (!isOpen) {
    menu.classList.add('open');
    chevron.classList.add('open');
  }
}

function toggleLbDownloadMenu() {
  const menu    = document.getElementById('lbDownloadMenu');
  const chevron = document.getElementById('lbDlChevron');
  const isOpen  = menu.classList.contains('open');
  closeAllDownloadMenus();
  if (!isOpen) {
    menu.classList.add('open');
    chevron.classList.add('open');
  }
}

function closeAllDownloadMenus() {
  document.querySelectorAll('.download-menu').forEach(m => m.classList.remove('open'));
  document.querySelectorAll('.dl-chevron').forEach(c => c.classList.remove('open'));
}

// Close download dropdown when clicking outside
document.addEventListener('click', function (e) {
  if (!e.target.closest('.download-wrapper')) {
    closeAllDownloadMenus();
  }
});

// ══════════════════════════════════════════════
// CERTIFICATE SHOWCASE — Animations & Counter
// ══════════════════════════════════════════════

// — Counter animation —
let counterDone = false;
const counterEl = document.getElementById('certCounter');
const TOTAL_CERTS = 8; // 2 legacy + 6 new

function animateCounter(target) {
  let current = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    counterEl.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 35);
}

// — Title underline draw —
const titleUnderline = document.querySelector('.title-underline');

// — Shared IntersectionObserver for all new cert cards and header —
const certSectionObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Counter
      if (!counterDone && entry.target.id === 'certCounter') {
        counterDone = true;
        animateCounter(TOTAL_CERTS);
      }
      // Title underline
      if (entry.target.classList.contains('title-underline')) {
        entry.target.classList.add('drawn');
      }
      certSectionObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

if (counterEl) certSectionObs.observe(counterEl);
if (titleUnderline) certSectionObs.observe(titleUnderline);

// — Per-card IntersectionObserver for scroll-triggered animations —
const animClasses = {
  'anim-stamp':    'in-animation',
  'anim-pageflip': 'in-animation',
  'anim-seed':     'in-animation',
  'anim-shimmer':  null, // uses 'visible' class
  'anim-holo':     null,
};

const cardObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const card = entry.target;

    // Add visible (fade/slide base)
    card.classList.add('visible');

    // Special animations
    if (card.classList.contains('anim-stamp') || card.classList.contains('anim-pageflip') || card.classList.contains('anim-seed')) {
      card.classList.add('in-animation');
    }

    // Typewriter for Claude 101
    if (card.classList.contains('anim-typewriter')) {
      const twTarget = card.querySelector('.tw-target');
      if (twTarget) {
        const fullText = twTarget.dataset.text || '';
        const display  = twTarget.querySelector('.tw-display');
        let i = 0;
        function typeCardText() {
          if (i <= fullText.length) {
            display.textContent = fullText.substring(0, i);
            i++;
            setTimeout(typeCardText, 80);
          }
        }
        setTimeout(typeCardText, 300);
      }
    }

    cardObs.unobserve(card);
  });
}, { threshold: 0.2, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.nc-card').forEach(card => cardObs.observe(card));

// — Holographic tilt (Card 6) —
const holoCard = document.getElementById('holoCard');
const holoCardInner = document.getElementById('holoCardInner');
const holoOverlay = document.getElementById('holoOverlay');

if (holoCard && holoCardInner && holoOverlay) {
  holoCard.addEventListener('mousemove', (e) => {
    const rect = holoCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -12; // max ±12°
    const rotY = ((x - cx) / cx) *  12;

    holoCardInner.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;

    // Shift rainbow gradient with cursor
    const pctX = Math.round((x / rect.width) * 100);
    const pctY = Math.round((y / rect.height) * 100);
    holoOverlay.style.background = `radial-gradient(circle at ${pctX}% ${pctY}%,
      #ff000033, #ff7f0033, #ffff0033, #00ff0033, #0000ff33, #8b00ff33)`;
    holoOverlay.style.opacity = '1';
  });

  holoCard.addEventListener('mouseleave', () => {
    holoCardInner.style.transform = 'perspective(600px) rotateX(0) rotateY(0)';
    holoOverlay.style.opacity = '0';
  });
}

// — Filter bar —
function filterCerts(category, btn) {
  // Update active button
  document.querySelectorAll('.cert-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Show/hide cards with fade
  document.querySelectorAll('.nc-card').forEach(card => {
    const match = category === 'all' || card.dataset.category === category;
    if (match) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

// ══════════════════════════════════════════════
// SKILLS & TOOLS — Counter, Animations, Filter
// ══════════════════════════════════════════════

// — Skill Counter —
const skillCounterEl = document.getElementById('skillCounter');
const TOTAL_SKILLS = 17; // 5 AI + 3 Cloud + 4 Dev + 3 Certified + 2 legacy skills
let skillCounterDone = false;

function animateSkillCounter(target) {
  let current = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    skillCounterEl.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 35);
}

// — Title underline —
const skTitleUnderline = document.querySelector('.sk-title-underline');

const skHeaderObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    if (entry.target.id === 'skillCounter' && !skillCounterDone) {
      skillCounterDone = true;
      animateSkillCounter(TOTAL_SKILLS);
    }
    if (entry.target.classList.contains('sk-title-underline')) {
      entry.target.classList.add('drawn');
    }
    skHeaderObs.unobserve(entry.target);
  });
}, { threshold: 0.4 });

if (skillCounterEl) skHeaderObs.observe(skillCounterEl);
if (skTitleUnderline) skHeaderObs.observe(skTitleUnderline);

// — Card Animations via IntersectionObserver —
// Each group has its own observer for staggered timing

function makeSkGroupObserver(animClass, staggerMs) {
  return new IntersectionObserver((entries, obs) => {
    // Collect all intersecting cards
    const visible = entries.filter(e => e.isIntersecting).map(e => e.target);
    if (visible.length === 0) return;

    // Sort by data-skidx to preserve visual order
    visible.sort((a, b) => (+a.dataset.skidx || 0) - (+b.dataset.skidx || 0));

    visible.forEach((card, i) => {
      const delay = i * staggerMs;
      setTimeout(() => {
        card.classList.add('sk-visible');
      }, delay);
      obs.unobserve(card);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });
}

// Group-specific observers
const cascadeObs   = makeSkGroupObserver('sk-cascade',    50);
const pulseObs     = makeSkGroupObserver('sk-pulse',      80);
const slideLeftObs = makeSkGroupObserver('sk-slide-left', 70);
const flipRevObs   = makeSkGroupObserver('sk-flip-reveal',90);

document.querySelectorAll('.sk-cascade').forEach(c    => cascadeObs.observe(c));
document.querySelectorAll('.sk-pulse').forEach(c       => pulseObs.observe(c));
document.querySelectorAll('.sk-slide-left').forEach(c  => slideLeftObs.observe(c));
document.querySelectorAll('.sk-flip-reveal').forEach(c => flipRevObs.observe(c));

// — Skill Filter Bar —
function filterSkills(category, btn) {
  document.querySelectorAll('.sk-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.sk-card').forEach(card => {
    let match;
    if (category === 'all') {
      match = true;
    } else if (category === 'certified') {
      // Only show cards with the gold badge
      match = card.dataset.skcert === 'gold';
    } else {
      match = card.dataset.skcat === category;
    }
    card.classList.toggle('sk-hidden', !match);
  });
}
