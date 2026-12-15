import { DEMO_SCRIPTS, QA_SCRIPTS, SLIDE_SCRIPTS } from './script-data.js?v=62';
import { initProjectGuide } from './project-guide.js?v=62';

const DOCS_BY_LANG = {
  en: {
    thesis: {
      pdf: './thesis.pdf?v=62',
      source: './BaoCao_LuanVan_B2205987_TheoHuongDanThay_v58_EN.docx',
      sourceLabel: 'DOCX EN',
      title: 'CTU Graduation Thesis English PDF',
      pages: 97,
    },
    slides: {
      pdf: './slides.pdf?v=62',
      source: './Slide_BaoVe_LuanVan_B2205987_ThachNguyenKhang_v58_EN.pptx',
      sourceLabel: 'PPTX EN',
      title: 'CTU Defense Slides English PDF',
      pages: SLIDE_SCRIPTS.length,
    },
  },
  vi: {
    thesis: {
      pdf: './thesis_vi.pdf?v=62',
      source: './BaoCao_LuanVan_B2205987_TheoHuongDanThay_v58_VI.docx',
      sourceLabel: 'DOCX VI',
      title: 'Luận văn tốt nghiệp Tiếng Việt PDF',
      pages: 96,
    },
    slides: {
      pdf: './slides_vi.pdf?v=62',
      source: './Slide_BaoVe_LuanVan_B2205987_ThachNguyenKhang_v58_VI.pptx',
      sourceLabel: 'PPTX VI',
      title: 'Slide bảo vệ Tiếng Việt PDF',
      pages: SLIDE_SCRIPTS.length,
    },
  },
};

const TOTAL_SLIDES = SLIDE_SCRIPTS.length;

const appRoot = document.getElementById('app-root');
const desktopFrame = document.getElementById('desktop-frame');
const tabThesis = document.getElementById('tab-thesis');
const tabSlides = document.getElementById('tab-slides');
const tabFullScript = document.getElementById('tab-fullscript');
const tabGuide = document.getElementById('tab-guide');
const docLangEnBtn = document.getElementById('doc-lang-en');
const docLangViBtn = document.getElementById('doc-lang-vi');
const guideShell = document.getElementById('guide-shell');
const toggleScriptBtn = document.getElementById('toggle-script-btn');
const openNativeBtn = document.getElementById('open-native-btn');
const downloadSourceBtn = document.getElementById('download-source-btn');
const directUrlInput = document.getElementById('direct-url-value');

const prevPageBtn = document.getElementById('prev-page');
const nextPageBtn = document.getElementById('next-page');
const pageInput = document.getElementById('page-input');
const pageTotal = document.getElementById('page-total');
const zoomOutBtn = document.getElementById('zoom-out');
const zoomFitBtn = document.getElementById('zoom-fit');
const zoomInBtn = document.getElementById('zoom-in');
const toggleNativeFrameBtn = document.getElementById('toggle-native-frame');
const restoreCanvasBtn = document.getElementById('restore-canvas-btn');
const toggleMobilePdfBtn = document.getElementById('toggle-mobile-pdf');
const canvasStatus = document.getElementById('canvas-status');
const pdfCanvasWrap = document.getElementById('pdf-canvas-wrap');
const pdfCanvas = document.getElementById('pdf-canvas');
const pdfLinkLayer = document.getElementById('pdf-link-layer');
const canvasStage = document.getElementById('canvas-stage');

const scriptPane = document.getElementById('script-pane');
const tablistEl = scriptPane.querySelector('[role="tablist"]');
const sectionTabs = Array.from(tablistEl.querySelectorAll('[role="tab"]'));
const sectionPanels = [
  document.getElementById('panel-sec-slides'),
  document.getElementById('panel-sec-full'),
  document.getElementById('panel-sec-demo'),
  document.getElementById('panel-sec-qa'),
];
const slideStrip = document.getElementById('slide-strip');
const slideStage = document.getElementById('slide-stage');
const fullScriptStage = document.getElementById('full-script-stage');
const demoStage = document.getElementById('demo-stage');
const qaStage = document.getElementById('qa-stage');
const qaSearch = document.getElementById('qa-search');

const langModeBtns = {
  both: document.getElementById('lang-mode-both'),
  en: document.getElementById('lang-mode-en'),
  vi: document.getElementById('lang-mode-vi'),
};
const ttsPlayBtn = document.getElementById('tts-play-btn');
const ttsPauseBtn = document.getElementById('tts-pause-btn');
const ttsStopBtn = document.getElementById('tts-stop-btn');
const ttsLangEnBtn = document.getElementById('tts-lang-en');
const ttsLangViBtn = document.getElementById('tts-lang-vi');
const ttsVoiceSelect = document.getElementById('tts-voice');
const ttsRateSelect = document.getElementById('tts-rate');
const ttsAutoNextCheckbox = document.getElementById('tts-auto-next');
const ttsVoiceNotice = document.getElementById('tts-voice-notice');
const ttsVoiceNoticeText = document.getElementById('tts-voice-notice-text');
const ttsSwitchEnBtn = document.getElementById('tts-switch-en-btn');
const ttsForceViBtn = document.getElementById('tts-force-vi-btn');

const stopwatchBtn = document.getElementById('stopwatch-btn');
const stopwatchResetBtn = document.getElementById('stopwatch-reset');
const ttsMoreDetails = document.getElementById('tts-more-details');

const isTouchOrNarrow = () =>
  !window.matchMedia('(pointer: fine) and (min-width: 960px)').matches ||
  /iPad|iPhone|iPod/i.test(navigator.userAgent);

const urlParams = new URLSearchParams(window.location.search);
const rawDoc = urlParams.get('doc');
const rawLang = urlParams.get('lang');
let docLang = rawLang === 'vi' ? 'vi' : 'en';
let activeDoc =
  rawDoc === 'slides'
    ? 'slides'
    : rawDoc === 'guide'
      ? 'guide'
      : rawDoc === 'fullscript'
        ? 'fullscript'
        : 'thesis';
let activeGuideSlug = urlParams.get('gtab') || 'tong-quan';
const rawStab = urlParams.get('stab');
let scriptOpen =
  activeDoc === 'fullscript'
    ? true
    : urlParams.has('script')
      ? urlParams.get('script') !== '0'
      : Boolean(rawStab) || activeDoc === 'slides';
let scriptWide = activeDoc === 'fullscript' || urlParams.get('wide') === '1';
let forceNativeDesktop = false;
let mobilePdfCollapsed = false;
let fullShowNotes = false;
let fullIncludeDemo = true;
let fullIncludeQa = true;

function getDocs() {
  return DOCS_BY_LANG[docLang] || DOCS_BY_LANG.en;
}

function getDocSpec(key) {
  const docs = getDocs();
  return docs[key] || docs.thesis;
}

function resolveThesisPage(item) {
  if (!item) return 1;
  if (docLang === 'vi' && item.thesisPdfPageVi) return item.thesisPdfPageVi;
  if (docLang === 'vi' && item.thesisPdfPage >= 60) return item.thesisPdfPage - 1;
  return item.thesisPdfPage || 1;
}

function updateDocLangButtons() {
  appRoot.dataset.docLang = docLang;
  if (docLangEnBtn) docLangEnBtn.setAttribute('aria-pressed', String(docLang === 'en'));
  if (docLangViBtn) docLangViBtn.setAttribute('aria-pressed', String(docLang === 'vi'));
  tabThesis.textContent = docLang === 'vi' ? 'Luận văn (96p)' : 'Thesis (97p)';
  if (tabSlides) tabSlides.textContent = `Slides (${TOTAL_SLIDES}p)`;
}

const STAB_SLUGS = ['slides', 'full', 'demo', 'qa'];
let activeSectionIdx =
  activeDoc === 'fullscript' ? 1 : Math.max(0, STAB_SLUGS.indexOf(rawStab || 'slides')); // 0 = slides, 1 = full, 2 = demo, 3 = qa
let currentSlideId = Math.max(1, Math.min(TOTAL_SLIDES, Number(urlParams.get('slide')) || 1));
let displayMode = ['both', 'en', 'vi'].includes(urlParams.get('mode')) ? urlParams.get('mode') : 'both'; // 'both' | 'en' | 'vi'
let guideApi = null;

// PDF.js state + cache
let pdfjsLib = null;
const pdfDocCache = new Map();
let currentPdf = null;
let currentPdfUrl = '';
let currentPage =
  activeDoc === 'slides'
    ? currentSlideId
    : Math.max(1, Math.min(getDocSpec('thesis').pages, Number(urlParams.get('page')) || 1));
let zoomFactor = 1.0;
let renderToken = 0;

// TTS state
const hasSpeech =
  typeof window !== 'undefined' &&
  Boolean(window.speechSynthesis && typeof window.speechSynthesis.speak === 'function' && typeof window.speechSynthesis.getVoices === 'function') &&
  typeof SpeechSynthesisUtterance !== 'undefined';
let readLang = 'en'; // 'en' | 'vi'
let availableVoices = [];
let selectedVoiceURI = { en: '', vi: '' };
let speechToken = 0;
let activeUtterance = null;
let autoNextTimer = null;
let speechState = 'idle'; // 'idle' | 'playing' | 'paused'
let activeTrack = { kind: 'slide', itemId: currentSlideId, segIdx: 0 };
let allowFallbackViVoice = false;

// Stopwatch state
let swRunning = false;
let swElapsedMs = 0;
let swStartedAt = 0;
let swInterval = null;

// Copy button per modern-web-guidance (Invoker Commands + single-registration fallback)
const copyTimers = new WeakMap();
let lastCopyMsg = '';

function reportCopy(button, ok) {
  const tip = button.nextElementSibling;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute('data-copied');
  button.removeAttribute('data-failed');
  let message = ok ? 'Copied' : 'Copy failed';
  if (message === lastCopyMsg) message += '\u00A0';
  lastCopyMsg = message;
  tip.textContent = '';
  void button.offsetWidth;
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  requestAnimationFrame(() => {
    tip.textContent = message;
  });
  copyTimers.set(
    button,
    setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      tip.textContent = '';
    }, 2000),
  );
}

