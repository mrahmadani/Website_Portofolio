/* =========================================
   STATE & CONFIG
   ========================================= */
let currentCVType = 'nonats';

const CV_PATHS = {
  nonats: {
    pdf: 'cv/CV-Muhammad_Rahmadani-Non_ATS.pdf',
    filename: 'CV Muhammad Rahmadani Non ATS.pdf'
  },
  ats: {
    pdf: 'cv/CV-Muhammad_Rahmadani-ATS.pdf',
    filename: 'CV Muhammad Rahmadani ATS.pdf'
  }
};

/* =========================================
   NAVBAR & DRAWER
   ========================================= */
const hamburgerBtn = document.getElementById('hamburgerBtn');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const drawerMenu = document.getElementById('drawerMenu');
const drawerOverlay = document.getElementById('drawerOverlay');

function openDrawer() {
  drawerMenu.classList.add('active');
  drawerOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  drawerMenu.classList.remove('active');
  drawerOverlay.classList.remove('active');
  document.body.style.overflow = '';
}
if (hamburgerBtn) hamburgerBtn.addEventListener('click', openDrawer);
if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

// Tutup drawer saat klik nav item
document.querySelectorAll('.drawer-nav-item').forEach(item => {
  item.addEventListener('click', closeDrawer);
});

/* =========================================
   REVEAL ON SCROLL
   ========================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* =========================================
   CV PREVIEW MODAL (IFRAME PDF)
   ========================================= */
function openCVPreview() {
  const modal = document.getElementById('cvModal');
  const box = document.getElementById('cvBox');
  modal.classList.remove('hidden');
  requestAnimationFrame(() => {
    modal.classList.add('opacity-100');
    box.classList.remove('scale-95');
    box.classList.add('scale-100');
  });
  document.body.style.overflow = 'hidden';
}

function closeCVPreview() {
  const modal = document.getElementById('cvModal');
  const box = document.getElementById('cvBox');
  modal.classList.remove('opacity-100');
  box.classList.remove('scale-100');
  box.classList.add('scale-95');
  setTimeout(() => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }, 300);
}

function applyCVType(type) {
  currentCVType = type;
  const cvFrame = document.getElementById('cvFrame');
  const btnATS = document.getElementById('cvSwitchATS');
  const btnNonATS = document.getElementById('cvSwitchNonATS');
  const downloadLink = document.getElementById('cvDownloadLink');

  // Ganti src iframe ke PDF + parameter viewer
  cvFrame.src = CV_PATHS[type].pdf + '#toolbar=1&navpanes=0&scrollbar=1&view=FitH';

  // Tombol switch
  if (type === 'ats') {
    btnATS.classList.add('active');
    btnNonATS.classList.remove('active');
  } else {
    btnNonATS.classList.add('active');
    btnATS.classList.remove('active');
  }

  // Download link
  downloadLink.href = CV_PATHS[type].pdf;
  downloadLink.setAttribute('download', CV_PATHS[type].filename);
}

function switchCV(type) {
  applyCVType(type);
}

/* =========================================
   MODAL DOKUMEN (ZOOM & PAN)
   ========================================= */
let modalScale = 1;
let modalPanX = 0;
let modalPanY = 0;
let modalIsDragging = false;
let modalStartX = 0;
let modalStartY = 0;
let modalCurrentImg = null;
let modalCurrentTitle = '';
let modalCurrentSubtitle = '';

const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalScroll = document.getElementById('modalScroll');

function openModal(el, type) {
  modalCurrentImg = el.getAttribute('data-img');
  modalCurrentTitle = el.getAttribute('data-title') || 'Dokumen';
  modalCurrentSubtitle = el.getAttribute('data-subtitle') || '';

  modalTitle.textContent = modalCurrentTitle;
  modalSubtitle.textContent = modalCurrentSubtitle;

  // Cari gambar di dalam elemen
  const imgEl = el.querySelector('img');
  if (imgEl) {
    modalImg.src = imgEl.src;
  } else if (modalCurrentImg) {
    modalImg.src = 'foto/dokumen/' + modalCurrentImg;
  }

  // Reset transform
  modalScale = 1;
  modalPanX = 0;
  modalPanY = 0;
  modalImg.style.transform = 'translate(0px, 0px) scale(1)';

  modal.classList.remove('hidden');
  requestAnimationFrame(() => {
    modal.classList.add('opacity-100');
  });
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('opacity-100');
  setTimeout(() => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }, 300);
}

function modalZoomIn() {
  modalScale = Math.min(modalScale + 0.25, 4);
  modalImg.style.transform = `translate(${modalPanX}px, ${modalPanY}px) scale(${modalScale})`;
}
function modalZoomOut() {
  modalScale = Math.max(modalScale - 0.25, 0.5);
  if (modalScale <= 1) { modalPanX = 0; modalPanY = 0; }
  modalImg.style.transform = `translate(${modalPanX}px, ${modalPanY}px) scale(${modalScale})`;
}

