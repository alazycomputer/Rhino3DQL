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
const poster = stage.querySelector('.poster');
const openDemo = document.querySelector('#open-demo');
const models = [...document.querySelectorAll('.model-picker a')];
let currentModel, activeFrame;

function selectModel() {
  const key = new URLSearchParams(location.search).get('model');
  const choice = models.find(item => item.dataset.model === key) || models[0];
  if (choice === currentModel) return;
  // Discard the old browsing context, including its WebGL resources and
  // any in-progress model transfer, before creating a new preview.
  activeFrame?.remove();
  activeFrame = null;
  currentModel = choice;
  for (const item of models) {
    if (item === choice) item.setAttribute('aria-current','true');
    else item.removeAttribute('aria-current');
  }
  const model = choice.dataset.model;
  document.querySelector('#model-credit').hidden = model !== 'victoria';
  document.querySelector('#model-tip').innerHTML = model === 'victoria'
    ? 'In <strong>Named views</strong>, choose <strong>Victoria Memorial Hall</strong> to move from the estate to the building.'
    : 'Double-click a viewport title for four views. Try <strong>Analyze</strong> to measure a roof or <strong>Clip</strong> to look inside.';
  openDemo.href = 'preview/index.html?v=1.0.0&model=' + model;
  poster.hidden = false;
  poster.classList.toggle('memorial', model === 'victoria');
  launch.disabled = false;
  launch.querySelector('span').textContent = 'Launch live preview';
  statusText.textContent = choice.querySelector('strong').textContent + ' · ' + choice.querySelector('small').textContent;
}

function loadDemo() {
  if (activeFrame) return;
  const focus = document.activeElement === launch;
  launch.disabled = true;
  launch.querySelector('span').textContent = 'Loading preview…';
  const preview = document.createElement('iframe');
  activeFrame = preview;
  preview.title = 'Rhino3DQL — ' + currentModel.querySelector('strong').textContent + ' interactive preview';
  preview.allowFullscreen = true;
  preview.src = openDemo.href;
  preview.inert = true;
  preview.addEventListener('load', () => {
    if (preview !== activeFrame) return;
    if (!preview.contentDocument?.getElementById('viewport')) {
      preview.remove();
      activeFrame = null;
      launch.disabled = false;
      launch.querySelector('span').textContent = 'Try again';
      statusText.textContent = 'The preview could not load. Check your connection and try again.';
      return;
    }
    preview.inert = false;
    poster.hidden = true;
    if (focus && document.activeElement === document.body) preview.focus({ preventScroll: true });
  }, { once: true });
  stage.append(preview);
}
launch.addEventListener('click', loadDemo);
document.querySelectorAll('a[href="#demo"]').forEach(link => link.addEventListener('click', loadDemo));
function openDemoLink() {
  selectModel();
  if (location.hash === '#demo') loadDemo();
}
models.forEach(choice => choice.addEventListener('click', event => {
  if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
  event.preventDefault();
  if (currentModel !== choice || location.hash !== '#demo') history.pushState(null,'',choice.href);
  openDemoLink();
}));
window.addEventListener('popstate', openDemoLink);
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

const screenButton = document.querySelector('.screen');
const modeExample = document.querySelector('#mode-example');
const smallTour = matchMedia('(max-width: 820px)');

function showPreview(item) {
  const mode = item.querySelector('#mode-example');
  const shot = mode ? mode.value : item.dataset.shot;
  preview.src = 'media/v1-' + shot + '.png';
  preview.alt = mode ? 'Japanese Village in ' + mode.selectedOptions[0].text + ' mode' : item.dataset.alt;
  screenButton.setAttribute('aria-label', 'Enlarge ' + preview.alt);
}

function positionPreview() {
  const active = document.querySelector('.topics details[open]');
  if (smallTour.matches && active) active.querySelector('summary').after(screenButton);
  else document.querySelector('.showcase').prepend(screenButton);
}

topics.forEach(topic => {
  const choices = topic.querySelectorAll('.choices button');
  topic.addEventListener('toggle', () => {
    if (!topic.open) return;
    for (const other of topics) {
      if (other !== topic) other.open = false;
    }
    positionPreview();
    showPreview(topic.querySelector('[aria-pressed="true"]') || topic);
  });
  choices.forEach(choice => {
    choice.addEventListener('click', () => {
      choices.forEach(button => button.setAttribute('aria-pressed', button === choice));
      showPreview(choice);
    });
  });
});

modeExample.addEventListener('change', () => showPreview(modeExample.closest('details')));
document.querySelectorAll('.mode-picker button').forEach(button => {
  button.addEventListener('click', () => {
    const count = modeExample.length;
    modeExample.selectedIndex = (modeExample.selectedIndex + Number(button.dataset.step) + count) % count;
    showPreview(modeExample.closest('details'));
  });
});
smallTour.addEventListener('change', positionPreview);
positionPreview();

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
