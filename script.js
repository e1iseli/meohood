const CONTACT_EMAIL = 'im0meohood@gmail.com';
const INSTAGRAM_URL = 'https://instagram.com/im_meohood';
const SPOTIFY_URL = 'https://open.spotify.com/show/033D9mHa9Zhzw6hacmKgz0?si=eIx8DIzQSFmNM9t2KImbFQ';
const icons = {
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.7" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 3.2a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.5 8.8h3.4v11.6H3.5V8.8Zm5.4 0h3.3v1.6c.6-1.1 1.8-1.9 3.6-1.9 3.1 0 4.7 1.9 4.7 5.4v6.5h-3.4v-5.8c0-1.8-.4-2.9-2.1-2.9-1.8 0-2.7 1.2-2.7 2.9v5.8H8.9V8.8Z"/></svg>',
  spotify: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.5a.75.75 0 0 1-1.03.25c-2.82-1.73-6.35-2.12-10.5-1.17a.75.75 0 0 1-.33-1.46c4.54-1.04 8.45-.59 11.61 1.35.35.21.46.67.25 1.03Zm1.3-2.9a.94.94 0 0 1-1.29.31c-3.22-1.98-8.14-2.55-11.95-1.4a.94.94 0 0 1-.54-1.8c4.36-1.32 9.81-.68 13.47 1.57.45.27.59.87.31 1.32Zm.11-3.02c-3.86-2.3-10.22-2.51-13.91-1.39a1.12 1.12 0 0 1-.65-2.14c4.24-1.29 11.27-1.04 15.7 1.59a1.12 1.12 0 1 1-1.14 1.94Z"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20.5 15.6A8.7 8.7 0 0 1 8.4 3.5 8.7 8.7 0 1 0 20.5 15.6Z"/></svg>',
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
  utilities.innerHTML = '<button class="language-toggle" type="button" aria-label="Switch to Chinese">EN <span>/</span> 中文</button><button class="theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false"></button>';
  header.insertBefore(right, menu);
  right.append(menu, utilities);
}

const footer = document.querySelector('.footer-inner');
if (footer) {
  const social = (href, name, icon) => '<a class="social-icon" href="' + href + '" target="_blank" rel="noopener noreferrer" aria-label="' + name + '" title="' + name + '">' + icon + '</a>';
  const pending = (name, icon) => '<span class="social-icon is-pending" role="img" aria-label="' + name + ' link coming soon" title="' + name + ' coming soon">' + icon + '</span>';
  footer.innerHTML = '<small class="footer-rights">© <span data-year></span> MEOHOOD. All rights reserved.</small><div class="social-links" aria-label="Social links">' + pending('LinkedIn', icons.linkedin) + social(INSTAGRAM_URL, 'Instagram', icons.instagram) + social(SPOTIFY_URL, 'Spotify', icons.spotify) + (CONTACT_EMAIL ? '<a class="social-icon" href="mailto:' + CONTACT_EMAIL + '" aria-label="Email MEOHOOD" title="Email">' + icons.email + '</a>' : pending('Email', icons.email)) + '</div><a class="footer-home" href="index.html" aria-label="MEOHOOD home"><img src="assets/logo-2.svg" alt="MEOHOOD" /></a>';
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
  if (button) { button.innerHTML = language === 'zh' ? '中文 <span>/</span> EN' : 'EN <span>/</span> 中文'; button.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换到中文'); }
  const rights = document.querySelector('.footer-rights');
  if (rights) rights.textContent = '© ' + new Date().getFullYear() + ' MEOHOOD. ' + (language === 'zh' ? '保留所有权利。' : 'All rights reserved.');
  document.title = language === 'zh' ? originalTitle.replace('About us', '关于我们').replace('Contact us', '联系我们').replace('Good things happen together', '好事因相聚而发生') : originalTitle;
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
