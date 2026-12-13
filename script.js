const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

if (menuToggle && siteNav) {
  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    siteNav.classList.remove('is-open');
    document.body.classList.remove('nav-open');
  };

  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    siteNav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
  });

  siteNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 700) closeMenu();
  });
}

document.querySelectorAll('.filter-button').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('.filter-button').forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('.work-card').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const type = contactForm.elements.projectType.value;
    const message = contactForm.elements.message.value.trim();
    const subject = encodeURIComponent('Jason Build & Co. project enquiry');
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject type: ${type}\n\n${message}`);
    window.location.href = `mailto:jasonsandler@gmail.com?subject=${subject}&body=${body}`;
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const header = document.querySelector('.site-header');
const floatingQuote = document.getElementById('floatingQuote');
const contactSection = document.getElementById('contact');

if (header) {
  const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

if (floatingQuote && contactSection) {
  if ('IntersectionObserver' in window) {
    const contactObserver = new IntersectionObserver(entries => {
      floatingQuote.classList.toggle('is-hidden', entries[0].isIntersecting);
    }, { threshold: 0.12 });
    contactObserver.observe(contactSection);
  } else {
    const updateQuoteVisibility = () => {
      const bounds = contactSection.getBoundingClientRect();
      const inView = bounds.top < window.innerHeight && bounds.bottom > 0;
      floatingQuote.classList.toggle('is-hidden', inView);
    };
    updateQuoteVisibility();
    window.addEventListener('scroll', updateQuoteVisibility, { passive: true });
    window.addEventListener('resize', updateQuoteVisibility);
  }
}
