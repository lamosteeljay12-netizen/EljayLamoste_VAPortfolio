// ==========================================================
// Eljay Lamoste — Portfolio Interactions
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Smooth scroll active-state highlighting ----
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(sec => observer.observe(sec));

  // ---- Simple mobile nav toggle ----
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(isOpen));
    });

    // close mobile menu after a link is tapped
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const TO_EMAIL = 'lamzjayel@gmail.com';

  function setupModal({ modalId, openIds, closeId, formId, fallbackId, buildMessage }){
    const modal = document.getElementById(modalId);
    const closeBtn = document.getElementById(closeId);
    const form = document.getElementById(formId);
    const fallback = document.getElementById(fallbackId);
    if (!modal) return;

    function openModal(){
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeModal(){
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }

    openIds.forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', openModal);
    });
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const { subject, body } = buildMessage(form);
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(TO_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(gmailUrl, '_blank');
      });

      if (fallback) {
        form.addEventListener('input', () => {
          const { subject, body } = buildMessage(form);
          fallback.href = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });
        fallback.href = `mailto:${TO_EMAIL}`;
      }
    }
  }

  // ---- Simple "Send Message" modal ----
  setupModal({
    modalId: 'messageModal',
    openIds: ['openMessageModal'],
    closeId: 'closeMessageModal',
    formId: 'messageForm',
    fallbackId: 'mailtoFallback',
    buildMessage(form){
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const subject = `Portfolio inquiry from ${name}`;
      const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
      return { subject, body };
    }
  });

  // ---- Detailed "Let's Work Together" modal ----
  setupModal({
    modalId: 'projectModal',
    openIds: ['openProjectModal', 'openProjectModalNav', 'openProjectModalHero'],
    closeId: 'closeProjectModal',
    formId: 'projectForm',
    fallbackId: 'projectMailtoFallback',
    buildMessage(form){
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const projectType = form.projectType.value;
      const budget = form.budget.value;
      const timeline = form.timeline.value;
      const message = form.message.value.trim();
      const subject = `New task inquiry from ${name}`;
      const body =
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Task type: ${projectType}\n` +
        `Budget: ${budget}\n` +
        `Timeline: ${timeline}\n\n` +
        `Details:\n${message}`;
      return { subject, body };
    }
  });
});