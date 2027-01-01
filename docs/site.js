const comparison = document.querySelector('.comparison');
const slider = document.querySelector('#split');
const pen = comparison.querySelector('.pen');
const rendered = comparison.querySelector('.render');

function compareModes() {
  const percent = slider.valueAsNumber;
  comparison.style.setProperty('--split', percent + '%');
  slider.setAttribute('aria-valuetext', percent + '% Pen, ' + (100 - percent) + '% Rendered');
  const divider = comparison.clientWidth * percent / 100;
  pen.style.visibility = divider < pen.offsetLeft + pen.offsetWidth + 8 ? 'hidden' : 'visible';
  rendered.style.visibility = divider > rendered.offsetLeft - 8 ? 'hidden' : 'visible';
}
slider.addEventListener('input', compareModes);
new ResizeObserver(compareModes).observe(comparison);

const menu = document.querySelector('.menu');
const navigation = document.querySelector('nav');
const sectionLinks = navigation.querySelectorAll('a[href^="#"]');
const sections = [...sectionLinks].map(link => document.querySelector(link.hash));
const header = document.querySelector('header');

function highlightSection() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atBottom ? sections.at(-1) :
    sections.findLast(section => section.getBoundingClientRect().top <= header.offsetHeight + 60);
  sectionLinks.forEach(link => {
    if (link.hash === '#' + active?.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();

const launch = document.querySelector('#launch-demo');
const statusText = document.querySelector('#demo-status');
const stage = document.querySelector('#village-stage');
function loadVillage() {
  if (launch.disabled) return;
  const focus = document.activeElement === launch;
  launch.disabled = true;
  launch.querySelector('span').textContent = 'Loading village…';
  const preview = document.createElement('iframe');
  preview.title = 'Rhino3DQL v0.3.1 Beta — Japanese Village interactive preview';
  preview.allowFullscreen = true;
  preview.src = 'preview/index.html?v=0.3.1';
  preview.inert = true;
  preview.addEventListener('load', () => {
    if (!preview.contentDocument?.getElementById('viewport')) {
      preview.remove();
      launch.disabled = false;
      launch.querySelector('span').textContent = 'Try again';
      statusText.textContent = 'The preview could not load. Check your connection and try again.';
      return;
    }
    preview.inert = false;
    stage.querySelector('.poster').remove();
    if (focus && document.activeElement === document.body) preview.focus({ preventScroll: true });
  }, { once: true });
  stage.append(preview);
}
launch.addEventListener('click', loadVillage);
document.querySelectorAll('a[href="#demo"]').forEach(link => link.addEventListener('click', loadVillage));
function openDemoLink() {
  if (location.hash === '#demo') loadVillage();
}
window.addEventListener('hashchange', openDemoLink);
openDemoLink();

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

const preview = document.querySelector('#preview');
const topics = document.querySelectorAll('.topics details');

function showPreview(item) {
  preview.src = item.dataset.export || 'screenshots/' + item.dataset.shot + '.png';
  preview.alt = item.dataset.alt;
}

topics.forEach(topic => {
  const choices = topic.querySelectorAll('button');
  topic.addEventListener('toggle', () => {
    if (!topic.open) return;
    for (const other of topics) {
      if (other !== topic) other.open = false;
    }
    showPreview(topic.querySelector('[aria-pressed="true"]') || topic);
  });
  choices.forEach(choice => {
    choice.addEventListener('click', () => {
      choices.forEach(button => button.setAttribute('aria-pressed', button === choice));
      showPreview(choice);
    });
  });
});

const enlarged = document.querySelector('dialog');
const fullImage = enlarged.querySelector('img');
document.querySelector('.screen').addEventListener('click', () => {
  fullImage.src = preview.src;
  fullImage.alt = preview.alt;
  enlarged.showModal();
});
enlarged.addEventListener('click', event => {
  if (event.target !== fullImage) enlarged.close();
});
