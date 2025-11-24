// js/script.js

/* Drivanta Agro Foods - Vanilla JS for:
   - Mobile hamburger open/close
   - Smooth reveal on scroll (IntersectionObserver)
   - Contact form handling (no backend)
*/

document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileClose = document.querySelectorAll('.mobile-close');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', mobileNav.classList.contains('open'));
    });
    // close links
    mobileClose.forEach(el => {
      el.addEventListener('click', () => mobileNav.classList.remove('open'));
    });
    // close when clicking outside (on overlay)
    mobileNav.addEventListener('click', (e) => {
      if (e.target === mobileNav) mobileNav.classList.remove('open');
    });
  }

  // IntersectionObserver reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(r => obs.observe(r));
  } else {
    // fallback
    reveals.forEach(r => r.classList.add('visible'));
  }

  // Contact forms (log and show success)
  const forms = document.querySelectorAll('form.js-contact');
  forms.forEach(form => {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      console.log('Form submitted successfully', data);
      // show a minimal UI feedback
      const msg = document.createElement('div');
      msg.className = 'form-success';
      msg.style.cssText = 'margin-top:12px;padding:12px;border-radius:8px;background:linear-gradient(90deg,var(--brand-green),#0f6b3b);color:white;font-weight:700';
      msg.textContent = 'Form submitted successfully — we will contact you soon.';
      form.appendChild(msg);
      // disable submit button
      const btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
    });
  });

});
