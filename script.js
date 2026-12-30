const CONTACT_EMAIL = 'im0meohood@gmail.com';
const INSTAGRAM_URL = 'https://instagram.com/im_meohood';
const SPOTIFY_URL = 'https://open.spotify.com/show/033D9mHa9Zhzw6hacmKgz0?si=eIx8DIzQSFmNM9t2KImbFQ';
const icons = {
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.7" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 3.2a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.5 8.8h3.4v11.6H3.5V8.8Zm5.4 0h3.3v1.6c.6-1.1 1.8-1.9 3.6-1.9 3.1 0 4.7 1.9 4.7 5.4v6.5h-3.4v-5.8c0-1.8-.4-2.9-2.1-2.9-1.8 0-2.7 1.2-2.7 2.9v5.8H8.9V8.8Z"/></svg>',
  spotify: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M6.5 9.2c3.8-1.1 7.8-.7 11.1 1.1M7.2 12.3c3.2-.9 6.6-.5 9.5 1M7.9 15.3c2.5-.7 5.2-.4 7.4.8"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M3 12h18"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2.6a1 1 0 0 1 .68 1.63A7 7 0 0 0 20 15.56a1 1 0 0 1 1.02 1.4A9.83 9.83 0 1 1 13 2.6Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>'
};

const header = document.querySelector('.header-inner');
const menu = document.querySelector('.main-nav');
const menuButton = document.querySelector('.menu-toggle');
if (header && menu) {
  const right = document.createElement('div');
  right.className = 'header-right';
  const utilities = document.createElement('div');
  utilities.className = 'header-utilities';
  utilities.innerHTML = '<button class="language-toggle" type="button" aria-label="Switch to Chinese">' + icons.globe + '</button><button class="theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false"></button>';
  header.insertBefore(right, menu);
  right.append(menu, utilities);
}

const footer = document.querySelector('.footer-inner');
if (footer) {
  const social = (href, name, icon) => '<a class="social-icon" href="' + href + '" target="_blank" rel="noopener noreferrer" aria-label="' + name + '" title="' + name + '">' + icon + '</a>';
  const pending = (name, icon) => '<span class="social-icon is-pending" role="img" aria-label="' + name + ' link coming soon" title="' + name + ' coming soon">' + icon + '</span>';
  footer.innerHTML = '<small class="footer-rights">© <span data-year></span> MEOHOOD. All rights reserved.</small><div class="social-links" aria-label="Social links">' + social('https://www.linkedin.com/company/meohood/posts/?viewAsMember=true', 'LinkedIn', icons.linkedin) + social(INSTAGRAM_URL, 'Instagram', icons.instagram) + social(SPOTIFY_URL, 'Spotify', icons.spotify) + (CONTACT_EMAIL ? '<a class="social-icon" href="mailto:' + CONTACT_EMAIL + '" aria-label="Email MEOHOOD" title="Email">' + icons.email + '</a>' : pending('Email', icons.email)) + '</div><a class="footer-home" href="index.html" aria-label="MEOHOOD home"><img src="assets/logo-2.svg" alt="MEOHOOD" /></a>';
}

menuButton?.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});
document.querySelectorAll('[data-year]').forEach(item => { item.textContent = new Date().getFullYear(); });

