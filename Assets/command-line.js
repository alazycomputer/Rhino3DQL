// SPDX-License-Identifier: GPL-3.0-or-later
import { locale } from './language.js';

// Only the registered callbacks can run. An optional Rhino-style leading
// underscore and spaces within names do not affect command matching.
const normalize = text => text.trim().replace(/^_/, '').replace(/\s+/g, '').toLowerCase();

/** Wire one prompt to [{ name, label, aliases?, run }]. Returns log(message). */
export function wireCommandLine({ commands, input, list, history }) {
  const chinese = locale === 'zh-CN';
  const entries = commands.map(command => ({
    command,
    keys: [command.name, ...(command.aliases || []), command.label].filter(Boolean).map(normalize)
  }));
  let matches = [], active = -1, previous;
  const log = message => { history.textContent = message; };

  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-controls', list.id);
  input.autocomplete = 'off';
  input.spellcheck = false;
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', chinese ? '可用命令' : 'Available commands');
  history.setAttribute('aria-live', 'polite');

  function dismiss() {
    active = -1;
    matches = [];
    list.hidden = true;
    list.replaceChildren();
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  }

  function highlight(index) {
    active = (index + matches.length) % matches.length;
    for (const button of list.children) {
      const selected = button === list.children[active];
      button.classList.toggle('active', selected);
      button.setAttribute('aria-selected', selected);
    }
    const selected = list.children[active];
    input.setAttribute('aria-activedescendant', selected.id);
    selected.scrollIntoView({ block: 'nearest' });
  }

  function execute(command) {
    dismiss();
    input.value = '';
    previous = command;
    log(command.label && command.name.toLowerCase()!==command.label.toLowerCase() ? command.name + ' · ' + command.label : command.name);
    command.run();
  }

  function suggest(showAll = false) {
    dismiss();
    const query = normalize(input.value);
    if (!query && !showAll) return;
    const exact = [], prefix = [];
    for (const { command, keys } of entries) {
      if (keys.includes(query)) exact.push(command);
      else if (keys.some(key => key.startsWith(query))) prefix.push(command);
    }
    matches = exact.concat(prefix);
    if (!matches.length) return;
    matches.forEach((command, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.tabIndex = -1;
      button.id = list.id + '-' + index;
      button.dataset.command = command.name;
      button.setAttribute('role', 'option');
      const name = document.createElement('span'), label = document.createElement('small');
      name.textContent = command.name;
      label.textContent = command.label || '';
      button.append(name, label);
      button.addEventListener('click', () => execute(command));
      list.append(button);
    });
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    highlight(0);
  }

  dismiss();
  // Keep the text cursor in the input until the option's click has fired.
  list.addEventListener('mousedown', event => event.preventDefault());
  document.addEventListener('pointerdown', event => {
    if (document.activeElement === input && event.target !== input && !list.contains(event.target)) input.blur();
  });
  input.addEventListener('blur', dismiss);
  input.addEventListener('focus', () => suggest());
  input.addEventListener('input', () => suggest());
  input.addEventListener('keydown', event => {
    if (event.isComposing || event.keyCode === 229 || event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key;
    if (key === 'Tab' && (event.shiftKey || active < 0 || input.value === matches[active].name)) return;
    if (!['ArrowDown', 'ArrowUp', 'Enter', 'Escape', 'Tab'].includes(key)) return;
    event.preventDefault();
    event.stopPropagation();
    if (key === 'Escape') {
      input.value = '';
      input.blur();
    } else if (key === 'Enter') {
      if (active >= 0) execute(matches[active]);
      else if (input.value.trim()) {
        log((chinese ? '未知命令：' : 'Unknown command: ') + input.value.trim());
        input.select();
      }
    } else if (key === 'Tab') {
      input.value = matches[active].name;
      suggest();
    } else if (key === 'ArrowUp' && !input.value && previous && list.hidden) {
      input.value = previous.name;
      suggest();
    } else if (list.hidden) {
      suggest(true);
    } else {
      highlight(active + (key === 'ArrowDown' ? 1 : -1));
    }
  });
  return log;
}