async function copyTarget(button, target) {
  const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    reportCopy(button, true);
  } catch {
    reportCopy(button, false);
  }
}

if ('CommandEvent' in window) {
  document.addEventListener(
    'command',
    (event) => {
      if (event.command.startsWith('--copy')) copyTarget(event.source, event.target);
    },
    true,
  );
} else {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const button = event.target.closest('button[command^="--copy"]');
    if (!button) return;
    const target = document.getElementById(button.getAttribute('commandfor'));
    if (target) copyTarget(button, target);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function syncUrl() {
  const url = new URL(window.location.href);
  if (activeDoc === 'slides' || activeDoc === 'guide' || activeDoc === 'fullscript') {
    url.searchParams.set('doc', activeDoc);
  } else {
    url.searchParams.delete('doc');
  }
  if (docLang === 'vi') url.searchParams.set('lang', 'vi');
  else url.searchParams.delete('lang');
  if (displayMode !== 'both') url.searchParams.set('mode', displayMode);
  else url.searchParams.delete('mode');
  if (activeDoc === 'guide') {
    if (activeGuideSlug && activeGuideSlug !== 'tong-quan') url.searchParams.set('gtab', activeGuideSlug);
    else url.searchParams.delete('gtab');
  } else {
    url.searchParams.delete('gtab');
  }
  if (scriptOpen) url.searchParams.set('script', '1');
  else url.searchParams.set('script', '0');
  const stabSlug = STAB_SLUGS[activeSectionIdx] || 'slides';
  if (scriptOpen && stabSlug !== 'slides') url.searchParams.set('stab', stabSlug);
  else url.searchParams.delete('stab');
  if (scriptOpen && scriptWide) url.searchParams.set('wide', '1');
  else url.searchParams.delete('wide');
  if (activeDoc === 'slides' && currentSlideId > 1) url.searchParams.set('slide', String(currentSlideId));
  else url.searchParams.delete('slide');
  window.history.replaceState(null, '', url);
  if (activeDoc === 'guide') {
    directUrlInput.value = url.href;
  }
}

// --- PDF.js Synced Canvas Viewer (Local-First Vendor UMD 3.11.174 -> CDN Fallback, iOS 15/16+ safe) ---
const PDFJS_LOCAL_SCRIPT_URL = './vendor/pdfjs/pdf.min.js';
const PDFJS_LOCAL_WORKER_URL = './vendor/pdfjs/pdf.worker.min.js';
const PDFJS_CDN_SCRIPT_URL = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/legacy/build/pdf.min.js';
const PDFJS_CDN_WORKER_URL = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/legacy/build/pdf.worker.min.js';
const PUBLIC_THESIS_READER_PREFIX = 'https://drstone113.github.io/thesis-b2205987/';
let pdfjsLoadPromise = null;

function loadPdfJsScriptPair(scriptUrl, workerUrl) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = scriptUrl;
    script.async = true;
    script.onload = () => {
      const lib = globalThis.pdfjsLib || globalThis['pdfjs-dist/build/pdf'];
      if (!lib) {
        reject(new Error('PDF.js UMD global missing'));
        return;
      }
      lib.GlobalWorkerOptions.workerSrc = workerUrl;
      resolve(lib);
    };
    script.onerror = () => {
      script.remove();
      reject(new Error(`PDF.js script failed to load from ${scriptUrl}`));
    };
    document.head.appendChild(script);
  });
}

function ensurePdfJs() {
  if (pdfjsLib) return Promise.resolve(pdfjsLib);
  if (pdfjsLoadPromise) return pdfjsLoadPromise;
  const existing = globalThis.pdfjsLib || globalThis['pdfjs-dist/build/pdf'];
  if (existing) {
    existing.GlobalWorkerOptions.workerSrc = PDFJS_LOCAL_WORKER_URL;
    pdfjsLib = existing;
    return Promise.resolve(existing);
  }
  pdfjsLoadPromise = loadPdfJsScriptPair(PDFJS_LOCAL_SCRIPT_URL, PDFJS_LOCAL_WORKER_URL)
    .catch(() => loadPdfJsScriptPair(PDFJS_CDN_SCRIPT_URL, PDFJS_CDN_WORKER_URL))
    .then((lib) => {
      pdfjsLib = lib;
      return lib;
    })
    .catch((err) => {
      pdfjsLoadPromise = null;
      throw err;
    });
  return pdfjsLoadPromise;
}

function shouldUseCanvasMode() {
  const isLocalHost = window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
  if (isTouchOrNarrow()) return true;
  if (isLocalHost && activeDoc === 'slides' && !forceNativeDesktop) return true;
  if (scriptOpen && !forceNativeDesktop) return true;
  return false;
}

function resolveOverlayHref(rawUrl) {
  const isLocalHost = window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
  if (isLocalHost && rawUrl.startsWith(PUBLIC_THESIS_READER_PREFIX)) {
    const rel = rawUrl.slice(PUBLIC_THESIS_READER_PREFIX.length);
    return new URL(`./${rel}`, window.location.href).href;
  }
  return rawUrl;
}