// Pan (drag) gambar di modal
if (modalScroll) {
  modalScroll.addEventListener('mousedown', (e) => {
    if (modalScale <= 1) return;
    modalIsDragging = true;
    modalStartX = e.clientX - modalPanX;
    modalStartY = e.clientY - modalPanY;
  });
  window.addEventListener('mousemove', (e) => {
    if (!modalIsDragging) return;
    modalPanX = e.clientX - modalStartX;
    modalPanY = e.clientY - modalStartY;
    modalImg.style.transform = `translate(${modalPanX}px, ${modalPanY}px) scale(${modalScale})`;
  });
  window.addEventListener('mouseup', () => { modalIsDragging = false; });

  // Touch support
  modalScroll.addEventListener('touchstart', (e) => {
    if (modalScale <= 1) return;
    const touch = e.touches[0];
    modalIsDragging = true;
    modalStartX = touch.clientX - modalPanX;
    modalStartY = touch.clientY - modalPanY;
  }, { passive: true });
  modalScroll.addEventListener('touchmove', (e) => {
    if (!modalIsDragging) return;
    const touch = e.touches[0];
    modalPanX = touch.clientX - modalStartX;
    modalPanY = touch.clientY - modalStartY;
    modalImg.style.transform = `translate(${modalPanX}px, ${modalPanY}px) scale(${modalScale})`;
  }, { passive: true });
  modalScroll.addEventListener('touchend', () => { modalIsDragging = false; });
}

// Reset button
const modalFloatingReset = document.getElementById('modalFloatingReset');
if (modalFloatingReset) {
  modalFloatingReset.addEventListener('click', () => {
    modalScale = 1; modalPanX = 0; modalPanY = 0;
    modalImg.style.transform = 'translate(0px, 0px) scale(1)';
  });
}

// Navigasi kiri/kanan (dokumen portfolio)
let portfolioIndex = 0;
const portfolioCards = document.querySelectorAll('.scroll-card[data-img]');
function navigateModal(direction) {
  if (!portfolioCards.length) return;
  portfolioIndex = (portfolioIndex + direction + portfolioCards.length) % portfolioCards.length;
  const card = portfolioCards[portfolioIndex];
  modalCurrentTitle = card.getAttribute('data-title') || 'Dokumen';
  modalTitle.textContent = modalCurrentTitle;
  const imgEl = card.querySelector('img');
  if (imgEl) modalImg.src = imgEl.src;
  modalScale = 1; modalPanX = 0; modalPanY = 0;
  modalImg.style.transform = 'translate(0px, 0px) scale(1)';
}
const modalNavLeft = document.getElementById('modalNavLeft');
const modalNavRight = document.getElementById('modalNavRight');
if (modalNavLeft) modalNavLeft.addEventListener('click', () => navigateModal(-1));
if (modalNavRight) modalNavRight.addEventListener('click', () => navigateModal(1));

// Klik overlay untuk tutup
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

/* =========================================
   SEMINAR MODAL
   ========================================= */
const seminarModalContainer = document.getElementById('seminarModalContainer');
const seminarModalBox = document.getElementById('seminarModalBox');

function openSeminarModal() {
  seminarModalContainer.classList.remove('hidden');
  requestAnimationFrame(() => {
    seminarModalContainer.classList.add('opacity-100');
    seminarModalBox.classList.remove('scale-95');
    seminarModalBox.classList.add('scale-100');
  });
  document.body.style.overflow = 'hidden';
}
function closeSeminarModal() {
  seminarModalContainer.classList.remove('opacity-100');
  seminarModalBox.classList.remove('scale-100');
  seminarModalBox.classList.add('scale-95');
  setTimeout(() => {
    seminarModalContainer.classList.add('hidden');
    document.body.style.overflow = '';
  }, 300);
}
if (seminarModalContainer) {
  seminarModalContainer.addEventListener('click', (e) => {
    if (e.target === seminarModalContainer) closeSeminarModal();
  });
}

/* =========================================
   PKM MODAL (ZOOM)
   ========================================= */
let pkmScale = 1;
let pkmPanX = 0;
let pkmPanY = 0;
let pkmIsDragging = false;
let pkmStartX = 0;
let pkmStartY = 0;

const pkmModalContainer = document.getElementById('pkmModalContainer');
const pkmModalBox = document.getElementById('pkmModalBox');
const pkmImg = document.getElementById('pkmImg');
const pkmScroll = document.getElementById('pkmScroll');
const pkmFloatingReset = document.getElementById('pkmFloatingReset');

