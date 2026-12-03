const dialog = document.querySelector('#enquiry');
const form = document.querySelector('#enquiry-form');
const date = form.elements.date;

const todayInSriLanka = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Colombo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
});

document.querySelectorAll('[data-enquire]').forEach(button => {
  button.addEventListener('click', () => {
    form.elements.platter.value = button.dataset.enquire || 'Help me choose';
    date.min = todayInSriLanka.format(new Date());
    dialog.showModal();
  });
});

dialog.querySelector('.close').addEventListener('click', () => dialog.close());

form.addEventListener('submit', event => {
  event.preventDefault();

  const details = new FormData(form);
  const area = details.get('area').trim();

  if (!area) {
    form.elements.area.setCustomValidity('Enter your delivery area.');
    form.elements.area.reportValidity();
    return;
  }

  const eventDate = new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'long',
    timeZone: 'UTC'
  }).format(new Date(details.get('date')));

  const message = [
    'Hi Grazeful Platters! Could you share your pricing and availability?',
    '',
    'Platter: ' + details.get('platter'),
    'Event date: ' + eventDate,
    'Guest count: ' + details.get('guests'),
    'Delivery area: ' + area
  ].join('\n');

  window.open(
    'https://wa.me/94773685922?text=' + encodeURIComponent(message),
    '_blank',
    'noopener,noreferrer'
  );
});

form.elements.area.addEventListener('input', () => {
  form.elements.area.setCustomValidity('');
});

const film = document.querySelector('#platter-film');
const filmToggle = document.querySelector('.film-toggle');
const filmChoices = [...document.querySelectorAll('[data-film]')];
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let playOnSelection = !motionPreference.matches;

function playFilm() {
  const source = film.querySelector('source');

  if (!source.hasAttribute('src')) {
    source.src = source.dataset.src;
    film.load();
  }

  film.play().catch(() => {
    filmToggle.textContent = 'Play video';
  });
}

filmToggle.hidden = false;

filmToggle.addEventListener('click', () => {
  playOnSelection = film.paused;

  if (playOnSelection) {
    playFilm();
  } else {
    film.pause();
  }
});

film.addEventListener('playing', () => {
  filmToggle.textContent = 'Pause video';
});

film.addEventListener('pause', () => {
  filmToggle.textContent = 'Play video';
});

motionPreference.addEventListener('change', event => {
  playOnSelection = !event.matches;
  if (event.matches) film.pause();
});

if (playOnSelection) playFilm();

filmChoices.forEach(choice => {
  choice.addEventListener('click', () => {
    if (choice.getAttribute('aria-pressed') === 'true') return;

    filmChoices.forEach(option => {
      option.setAttribute('aria-pressed', String(option === choice));
    });

    film.pause();

    const source = film.querySelector('source');
    source.removeAttribute('src');
    source.dataset.src = choice.dataset.film;
    film.poster = choice.dataset.poster;

    const label = choice.getAttribute('aria-label') || choice.textContent.trim();
    film.setAttribute('aria-label', 'Grazeful platter video: ' + label);

    film.load();
    if (playOnSelection) playFilm();
  });
});

const copyrightYear = document.querySelector('#copyright-year');

if (copyrightYear) {
  copyrightYear.textContent = new Date().getFullYear();
}

// December snowfall, using Sri Lanka time.
const isDecember = new Intl.DateTimeFormat('en', {
  month: 'numeric',
  timeZone: 'Asia/Colombo'
}).format(new Date()) === '12';

const hero = document.querySelector('.hero');

if (isDecember && hero && !motionPreference.matches) {
  const snow = document.createElement('div');
  snow.className = 'hero-snow';
  snow.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < 20; i++) {
    const flake = document.createElement('span');
    flake.textContent = '\u2744\uFE0E';
    flake.style.setProperty('--x', `${Math.random() * 100}%`);
    flake.style.setProperty('--size', `${9 + Math.random() * 7}px`);
    flake.style.setProperty('--duration', `${8 + Math.random() * 7}s`);
    flake.style.setProperty('--delay', `${-Math.random() * 15}s`);
    snow.append(flake);
  }

  hero.append(snow);
}