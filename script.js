const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

// The logo is stored in the repository root, not in an assets/ directory.
// Resolve it relative to the page so it works on GitHub Pages project URLs too.
document.querySelectorAll('.brand-logo').forEach(image => {
  image.src = new URL('karprex-logo.png', document.baseURI).href;
});

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('open', !isOpen);
});

navigation.addEventListener('click', event => {
  if (event.target.closest('a')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('open');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const motionTargets = document.querySelectorAll(
  '.services .section-heading, .service-card, .service-detail .detail-art, .service-detail .detail-copy, .about-visual, .about-copy, .approach-intro, .step, .faq-heading, .faq-list details, .contact-heading, .contact-panel, .map-panel'
);

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion-ready');
  motionTargets.forEach((item, index) => {
    item.dataset.reveal = '';
    if (item.classList.contains('service-card') || item.classList.contains('step')) {
      item.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
    }
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });

  motionTargets.forEach(item => revealObserver.observe(item));
}
