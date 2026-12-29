/* =========================================
   LANGUAGE SWITCHER (ID / EN) — ringkas
   ========================================= */
let currentLang = 'id';
let TRANSLATIONS = {};

async function initLanguage() {
  try {
    const res = await fetch('lang.json');
    TRANSLATIONS = await res.json();
  } catch (e) {
    console.warn('Gagal load lang.json:', e);
    return;
  }

  let saved = 'id';
  try { saved = localStorage.getItem('preferredLang') || 'id'; } catch (e) {}
  applyLanguage(saved);

  const langBtn = document.getElementById('langSwitchBtn');
  const drawerLangBtn = document.getElementById('drawerLangSwitchBtn');
  if (langBtn) langBtn.addEventListener('click', toggleLanguage);
  if (drawerLangBtn) drawerLangBtn.addEventListener('click', toggleLanguage);
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = TRANSLATIONS[lang] || {};
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  const label = lang === 'id' ? 'EN' : 'ID';
  const b1 = document.getElementById('langSwitchBtn');
  const b2 = document.getElementById('drawerLangSwitchBtn');
  if (b1) b1.textContent = label;
  if (b2) b2.textContent = label;
  try { localStorage.setItem('preferredLang', lang); } catch (e) {}
  document.documentElement.lang = lang;
}

function toggleLanguage() {
  applyLanguage(currentLang === 'id' ? 'en' : 'id');
}
