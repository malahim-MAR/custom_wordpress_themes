(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const params = new URLSearchParams(location.search);
  const menu = $('.menu-toggle');
  const nav = $('#navigation');

  function setNavigation(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('is-open', open);
  }
  menu.addEventListener('click', event => {
    const open = !nav.classList.contains('is-open');
    setNavigation(open);
    if (open && event.detail === 0) $('a', nav).focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setNavigation(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setNavigation(false);
  });
  document.addEventListener('focusin', event => {
    if (nav.classList.contains('is-open') && !event.target.closest('.masthead')) setNavigation(false);
  });
  matchMedia('(min-width: 981px)').addEventListener('change', () => setNavigation(false));

  all('[data-dialog]').forEach(button => {
    button.addEventListener('click', () => {
      const dialog = document.getElementById(button.dataset.dialog);
      button.closest('dialog')?.close();
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  });
  all('dialog').forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target.closest('[data-close]')) dialog.close();
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
  });

  const stories = all('.story');
  if (stories.length) {
    const story = stories.find(item => item.id === params.get('post')) || stories[0];
    stories.forEach(item => { item.hidden = item !== story; });
    document.title = $('h1', story).textContent + ' | Randy Crump';
    $('meta[name="description"]').content = $('.prose p', story).textContent;
  }

  // Keep the document readable before scripts run, on reload at an anchor and in print.
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const running = new Set();
  const entrance = [{ opacity: 0.12, translate: '0 24px' }, { opacity: 1, translate: '0 0' }];
  function play(node, frames = entrance, duration = 640, delay = 0) {
    if (reducedMotion.matches || !node.animate || node.matches(':focus-within')) return;
    const animation = node.animate(frames, {
      duration, delay, fill: 'backwards', easing: 'cubic-bezier(.21,.76,.26,1)'
    });
    running.add(animation);
    animation.onfinish = animation.oncancel = () => running.delete(animation);
  }

  if ('IntersectionObserver' in window) {
    const watched = [
      '.hero-text > *', '.book-stage', '.quotation .wrap', '.copy', '.author-photo',
      '.gallery', '.numbers > div', '.history > .eyebrow', '.history > h2', '.timeline li',
      '.press-feature', '.section-head', '.post', '.contents > details', '.work .wrap > *:not(.work-items)',
      '.work-items > div', '.archives .clipping', '.blog-title', '.story:not([hidden]) > :not(.prose)',
      '#contact-form', '.footer-invite > *', '.footer-links > *', '.copyright'
    ];
    const onView = new IntersectionObserver(entries => {
      // Only stagger neighbors that enter together. Long text stays still while reading.
      const siblings = new Map();
      entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
        if (!isIntersecting) return;
        onView.unobserve(target);
        if (boundingClientRect.bottom < 0 || target.closest(':target:not(body)')) return;
        const group = target.parentElement;
        const index = siblings.get(group) || 0;
        siblings.set(group, index + 1);
        const delay = Math.min(index, 3) * 68;
        if (target.matches('.skyline')) {
          play(target, [
            {clipPath:'inset(0 100% 0 0)', opacity:.4},
            {clipPath:'inset(0 0% 0 0)', opacity:.9}
          ], 1050);
        } else if (target.matches('.book-stage, .author-photo, .press-feature, .gallery')) {
          play(target, [
            {opacity:.25, scale:.975, translate:'0 14px'},
            {opacity:1, scale:1, translate:'0 0'}
          ], 780, delay);
        } else {
          play(target, entrance, 600, delay);
        }
      });
    });
    all(watched.join(',')).forEach(node => onView.observe(node));
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) running.forEach(animation => animation.cancel());
    });
    document.addEventListener('focusin', event => {
      running.forEach(animation => {
        if (animation.effect.target.contains(event.target)) animation.cancel();
      });
    });
  }

  const slides = all('.gallery figure');
  let current = 0;
  all('[data-step]').forEach(button => {
    button.addEventListener('click', () => {
      current = (current + Number(button.dataset.step) + slides.length) % slides.length;
      slides.forEach((slide, i) => { slide.hidden = i !== current; });
      const direction = Number(button.dataset.step);
      play(slides[current], [
        { opacity:.35, translate: (direction * 10) + 'px 0' },
        { opacity:1, translate:'0 0' }
      ], 410);
      $('#current-photo').textContent = String(current + 1).padStart(2, '0');
    });
  });

  const filters = all('[data-filter]');
  filters.forEach(button => button.addEventListener('click', () => {
    const topic = button.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(button === item)));
    let index = 0;
    all('.post-grid .post').forEach(card => {
      card.hidden = topic !== 'All' && card.dataset.topic !== topic;
      if (!card.hidden) play(card, entrance, 440, 55 * index++);
    });
  }));

  // The preview prepares a draft locally. Only the visitor's email app can send it.
  const form = $('#contact-form');
  if (!form) return;
  const topic = $('#topic');
  if (all('option', topic).some(o => o.value === params.get('topic'))) topic.value = params.get('topic');
  const output = $('#draft');
  const body = $('#draft-body');
  const status = $('[role="status"]', output);
  form.addEventListener('input', event => {
    event.target.setCustomValidity('');
    output.hidden = true;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const input of all('[required]', form)) {
      if (!input.value.trim()) {
        input.setCustomValidity('Please fill out this field.');
        input.reportValidity();
        return;
      }
    }
    const subject = 'Randy Crump — ' + topic.selectedOptions[0].textContent;
    const message = $('#message').value.trim();
    body.value = [message, '', $('#name').value.trim(), $('#email').value.trim()].join('\n');
    $('#mail-link').href = 'mailto:support@theempirepublishers.com?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(body.value);
    status.textContent = '';
    output.hidden = false;
    $('h3', output).focus({preventScroll:true});
    output.scrollIntoView({block:'center'});
  });
  $('#copy-message').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(body.value);
      status.textContent = 'Message copied.';
    } catch {
      body.focus();
      body.select();
      status.textContent = 'Message selected. Use your device’s Copy command.';
    }
  });
})();