const originals = new Map();
const translations = window.meohoodTranslations || [];
translations.forEach(([selector]) => document.querySelectorAll(selector).forEach(element => originals.set(element, element.innerHTML)));
const placeholders = [['#contact-name', '怎么称呼你？'], ['#contact-email', 'you@example.com'], ['#contact-message', '告诉我们你的想法……']];
const originalPlaceholders = new Map(placeholders.map(([selector]) => [selector, document.querySelector(selector)?.placeholder]));
function readPreference(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } }
function savePreference(key, value) { try { localStorage.setItem(key, value); } catch {} }
let language = readPreference('meohood-language', 'en');
let theme = readPreference('meohood-theme', 'light');
const originalTitle = document.title;
function applyLanguage() {
  document.documentElement.lang = language === 'zh' ? 'zh-Hans' : 'en';
  translations.forEach(([selector, chinese]) => document.querySelectorAll(selector).forEach(element => { element.innerHTML = language === 'zh' ? chinese : originals.get(element); }));
  placeholders.forEach(([selector, chinese]) => { const element = document.querySelector(selector); if (element) element.placeholder = language === 'zh' ? chinese : originalPlaceholders.get(selector); });
  const button = document.querySelector('.language-toggle');
  if (button) {
    button.title = language === 'zh' ? 'Switch to English' : '切换到中文';
    button.setAttribute('aria-label', button.title);
  }
  document.querySelectorAll('.event-row time').forEach(time => {
    time.textContent = new Date(time.dateTime).toLocaleDateString(language === 'zh' ? 'zh-CN' : 'en-GB', {
      year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC'
    });
  });
  const rights = document.querySelector('.footer-rights');
  if (rights) rights.textContent = '© ' + new Date().getFullYear() + ' MEOHOOD. ' + (language === 'zh' ? '保留所有权利。' : 'All rights reserved.');
  document.title = language === 'zh' ? originalTitle.replace('Events', '活动').replace('About', '关于我们').replace('Contact', '联系我们').replace('Where creativity meets connection', '创意相遇，连接发生') : originalTitle;
}
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  const button = document.querySelector('.theme-toggle');
  if (button) { button.innerHTML = theme === 'light' ? icons.moon : icons.sun; button.setAttribute('aria-label', theme === 'light' ? (language === 'zh' ? '切换到深色模式' : 'Switch to dark mode') : (language === 'zh' ? '切换到浅色模式' : 'Switch to light mode')); button.setAttribute('aria-pressed', String(theme === 'dark')); }
}
document.querySelector('.language-toggle')?.addEventListener('click', () => { language = language === 'en' ? 'zh' : 'en'; savePreference('meohood-language', language); applyLanguage(); applyTheme(); });
document.querySelector('.theme-toggle')?.addEventListener('click', () => { theme = theme === 'light' ? 'dark' : 'light'; savePreference('meohood-theme', theme); applyTheme(); });
applyLanguage();
applyTheme();

const statNumbers = [...document.querySelectorAll('.stat strong')];
if (statNumbers.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const counter = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      counter.unobserve(entry.target);
      const number = entry.target.firstChild;
      const finalText = entry.target.dataset.count;
      const end = Number(finalText);
      const start = performance.now();
      const duration = 1350;
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        number.textContent = String(Math.round(end * eased)).padStart(finalText.length, '0');
        if (progress < 1) requestAnimationFrame(tick);
        else number.textContent = finalText;
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(number => {
    number.dataset.count = number.firstChild.textContent.trim();
    number.firstChild.textContent = '0'.repeat(number.dataset.count.length);
    counter.observe(number);
  });
}

const interestSelect = document.querySelector('#contact-interest');
if (interestSelect) {
  const interestFromUrl = new URLSearchParams(window.location.search).get('interest');
  const interestMap = { business: 'Business collaboration', organization: 'Organization partnership' };
  if (interestMap[interestFromUrl]) interestSelect.value = interestMap[interestFromUrl];
  document.querySelectorAll('[data-interest]').forEach(link => { link.addEventListener('click', () => { interestSelect.value = link.dataset.interest; }); });
}
const form = document.querySelector('#contact-form');
form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = 'MEOHOOD: ' + data.get('interest');
  const body = 'Hi MEOHOOD,\n\n' + data.get('message') + '\n\nName: ' + data.get('name') + '\nEmail: ' + data.get('email') + '\nInterest: ' + data.get('interest');
  window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  document.querySelector('#form-note').textContent = CONTACT_EMAIL ? (language === 'zh' ? '邮件应用已打开，请检查内容后发送。' : 'Your email app should open. Review your message, then send it.') : (language === 'zh' ? '邮件应用已打开，请填写 MEOHOOD 收件邮箱后发送。' : 'Your email app should open. Add the MEOHOOD contact address, then send your message.');
});

const upcoming = document.querySelector('#next-list');
if (upcoming) {
  const past = document.querySelector('#past-list');
  const rows = [...document.querySelectorAll('.event-row')];
  const now = Date.now();
  rows.sort((a, b) => Date.parse(a.dataset.end) - Date.parse(b.dataset.end));
  for (const row of rows) {
    if (Date.parse(row.dataset.end) <= now) past.prepend(row);
    else upcoming.append(row);
  }
  document.querySelector('.empty-events').hidden = upcoming.childElementCount > 0;
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const appear = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add('arrive');
      appear.unobserve(target);
    }
  });
  document.querySelectorAll('.section-heading, .serve-card, .role-card, .event-row, .value-grid article, .closing-inner').forEach(item => appear.observe(item));
}