function openPkmModal() {
  pkmModalContainer.classList.remove('hidden');
  requestAnimationFrame(() => {
    pkmModalContainer.classList.add('opacity-100');
    pkmModalBox.classList.remove('scale-95');
    pkmModalBox.classList.add('scale-100');
  });
  document.body.style.overflow = 'hidden';
}
function closePkmModal() {
  pkmModalContainer.classList.remove('opacity-100');
  pkmModalBox.classList.remove('scale-100');
  pkmModalBox.classList.add('scale-95');
  setTimeout(() => {
    pkmModalContainer.classList.add('hidden');
    document.body.style.overflow = '';
  }, 300);
}
function zoomInPkm() {
  pkmScale = Math.min(pkmScale + 0.25, 4);
  pkmImg.style.transform = `translate(${pkmPanX}px, ${pkmPanY}px) scale(${pkmScale})`;
}
function zoomOutPkm() {
  pkmScale = Math.max(pkmScale - 0.25, 0.5);
  if (pkmScale <= 1) { pkmPanX = 0; pkmPanY = 0; }
  pkmImg.style.transform = `translate(${pkmPanX}px, ${pkmPanY}px) scale(${pkmScale})`;
}
if (pkmFloatingReset) {
  pkmFloatingReset.addEventListener('click', () => {
    pkmScale = 1; pkmPanX = 0; pkmPanY = 0;
    pkmImg.style.transform = 'translate(0px, 0px) scale(1)';
  });
}
if (pkmScroll) {
  pkmScroll.addEventListener('mousedown', (e) => {
    if (pkmScale <= 1) return;
    pkmIsDragging = true;
    pkmStartX = e.clientX - pkmPanX;
    pkmStartY = e.clientY - pkmPanY;
  });
  window.addEventListener('mousemove', (e) => {
    if (!pkmIsDragging) return;
    pkmPanX = e.clientX - pkmStartX;
    pkmPanY = e.clientY - pkmStartY;
    pkmImg.style.transform = `translate(${pkmPanX}px, ${pkmPanY}px) scale(${pkmScale})`;
  });
  window.addEventListener('mouseup', () => { pkmIsDragging = false; });
  pkmScroll.addEventListener('touchstart', (e) => {
    if (pkmScale <= 1) return;
    const touch = e.touches[0];
    pkmIsDragging = true;
    pkmStartX = touch.clientX - pkmPanX;
    pkmStartY = touch.clientY - pkmPanY;
  }, { passive: true });
  pkmScroll.addEventListener('touchmove', (e) => {
    if (!pkmIsDragging) return;
    const touch = e.touches[0];
    pkmPanX = touch.clientX - pkmStartX;
    pkmPanY = touch.clientY - pkmStartY;
    pkmImg.style.transform = `translate(${pkmPanX}px, ${pkmPanY}px) scale(${pkmScale})`;
  }, { passive: true });
  pkmScroll.addEventListener('touchend', () => { pkmIsDragging = false; });
}
if (pkmModalContainer) {
  pkmModalContainer.addEventListener('click', (e) => {
    if (e.target === pkmModalContainer) closePkmModal();
  });
}

/* =========================================
   PROJECT MEDIA MODAL
   ========================================= */
const projectMediaModal = document.getElementById('projectMediaModal');
const projectMediaModalBox = document.getElementById('projectMediaModalBox');

const PROJECTS = [
  {
    title: 'Aplikasi EA (Robot) Forex',
    category: 'EA Forex',
    desc: 'Aplikasi EA (Expert Advisor) otomatisasi trading forex dengan metode Grid & Hedging yang dirancang untuk berjalan di MetaTrader 5.',
    tech: ['Mql5', 'C++', 'MetaTrader 5'],
    features: [
      'Strategi Grid & Hedging otomatis',
      'Manajemen risiko (SL/TP dinamis)',
      'Dashboard monitoring performa',
      'Konfigurasi parameter via input'
    ],
    role: 'Full Developer — merancang logika trading, implementasi algoritma, dan pengujian backtest.'
  }
];

function openProjectMediaModal(index) {
  const p = PROJECTS[index];
  if (!p) return;

  document.getElementById('projectMediaModalTitle').textContent = p.title;
  document.getElementById('projectMediaModalCategory').textContent = p.category;
  document.getElementById('projectMediaModalDesc').textContent = p.desc;
  document.getElementById('projectMediaModalRole').textContent = p.role;

  // Tech tags
  const techWrap = document.getElementById('projectMediaModalTech');
  techWrap.innerHTML = '';
  p.tech.forEach(t => {
    const span = document.createElement('span');
    span.className = 'tech-tag';
    span.textContent = t;
    techWrap.appendChild(span);
  });

  // Features
  const featList = document.getElementById('projectMediaModalFeatures');
  featList.innerHTML = '';
  p.features.forEach(f => {
    const li = document.createElement('li');
    li.textContent = f;
    featList.appendChild(li);
  });

  projectMediaModal.classList.remove('hidden');
  requestAnimationFrame(() => {
    projectMediaModal.classList.add('opacity-100');
    projectMediaModalBox.classList.remove('scale-95');
    projectMediaModalBox.classList.add('scale-100');
  });
  document.body.style.overflow = 'hidden';
}