function renderPdfLinkOverlay(annotations, viewport) {
  if (!pdfLinkLayer) return;
  pdfLinkLayer.replaceChildren();
  if (!Array.isArray(annotations) || !(viewport && viewport.width > 0 && viewport.height > 0)) return;
  for (const ann of annotations) {
    if (!ann || ann.subtype !== 'Link') continue;
    const rawUrl = typeof ann.url === 'string' ? ann.url.trim() : typeof ann.unsafeUrl === 'string' ? ann.unsafeUrl.trim() : '';
    if (!/^https?:\/\//i.test(rawUrl) || !Array.isArray(ann.rect) || ann.rect.length < 4) continue;
    const resolvedUrl = resolveOverlayHref(rawUrl);
    const [vx1, vy1, vx2, vy2] = viewport.convertToViewportRectangle(ann.rect);
    const leftPct = (Math.max(0, Math.min(vx1, vx2)) / viewport.width) * 100;
    const topPct = (Math.max(0, Math.min(vy1, vy2)) / viewport.height) * 100;
    const widthPct = (Math.abs(vx2 - vx1) / viewport.width) * 100;
    const heightPct = (Math.abs(vy2 - vy1) / viewport.height) * 100;
    if (!(widthPct > 0 && heightPct > 0)) continue;
    const link = document.createElement('a');
    link.href = resolvedUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.title = resolvedUrl;
    link.setAttribute('aria-label', resolvedUrl);
    link.style.left = `${leftPct.toFixed(4)}%`;
    link.style.top = `${topPct.toFixed(4)}%`;
    link.style.width = `${widthPct.toFixed(4)}%`;
    link.style.height = `${heightPct.toFixed(4)}%`;
    pdfLinkLayer.appendChild(link);
  }
}

async function renderCanvasPage(num, { syncSlideFromPdf = true } = {}) {
  if (!currentPdf) return;
  const myToken = ++renderToken;
  currentPage = Math.max(1, Math.min(num, currentPdf.numPages));
  pageInput.value = String(currentPage);
  pageInput.max = String(currentPdf.numPages);
  pageTotal.textContent = `/ ${currentPdf.numPages}`;

  if (syncSlideFromPdf && activeDoc === 'slides' && currentSlideId !== currentPage) {
    selectSlide(currentPage, { syncPdf: false, stopAudio: true });
  }

  try {
    const page = await currentPdf.getPage(currentPage);
    if (myToken !== renderToken) return;
    const baseViewport = page.getViewport({ scale: 1 });
    const stageW = canvasStage.clientWidth || window.innerWidth;
    const availW = Math.max(240, stageW - 16);
    const availH = Math.max(220, canvasStage.clientHeight - 20);
    const fitScale =
      activeDoc === 'slides' && !isTouchOrNarrow()
        ? Math.min(availW / baseViewport.width, availH / baseViewport.height)
        : availW / baseViewport.width;
    const cssScale = Math.max(0.25, fitScale * zoomFactor);
    const dpr = Math.min(window.devicePixelRatio || 1, 2.25);
    const viewport = page.getViewport({ scale: cssScale });
    pdfCanvas.width = Math.floor(viewport.width * dpr);
    pdfCanvas.height = Math.floor(viewport.height * dpr);
    pdfCanvas.style.width = `${Math.floor(viewport.width)}px`;
    pdfCanvas.style.height = `${Math.floor(viewport.height)}px`;
    const ctx = pdfCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const [annotations] = await Promise.all([
      page.getAnnotations({ intent: 'display' }).catch(() => []),
      page.render({ canvasContext: ctx, viewport }).promise,
    ]);
    if (myToken !== renderToken) return;
    renderPdfLinkOverlay(annotations, viewport);
    canvasStatus.hidden = true;
    pdfCanvas.hidden = false;
    if (pdfCanvasWrap) pdfCanvasWrap.hidden = false;
    if (!isTouchOrNarrow()) {
      canvasStage.scrollTo({ top: 0, behavior: 'auto' });
    }
  } catch {
    canvasStatus.hidden = false;
    canvasStatus.innerHTML = 'Không thể dựng PDF trực tiếp. Bấm <strong>PDF gốc</strong> ở thanh trên để mở ngay.';
    pdfCanvas.hidden = true;
    if (pdfCanvasWrap) pdfCanvasWrap.hidden = true;
    if (pdfLinkLayer) pdfLinkLayer.replaceChildren();
  }
}

async function loadCanvasDoc(url, targetPage = 1) {
  canvasStatus.hidden = false;
  canvasStatus.textContent = 'Đang tải trang PDF…';
  pdfCanvas.hidden = true;
  if (pdfCanvasWrap) pdfCanvasWrap.hidden = true;
  if (pdfLinkLayer) pdfLinkLayer.replaceChildren();
  try {
    const lib = await ensurePdfJs();
    if (!pdfDocCache.has(url)) {
      const doc = await lib.getDocument(url).promise;
      pdfDocCache.set(url, doc);
    }
    currentPdf = pdfDocCache.get(url);
    currentPdfUrl = url;
    zoomFactor = 1.0;
    await renderCanvasPage(targetPage, { syncSlideFromPdf: false });
  } catch {
    canvasStatus.innerHTML = 'Không khởi tạo được trình đọc nhúng. Bấm <strong>PDF gốc</strong> ở thanh trên để mở ngay.';
  }
}

function updateViewerMode(targetPage) {
  appRoot.dataset.doc = activeDoc;
  appRoot.classList.toggle('script-open', scriptOpen);
  appRoot.classList.toggle('script-wide', Boolean(scriptOpen && scriptWide));
  toggleScriptBtn.setAttribute('aria-pressed', String(scriptOpen));

  if (activeDoc === 'guide' || activeDoc === 'fullscript') {
    appRoot.classList.remove('mode-canvas');
    appRoot.classList.remove('mobile-pdf-collapsed');
    if (guideShell) guideShell.hidden = activeDoc !== 'guide';
    syncUrl();
    return;
  }

  if (guideShell) guideShell.hidden = true;
  const spec = getDocSpec(activeDoc);
  const useCanvas = shouldUseCanvasMode();
  appRoot.classList.toggle('mode-canvas', useCanvas);
  appRoot.classList.toggle('mobile-pdf-collapsed', mobilePdfCollapsed && scriptOpen);
  toggleNativeFrameBtn.setAttribute('aria-pressed', String(forceNativeDesktop));
  toggleNativeFrameBtn.textContent = forceNativeDesktop ? 'Canvas đồng bộ' : 'Khung PDF gốc';
  toggleMobilePdfBtn.setAttribute('aria-pressed', String(mobilePdfCollapsed));
  toggleMobilePdfBtn.textContent = mobilePdfCollapsed ? 'Hiện PDF' : 'Ẩn PDF';

  const desiredPage =
    targetPage !== null && targetPage !== undefined
      ? targetPage
      : activeDoc === 'slides'
        ? currentSlideId
        : currentPage;
  if (useCanvas) {
    if (currentPdf && currentPdfUrl === spec.pdf) {
      renderCanvasPage(desiredPage, { syncSlideFromPdf: false });
    } else {
      loadCanvasDoc(spec.pdf, desiredPage);
    }
  } else {
    desktopFrame.title = spec.title;
    const desiredSrc = `${spec.pdf}#page=${desiredPage}&view=FitH`;
    if (!desktopFrame.src.endsWith(desiredSrc.slice(1))) {
      desktopFrame.src = desiredSrc;
    }
  }
  syncUrl();
}

function selectDoc(key, { targetPage = null, openScript = null } = {}) {
  const docs = getDocs();
  activeDoc =
    key === 'guide'
      ? 'guide'
      : key === 'fullscript'
        ? 'fullscript'
        : docs[key]
          ? key
          : 'thesis';
  appRoot.dataset.doc = activeDoc;

  if (activeDoc === 'fullscript') {
    scriptOpen = true;
    scriptWide = true;
    activeSectionIdx = 1;
  } else {
    scriptWide = false;
    if (openScript !== null) scriptOpen = openScript;
  }

  updateDocLangButtons();
  tabThesis.setAttribute('aria-pressed', String(activeDoc === 'thesis'));
  tabSlides.setAttribute('aria-pressed', String(activeDoc === 'slides'));
  if (tabFullScript) tabFullScript.setAttribute('aria-pressed', String(activeDoc === 'fullscript'));
  if (tabGuide) tabGuide.setAttribute('aria-pressed', String(activeDoc === 'guide'));

  if (activeDoc === 'fullscript') {
    openNativeBtn.href = docs.slides.pdf;
    downloadSourceBtn.href = docs.slides.source;
    downloadSourceBtn.textContent = docs.slides.sourceLabel;
    activateSectionTab(1);
    updateViewerMode();
    renderFullScriptTab();
    return;
  }

  if (activeDoc === 'guide') {
    openNativeBtn.href = docs.thesis.pdf;
    downloadSourceBtn.href = docs.thesis.source;
    downloadSourceBtn.textContent = docs.thesis.sourceLabel;
    updateViewerMode();
    renderCurrentSlide();
    return;
  }

  const spec = getDocSpec(activeDoc);
  const absUrl = new URL(spec.pdf, window.location.href).href;
  openNativeBtn.href = spec.pdf;
  downloadSourceBtn.href = spec.source;
  downloadSourceBtn.textContent = spec.sourceLabel;
  directUrlInput.value = absUrl;

  const pageToShow =
    targetPage !== null && targetPage !== undefined
      ? targetPage
      : activeDoc === 'slides'
        ? currentSlideId
        : 1;
  currentPage = Math.max(1, Math.min(pageToShow, spec.pages));
  updateViewerMode(currentPage);
  renderCurrentSlide();
}

function setDocLang(nextLang) {
  const normalized = nextLang === 'vi' ? 'vi' : 'en';
  if (normalized === docLang) return;
  const prevLang = docLang;
  docLang = normalized;
  updateDocLangButtons();
  let mappedPage = currentPage;
  if (activeDoc === 'thesis') {
    if (prevLang === 'en' && docLang === 'vi' && mappedPage >= 60) {
      mappedPage = mappedPage - 1;
    } else if (prevLang === 'vi' && docLang === 'en' && mappedPage >= 59) {
      mappedPage = mappedPage + 1;
    }
    mappedPage = Math.max(1, Math.min(mappedPage, getDocSpec('thesis').pages));
  } else if (activeDoc === 'slides') {
    mappedPage = currentSlideId;
  }
  selectDoc(activeDoc, { targetPage: mappedPage });
  renderQaTab(qaSearch.value);
}

// --- Tabs (modern-web-guidance: focusgroup + fallback + beforematch) ---
function activateSectionTab(index, { focusTab = false } = {}) {
  activeSectionIdx = Math.max(0, Math.min(index, sectionTabs.length - 1));
  sectionTabs.forEach((tab, idx) => {
    const selected = idx === activeSectionIdx;
    tab.setAttribute('aria-selected', String(selected));
    tab.toggleAttribute('focusgroupstart', selected);
    tab.tabIndex = selected ? 0 : -1;
    if (selected && focusTab) tab.focus();
  });
  sectionPanels.forEach((panel, idx) => {
    const selected = idx === activeSectionIdx;
    if (selected) {
      panel.hidden = false;
    } else {
      panel.setAttribute('hidden', 'until-found');
    }
  });
  const activeTabEl = sectionTabs[activeSectionIdx];
  try {
    activeTabEl.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' });
  } catch {
    activeTabEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  syncUrl();
}

sectionTabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => activateSectionTab(idx));
});

if (!('focusGroup' in HTMLElement.prototype)) {
  tablistEl.addEventListener('keydown', (event) => {
    let next = activeSectionIdx;
    if (event.key === 'ArrowRight') next = (activeSectionIdx + 1) % sectionTabs.length;
    else if (event.key === 'ArrowLeft') next = (activeSectionIdx - 1 + sectionTabs.length) % sectionTabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = sectionTabs.length - 1;
    else return;
    event.preventDefault();
    activateSectionTab(next, { focusTab: true });
  });
}

sectionPanels.forEach((panel, idx) => {
  panel.addEventListener('beforematch', () => activateSectionTab(idx));
});

if (
  !(typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('animation-timeline', 'scroll()')) &&
  typeof IntersectionObserver !== 'undefined'
) {
  const sStart = document.createElement('span');
  const sEnd = document.createElement('span');
  sStart.setAttribute('aria-hidden', 'true');
  sEnd.setAttribute('aria-hidden', 'true');
  sStart.style.cssText = 'flex:none;min-inline-size:1px;min-block-size:1px;pointer-events:none;';
  sEnd.style.cssText = 'flex:none;min-inline-size:1px;min-block-size:1px;pointer-events:none;';
  tablistEl.prepend(sStart);
  tablistEl.append(sEnd);
  const sObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        tablistEl.classList.toggle(entry.target === sStart ? 'more-start' : 'more-end', !entry.isIntersecting);
      });
    },
    { root: tablistEl, threshold: 0.9 },
  );
  sObs.observe(sStart);
  sObs.observe(sEnd);
}

// --- Segment Card Renderer ---
function buildSegmentCardsHtml(kind, itemId, segments) {
  return segments
    .map(
      (seg, idx) => `
      <article class="seg-card" data-kind="${escapeHtml(kind)}" data-item-id="${escapeHtml(itemId)}" data-seg-idx="${idx}" data-peek="false">
        <div class="seg-top">
          <span class="seg-index">Ý ${idx + 1} / ${segments.length}</span>
          <div class="seg-actions">
            <button type="button" class="chip-btn peek-btn" data-action="peek" aria-expanded="false">Dịch</button>
            <button type="button" class="chip-btn" data-action="speak-seg" aria-label="Đọc từ ý ${idx + 1}">🔊 Đọc câu này</button>
          </div>
        </div>
        <p class="seg-en">${escapeHtml(seg.en)}</p>
        <p class="seg-vi">${escapeHtml(seg.vi)}</p>
      </article>`,
    )
    .join('');
}

// --- Slides Tab Renderer ---
function renderSlideStrip() {
  slideStrip.innerHTML = SLIDE_SCRIPTS.map(
    (s) =>
      `<button type="button" class="slide-pill" data-slide-id="${s.id}" aria-current="${s.id === currentSlideId ? 'true' : 'false'}" title="Slide ${s.id}: ${escapeHtml(s.titleVi)}">${s.id}</button>`,
  ).join('');
}

