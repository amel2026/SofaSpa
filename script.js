/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('.smooth-scroll').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  });
});

/* ===== NAVBAR SCROLL CLASS ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ===== FAQ ACCORDION ===== */
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', function() {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    // Close all
    document.querySelectorAll('.faq-q').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.classList.remove('open');
    });
    // Open clicked if it was closed
    if (!expanded) {
      this.setAttribute('aria-expanded', 'true');
      this.nextElementSibling.classList.add('open');
    }
  });
});

/* ===== FORM VALIDATION & SUBMIT ===== */
const form = document.getElementById('waitingListForm');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;

  const nameInput = document.getElementById('fullName');
  const igInput = document.getElementById('instagram');
  const nameError = document.getElementById('nameError');
  const igError = document.getElementById('igError');

  // Reset errors
  nameInput.classList.remove('error');
  igInput.classList.remove('error');
  nameError.classList.remove('show');
  igError.classList.remove('show');

  if (!nameInput.value.trim()) {
    nameInput.classList.add('error');
    nameError.classList.add('show');
    valid = false;
  }

  if (!igInput.value.trim()) {
    igInput.classList.add('error');
    igError.classList.add('show');
    valid = false;
  }

  if (!valid) return;

  // Show loading state
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoading = submitBtn.querySelector('.btn-loading');
  submitBtn.disabled = true;
  btnText.style.display = 'none';
  btnLoading.style.display = 'inline';

  // Simulate submission (replace with real API call)
  setTimeout(() => {
    submitBtn.disabled = false;
    btnText.style.display = 'inline';
    btnLoading.style.display = 'none';

    // Track Meta Pixel Lead event
    if (typeof fbq !== 'undefined') {
      fbq('track', 'Lead');
    }

    // Track GA4 event
    if (typeof gtag !== 'undefined') {
      gtag('event', 'generate_lead', {
        event_category: 'waiting_list',
        event_label: igInput.value.trim()
      });
    }

    // Show thank you popup
    document.getElementById('popupOverlay').style.display = 'flex';
    document.body.style.overflow = 'hidden';

    // Reset form
    form.reset();
  }, 1500);
});

/* ===== POPUP CLOSE ===== */
function closePopupFn() {
  document.getElementById('popupOverlay').style.display = 'none';
  document.body.style.overflow = '';
}

// Close popup on overlay click
document.getElementById('popupOverlay').addEventListener('click', function(e) {
  if (e.target === this) closePopupFn();
});

// Close popup on Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closePopupFn();
});

/* ===== FADE IN ON SCROLL ===== */
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe elements for fade-in animation
const animateTargets = [
  '.problem-card',
  '.process-step',
  '.benefit-item',
  '.uv-card',
  '.faq-item'
];

animateTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('fade-in-up');
    el.style.transitionDelay = `${i * 0.08}s`;
    observer.observe(el);
  });
});

/* ===== SCARCITY BAR ANIMATION ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    const fill = document.querySelector('.scarcity-fill');
    if (fill) {
      fill.style.width = fill.style.width || '73%';
    }
  }, 600);
});

/* ===== STICKY CTA SHOW/HIDE ===== */
const stickyCTA = document.getElementById('stickyCTA');
const heroForm = document.getElementById('form');

if (stickyCTA && heroForm) {
  const stickyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      stickyCTA.style.transform = entry.isIntersecting ? 'translateY(100%)' : 'translateY(0)';
    });
  }, { threshold: 0.3 });

  stickyObserver.observe(heroForm);
}

/* ===== ANNOUNCEMENT BAR CLOSE (optional) ===== */
// Uncomment to add close button support
// document.getElementById('announcementBar')?.addEventListener('click', function(e) {
//   if (e.target.classList.contains('ann-close')) this.style.display = 'none';
// });
