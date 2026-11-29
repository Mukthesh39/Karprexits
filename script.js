const logoFixes = document.createElement('link');
logoFixes.rel = 'stylesheet';
logoFixes.href = new URL('logo-fixes.css', document.baseURI).href;
document.head.append(logoFixes);

// The logo asset lives in the repository root (not in an assets/ folder).
document.querySelectorAll('.brand-logo').forEach(image => {
  image.src = new URL('karprex-logo.png', document.baseURI).href;
});

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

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

const approach = document.querySelector('.approach');
const processSteps = [...document.querySelectorAll('.approach .step')];
const processFill = document.querySelector('.process-progress-fill');
const processCurrent = document.querySelector('.process-current');
const roadmapStops = [...document.querySelectorAll('.roadmap-stop')];

if (approach && processSteps.length) {
  const setActiveStep = index => {
    if (index < 0 || index >= processSteps.length) return;
    processSteps.forEach((step, stepIndex) => {
      const isActive = stepIndex === index;
      step.classList.toggle('is-active', isActive);
      if (isActive) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    roadmapStops.forEach((stop, stopIndex) => {
      const isActive = stopIndex === index;
      stop.classList.toggle('is-active', isActive);
      if (isActive) stop.setAttribute('aria-current', 'step');
      else stop.removeAttribute('aria-current');
    });
    if (processCurrent) processCurrent.textContent = String(index + 1).padStart(2, '0');
    if (processFill) processFill.style.transform = `scaleX(${index / Math.max(1, processSteps.length - 1)})`;
  };

  roadmapStops.forEach((stop, index) => {
    stop.addEventListener('click', event => {
      const target = processSteps[index];
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      setActiveStep(index);
    });
  });

  if ('IntersectionObserver' in window) {
    const stepObserver = new IntersectionObserver(entries => {
      const visibleSteps = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visibleSteps.length) setActiveStep(processSteps.indexOf(visibleSteps[0].target));
    }, { threshold: [0.25, 0.5, 0.75], rootMargin: '-20% 0px -20% 0px' });
    processSteps.forEach(step => stepObserver.observe(step));
  }
}

const quickContact = document.querySelector('.quick-contact');
const quickContactToggle = document.querySelector('.quick-contact-toggle');
if (quickContact && quickContactToggle) {
  quickContactToggle.addEventListener('click', () => {
    const isOpen = quickContact.classList.toggle('is-open');
    quickContactToggle.setAttribute('aria-expanded', String(isOpen));
  });
}