function renderCurrentSlide() {
  const slide = SLIDE_SCRIPTS.find((s) => s.id === currentSlideId) || SLIDE_SCRIPTS[0];
  renderSlideStrip();
  const activePill = slideStrip.querySelector(`[data-slide-id="${slide.id}"]`);
  if (activePill) {
    try {
      activePill.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' });
    } catch {
      activePill.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  const isSlide2 = slide.id === 2;
  const openSlideBtn =
    activeDoc !== 'slides'
      ? `<button type="button" class="btn btn-sm" data-action="open-slide-pdf" data-slide-id="${slide.id}">Mở Slide ${slide.id}</button>`
      : '';

  slideStage.innerHTML = `
    <div class="slide-header-card">
      <div class="slide-meta-row">
        <span class="badge">Slide ${slide.id} / ${TOTAL_SLIDES}</span>
        <span class="badge ${isSlide2 ? 'badge-warn' : ''}">⏱ ${escapeHtml(slide.timeRange)}${isSlide2 ? ' · Nói gọn ≤ 6s' : ''}</span>
      </div>
      <h2 class="slide-heading">${escapeHtml(slide.titleEn)}</h2>
      <p class="slide-sub-vi">${escapeHtml(slide.titleVi)}</p>
      <p class="stage-cue"><strong>Cử chỉ trên bục:</strong> ${escapeHtml(slide.stageCueVi)}</p>
      <div class="slide-nav-actions">
        <button type="button" class="btn btn-sm" data-action="prev-slide" ${slide.id <= 1 ? 'disabled' : ''}>← Slide trước</button>
        <button type="button" class="btn btn-sm" data-action="next-slide" ${slide.id >= TOTAL_SLIDES ? 'disabled' : ''}>Slide sau →</button>
        ${openSlideBtn}
        <button type="button" class="btn btn-sm" data-action="open-full-script">📜 Xem Toàn văn (1–${TOTAL_SLIDES})</button>
        <button type="button" class="btn btn-sm" data-action="jump-thesis" data-page="${resolveThesisPage(slide)}">Xem Luận văn (tr. ${resolveThesisPage(slide)})</button>
      </div>
    </div>

    <details class="intuition-box" open>
      <summary>Hiểu nhanh từ đời sống → Kỹ thuật</summary>
      <div class="details-body">
        <p>${escapeHtml(slide.intuitionVi)}</p>
      </div>
    </details>

    <div class="segments-list">
      ${buildSegmentCardsHtml('slide', slide.id, slide.segments)}
    </div>
  `;
  refreshSpeakingHighlight();
}

function selectSlide(id, { syncPdf = true, stopAudio = false } = {}) {
  const clamped = Math.max(1, Math.min(TOTAL_SLIDES, Number(id) || 1));
  currentSlideId = clamped;
  if (stopAudio) stopSpeech();
  renderCurrentSlide();
  if (syncPdf && activeDoc === 'slides') {
    const slidesSpec = getDocSpec('slides');
    currentPage = clamped;
    if (shouldUseCanvasMode()) {
      if (currentPdf && currentPdfUrl === slidesSpec.pdf) {
        renderCanvasPage(clamped, { syncSlideFromPdf: false });
      } else {
        loadCanvasDoc(slidesSpec.pdf, clamped);
      }
    } else {
      desktopFrame.src = `${slidesSpec.pdf}#page=${clamped}&view=FitH`;
    }
  }
  syncUrl();
}

// --- Full Continuous Speaking Script Renderer ("Toàn văn bài nói") ---
const FULL_SCRIPT_CHAPTERS = [
  { key: 'opening', short: 'Mở đầu (S1–2)', title: 'Mở đầu & Bố cục bài nói (Slide 1–2)', slideIds: [1, 2] },
  { key: 'p1', short: '1) Đặt vấn đề', title: '1) Problem Statement — Đặt vấn đề (Slide 3)', slideIds: [3] },
  {
    key: 'p2',
    short: '2) Tổng quan',
    title: '2) Background & Related Work — Tổng quan & Nghiên cứu liên quan (Slide 4–5)',
    slideIds: [4, 5],
  },
  {
    key: 'p3',
    short: '3) Mục tiêu & RQ',
    title: '3) Objectives & Research Questions — Mục tiêu & Câu hỏi nghiên cứu (Slide 6)',
    slideIds: [6],
  },
  {
    key: 'p4',
    short: '4) Phương pháp',
    title: '4) Proposed Method — Phương pháp đề xuất & Cải tiến AI (Slide 7–12)',
    slideIds: [7, 8, 9, 10, 11, 12],
  },
  {
    key: 'p5',
    short: '5) Thực nghiệm',
    title: '5) Experimental Evaluation — Thực nghiệm & Đánh giá (Slide 13–19)',
    slideIds: [13, 14, 15, 16, 17, 18, 19],
  },
  {
    key: 'p6',
    short: '6) Kết luận',
    title: '6) Conclusion & Future Work — Kết luận & Hướng phát triển (Slide 20–21)',
    slideIds: [20, 21],
  },
  {
    key: 'p7',
    short: '7) Live Demo',
    title: '7) Live Demonstration — Minh họa trực tiếp mô hình (Slide 22)',
    slideIds: [22],
  },
  {
    key: 'p8',
    short: 'Refs & Kết',
    title: 'References & Lời cảm ơn kết thúc (Slide 23–25)',
    slideIds: [23, 24, 25],
  },
];

function countWords(text) {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function buildPlainFullManuscript({ mode = 'both', includeDemo = true, includeQa = true } = {}) {
  const lines = [];
  lines.push(
    mode === 'both'
      ? `TOÀN VĂN BÀI NÓI BẢO VỆ LUẬN VĂN TỐT NGHIỆP (SONG NGỮ EN–VI · ${TOTAL_SLIDES} SLIDE)`
      : mode === 'vi'
        ? `TOÀN VĂN BÀI NÓI BẢO VỆ LUẬN VĂN TỐT NGHIỆP (TIẾNG VIỆT · ${TOTAL_SLIDES} SLIDE)`
        : `FULL DEFENSE SPEAKING SCRIPT (ENGLISH · ${TOTAL_SLIDES} SLIDES)`,
  );
  lines.push('Thach Nguyen Khang · MSSV B2205987 · Can Tho University');
  lines.push('');

  FULL_SCRIPT_CHAPTERS.forEach((chap) => {
    lines.push(`=== ${chap.title} ===`);
    chap.slideIds.forEach((sid) => {
      const s = SLIDE_SCRIPTS.find((x) => x.id === sid);
      if (!s) return;
      const enPara = s.segments.map((seg) => seg.en).join(' ');
      const viPara = s.segments.map((seg) => seg.vi).join(' ');
      lines.push(`[Slide ${s.id} · ${s.timeRange}] ${mode === 'vi' ? s.titleVi : s.titleEn}`);
      if (mode !== 'vi') lines.push(enPara);
      if (mode === 'both') lines.push(`→ (VI) ${viPara}`);
      else if (mode === 'vi') lines.push(viPara);
      lines.push('');
    });
  });

  if (includeDemo) {
    lines.push('=== LIVE DEMONSTRATION WALKTHROUGH (4 BƯỚC MINH HỌA TRỰC TIẾP) ===');
    DEMO_SCRIPTS.forEach((d) => {
      const enPara = d.segments.map((seg) => seg.en).join(' ');
      const viPara = d.segments.map((seg) => seg.vi).join(' ');
      lines.push(`[${mode === 'vi' ? d.titleVi : d.titleEn} · ${d.durationLabel}]`);
      if (mode !== 'vi') lines.push(enPara);
      if (mode === 'both') lines.push(`→ (VI) ${viPara}`);
      else if (mode === 'vi') lines.push(viPara);
      lines.push('');
    });
  }

  if (includeQa) {
    lines.push(`=== ${QA_SCRIPTS.length} COMMITTEE Q&A REHEARSAL SCRIPTS (${QA_SCRIPTS.length} CÂU HỎI ĐÁP HỘI ĐỒNG) ===`);
    QA_SCRIPTS.forEach((q) => {
      const enPara = q.segments.map((seg) => seg.en).join(' ');
      const viPara = q.segments.map((seg) => seg.vi).join(' ');
      lines.push(`[${q.code}] ${mode === 'vi' ? q.questionVi : q.questionEn}`);
      if (mode === 'both') lines.push(`(Hỏi VI) ${q.questionVi}`);
      if (mode !== 'vi') lines.push(enPara);
      if (mode === 'both') lines.push(`→ (VI) ${viPara}`);
      else if (mode === 'vi') lines.push(viPara);
      lines.push('');
    });
  }
  return lines.join('\n').trim();
}

function renderFullScriptTab() {
  if (!fullScriptStage) return;
  const slideWordsEn = SLIDE_SCRIPTS.reduce(
    (sum, s) => sum + s.segments.reduce((acc, seg) => acc + countWords(seg.en), 0),
    0,
  );
  const demoWordsEn = DEMO_SCRIPTS.reduce(
    (sum, d) => sum + d.segments.reduce((acc, seg) => acc + countWords(seg.en), 0),
    0,
  );
  const qaWordsEn = QA_SCRIPTS.reduce(
    (sum, q) => sum + q.segments.reduce((acc, seg) => acc + countWords(seg.en), 0),
    0,
  );
  const totalSec = SLIDE_SCRIPTS.reduce((sum, s) => sum + (Number(s.targetSec) || 0), 0);
  const totalMinLabel = (totalSec / 60).toFixed(1).replace('.', ',');

  const plainEn = buildPlainFullManuscript({ mode: 'en', includeDemo: fullIncludeDemo, includeQa: fullIncludeQa });
  const plainVi = buildPlainFullManuscript({ mode: 'vi', includeDemo: fullIncludeDemo, includeQa: fullIncludeQa });
  const plainBi = buildPlainFullManuscript({ mode: 'both', includeDemo: fullIncludeDemo, includeQa: fullIncludeQa });

  const chaptersHtml = FULL_SCRIPT_CHAPTERS.map((chap) => {
    const chapSec = chap.slideIds.reduce((sum, sid) => {
      const s = SLIDE_SCRIPTS.find((x) => x.id === sid);
      return sum + (s ? Number(s.targetSec) || 0 : 0);
    }, 0);
    const chapWords = chap.slideIds.reduce((sum, sid) => {
      const s = SLIDE_SCRIPTS.find((x) => x.id === sid);
      return sum + (s ? s.segments.reduce((a, g) => a + countWords(g.en), 0) : 0);
    }, 0);

    const blocksHtml = chap.slideIds
      .map((sid) => {
        const s = SLIDE_SCRIPTS.find((x) => x.id === sid);
        if (!s) return '';
        const enSpans = s.segments
          .map(
            (seg, idx) =>
              `<span class="full-sent-span" data-kind="slide" data-item-id="${s.id}" data-seg-idx="${idx}">${escapeHtml(seg.en)}</span>`,
          )
          .join(' ');
        const viSpans = s.segments
          .map(
            (seg, idx) =>
              `<span class="full-sent-span" data-kind="slide" data-item-id="${s.id}" data-seg-idx="${idx}">${escapeHtml(seg.vi)}</span>`,
          )
          .join(' ');
        const notesHtml = fullShowNotes
          ? `<div class="full-notes-row">
              <p class="stage-cue"><strong>Cử chỉ:</strong> ${escapeHtml(s.stageCueVi)}</p>
              <p class="qa-intuition"><strong>Ý cốt lõi:</strong> ${escapeHtml(s.intuitionVi)}</p>
            </div>`
          : '';
        return `
          <article class="full-slide-block" data-full-kind="slide" data-full-id="${s.id}">
            <div class="full-slide-top">
              <span class="full-slide-tag">
                <span class="badge">Slide ${s.id}</span>
                <span>⏱ ${escapeHtml(s.timeRange)} · ${escapeHtml(s.titleVi)}</span>
              </span>
              <div class="seg-actions">
                <button type="button" class="chip-btn" data-action="sync-full-slide" data-slide-id="${s.id}">Mở Slide ${s.id}</button>
                <button type="button" class="chip-btn" data-action="play-item" data-kind="slide" data-item-id="${s.id}">🔊 Đọc từ S${s.id}</button>
              </div>
            </div>
            ${notesHtml}
            <p class="full-prose-en">${enSpans}</p>
            <p class="full-prose-vi">${viSpans}</p>
          </article>`;
      })
      .join('');

    return `
      <section class="full-chapter" id="full-chap-${escapeHtml(chap.key)}" aria-label="${escapeHtml(chap.title)}">
        <div class="full-chapter-head">
          <h3 class="full-chapter-title">${escapeHtml(chap.title)}</h3>
          <span class="full-chapter-sub">${chapWords} từ EN · ~${chapSec}s</span>
        </div>
        ${blocksHtml}
      </section>`;
  }).join('');

  const demoChapterHtml = fullIncludeDemo
    ? `
      <section class="full-chapter" id="full-chap-demo" aria-label="Kịch bản thao tác Live Demo 4 bước">
        <div class="full-chapter-head">
          <h3 class="full-chapter-title">Phụ lục nói nối tiếp: Live Demo 4 bước trên tệp thật</h3>
          <span class="full-chapter-sub">${demoWordsEn} từ EN · 4 kịch bản kiểm chứng</span>
        </div>
        ${DEMO_SCRIPTS.map((d) => {
          const enSpans = d.segments
            .map(
              (seg, idx) =>
                `<span class="full-sent-span" data-kind="demo" data-item-id="${escapeHtml(d.id)}" data-seg-idx="${idx}">${escapeHtml(seg.en)}</span>`,
            )
            .join(' ');
          const viSpans = d.segments
            .map(
              (seg, idx) =>
                `<span class="full-sent-span" data-kind="demo" data-item-id="${escapeHtml(d.id)}" data-seg-idx="${idx}">${escapeHtml(seg.vi)}</span>`,
            )
            .join(' ');
          const notesHtml = fullShowNotes
            ? `<div class="full-notes-row"><p class="stage-cue"><strong>Thao tác chuột:</strong> ${escapeHtml(d.clicksVi)}</p></div>`
            : '';
          return `
            <article class="full-slide-block" data-full-kind="demo" data-full-id="${escapeHtml(d.id)}">
              <div class="full-slide-top">
                <span class="full-slide-tag">
                  <span class="badge">${escapeHtml(d.durationLabel)}</span>
                  <span>${escapeHtml(d.titleVi)}</span>
                </span>
                <div class="seg-actions">
                  <button type="button" class="chip-btn" data-action="play-item" data-kind="demo" data-item-id="${escapeHtml(d.id)}">🔊 Đọc bước này</button>
                </div>
              </div>
              ${notesHtml}
              <p class="full-prose-en">${enSpans}</p>
              <p class="full-prose-vi">${viSpans}</p>
            </article>`;
        }).join('')}
      </section>`
    : '';

  const qaChapterHtml = fullIncludeQa
    ? `
      <section class="full-chapter" id="full-chap-qa" aria-label="Kịch bản trả lời ${QA_SCRIPTS.length} câu Hỏi Đáp Hội đồng">
        <div class="full-chapter-head">
          <h3 class="full-chapter-title">Phụ lục Phản biện: ${QA_SCRIPTS.length} Kịch bản Trả lời Hỏi Đáp Hội đồng</h3>
          <span class="full-chapter-sub">${qaWordsEn} từ EN · ${QA_SCRIPTS.length} câu hỏi trọng tâm</span>
        </div>
        ${QA_SCRIPTS.map((q) => {
          const enSpans = q.segments
            .map(
              (seg, idx) =>
                `<span class="full-sent-span" data-kind="qa" data-item-id="${escapeHtml(q.id)}" data-seg-idx="${idx}">${escapeHtml(seg.en)}</span>`,
            )
            .join(' ');
          const viSpans = q.segments
            .map(
              (seg, idx) =>
                `<span class="full-sent-span" data-kind="qa" data-item-id="${escapeHtml(q.id)}" data-seg-idx="${idx}">${escapeHtml(seg.vi)}</span>`,
            )
            .join(' ');
          const notesHtml = fullShowNotes
            ? `<div class="full-notes-row"><p class="qa-intuition"><strong>Ý cốt lõi:</strong> ${escapeHtml(q.intuitionVi)}</p></div>`
            : '';
          return `
            <article class="full-slide-block" data-full-kind="qa" data-full-id="${escapeHtml(q.id)}">
              <div class="full-slide-top">
                <span class="full-slide-tag">
                  <span class="badge">${escapeHtml(q.code)}</span>
                  <span>${escapeHtml(q.questionEn)} · (${escapeHtml(q.questionVi)})</span>
                </span>
                <div class="seg-actions">
                  <button type="button" class="chip-btn" data-action="jump-thesis" data-page="${resolveThesisPage(q)}">${escapeHtml(q.refLabel)}</button>
                  <button type="button" class="chip-btn" data-action="play-item" data-kind="qa" data-item-id="${escapeHtml(q.id)}">🔊 Đọc câu trả lời</button>
                </div>
              </div>
              ${notesHtml}
              <p class="full-prose-en">${enSpans}</p>
              <p class="full-prose-vi">${viSpans}</p>
            </article>`;
        }).join('')}
      </section>`
    : '';

  fullScriptStage.innerHTML = `
    <div class="full-script-controls">
      <div class="full-script-meta">
        <span class="badge">${TOTAL_SLIDES} Slide · ${slideWordsEn.toLocaleString('vi-VN')} từ EN · ~${totalMinLabel} phút${fullIncludeDemo ? ` · +4 Demo (${demoWordsEn} từ)` : ''}${fullIncludeQa ? ` · +${QA_SCRIPTS.length} Q&A (${qaWordsEn} từ)` : ''}</span>
        <div class="seg" role="group" aria-label="Chế độ ngôn ngữ toàn văn">
          <button type="button" data-action="set-full-lang" data-mode="both" aria-pressed="${String(displayMode === 'both')}">Song ngữ EN·VI</button>
          <button type="button" data-action="set-full-lang" data-mode="en" aria-pressed="${String(displayMode === 'en')}">Chỉ EN</button>
          <button type="button" data-action="set-full-lang" data-mode="vi" aria-pressed="${String(displayMode === 'vi')}">Chỉ VI</button>
        </div>
        <button type="button" class="btn btn-sm ${scriptWide ? 'btn-primary' : ''}" data-action="toggle-wide-script" aria-pressed="${String(scriptWide)}">
          ${scriptWide ? '⤡ Xem cạnh Slide PDF' : '⤢ Đọc rộng toàn trang'}
        </button>
      </div>

      <div class="full-script-actions">
        <button type="button" class="btn btn-sm btn-primary" data-action="play-full-from-start">▶ Đọc liền một mạch (S1 → S${TOTAL_SLIDES})</button>
        <button type="button" class="btn btn-sm" data-action="toggle-full-notes" aria-pressed="${String(fullShowNotes)}">
          ${fullShowNotes ? '✓ Cử chỉ & ý nhớ' : '+ Hiện cử chỉ & ý nhớ'}
        </button>
        <button type="button" class="btn btn-sm" data-action="toggle-full-demo" aria-pressed="${String(fullIncludeDemo)}">
          ${fullIncludeDemo ? '✓ +4 bước Demo' : '+ Gộp 4 bước Demo'}
        </button>
        <button type="button" class="btn btn-sm" data-action="toggle-full-qa" aria-pressed="${String(fullIncludeQa)}">
          ${fullIncludeQa ? `✓ +${QA_SCRIPTS.length} Hỏi Đáp` : `+ Gộp ${QA_SCRIPTS.length} Hỏi Đáp`}
        </button>
        <span class="copy">
          <button type="button" class="btn btn-sm copy-button" command="--copy" commandfor="full-copy-en">Copy EN</button>
          <span class="tip" role="status"></span>
        </span>
        <span class="copy">
          <button type="button" class="btn btn-sm copy-button" command="--copy" commandfor="full-copy-vi">Copy VI</button>
          <span class="tip" role="status"></span>
        </span>
        <span class="copy">
          <button type="button" class="btn btn-sm copy-button" command="--copy" commandfor="full-copy-bi">Copy Song ngữ</button>
          <span class="tip" role="status"></span>
        </span>
        <button type="button" class="btn btn-sm" data-action="print-full-script">🖨️ In A4 / PDF</button>
        <textarea id="full-copy-en" readonly class="sr-only" aria-label="Toàn văn bài nói Tiếng Anh">${escapeHtml(plainEn)}</textarea>
        <textarea id="full-copy-vi" readonly class="sr-only" aria-label="Toàn văn bài nói Tiếng Việt">${escapeHtml(plainVi)}</textarea>
        <textarea id="full-copy-bi" readonly class="sr-only" aria-label="Toàn văn bài nói Song ngữ">${escapeHtml(plainBi)}</textarea>
      </div>

      <div class="full-jump-strip" aria-label="Nhảy nhanh tới từng phần của toàn văn bài nói">
        ${FULL_SCRIPT_CHAPTERS.map(
          (chap) =>
            `<button type="button" class="full-jump-pill" data-action="jump-full-chap" data-chap="${escapeHtml(chap.key)}">${escapeHtml(chap.short)}</button>`,
        ).join('')}
        ${fullIncludeDemo ? `<button type="button" class="full-jump-pill" data-action="jump-full-chap" data-chap="demo">+ 4 bước Demo</button>` : ''}
        ${fullIncludeQa ? `<button type="button" class="full-jump-pill" data-action="jump-full-chap" data-chap="qa">+ ${QA_SCRIPTS.length} Hỏi Đáp</button>` : ''}
      </div>
    </div>
    ${chaptersHtml}
    ${demoChapterHtml}
    ${qaChapterHtml}
  `;
  refreshSpeakingHighlight();
}

// --- Demo Tab Renderer ---
function renderDemoTab() {
  const bannerHtml = `
    <div class="demo-kit-banner">
      <p><strong>Bộ dữ liệu Demo 10 tệp (đã xác thực 10/10 trên HF Space):</strong> <code>artifacts\\demo_kit\\</code> gồm <code>01_pdf_scanner\\01..04</code> (chọn cả 4 tệp để chạy song song 2 làn), <code>02_email_gateway_eml\\01..04</code> và <code>03_bonus_qa\\01..02</code> (mật khẩu tệp mã hóa: <code>Ctu2026!Safe</code>).</p>
      <div>
        <button type="button" class="btn btn-sm btn-primary" data-action="open-guide">Mở Sổ tay dự án</button>
      </div>
    </div>
  `;
  demoStage.innerHTML =
    bannerHtml +
    DEMO_SCRIPTS.map(
      (d) => `
    <section class="demo-card" aria-label="${escapeHtml(d.titleEn)}">
      <div class="demo-head">
        <h2 class="demo-title">${escapeHtml(d.titleEn)}</h2>
        <span class="badge">${escapeHtml(d.durationLabel)}</span>
      </div>
      <p class="slide-sub-vi">${escapeHtml(d.titleVi)}</p>
      <p class="stage-cue"><strong>Thao tác chuột:</strong> ${escapeHtml(d.clicksVi)}</p>
      <div>
        <button type="button" class="btn btn-sm" data-action="play-item" data-kind="demo" data-item-id="${escapeHtml(d.id)}">▶ Đọc kịch bản bước này</button>
      </div>
      <div class="segments-list">
        ${buildSegmentCardsHtml('demo', d.id, d.segments)}
      </div>
    </section>
  `,
    ).join('');
}

// --- Q&A Tab Renderer ---
function renderQaTab(query = '') {
  const qNorm = query.trim().toLowerCase();
  const filtered = qNorm
    ? QA_SCRIPTS.filter((item) =>
        [
          item.code,
          item.questionEn,
          item.questionVi,
          item.intuitionVi,
          item.refLabel,
          ...item.segments.flatMap((s) => [s.en, s.vi]),
        ]
          .join(' ')
          .toLowerCase()
          .includes(qNorm),
      )
    : QA_SCRIPTS;

  if (!filtered.length) {
    qaStage.innerHTML = `<p class="status-note">Không tìm thấy câu hỏi nào khớp "${escapeHtml(query)}".</p>`;
    return;
  }

  qaStage.innerHTML = filtered
    .map(
      (q, idx) => `
      <details class="qa-card" ${idx === 0 && !qNorm ? 'open' : ''}>
        <summary>${escapeHtml(q.code)}. ${escapeHtml(q.questionEn)}</summary>
        <div class="details-body">
          <p class="qa-q-vi">${escapeHtml(q.questionVi)}</p>
          <p class="qa-intuition"><strong>Giải thích đời sống:</strong> ${escapeHtml(q.intuitionVi)}</p>
          <div class="qa-tools">
            <button type="button" class="btn btn-sm" data-action="play-item" data-kind="qa" data-item-id="${escapeHtml(q.id)}">▶ Đọc câu trả lời ${escapeHtml(q.code)}</button>
            <button type="button" class="btn btn-sm" data-action="jump-thesis" data-page="${resolveThesisPage(q)}">Xem Luận văn (${escapeHtml(q.refLabel)})</button>
          </div>
          <div class="segments-list">
            ${buildSegmentCardsHtml('qa', q.id, q.segments)}
          </div>
        </div>
      </details>
    `,
    )
    .join('');
  refreshSpeakingHighlight();
}

// --- Translation Mode ---
function setDisplayMode(mode, { fromGuide = false } = {}) {
  displayMode = ['both', 'en', 'vi'].includes(mode) ? mode : 'both';
  scriptPane.setAttribute('data-lang-mode', displayMode);
  for (const [key, btn] of Object.entries(langModeBtns)) {
    btn.setAttribute('aria-pressed', String(key === displayMode));
  }
  if (!fromGuide && guideApi && typeof guideApi.setLangMode === 'function') {
    guideApi.setLangMode(displayMode, { notify: false });
  }
  renderFullScriptTab();
  syncUrl();
}

// --- Web Speech API (TTS) ---
const PREFERRED_EN = ['google us english', 'microsoft aria', 'microsoft jenny', 'microsoft guy', 'samantha', 'alex', 'microsoft zira'];
const PREFERRED_VI = ['microsoft hoaimy', 'microsoft namminh', 'linh', 'google tiếng việt', 'microsoft an'];

function scoreVoice(voice, lang) {
  const name = voice.name.toLowerCase();
  const list = lang === 'vi' ? PREFERRED_VI : PREFERRED_EN;
  const idx = list.findIndex((p) => name.includes(p));
  if (idx !== -1) return 100 - idx * 5;
  if (lang === 'en' && voice.lang.toLowerCase() === 'en-us') return 50;
  if (lang === 'vi' && voice.lang.toLowerCase().startsWith('vi')) return 60;
  return 10;
}

function getVoicesForLang(lang) {
  const prefix = lang === 'vi' ? 'vi' : 'en';
  return availableVoices
    .filter((v) => v.lang && v.lang.toLowerCase().startsWith(prefix))
    .sort((a, b) => scoreVoice(b, lang) - scoreVoice(a, lang));
}

function populateVoices() {
  if (!hasSpeech) {
    ttsPlayBtn.disabled = true;
    ttsVoiceSelect.innerHTML = '<option value="">Trình duyệt không hỗ trợ TTS</option>';
    return;
  }
  availableVoices = window.speechSynthesis.getVoices() || [];
  const matching = getVoicesForLang(readLang);

  if (matching.length) {
    const prev = selectedVoiceURI[readLang];
    const validPrev = matching.some((v) => v.voiceURI === prev);
    const chosen = validPrev ? prev : matching[0].voiceURI;
    selectedVoiceURI[readLang] = chosen;
    ttsVoiceSelect.innerHTML = matching
      .map((v) => `<option value="${escapeHtml(v.voiceURI)}" ${v.voiceURI === chosen ? 'selected' : ''}>${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`)
      .join('');
    ttsVoiceNotice.hidden = true;
  } else {
    ttsVoiceSelect.innerHTML = `<option value="">${readLang === 'vi' ? 'Chưa có giọng Tiếng Việt' : 'Giọng mặc định hệ thống'}</option>`;
    if (readLang === 'vi' && availableVoices.length > 0 && !allowFallbackViVoice) {
      ttsVoiceNoticeText.textContent =
        'Trình duyệt máy này chưa cài giọng đọc Tiếng Việt (trên iPhone Safari hoặc Microsoft Edge có sẵn giọng Việt). Vẫn có thể xem bản dịch Tiếng Việt bên dưới và bật Đọc EN để luyện phát âm chuẩn.';
      ttsVoiceNotice.hidden = false;
    } else {
      ttsVoiceNotice.hidden = true;
    }
  }
}

function setReadLang(lang) {
  readLang = lang === 'vi' ? 'vi' : 'en';
  allowFallbackViVoice = false;
  ttsLangEnBtn.setAttribute('aria-pressed', String(readLang === 'en'));
  ttsLangViBtn.setAttribute('aria-pressed', String(readLang === 'vi'));
  populateVoices();
  if (speechState === 'playing') {
    speakSegment(activeTrack.kind, activeTrack.itemId, activeTrack.segIdx);
  }
}

function getSegmentsForTrack(kind, itemId) {
  if (kind === 'slide') {
    const s = SLIDE_SCRIPTS.find((x) => x.id === Number(itemId));
    return s ? s.segments : [];
  }
  if (kind === 'demo') {
    const d = DEMO_SCRIPTS.find((x) => x.id === String(itemId));
    return d ? d.segments : [];
  }
  if (kind === 'qa') {
    const q = QA_SCRIPTS.find((x) => x.id === String(itemId));
    return q ? q.segments : [];
  }
  return [];
}

function clearSpeakingHighlights() {
  scriptPane
    .querySelectorAll(
      '.seg-card[data-speaking], .seg-card[data-paused], .full-slide-block[data-speaking], .full-slide-block[data-paused], .full-sent-span[data-speaking]',
    )
    .forEach((el) => {
      el.removeAttribute('data-speaking');
      el.removeAttribute('data-paused');
    });
}

function refreshSpeakingHighlight() {
  clearSpeakingHighlights();
  if (speechState === 'idle') return;
  const attrName = speechState === 'playing' ? 'data-speaking' : 'data-paused';
  const selector = `.seg-card[data-kind="${activeTrack.kind}"][data-item-id="${activeTrack.itemId}"][data-seg-idx="${activeTrack.segIdx}"]`;
  const card = scriptPane.querySelector(selector);
  if (card) {
    card.setAttribute(attrName, 'true');
    if (activeSectionIdx !== 1) {
      card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }
  const fullBlock = scriptPane.querySelector(
    `.full-slide-block[data-full-kind="${activeTrack.kind}"][data-full-id="${activeTrack.itemId}"]`,
  );
  if (fullBlock) {
    fullBlock.setAttribute(attrName, 'true');
    const sentSpan = fullBlock.querySelector(
      `.full-sent-span[data-kind="${activeTrack.kind}"][data-item-id="${activeTrack.itemId}"][data-seg-idx="${activeTrack.segIdx}"]`,
    );
    if (sentSpan && speechState === 'playing') {
      sentSpan.setAttribute('data-speaking', 'true');
    }
    if (activeSectionIdx === 1) {
      fullBlock.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }
}

function updateTransportButtons() {
  if (!hasSpeech) return;
  if (speechState === 'playing') {
    ttsPlayBtn.textContent = '▶ Đang đọc';
    ttsPlayBtn.disabled = true;
    ttsPauseBtn.disabled = false;
    ttsStopBtn.disabled = false;
  } else if (speechState === 'paused') {
    ttsPlayBtn.textContent = '▶ Tiếp tục';
    ttsPlayBtn.disabled = false;
    ttsPauseBtn.disabled = true;
    ttsStopBtn.disabled = false;
  } else {
    ttsPlayBtn.textContent = '▶ Đọc';
    ttsPlayBtn.disabled = false;
    ttsPauseBtn.disabled = true;
    ttsStopBtn.disabled = true;
  }
}

function stopSpeech() {
  speechToken++;
  clearTimeout(autoNextTimer);
  autoNextTimer = null;
  activeUtterance = null;
  if (hasSpeech) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore cancel errors on inactive engines
    }
  }
  speechState = 'idle';
  clearSpeakingHighlights();
  updateTransportButtons();
}

function pauseSpeech() {
  if (speechState !== 'playing') return;
  speechToken++;
  clearTimeout(autoNextTimer);
  autoNextTimer = null;
  activeUtterance = null;
  if (hasSpeech) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  speechState = 'paused';
  refreshSpeakingHighlight();
  updateTransportButtons();
}

function speakSegment(kind, itemId, segIdx) {
  if (!hasSpeech) return;
  populateVoices();

  const matchingVoices = getVoicesForLang(readLang);
  if (readLang === 'vi' && availableVoices.length > 0 && matchingVoices.length === 0 && !allowFallbackViVoice) {
    ttsVoiceNotice.hidden = false;
    stopSpeech();
    return;
  }

  const segments = getSegmentsForTrack(kind, itemId);
  if (!segments.length || segIdx < 0 || segIdx >= segments.length) {
    stopSpeech();
    return;
  }

  speechToken++;
  const myToken = speechToken;
  clearTimeout(autoNextTimer);
  autoNextTimer = null;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }

  activeTrack = { kind, itemId, segIdx };
  speechState = 'playing';
  refreshSpeakingHighlight();
  updateTransportButtons();

  const text = readLang === 'vi' ? segments[segIdx].vi : segments[segIdx].en;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = readLang === 'vi' ? 'vi-VN' : 'en-US';
  utter.rate = Number(ttsRateSelect.value) || 1.0;

  const chosenURI = selectedVoiceURI[readLang];
  const chosenVoice = matchingVoices.find((v) => v.voiceURI === chosenURI) || matchingVoices[0] || null;
  if (chosenVoice) utter.voice = chosenVoice;

  utter.onend = () => {
    if (myToken !== speechToken) return;
    if (segIdx + 1 < segments.length) {
      speakSegment(kind, itemId, segIdx + 1);
      return;
    }
    const chainAllSlides = activeSectionIdx === 1 || ttsAutoNextCheckbox.checked;
    if (kind === 'slide' && chainAllSlides && Number(itemId) < TOTAL_SLIDES) {
      const nextId = Number(itemId) + 1;
      autoNextTimer = setTimeout(() => {
        if (myToken !== speechToken) return;
        selectSlide(nextId, { syncPdf: !scriptWide, stopAudio: false });
        speakSegment('slide', nextId, 0);
      }, 750);
      return;
    }
    if (kind === 'slide' && activeSectionIdx === 1 && fullIncludeDemo && DEMO_SCRIPTS.length > 0) {
      autoNextTimer = setTimeout(() => {
        if (myToken !== speechToken) return;
        speakSegment('demo', DEMO_SCRIPTS[0].id, 0);
      }, 850);
      return;
    }
    if (kind === 'demo' && activeSectionIdx === 1) {
      const curDemoIdx = DEMO_SCRIPTS.findIndex((d) => d.id === String(itemId));
      if (curDemoIdx >= 0 && curDemoIdx + 1 < DEMO_SCRIPTS.length) {
        const nextDemoId = DEMO_SCRIPTS[curDemoIdx + 1].id;
        autoNextTimer = setTimeout(() => {
          if (myToken !== speechToken) return;
          speakSegment('demo', nextDemoId, 0);
        }, 750);
        return;
      }
    }
    stopSpeech();
  };

  utter.onerror = (event) => {
    if (myToken !== speechToken) return;
    if (event.error === 'interrupted' || event.error === 'canceled') return;
    stopSpeech();
  };

  activeUtterance = utter;
  window.speechSynthesis.speak(utter);
}

function speakStandaloneText(text, lang = 'vi') {
  if (!hasSpeech || !text) return;
  availableVoices = window.speechSynthesis.getVoices() || [];
  speechToken++;
  const myToken = speechToken;
  clearTimeout(autoNextTimer);
  autoNextTimer = null;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
  clearSpeakingHighlights();
  speechState = 'playing';
  updateTransportButtons();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang === 'vi' ? 'vi-VN' : 'en-US';
  utter.rate = Number(ttsRateSelect.value) || 1.0;
  const matching = getVoicesForLang(lang);
  if (matching.length) utter.voice = matching[0];

  utter.onend = () => {
    if (myToken !== speechToken) return;
    stopSpeech();
  };
  utter.onerror = (event) => {
    if (myToken !== speechToken) return;
    if (event.error === 'interrupted' || event.error === 'canceled') return;
    stopSpeech();
  };

  activeUtterance = utter;
  window.speechSynthesis.speak(utter);
}

// --- Stopwatch ---
function formatClock(ms) {
  const totalSec = Math.floor(ms / 1000);
  const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const secs = String(totalSec % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

function updateStopwatchLabel() {
  const elapsed = swRunning ? swElapsedMs + (Date.now() - swStartedAt) : swElapsedMs;
  stopwatchBtn.textContent = `⏱ ${formatClock(elapsed)}`;
  stopwatchBtn.setAttribute('data-running', String(swRunning));
}

stopwatchBtn.addEventListener('click', () => {
  if (swRunning) {
    swElapsedMs += Date.now() - swStartedAt;
    swRunning = false;
    clearInterval(swInterval);
  } else {
    swStartedAt = Date.now();
    swRunning = true;
    swInterval = setInterval(updateStopwatchLabel, 500);
  }
  updateStopwatchLabel();
});

stopwatchResetBtn.addEventListener('click', () => {
  swRunning = false;
  swElapsedMs = 0;
  clearInterval(swInterval);
  updateStopwatchLabel();
});

// --- Event Wiring ---
tabThesis.addEventListener('click', () => selectDoc('thesis'));
tabSlides.addEventListener('click', () => selectDoc('slides', { targetPage: currentSlideId, openScript: true }));
if (tabFullScript) {
  tabFullScript.addEventListener('click', () => selectDoc('fullscript'));
}
if (tabGuide) {
  tabGuide.addEventListener('click', () => selectDoc('guide', { openScript: false }));
}
if (docLangEnBtn) {
  docLangEnBtn.addEventListener('click', () => setDocLang('en'));
}
if (docLangViBtn) {
  docLangViBtn.addEventListener('click', () => setDocLang('vi'));
}
toggleScriptBtn.addEventListener('click', () => {
  scriptOpen = !scriptOpen;
  if (!scriptOpen) {
    stopSpeech();
    mobilePdfCollapsed = false;
    scriptWide = false;
  }
  updateViewerMode();
});

toggleNativeFrameBtn.addEventListener('click', () => {
  forceNativeDesktop = !forceNativeDesktop;
  updateViewerMode();
});

restoreCanvasBtn.addEventListener('click', () => {
  forceNativeDesktop = false;
  updateViewerMode();
});

toggleMobilePdfBtn.addEventListener('click', () => {
  mobilePdfCollapsed = !mobilePdfCollapsed;
  updateViewerMode();
});

prevPageBtn.addEventListener('click', () => renderCanvasPage(currentPage - 1));
nextPageBtn.addEventListener('click', () => renderCanvasPage(currentPage + 1));
pageInput.addEventListener('change', () => renderCanvasPage(Number(pageInput.value) || 1));
zoomOutBtn.addEventListener('click', () => {
  zoomFactor = Math.max(0.6, +(zoomFactor - 0.2).toFixed(2));
  renderCanvasPage(currentPage, { syncSlideFromPdf: false });
});
zoomFitBtn.addEventListener('click', () => {
  zoomFactor = 1.0;
  renderCanvasPage(currentPage, { syncSlideFromPdf: false });
});
zoomInBtn.addEventListener('click', () => {
  zoomFactor = Math.min(2.4, +(zoomFactor + 0.2).toFixed(2));
  renderCanvasPage(currentPage, { syncSlideFromPdf: false });
});

// Delegated interactions inside Script Panel
slideStrip.addEventListener('click', (event) => {
  const pill = event.target.closest('[data-slide-id]');
  if (!pill) return;
  selectSlide(Number(pill.dataset.slideId), { syncPdf: true, stopAudio: true });
});

scriptPane.addEventListener('click', (event) => {
  const btn = event.target.closest('button[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;

  if (action === 'prev-slide') {
    selectSlide(currentSlideId - 1, { syncPdf: true, stopAudio: true });
    return;
  }
  if (action === 'next-slide') {
    selectSlide(currentSlideId + 1, { syncPdf: true, stopAudio: true });
    return;
  }
  if (action === 'open-full-script') {
    activateSectionTab(1, { focusTab: false });
    return;
  }
  if (action === 'toggle-wide-script') {
    if (activeDoc === 'fullscript') {
      selectDoc('slides', { targetPage: currentSlideId, openScript: true });
      activateSectionTab(1);
    } else {
      scriptWide = !scriptWide;
      updateViewerMode();
      renderFullScriptTab();
    }
    return;
  }
  if (action === 'set-full-lang') {
    setDisplayMode(btn.dataset.mode || 'both');
    return;
  }
  if (action === 'toggle-full-notes') {
    fullShowNotes = !fullShowNotes;
    renderFullScriptTab();
    return;
  }
  if (action === 'toggle-full-demo') {
    fullIncludeDemo = !fullIncludeDemo;
    renderFullScriptTab();
    return;
  }
  if (action === 'toggle-full-qa') {
    fullIncludeQa = !fullIncludeQa;
    renderFullScriptTab();
    return;
  }
  if (action === 'print-full-script') {
    window.print();
    return;
  }
  if (action === 'play-full-from-start') {
    selectSlide(1, { syncPdf: !scriptWide, stopAudio: true });
    speakSegment('slide', 1, 0);
    return;
  }
  if (action === 'sync-full-slide') {
    const sid = Number(btn.dataset.slideId) || 1;
    if (scriptWide) scriptWide = false;
    selectDoc('slides', { targetPage: sid, openScript: true });
    selectSlide(sid, { syncPdf: true, stopAudio: false });
    return;
  }
  if (action === 'jump-full-chap') {
    const chapKey = btn.dataset.chap || 'opening';
    const chapEl = document.getElementById(`full-chap-${chapKey}`);
    if (chapEl) chapEl.scrollIntoView({ block: 'start', behavior: 'smooth' });
    return;
  }
  if (action === 'open-slide-pdf') {
    const sid = Number(btn.dataset.slideId) || currentSlideId;
    selectDoc('slides', { targetPage: sid, openScript: true });
    return;
  }
  if (action === 'jump-thesis') {
    const pg = Number(btn.dataset.page) || 1;
    forceNativeDesktop = false;
    selectDoc('thesis', { targetPage: pg, openScript: true });
    return;
  }
  if (action === 'open-guide') {
    selectDoc('guide', { openScript: false });
    return;
  }
  if (action === 'peek') {
    const card = btn.closest('.seg-card');
    if (!card) return;
    const isPeek = card.getAttribute('data-peek') === 'true';
    card.setAttribute('data-peek', String(!isPeek));
    btn.setAttribute('aria-expanded', String(!isPeek));
    return;
  }
  if (action === 'speak-seg') {
    const card = btn.closest('.seg-card');
    if (!card) return;
    const kind = card.dataset.kind;
    const itemId = kind === 'slide' ? Number(card.dataset.itemId) : card.dataset.itemId;
    const segIdx = Number(card.dataset.segIdx) || 0;
    speakSegment(kind, itemId, segIdx);
    return;
  }
  if (action === 'play-item') {
    const kind = btn.dataset.kind;
    const itemId = kind === 'slide' ? Number(btn.dataset.itemId) : btn.dataset.itemId;
    speakSegment(kind, itemId, 0);
  }
});

Object.entries(langModeBtns).forEach(([mode, btn]) => {
  btn.addEventListener('click', () => setDisplayMode(mode));
});

ttsPlayBtn.addEventListener('click', () => {
  if (speechState === 'paused') {
    speakSegment(activeTrack.kind, activeTrack.itemId, activeTrack.segIdx);
    return;
  }
  if (activeSectionIdx === 0) {
    speakSegment('slide', currentSlideId, 0);
  } else if (activeSectionIdx === 1) {
    speakSegment('slide', currentSlideId || 1, 0);
  } else if (activeSectionIdx === 2) {
    speakSegment('demo', DEMO_SCRIPTS[0].id, 0);
  } else {
    const openQa = qaStage.querySelector('details.qa-card[open] .seg-card');
    const itemId = openQa ? openQa.dataset.itemId : QA_SCRIPTS[0].id;
    speakSegment('qa', itemId, 0);
  }
});

ttsPauseBtn.addEventListener('click', pauseSpeech);
ttsStopBtn.addEventListener('click', stopSpeech);
ttsLangEnBtn.addEventListener('click', () => setReadLang('en'));
ttsLangViBtn.addEventListener('click', () => setReadLang('vi'));

ttsVoiceSelect.addEventListener('change', () => {
  selectedVoiceURI[readLang] = ttsVoiceSelect.value;
  if (speechState === 'playing') {
    speakSegment(activeTrack.kind, activeTrack.itemId, activeTrack.segIdx);
  }
});

ttsRateSelect.addEventListener('change', () => {
  if (speechState === 'playing') {
    speakSegment(activeTrack.kind, activeTrack.itemId, activeTrack.segIdx);
  }
});

ttsSwitchEnBtn.addEventListener('click', () => {
  setReadLang('en');
  if (activeSectionIdx === 0 || activeSectionIdx === 1) speakSegment('slide', currentSlideId, 0);
});

ttsForceViBtn.addEventListener('click', () => {
  allowFallbackViVoice = true;
  ttsVoiceNotice.hidden = true;
  if (activeSectionIdx === 0 || activeSectionIdx === 1) speakSegment('slide', currentSlideId, 0);
});

qaSearch.addEventListener('input', () => renderQaTab(qaSearch.value));

// Keyboard navigation for Slide/Page sync when not typing or in tablist
document.addEventListener('keydown', (event) => {
  if (activeDoc === 'guide') return;
  const tag = event.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target.closest('[role="tablist"]')) {
    return;
  }
  if (!shouldUseCanvasMode()) return;
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    if (activeDoc === 'slides') selectSlide(currentSlideId + 1, { syncPdf: true, stopAudio: true });
    else renderCanvasPage(currentPage + 1);
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    if (activeDoc === 'slides') selectSlide(currentSlideId - 1, { syncPdf: true, stopAudio: true });
    else renderCanvasPage(currentPage - 1);
  }
});

let lastResizeW = window.innerWidth;
let lastCanvasMode = shouldUseCanvasMode();
let resizeTimer = null;

window.addEventListener('resize', () => {
  const curW = window.innerWidth;
  const curCanvas = shouldUseCanvasMode();
  if (Math.abs(curW - lastResizeW) <= 2 && curCanvas === lastCanvasMode) return;
  lastResizeW = curW;
  lastCanvasMode = curCanvas;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (activeDoc === 'guide') return;
    if (shouldUseCanvasMode() && currentPdf) {
      renderCanvasPage(currentPage, { syncSlideFromPdf: false });
    } else {
      updateViewerMode(currentPage);
    }
  }, 140);
});

window.addEventListener('pagehide', stopSpeech);
window.addEventListener('beforeunload', stopSpeech);

if (hasSpeech) {
  populateVoices();
  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', populateVoices);
  }
  setTimeout(populateVoices, 300);
}

