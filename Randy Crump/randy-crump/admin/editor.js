(() => {
  'use strict';
  let next = 0;
  function sync(field) {
    const box = field.querySelector('.rc-visual');
    const copy = box.cloneNode(true);
    for (const tag of copy.querySelectorAll('i,b')) {
      const semantic = document.createElement(tag.tagName === 'I' ? 'em' : 'strong');
      semantic.append(...tag.childNodes);
      tag.replaceWith(semantic);
    }
    for (const link of copy.querySelectorAll('a')) {
      const target = link.getAttribute('href');
      if (target !== '#excerpt' && target !== '#order') continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.dialog = target.slice(1);
      button.textContent = link.textContent;
      link.replaceWith(button);
    }
    for (const div of copy.querySelectorAll('div')) {
      if (field.classList.contains('rc-rich')) {
        const p = document.createElement('p');
        p.append(...div.childNodes);
        div.replaceWith(p);
      } else {
        div.replaceWith(document.createElement('br'), ...div.childNodes);
      }
    }
    const input = field.querySelector('textarea');
    input.value = copy.innerHTML;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function enableFormatting(input) {
    const field = input.parentElement;
    if (field.querySelector('.rc-visual')) return;
    const bar = document.createElement('div');
    bar.className = 'rc-format';
    const box = document.createElement('div');
    box.contentEditable = 'true';
    box.className = 'rc-visual';
    box.setAttribute('role', 'textbox');
    box.setAttribute('aria-multiline', 'true');
    box.setAttribute('aria-label', field.querySelector('label').textContent);
    box.innerHTML = input.value;
    for (const button of box.querySelectorAll('button[data-dialog]')) {
      const link = document.createElement('a');
      link.setAttribute('href', '#' + button.dataset.dialog);
      link.textContent = button.textContent;
      button.replaceWith(link);
    }
    const commands = { 'Bold': 'bold', 'Accent': 'italic', 'Link': 'createLink', 'Unlink': 'unlink', 'Line break': 'insertLineBreak' };
    for (const [name, command] of Object.entries(commands)) {
      const control = document.createElement('button');
      control.type = 'button';
      control.textContent = name;
      control.addEventListener('mousedown', e => e.preventDefault());
      control.addEventListener('click', () => {
        box.focus();
        let value = null;
        if (command === 'createLink') {
          const selected = getSelection();
          if (!selected || selected.isCollapsed) {
            window.alert('Select the words to link first.');
            return;
          }
          const link = selected.anchorNode.parentElement.closest('a');
          value = window.prompt('Paste a URL, use @book or @contact, or open a pop-up with #order or #excerpt.', link?.getAttribute('href') || '');
          if (!value || !/^(?:https?:\/\/|mailto:|tel:|#|@|\/)/i.test(value)) return;
        }
        document.execCommand(command, false, value);
        sync(field);
      });
      bar.append(control);
    }
    input.hidden = true;
    input.after(bar, box);
    field.querySelector('label').addEventListener('click', e => { e.preventDefault(); box.focus(); });
    box.addEventListener('input', () => sync(field));
    box.addEventListener('paste', e => {
      e.preventDefault();
      document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
    });
    box.addEventListener('drop', e => e.preventDefault());
    box.addEventListener('keydown', e => {
      if (e.key === 'Enter' && field.classList.contains('rc-inline')) {
        e.preventDefault();
        document.execCommand('insertLineBreak');
      }
    });
  }
  function init(root) {
    for (const input of root.querySelectorAll('.rc-inline textarea,.rc-rich textarea')) enableFormatting(input);
  }

  document.querySelectorAll('.rc-fields').forEach(fields => {
    init(fields);
    fields.addEventListener('input', e => {
      if (e.target.type === 'range') e.target.nextElementSibling.value = e.target.value + '%';
    });
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.matches('.rc-fields details')) target.open = true;
    else fields.querySelector('details').open = true;
    fields.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.classList.contains('rc-choose')) {
        const field = btn.closest('.rc-photo');
        const picker = wp.media({ title: 'Choose an image', library: { type: 'image' }, multiple: false, button: { text: 'Use image' } });
        picker.on('select', () => {
          const img = picker.state().get('selection').first().toJSON();
          const input = field.querySelector('input');
          input.value = img.id;
          input.dispatchEvent(new Event('change', { bubbles: true }));
          field.querySelector('img').src = img.url;
          field.querySelector('img').hidden = false;
          const alt = field.closest('.rc-input').nextElementSibling;
          if (img.alt && alt?.matches('.rc-line') && /description/i.test(alt.querySelector('label').textContent)) {
            alt.querySelector('input').value = img.alt;
          }
        });
        picker.open();
      }
      if (btn.classList.contains('rc-add')) {
        const list = btn.closest('.rc-list');
        const frag = list.querySelector('template').content.cloneNode(true);
        const key = 'added' + next++;
        for (const field of frag.querySelectorAll('[name]')) {
          field.name = field.name.replace('NEWROW', key);
          field.id += '-' + key;
          field.closest('.rc-input').querySelector('label').htmlFor = field.id;
        }
        list.querySelector('.rc-rows').append(frag);
        const added = list.querySelector('.rc-row:last-child');
        init(added);
        added.scrollIntoView({ block: 'center' });
      }
      const row = btn.closest('.rc-row');
      if (!row) return;
      switch (btn.dataset.row) {
        case 'delete':
          if (window.confirm('Remove this item? Save changes to apply.')) row.remove();
          break;
        case 'up': row.previousElementSibling?.before(row); break;
        case 'down': row.nextElementSibling?.after(row); break;
      }
    });
  });
})();
