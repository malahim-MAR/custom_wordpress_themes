(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const params = new URLSearchParams(location.search);
  const menu = $('.menu-toggle');
  const nav = $('#navigation');

  const compact = matchMedia('(max-width: 980px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // Move the real navigation into a modal on small screens. Its links, current
  // page and keyboard order stay in sync with the desktop navigation.
  const drawer = document.createElement('dialog');
  drawer.id = 'site-drawer';
  drawer.setAttribute('aria-label', 'Site menu');
  drawer.innerHTML = `
    <div class="drawer-bar">
      <a href="index.html" class="signature">Randy Crump</a>
      <button type="button" class="circle" aria-label="Close navigation"></button>
    </div>
    <div class="drawer-base">
      <button class="btn" type="button">Get the Book</button>
      <img class="skyline" src="assets/images/milwaukee.webp" alt="" width="2172" height="724" loading="lazy">
    </div>`;
  const closeMenu = $('.drawer-bar button', drawer);
  closeMenu.append($('svg:last-child', menu).cloneNode(true));
  const menuOrder = $('.drawer-base button', drawer);
  menuOrder.prepend($('.masthead .buy svg').cloneNode(true));
  document.body.append(drawer);
  menu.setAttribute('aria-controls', drawer.id);
  menu.setAttribute('aria-haspopup', 'dialog');

  function returnNavigation() {
    if (drawer.open || !drawer.contains(nav)) return;
    $('.nav-actions').before(nav);
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
  }

  async function hideMenu(immediate = false) {
    if (!drawer.open) return;
    if (!immediate && !reducedMotion.matches && drawer.animate) {
      const exit = drawer.animate(
        [{ transform: getComputedStyle(drawer).transform }, { transform: 'translateX(100%)' }],
        { duration: 260, easing: 'cubic-bezier(.55,0,.85,.6)' }
      );
      await exit.finished.catch(() => {});
    }
    drawer.close();
    returnNavigation();
  }

  menu.addEventListener('click', () => {
    if (!compact.matches || drawer.open) return;
    $('.drawer-base', drawer).before(nav);
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', 'Close navigation');
    drawer.showModal();
    drawer.scrollTop = 0;
    $('a', nav).focus({ preventScroll: true });
  });
  closeMenu.addEventListener('click', () => hideMenu());
  drawer.addEventListener('cancel', event => {
    event.preventDefault();
    hideMenu();
  });
  drawer.addEventListener('close', returnNavigation);
  drawer.addEventListener('click', event => {
    if (event.target.closest('a')) hideMenu(true);
  });
  menuOrder.addEventListener('click', () => {
    hideMenu(true);
    $('.masthead .buy').click();
  });
  compact.addEventListener('change', () => hideMenu(true));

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

  // One reveal per picture as it comes into view. Keep off-screen images
  // visible by default for printing, reduced motion and browsers without JS.
  function revealImage(image) {
    if (reducedMotion.matches || !image.getClientRects().length) return;
    if (!image.complete) {
      image.addEventListener('load', () => revealImage(image), { once: true });
      return;
    }
    play(image, [
      { clipPath: 'inset(0 100% 0 0)', opacity: .4 },
      { clipPath: 'inset(0 0% 0 0)', opacity: image.matches('.skyline') ? .9 : 1 }
    ], 1050);
  }

  let pictures;
  function watchPictures(parent) {
    if (pictures) all('img', parent).forEach(image => pictures.observe(image));
  }

  if ('IntersectionObserver' in window) {
    pictures = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        pictures.unobserve(target);
        revealImage(target);
      }
    });
    watchPictures(document);
    // Hidden gallery slides, menus and pop-ups get a fresh reveal on reuse.
    all('dialog').forEach(dialog => dialog.addEventListener('close', () => watchPictures(dialog)));

    const watched = [
      '.hero-text > *', '.book-stage', '.quotation .wrap', '.copy', '.author-photo',
      '.gallery', '.numbers > div', '.history > .eyebrow', '.history > h2', '.timeline li',
      '.press-feature', '.section-head', '.post', '.contents > details', '.work .wrap > *:not(.work-items)', '.local-story > :not(.work-items)',
      '.work-items > div', '.archives .clipping', '.blog-title', '.story:not([hidden]) > :not(.prose)',
      '#contact-form', '.footer-invite > div', '.footer-links > *', '.copyright'
    ];
    const onView = new IntersectionObserver(entries => {
      // Only stagger neighbors that enter together. Long text stays still while reading.
      const siblings = new Map();
      entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
        if (!isIntersecting) return;
        onView.unobserve(target);
        if (boundingClientRect.bottom < 0 || target.closest(':target:not(body)')) return;
        const group = target.parentElement;
        if (group.matches('.quotation')) group.classList.add('photo-visible');
        const index = siblings.get(group) || 0;
        siblings.set(group, index + 1);
        const delay = Math.min(index, 3) * 68;
        if (target.matches('.book-stage, .author-photo, .press-feature, .gallery')) {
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

      watchPictures(slides[current]);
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
    watchPictures($('.post-grid'));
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