// Open translation/voice/stopwatch drawer by default on desktop (>= 960px), keep compact on mobile
if (ttsMoreDetails && !isTouchOrNarrow()) {
  ttsMoreDetails.open = true;
}

// Interactive Bilingual Project Atlas ("Sổ tay dự án Song ngữ EN + VI")
guideApi = initProjectGuide({
  container: guideShell,
  initialSubTab: activeGuideSlug,
  initialLangMode: displayMode,
  onOpenSlide: (sid) => {
    const clamped = Math.max(1, Math.min(TOTAL_SLIDES, Number(sid) || 1));
    currentSlideId = clamped;
    activateSectionTab(0);
    selectDoc('slides', { targetPage: clamped, openScript: true });
  },
  onOpenThesisPage: (pg, targetLang = null) => {
    const rawPg = Number(pg) || 1;
    let mapped = rawPg;
    if (targetLang === 'en' || targetLang === 'vi') {
      if (docLang !== targetLang) {
        docLang = targetLang;
        updateDocLangButtons();
      }
      mapped = rawPg;
    } else if (docLang === 'vi' && rawPg >= 60) {
      mapped = rawPg - 1;
    }
    const clamped = Math.max(1, Math.min(getDocSpec('thesis').pages, mapped));
    forceNativeDesktop = false;
    selectDoc('thesis', { targetPage: clamped, openScript: true });
  },
  onOpenFullScript: () => {
    selectDoc('fullscript');
  },
  onSpeakText: (text, lang) => speakStandaloneText(text, lang === 'en' ? 'en' : 'vi'),
  onSpeakVi: (text) => speakStandaloneText(text, 'vi'),
  onLangModeChange: (mode) => setDisplayMode(mode, { fromGuide: true }),
  onSubTabChange: (slug) => {
    activeGuideSlug = slug;
    if (activeDoc === 'guide') syncUrl();
  },
});

// Initial boot
renderCurrentSlide();
renderFullScriptTab();
renderDemoTab();
renderQaTab();
activateSectionTab(activeSectionIdx);
setDisplayMode(displayMode);
updateTransportButtons();
selectDoc(activeDoc, { targetPage: currentPage, openScript: scriptOpen });