function closeProjectMediaModal() {
  projectMediaModal.classList.remove('opacity-100');
  projectMediaModalBox.classList.remove('scale-100');
  projectMediaModalBox.classList.add('scale-95');
  setTimeout(() => {
    projectMediaModal.classList.add('hidden');
    document.body.style.overflow = '';
  }, 300);
}
if (projectMediaModal) {
  projectMediaModal.addEventListener('click', (e) => {
    if (e.target === projectMediaModal) closeProjectMediaModal();
  });
}

// Media tabs (video / screenshot)
document.querySelectorAll('.media-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.media-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.media-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    const media = tab.getAttribute('data-media');
    document.getElementById(media + 'Content').classList.add('active');
  });
});

// Video controls
const demoVideo = document.getElementById('demoVideo');
const playPauseBtn = document.getElementById('playPauseBtn');
const videoProgress = document.getElementById('videoProgress');
const progressFill = document.getElementById('progressFill');
const videoTime = document.getElementById('videoTime');
const volumeSlider = document.getElementById('volumeSlider');
const muteBtn = document.getElementById('muteBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');

if (demoVideo && playPauseBtn) {
  playPauseBtn.addEventListener('click', () => {
    if (demoVideo.paused) {
      demoVideo.play();
    } else {
      demoVideo.pause();
    }
  });
  demoVideo.addEventListener('play', () => {
    playPauseBtn.querySelector('.play-icon').style.display = 'none';
    playPauseBtn.querySelector('.pause-icon').style.display = 'block';
  });
  demoVideo.addEventListener('pause', () => {
    playPauseBtn.querySelector('.play-icon').style.display = 'block';
    playPauseBtn.querySelector('.pause-icon').style.display = 'none';
  });
  demoVideo.addEventListener('timeupdate', () => {
    const pct = (demoVideo.currentTime / demoVideo.duration) * 100 || 0;
    progressFill.style.width = pct + '%';
    const cur = formatTime(demoVideo.currentTime);
    const dur = formatTime(demoVideo.duration || 0);
    videoTime.textContent = `${cur} / ${dur}`;
  });
  if (videoProgress) {
    videoProgress.addEventListener('click', (e) => {
      const rect = videoProgress.getBoundingClientRect();
      const pct = (e.clientX - rect.left) / rect.width;
      if (demoVideo.duration) demoVideo.currentTime = pct * demoVideo.duration;
    });
  }
  if (volumeSlider) {
    volumeSlider.addEventListener('input', () => {
      demoVideo.volume = parseFloat(volumeSlider.value);
      demoVideo.muted = demoVideo.volume === 0;
    });
  }
  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      demoVideo.muted = !demoVideo.muted;
    });
  }
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
      if (demoVideo.requestFullscreen) demoVideo.requestFullscreen();
    });
  }
}

function formatTime(sec) {
  if (!sec || isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

/* =========================================
   FLOATING CONTACT BUTTON
   ========================================= */
const floatingContact = document.getElementById('floatingContact');
const floatingText = document.getElementById('floatingText');
const floatingIcon = document.getElementById('floatingIcon');

if (floatingContact) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      floatingText.classList.add('hidden');
      floatingIcon.classList.remove('hidden');
    } else {
      floatingText.classList.remove('hidden');
      floatingIcon.classList.add('hidden');
    }
  });
}

/* =========================================
   IJAZAH NAVIGATION
   ========================================= */
function navigateAndOpenIjazah() {
  // Scroll ke section portfolio lalu buka modal ijazah
  const ijazahCard = document.getElementById('ijazahCard');
  if (ijazahCard) {
    ijazahCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      openModal(ijazahCard, 'portfolio');
    }, 600);
  }
}

/* =========================================
   KEYBOARD SHORTCUTS (ESC untuk tutup modal)
   ========================================= */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!document.getElementById('cvModal').classList.contains('hidden')) closeCVPreview();
    if (!document.getElementById('modal').classList.contains('hidden')) closeModal();
    if (!document.getElementById('seminarModalContainer').classList.contains('hidden')) closeSeminarModal();
    if (!document.getElementById('pkmModalContainer').classList.contains('hidden')) closePkmModal();
    if (!document.getElementById('projectMediaModal').classList.contains('hidden')) closeProjectMediaModal();
    closeDrawer();
  }
});

/* =========================================
   INIT
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
  applyCVType('nonats');
});
