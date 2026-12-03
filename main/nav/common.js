/* ==========================================================================
   common.js — Shared helpers used across all IStories pages.
   Loaded as a classic script (in <head>) so every page can use these globals.
   Keep this file page-independent: it must not rely on variables that only
   exist on a single page (except the ones resolved lazily at call time).
   ========================================================================== */

/* --------------------------------------------------------------------------
   Toast notifications
   --------------------------------------------------------------------------
   Styling is injected once (id="ist-toast-styles") so the toasts look the same
   on every page and no longer depend on a page defining @keyframes
   slideIn/slideOut. Toasts stack in the top-right corner, show an icon + a
   draining progress bar, and dismiss as soon as the user taps/clicks them.
   -------------------------------------------------------------------------- */

// How long a toast stays before it auto-hides (ms).
const IST_TOAST_MS = 4200;

const IST_TOAST_META = {
    success: { icon: 'fas fa-circle-check', label: 'Success' },
    error: { icon: 'fas fa-exclamation-circle', label: 'Error' },
    warning: { icon: 'fas fa-warning', label: 'Warning' },
    info: { icon: 'fas fa-info-circle', label: 'Information' }
};

/** Inject the shared toast stylesheet exactly once. */
function istToastEnsureStyles() {
    if (document.getElementById('ist-toast-styles')) return;

    const style = document.createElement('style');
    style.id = 'ist-toast-styles';
    style.textContent = `
        #ist-toast-container {
            position: fixed;
            top: 18px;
            right: 18px;
            z-index: 12000;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 12px;
            max-width: min(92vw, 420px);
            pointer-events: none;
        }
        .ist-toast {
            --ist-toast-accent: var(--primary, #09d9ba);
            position: relative;
            display: flex;
            align-items: flex-start;
            gap: 12px;
            width: 100%;
            padding: 13px 40px 13px 14px;
            border-radius: 14px;
            background: var(--card-bg, #868686);
            color: var(--text, #1f2937);
            border: 1px solid var(--border, #e5e7eb);
            border-left: 5px solid var(--ist-toast-accent);
            box-shadow: 0 14px 32px -12px rgba(0, 0, 0, .4), 0 2px 8px rgba(0, 0, 0, .08);
            pointer-events: auto;
            cursor: pointer;
            overflow: hidden;
            animation: istToastIn .32s cubic-bezier(.2, .8, .25, 1) both;
        }
        .ist-toast--success { --ist-toast-accent: var(--success, #10b981); }
        .ist-toast--error   { --ist-toast-accent: var(--danger, #ef4444); }
        .ist-toast--warning { --ist-toast-accent: var(--warning, #f59e0b); }
        .ist-toast--info    { --ist-toast-accent: var(--primary, #3b82f6); }
        .ist-toast.is-leaving { animation: istToastOut .28s ease forwards; }
        .ist-toast__icon {
            flex: 0 0 auto;
            width: 30px;
            height: 30px;
            display: grid;
            place-items: center;
            border-radius: 9px;
            font-size: 15px;
            color: #ffffff;
            background: var(--ist-toast-accent);
            margin-top: 1px;
        }
        .ist-toast__msg {
            margin: 0;
            font-size: .95rem;
            font-weight: 500;
            line-height: 1.45;
            word-break: break-word;
        }
        .ist-toast__close {
            position: absolute;
            top: 7px;
            right: 7px;
            width: 26px;
            height: 26px;
            display: grid;
            place-items: center;
            border: 0;
            border-radius: 8px;
            background: transparent;
            color: var(--text-light, #6b7280);
            font-size: 12px;
            cursor: pointer;
            transition: background-color .2s, color .2s;
        }
        .ist-toast__close:hover { background: var(--hover, rgba(0, 0, 0, .06)); color: var(--text, #1f2937); }
        .ist-toast__bar {
            position: absolute;
            left: 0;
            bottom: 0;
            height: 3px;
            width: 100%;
            background: var(--ist-toast-accent);
            transform-origin: left center;
            animation: istToastBar linear forwards;
        }
        @keyframes istToastIn {
            from { opacity: 0; transform: translateX(110%) scale(.98); }
            to   { opacity: 1; transform: none; }
        }
        @keyframes istToastOut {
            to { opacity: 0; transform: translateX(110%) scale(.98); }
        }
        @keyframes istToastBar {
            from { transform: scaleX(1); }
            to   { transform: scaleX(0); }
        }
        @media (prefers-reduced-motion: reduce) {
            .ist-toast, .ist-toast.is-leaving, .ist-toast__bar {
                animation-duration: .001ms !important;
            }
        }
    `;
    document.head.appendChild(style);
}

/** Get (or create) the fixed container that holds the toast stack. */
function istToastContainer() {
    let container = document.getElementById('ist-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'ist-toast-container';
        document.body.appendChild(container);
    }
    return container;
}

/** Play the exit animation and then remove the toast. */
function istDismissToast(toast) {
    if (!toast || toast.classList.contains('is-leaving')) return;
    toast.classList.add('is-leaving');
    const remove = () => { if (toast.parentNode) toast.remove(); };
    toast.addEventListener('animationend', remove, { once: true });
    setTimeout(remove, 420); // safety net if the animation never fires
}

/**
 * Show a temporary toast notification at the top-right of the screen.
 * The toast hides as soon as the user taps or clicks it.
 * @param {string} message - Text to display
 * @param {'success'|'error'|'warning'|'info'} [type='info'] - Notification style
 * @param {{duration?: number}} [options] - Optional overrides
 * @returns {HTMLElement} the toast element
 */
function showNotification(message, type = 'info', options = {}) {
    istToastEnsureStyles();

    const key = IST_TOAST_META[type] ? type : 'info';
    const meta = IST_TOAST_META[key];
    const duration = Number(options && options.duration) > 0
        ? Number(options.duration)
        : IST_TOAST_MS;

    // Route UI messages through the shared localization engine. Story text and
    // user content never reach this helper, so translating here is safe.
    const i18n = window.IStoriesI18n;
    const displayMessage = i18n && typeof i18n.translateMessage === 'function'
        ? i18n.translateMessage(message)
        : message;
    const dismissLabel = i18n && typeof i18n.translateMessage === 'function'
        ? i18n.translateMessage('Dismiss notification')
        : 'Dismiss notification';
    const tapLabel = i18n && typeof i18n.translateMessage === 'function'
        ? i18n.translateMessage('Tap to dismiss')
        : 'Tap to dismiss';

    const toast = document.createElement('div');
    toast.className = 'ist-toast ist-toast--' + key;
    toast.setAttribute('role', key === 'error' ? 'alert' : 'status');
    toast.setAttribute('aria-live', key === 'error' ? 'assertive' : 'polite');
    toast.title = tapLabel;
    toast.innerHTML =
        '<span class="ist-toast__icon"><i class="' + meta.icon + '"></i></span>' +
        '<p class="ist-toast__msg"></p>' +
        '<button type="button" class="ist-toast__close" aria-label="' + dismissLabel + '">' +
        '<i class="fas fa-xmark"></i></button>' +
        '<span class="ist-toast__bar" style="animation-duration:' + duration + 'ms"></span>';
    toast.querySelector('.ist-toast__msg').textContent = displayMessage;

    const container = istToastContainer();
    container.appendChild(toast);

    // Keep the stack short: drop the oldest toast once there are too many.
    const all = container.querySelectorAll('.ist-toast');
    if (all.length > 4) istDismissToast(all[0]);

    // Dismiss on the × button…
    toast.querySelector('.ist-toast__close').addEventListener('click', function (e) {
        e.stopPropagation();
        istDismissToast(toast);
    });

    // …and on any tap/click on the toast itself ("hide if touched by user").
    toast.addEventListener('click', function () { istDismissToast(toast); });
    toast.addEventListener('touchstart', function () { istDismissToast(toast); }, { passive: true });

    // Auto-hide.
    if (duration > 0) {
        setTimeout(function () { istDismissToast(toast); }, duration);
    }

    return toast;
}

/* ==========================================================================
   Language helpers (story `lang`) + text-to-speech
   ========================================================================== */

// Short story lang code -> BCP-47 locale used by speech synthesis.
const IST_LOCALES = {
    en: 'en-US', fr: 'fr-FR', es: 'es-ES', de: 'de-DE', it: 'it-IT',
    pt: 'pt-PT', ru: 'ru-RU', tr: 'tr-TR', ar: 'ar-SA', fa: 'fa-IR',
    ur: 'ur-PK', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR', hi: 'hi-IN',
    nl: 'nl-NL', pl: 'pl-PL', sv: 'sv-SE', el: 'el-GR', he: 'he-IL'
};

// Languages that are written right-to-left.
const IST_RTL_LANGS = ['ar', 'fa', 'ur', 'he'];

// Human readable names for story languages.
const IST_LANG_NAMES = {
    en: 'English', fr: 'French', es: 'Spanish', de: 'German', it: 'Italian',
    pt: 'Portuguese', ru: 'Russian', tr: 'Turkish', ar: 'Arabic', fa: 'Persian',
    ur: 'Urdu', zh: 'Chinese', ja: 'Japanese', ko: 'Korean', hi: 'Hindi',
    nl: 'Dutch', pl: 'Polish', sv: 'Swedish', el: 'Greek', he: 'Hebrew'
};

// Emoji flag used in language pickers/filters.
const IST_LANG_FLAGS = {
    en: '🇬🇧', fr: '🇫🇷', es: '🇪🇸', de: '🇩🇪', it: '🇮🇹', pt: '🇵🇹',
    ru: '🇷🇺', tr: '🇹🇷', ar: '🇸🇦', fa: '🇮🇷', ur: '🇵🇰', zh: '🇨🇳',
    ja: '🇯🇵', ko: '🇰🇷', hi: '🇮🇳', nl: '🇳🇱', pl: '🇵🇱', sv: '🇸🇪',
    el: '🇬🇷', he: '🇮'
};

// Preferred display order for language pickers/filters.
const IST_LANGUAGE_ORDER = [
    'en', 'fr', 'es', 'de', 'it', 'pt', 'ru', 'tr',
    'ar', 'fa', 'ur', 'he', 'zh', 'ja', 'ko', 'hi',
    'nl', 'pl', 'sv', 'el'
];

/**
 * Emoji flag for a story lang code (empty string when unknown).
 */
function langFlag(lang) {
    if (!lang) return '';
    const code = String(lang).toLowerCase().split('-')[0];
    return IST_LANG_FLAGS[code] || '';
}

/**
 * Human readable name for a story lang code (falls back to upper-case code).
 */
function langDisplayName(lang) {
    if (!lang) return 'English';
    const code = String(lang).toLowerCase().split('-')[0];
    if (window.IStoriesI18n && typeof window.IStoriesI18n.t === 'function') {
        const key = 'lang.' + code;
        const translated = window.IStoriesI18n.t(key);
        if (translated && translated !== key) return translated;
    }
    return IST_LANG_NAMES[code] || String(lang).toUpperCase();
}

/**
 * Convert a short story lang code (e.g. "ar") to a BCP-47 locale ("ar-SA").
 */
function langToLocale(lang) {
    if (!lang) return 'en-US';
    const code = String(lang).toLowerCase();
    if (IST_LOCALES[code]) return IST_LOCALES[code];
    return code; // already a full locale such as "en-US"
}

/**
 * Whether a language is written right-to-left.
 */
function isRtlLang(lang) {
    if (!lang) return false;
    return IST_RTL_LANGS.indexOf(String(lang).toLowerCase().split('-')[0]) !== -1;
}

/* --------------------------------------------------------------------------
   Text direction (RTL / LTR) for story and user content
   --------------------------------------------------------------------------
   The interface language decides the page layout (`<html dir>`), but a story
   can be written in a different language. These helpers detect the direction
   of the text itself using:
     1. the story's language metadata, when it matches the script in the text;
     2. the balance of RTL letters (Arabic/Hebrew/…) versus other letters;
     3. the first strong letter as a tie-breaker;
     4. the interface direction as a last resort.
   -------------------------------------------------------------------------- */

// RTL letters + presentation forms (Arabic, Hebrew, Syriac, Thaana, NKo, …).
const IST_RTL_TEXT_GLOBAL = /[\u0591-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/g;
const IST_RTL_TEXT_CHAR = /[\u0591-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
const IST_ANY_LETTER_GLOBAL = /\p{L}/gu;

/** Remove markup/URLs before counting letters so tags do not skew direction. */
function istDirectionPlainText(text) {
    return String(text == null ? '' : text)
        .replace(/<[^>]*>/g, ' ')
        .replace(/&(?:[a-z]+|#\d+|#x[0-9a-f]+);/gi, ' ')
        .replace(/https?:\/\/\S+/gi, ' ');
}

/**
 * Detect "rtl" or "ltr" for a piece of text.
 * @param {string} text
 * @param {string} [lang] - optional story/word language code (e.g. "ar")
 * @param {'rtl'|'ltr'} [fallback] - used when the text has no strong letters
 * @returns {'rtl'|'ltr'}
 */
function detectTextDirection(text, lang, fallback) {
    const value = istDirectionPlainText(text);
    const rtlMatches = value.match(IST_RTL_TEXT_GLOBAL) || [];
    const letterMatches = value.match(IST_ANY_LETTER_GLOBAL) || [];
    const rtlCount = rtlMatches.length;
    const ltrCount = Math.max(0, letterMatches.length - rtlCount);

    const base = String(lang || '').toLowerCase().split('-')[0];
    const langKnown = !!(base && IST_LANG_NAMES[base]);
    const langRtl = !!(base && isRtlLang(base));

    // Language metadata wins when the matching script is actually present.
    if (langRtl && rtlCount > 0) return 'rtl';
    if (langKnown && !langRtl && ltrCount > 0) return 'ltr';

    if (rtlCount > ltrCount) return 'rtl';
    if (ltrCount > rtlCount) return 'ltr';

    // A tie: use the first strong letter.
    if (rtlCount > 0 && ltrCount > 0 && letterMatches.length) {
        return IST_RTL_TEXT_CHAR.test(letterMatches[0]) ? 'rtl' : 'ltr';
    }

    if (rtlCount > 0) return 'rtl';
    if (ltrCount > 0) return 'ltr';

    if (langRtl) return 'rtl';
    if (langKnown) return 'ltr';

    if (fallback === 'rtl' || fallback === 'ltr') return fallback;
    return document.documentElement.getAttribute('dir') === 'rtl' ? 'rtl' : 'ltr';
}

/**
 * Set `dir` (and `lang` when known) on an element from its own text.
 * `data-dir-auto` keeps the shared localization engine and CSS away from the
 * content, so story titles/paragraphs are never treated as UI phrases.
 * @param {Element} element
 * @param {string} text
 * @param {string} [lang]
 * @param {{fallback?: 'rtl'|'ltr', mark?: boolean}} [options]
 * @returns {'rtl'|'ltr'|''}
 */
function applyTextDirection(element, text, lang, options) {
    if (!element || element.nodeType !== 1) return '';

    const dir = detectTextDirection(text, lang, options && options.fallback);
    element.setAttribute('dir', dir);

    const base = String(lang || '').toLowerCase().split('-')[0];
    if (base && IST_LANG_NAMES[base]) element.setAttribute('lang', base);

    if (!options || options.mark !== false) {
        element.setAttribute('data-dir-auto', '');
    }

    return dir;
}

/**
 * HTML attribute string for a content element rendered with innerHTML.
 * @param {string} text
 * @param {string} [lang]
 * @param {'rtl'|'ltr'} [fallback]
 * @returns {string} e.g. ` dir="rtl" lang="ar"`
 */
function textDirectionAttributes(text, lang, fallback) {
    const dir = detectTextDirection(text, lang, fallback);
    const base = String(lang || '').toLowerCase().split('-')[0];
    let attrs = ' dir="' + dir + '" data-dir-auto';

    if (base && IST_LANG_NAMES[base]) {
        attrs += ' lang="' + base.replace(/[^a-z-]/g, '') + '"';
    }

    return attrs;
}

// Public API (also available as globals, matching the rest of common.js).
window.IStoriesTextDirection = {
    detect: detectTextDirection,
    apply: applyTextDirection,
    attributes: textDirectionAttributes,
    isRtlLang: isRtlLang
};

/**
 * Best-effort language code for a saved word / card.
 * Prefers the language recorded when the word was saved, then falls back to
 * script/accent detection so older entries still get a sensible code.
 * @param {{language?:string, lang?:string, word?:string, originalWord?:string}} word
 * @param {string} [fallback='en']
 * @returns {string} short code such as "fr", "ar", "en"
 */
function wordLang(word, fallback) {
    fallback = fallback || 'en';
    if (!word) return fallback;

    const stored = word.language || word.lang;
    if (stored) return String(stored).toLowerCase().split('-')[0];

    const text = word.originalWord || word.word || '';
    if (!text) return fallback;

    if (/[\u0600-\u06FF]/.test(text)) return 'ar';
    if (/[\u0400-\u04FF]/.test(text)) return 'ru';
    if (/[\u4e00-\u9fff]/.test(text)) return 'zh';
    if (/[\u3040-\u30ff]/.test(text)) return 'ja';
    if (/[\uac00-\ud7af]/.test(text)) return 'ko';
    if (/[\u0590-\u05ff]/.test(text)) return 'he';
    // Latin script: look for the most common accent markers.
    if (/[àâçéèêëîïôûùüÿœ]/i.test(text)) return 'fr';
    if (/[ñ¿¡]/i.test(text)) return 'es';
    if (/[äöüß]/i.test(text)) return 'de';
    return fallback;
}

/**
 * Pick the best matching installed voice for a locale, if any.
 */
function pickVoiceForLocale(locale, voices) {
    voices = voices || (window.speechSynthesis ? speechSynthesis.getVoices() : []) || [];
    const target = String(locale || '').toLowerCase();
    const base = target.split('-')[0];
    const norm = v => (v.lang || '').replace('_', '-').toLowerCase();
    return voices.find(v => v.lang && norm(v) === target) ||
        voices.find(v => v.lang && norm(v).split('-')[0] === base) ||
        null;
}

/**
 * Speak text with the browser's speech synthesis, honouring a story lang code.
 * @param {string} text
 * @param {string} [lang] - short code ("ar") or full locale ("ar-SA")
 * @param {{rate?:number,pitch?:number,volume?:number,onend?:Function,onerror?:Function}} [options]
 * @returns {SpeechSynthesisUtterance|null}
 */
function speakText(text, lang, options) {
    if (!('speechSynthesis' in window) || !text) return null;
    options = options || {};

    const locale = langToLocale(lang);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;

    const voice = pickVoiceForLocale(locale);
    if (voice) utterance.voice = voice;

    if (options.rate != null) utterance.rate = options.rate;
    if (options.pitch != null) utterance.pitch = options.pitch;
    if (options.volume != null) utterance.volume = options.volume;
    if (options.onend) utterance.onend = options.onend;
    if (options.onerror) utterance.onerror = options.onerror;

    speechSynthesis.speak(utterance);
    return utterance;
}

/**
 * Escape a string so it can be safely used inside a RegExp.
 */
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Format a byte count into a human readable string (KB/MB/GB).
 */
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * Smooth-scroll the window back to the top.
 */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

/**
 * Create the floating "scroll to top" button and wire up its events.
 */
function addScrollToTopButton() {
    const button = document.createElement('button');
    button.id = 'scrollToTopBtn';
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.title = 'Scroll to top';

    button.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.2rem;
        cursor: pointer;
        display: none; /* Hidden by default */
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
    `;

    button.addEventListener('mouseover', () => {
        button.style.transform = 'scale(1.1)';
        button.style.boxShadow = '0 6px 16px rgba(0,0,0,0.3)';
    });

    button.addEventListener('mouseout', () => {
        button.style.transform = 'scale(1)';
        button.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
    });

    button.addEventListener('click', scrollToTop);

    document.body.appendChild(button);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', toggleScrollToTopButton);
}

/**
 * Show or hide the "scroll to top" button depending on scroll position.
 */
function toggleScrollToTopButton() {
    const button = document.getElementById('scrollToTopBtn');
    if (!button) return;

    if (window.scrollY > 300) {
        button.style.display = 'flex';
        button.style.alignItems = 'center';
        button.style.justifyContent = 'center';
    } else {
        button.style.display = 'none';
    }
}

/**
 * Mark a color option as active inside a color selector.
 * @param {string} color - The color value of the active option
 * @param {boolean} [isSecondary=false] - Whether this is the secondary color selector
 */
function updateActiveColor(color, isSecondary = false) {
    const selector = isSecondary ? '.secondary-color:not(.custom-color)' : '.color-option:not(.custom-color):not(.secondary-color)';
    const options = document.querySelectorAll(selector);

    options.forEach(option => {
        option.classList.remove('active');
        if (option.dataset.color === color) {
            option.classList.add('active');
        }
    });
}

/**
 * Grow a textarea to fit its content (capped at 400px).
 */
function autoResizeTextarea(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 400) + 'px';
}

/**
 * Wire the search form/input to the page's performSearch() function.
 * Relies on the page defining searchForm, searchInput and performSearch.
 */
function setupSearch() {
    if (!searchForm || !searchInput) return;

    // Search when form is submitted
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        performSearch();
    });

    // Search while typing
    searchInput.addEventListener('input', (e) => {
        performSearch(); // Remove condition to make search immediate
    });

    // Clear button
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Escape') {
            searchInput.value = '';
            performSearch();
        }
    });
}

/**
 * Wire the "more" navigation menu toggle.
 * Relies on the page defining toggleNav, more and isMenuOpen.
 */
function setupNavToggle() {
    if (!toggleNav || !more) return;

    // Toggle menu
    toggleNav.addEventListener("click", function (e) {
        e.stopPropagation();
        isMenuOpen = !isMenuOpen;
        more.classList.toggle("open");
    });

    // Close menu when clicking anywhere
    document.addEventListener("click", function () {
        if (isMenuOpen) {
            more.classList.remove("open");
            isMenuOpen = false;
        }
    });

    // Prevent closing when clicking inside the menu
    more.addEventListener("click", function (e) {
        e.stopPropagation();
    });

    // Close menu on Escape key
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && isMenuOpen) {
            more.classList.remove("open");
            isMenuOpen = false;
        }
    });

    // Close menu when clicking on any <a> inside the menu
    const links = more.querySelectorAll("a");
    links.forEach(link => {
        link.addEventListener("click", function () {
            more.classList.remove("open");
            isMenuOpen = false;
        });
    });
}

/* --------------------------------------------------------------------------
   Story Markdown, Media (iframe / video / audio) & Colored Marks Renderer
   --------------------------------------------------------------------------
   Used by the Reader, Stories Studio preview, Library cards, and TTS/word-count
   helpers. Zero external dependencies so offline PWA mode works everywhere.
   -------------------------------------------------------------------------- */
(function initIStoriesMarkdown() {
    const MARK_COLORS = new Set([
        'yellow', 'orange', 'red', 'rose', 'pink', 'purple', 'indigo',
        'blue', 'cyan', 'teal', 'green', 'lime', 'amber', 'brown', 'gray', 'slate'
    ]);

    const VIDEO_EXT_RE = /\.(mp4|webm|ogg|ogv|mov|m4v)([?#].*)?$/i;
    const AUDIO_EXT_RE = /\.(mp3|wav|m4a|aac|flac|opus)([?#].*)?$/i;

    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function decodeBasicEntities(value) {
        return String(value == null ? '' : value)
            .replace(/&quot;/gi, '"')
            .replace(/&#39;|&apos;/gi, "'")
            .replace(/&lt;/gi, '<')
            .replace(/&gt;/gi, '>')
            .replace(/&amp;/gi, '&');
    }

    function sanitizeUrl(raw, options) {
        const opts = options || {};
        const value = decodeBasicEntities(String(raw == null ? '' : raw).trim());
        if (!value) return '';
        // Strip control chars / whitespace tricks used in javascript: payloads
        const compact = value.replace(/[\u0000-\u0020]+/g, '');
        if (/^(?:javascript|vbscript):/i.test(compact)) return '';
        if (/^data:/i.test(compact)) {
            if (opts.allowDataImage && /^data:image\/(?:png|jpe?g|gif|webp|avif|bmp|svg\+xml);/i.test(compact)) {
                return value;
            }
            if (opts.allowDataMedia && /^data:(?:video|audio)\//i.test(compact)) {
                return value;
            }
            return '';
        }
        if (/^(?:https?:|mailto:|blob:|\/\/|\/|\.{1,2}\/|#)/i.test(value)) {
            return value;
        }
        // Allow relative asset paths like "videos/clip.mp4" or "imges/pic.jpg"
        if (!/^[a-z][a-z0-9+.-]*:/i.test(compact)) {
            return value;
        }
        return '';
    }

    function extractYouTubeId(raw) {
        const value = String(raw == null ? '' : raw).trim();
        if (!value) return '';
        if (/^[A-Za-z0-9_-]{11}$/.test(value)) return value;
        const match = value.match(
            /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|[?&]v=)([A-Za-z0-9_-]{11})/i
        );
        return match ? match[1] : '';
    }

    function extractVimeoId(raw) {
        const value = String(raw == null ? '' : raw).trim();
        if (!value) return '';
        if (/^\d{5,12}$/.test(value)) return value;
        const match = value.match(/(?:player\.)?vimeo\.com\/(?:video\/)?(\d{5,12})/i);
        return match ? match[1] : '';
    }

    function parseAttrMap(attrString) {
        const map = {};
        if (!attrString) return map;
        const attrRe = /([a-zA-Z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
        let match;
        while ((match = attrRe.exec(attrString))) {
            const name = match[1].toLowerCase();
            if (name.startsWith('on')) continue; // Never copy inline event handlers
            const val = match[2] !== undefined ? match[2]
                : (match[3] !== undefined ? match[3]
                : (match[4] !== undefined ? match[4] : ''));
            map[name] = val;
        }
        return map;
    }

    function sanitizeCssColor(raw) {
        const val = String(raw == null ? '' : raw).trim();
        if (!val) return '';
        if (/^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(val)) return val;
        if (/^(?:rgb|hsl)a?\(\s*[0-9.%\s,/]+\)$/i.test(val)) return val;
        return '';
    }

    function resolveMarkSpec(rawColor) {
        const val = String(rawColor == null ? '' : rawColor).trim().toLowerCase();
        if (!val) return { className: 'mark', attr: '', style: '' };
        const cleaned = val.replace(/^\.?mark-/, '');
        if (MARK_COLORS.has(cleaned)) {
            return {
                className: 'mark mark-' + cleaned,
                attr: ' data-mark-color="' + cleaned + '"',
                style: ''
            };
        }
        const cssColor = sanitizeCssColor(rawColor);
        if (cssColor) {
            return {
                className: 'mark mark-custom',
                attr: ' data-mark-color="custom"',
                style: ' style="--mark-color: ' + escapeHtml(cssColor) + ';"'
            };
        }
        return { className: 'mark', attr: '', style: '' };
    }

    function buildIframeEmbed(src, title, extraAttrs) {
        const safeSrc = sanitizeUrl(src);
        if (!safeSrc) return '';

        let finalSrc = safeSrc;
        const ytId = extractYouTubeId(safeSrc);
        if (ytId) {
            finalSrc = 'https://www.youtube.com/embed/' + ytId + '?rel=0';
        } else {
            const vimeoId = extractVimeoId(safeSrc);
            if (vimeoId) {
                finalSrc = 'https://player.vimeo.com/video/' + vimeoId;
            }
        }

        const safeTitle = escapeHtml((title && String(title).trim()) || 'Embedded content');
        const attrs = extraAttrs || {};
        const allow = attrs.allow
            ? escapeHtml(attrs.allow)
            : 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        const heightNum = attrs.height ? parseInt(attrs.height, 10) : 0;
        const isCompactEmbed = (heightNum > 0 && heightNum <= 220) ||
            /(?:open\.spotify\.com|w\.soundcloud\.com)/i.test(finalSrc);
        const wrapClass = isCompactEmbed
            ? 'story-embed story-embed--iframe story-embed--compact'
            : 'story-embed story-embed--iframe';
        const heightAttr = isCompactEmbed && heightNum > 0
            ? ' style="height:' + Math.max(80, Math.min(300, heightNum)) + 'px"'
            : '';

        return '<div class="' + wrapClass + '"' + heightAttr + '>' +
            '<iframe src="' + escapeHtml(finalSrc) + '" title="' + safeTitle + '"' +
            ' loading="lazy" referrerpolicy="strict-origin-when-cross-origin"' +
            ' allow="' + allow + '" allowfullscreen></iframe>' +
            '</div>';
    }

    function buildVideoEmbed(src, options) {
        const opts = options || {};
        const safeSrc = src ? sanitizeUrl(src, { allowDataMedia: true }) : '';
        const sourcesHtml = Array.isArray(opts.sources) ? opts.sources.join('') : '';
        if (!safeSrc && !sourcesHtml) return '';

        const attrs = ['controls', 'playsinline'];
        attrs.push('preload="' + escapeHtml(opts.preload || 'metadata') + '"');
        if (safeSrc) attrs.push('src="' + escapeHtml(safeSrc) + '"');
        if (opts.poster) {
            const safePoster = sanitizeUrl(opts.poster, { allowDataImage: true });
            if (safePoster) attrs.push('poster="' + escapeHtml(safePoster) + '"');
        }
        if (opts.loop) attrs.push('loop');
        if (opts.muted) attrs.push('muted');
        if (opts.autoplay) attrs.push('autoplay');
        if (opts.title) attrs.push('aria-label="' + escapeHtml(opts.title) + '"');

        const tracksHtml = Array.isArray(opts.tracks) ? opts.tracks.join('') : '';
        const caption = opts.caption && !/^(?:video|clip)$/i.test(opts.caption.trim())
            ? '<div class="story-embed__caption">' + escapeHtml(opts.caption.trim()) + '</div>'
            : '';

        return '<div class="story-embed story-embed--video">' +
            '<video ' + attrs.join(' ') + '>' + sourcesHtml + tracksHtml + '</video>' +
            caption +
            '</div>';
    }

    function buildAudioEmbed(src, options) {
        const opts = options || {};
        const safeSrc = src ? sanitizeUrl(src, { allowDataMedia: true }) : '';
        const sourcesHtml = Array.isArray(opts.sources) ? opts.sources.join('') : '';
        if (!safeSrc && !sourcesHtml) return '';

        const attrs = ['controls', 'preload="' + escapeHtml(opts.preload || 'metadata') + '"'];
        if (safeSrc) attrs.push('src="' + escapeHtml(safeSrc) + '"');
        if (opts.loop) attrs.push('loop');
        if (opts.muted) attrs.push('muted');

        return '<div class="story-embed story-embed--audio">' +
            '<audio ' + attrs.join(' ') + '>' + sourcesHtml + '</audio>' +
            '</div>';
    }

    function sanitizeMediaChildren(innerHtml, tagType) {
        const sources = [];
        const tracks = [];
        const sourceRe = /<source\b([^>]*)\/?>/gi;
        let match;
        while ((match = sourceRe.exec(innerHtml || ''))) {
            const attrs = parseAttrMap(match[1]);
            const src = sanitizeUrl(attrs.src, { allowDataMedia: true });
            if (!src) continue;
            const typeAttr = attrs.type ? ' type="' + escapeHtml(attrs.type) + '"' : '';
            sources.push('<source src="' + escapeHtml(src) + '"' + typeAttr + '>');
        }
        if (tagType === 'video') {
            const trackRe = /<track\b([^>]*)\/?>/gi;
            while ((match = trackRe.exec(innerHtml || ''))) {
                const attrs = parseAttrMap(match[1]);
                const src = sanitizeUrl(attrs.src);
                if (!src) continue;
                let str = '<track src="' + escapeHtml(src) + '"';
                if (attrs.kind) str += ' kind="' + escapeHtml(attrs.kind) + '"';
                if (attrs.srclang) str += ' srclang="' + escapeHtml(attrs.srclang) + '"';
                if (attrs.label) str += ' label="' + escapeHtml(attrs.label) + '"';
                if ('default' in attrs) str += ' default';
                str += '>';
                tracks.push(str);
            }
        }
        return { sources: sources, tracks: tracks };
    }

    function sanitizeMarkOpeningTag(tagName, attrString) {
        const attrs = parseAttrMap(attrString);
        const classTokens = String(attrs['class'] || '').split(/\s+/).filter(Boolean);
        let colorName = '';
        let styleColor = '';

        // Detect color from class names (`mark-blue`, `blue`), `data-color`, `data-mark-color`, `color`
        for (let i = 0; i < classTokens.length; i++) {
            const tok = classTokens[i].toLowerCase();
            if (tok === 'mark') continue;
            const stripped = tok.replace(/^mark-/, '');
            if (MARK_COLORS.has(stripped)) {
                colorName = stripped;
                break;
            }
        }
        if (!colorName) {
            const attrColor = attrs['data-mark-color'] || attrs['data-color'] || attrs.color || '';
            if (attrColor) {
                const cleaned = attrColor.trim().toLowerCase().replace(/^\.?mark-/, '');
                if (MARK_COLORS.has(cleaned)) colorName = cleaned;
                else styleColor = sanitizeCssColor(attrColor);
            }
        }

        // Preserve safe color styling if passed via style="background..." or "--mark-color: ..."
        let extraStyle = '';
        if (!colorName && !styleColor && attrs.style) {
            const varMatch = attrs.style.match(/--mark-color\s*:\s*([^;]+)/i);
            const bgMatch = attrs.style.match(/background(?:-color)?\s*:\s*([^;]+)/i);
            const candidate = (varMatch && varMatch[1]) || (bgMatch && bgMatch[1]) || '';
            const safeCol = sanitizeCssColor(candidate);
            if (safeCol) styleColor = safeCol;
        }

        const outClasses = ['mark'];
        if (colorName) {
            outClasses.push('mark-' + colorName);
        } else if (styleColor) {
            outClasses.push('mark-custom');
            extraStyle = ' style="--mark-color: ' + escapeHtml(styleColor) + ';"';
        }
        // Keep variant modifiers if provided (`mark-solid`, `mark-outline`, `mark-underline`)
        classTokens.forEach(function (tok) {
            const lower = tok.toLowerCase();
            if (lower === 'mark-solid' || lower === 'mark-outline' || lower === 'mark-underline') {
                outClasses.push(lower);
            }
        });

        const dataAttr = colorName
            ? ' data-mark-color="' + colorName + '"'
            : (styleColor ? ' data-mark-color="custom"' : '');
        const titleAttr = attrs.title ? ' title="' + escapeHtml(attrs.title) + '"' : '';
        const tag = tagName === 'mark' ? 'mark' : 'span';
        return '<' + tag + ' class="' + outClasses.join(' ') + '"' + dataAttr + extraStyle + titleAttr + '>';
    }

    function sanitizeInlineHtmlTag(rawTag) {
        const closeMatch = rawTag.match(/^<\/\s*([a-zA-Z0-9]+)\s*>$/);
        if (closeMatch) {
            const tag = closeMatch[1].toLowerCase();
            const allowedClose = new Set([
                'span', 'mark', 'strong', 'em', 'b', 'i', 'u', 's', 'del',
                'sub', 'sup', 'kbd', 'small', 'a', 'code', 'figure', 'figcaption',
                'details', 'summary', 'div', 'p', 'blockquote', 'ul', 'ol', 'li',
                'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'table', 'thead', 'tbody', 'tr', 'th', 'td'
            ]);
            return allowedClose.has(tag) ? '</' + tag + '>' : '';
        }

        const openMatch = rawTag.match(/^<\s*([a-zA-Z0-9]+)([\s\S]*?)\s*\/?>$/);
        if (!openMatch) return '';
        const tag = openMatch[1].toLowerCase();
        const attrString = openMatch[2] || '';

        if (tag === 'br') return '<br>';
        if (tag === 'hr') return '<hr class="md-hr">';
        if (tag === 'mark' || tag === 'span') {
            if (tag === 'span') {
                const attrs = parseAttrMap(attrString);
                const cls = String(attrs['class'] || '');
                // Allow <span class="mark ..."> or generic spans with dir/lang/class
                if (/\bmark\b/i.test(cls) || attrs['data-color'] || attrs['data-mark-color'] || attrs.color) {
                    return sanitizeMarkOpeningTag('span', attrString);
                }
                let out = '<span';
                if (cls) out += ' class="' + escapeHtml(cls) + '"';
                if (attrs.dir === 'rtl' || attrs.dir === 'ltr' || attrs.dir === 'auto') {
                    out += ' dir="' + attrs.dir + '"';
                }
                if (attrs.lang) out += ' lang="' + escapeHtml(attrs.lang) + '"';
                return out + '>';
            }
            return sanitizeMarkOpeningTag('mark', attrString);
        }

        if (tag === 'img') {
            const attrs = parseAttrMap(attrString);
            const src = sanitizeUrl(attrs.src, { allowDataImage: true });
            if (!src) return '';
            let out = '<img class="md-img" src="' + escapeHtml(src) + '" loading="lazy"';
            out += ' alt="' + escapeHtml(attrs.alt || '') + '"';
            if (attrs.title) out += ' title="' + escapeHtml(attrs.title) + '"';
            return out + '>';
        }

        if (tag === 'a') {
            const attrs = parseAttrMap(attrString);
            const href = sanitizeUrl(attrs.href);
            if (!href) return '<a>';
            const isExternal = /^(?:https?:)?\/\//i.test(href);
            let out = '<a class="md-link" href="' + escapeHtml(href) + '"';
            if (attrs.title) out += ' title="' + escapeHtml(attrs.title) + '"';
            if (isExternal) out += ' target="_blank" rel="noopener noreferrer"';
            return out + '>';
        }

        const simpleTags = new Set([
            'strong', 'em', 'b', 'i', 'u', 's', 'del', 'sub', 'sup', 'kbd', 'small',
            'code', 'figure', 'figcaption', 'details', 'summary', 'div', 'p',
            'blockquote', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
            'table', 'thead', 'tbody', 'tr', 'th', 'td'
        ]);
        if (simpleTags.has(tag)) {
            const attrs = parseAttrMap(attrString);
            let out = '<' + tag;
            if (attrs['class']) out += ' class="' + escapeHtml(attrs['class']) + '"';
            if (attrs.dir === 'rtl' || attrs.dir === 'ltr' || attrs.dir === 'auto') {
                out += ' dir="' + attrs.dir + '"';
            }
            if (tag === 'details' && 'open' in attrs) out += ' open';
            return out + '>';
        }

        // Unsafe tags (<script>, <style>, <object>, etc.) are stripped
        return '';
    }

    function renderMarkdown(source, options) {
        const opts = options || {};
        let text = String(source == null ? '' : source).replace(/\r\n?/g, '\n');
        if (!text.trim()) return '';

        const blockTokens = [];
        const inlineTokens = [];

        function putBlock(html) {
            const id = blockTokens.length;
            blockTokens.push(html);
            return '\u0000ISTB_' + id + '\u0000';
        }

        function putInline(html) {
            const id = inlineTokens.length;
            inlineTokens.push(html);
            return '\u0000ISTI_' + id + '\u0000';
        }

        // 1. Extract fenced code blocks (```lang ... ``` or ~~~lang ... ~~~)
        text = text.replace(/(^|\n)(```|~~~)([^\n]*)\n(?:([\s\S]*?)\n)?\2[ \t]*(?=\n|$)/g, function (_m, lead, _fence, langRaw, body) {
            const lang = String(langRaw || '').trim().split(/\s+/)[0].replace(/[^a-zA-Z0-9_-]/g, '');
            const cls = lang ? ' class="language-' + escapeHtml(lang) + '"' : '';
            const html = '<pre class="md-pre"><code' + cls + '>' + escapeHtml(body || '') + '</code></pre>';
            return lead + putBlock(html);
        });

        // 2. Extract raw <iframe>, <video>, <audio> blocks and sanitize them
        text = text.replace(/<iframe\b([^>]*?)(?:\/>|>([\s\S]*?)<\/iframe>)/gi, function (_m, attrStr) {
            const attrs = parseAttrMap(attrStr);
            const html = buildIframeEmbed(attrs.src, attrs.title, attrs);
            return html ? '\n\n' + putBlock(html) + '\n\n' : '';
        });

        text = text.replace(/<video\b([^>]*?)(?:\/>|>([\s\S]*?)<\/video>)/gi, function (_m, attrStr, inner) {
            const attrs = parseAttrMap(attrStr);
            const children = sanitizeMediaChildren(inner, 'video');
            const html = buildVideoEmbed(attrs.src, {
                poster: attrs.poster,
                preload: attrs.preload,
                loop: 'loop' in attrs,
                muted: 'muted' in attrs,
                autoplay: 'autoplay' in attrs,
                title: attrs.title,
                sources: children.sources,
                tracks: children.tracks
            });
            return html ? '\n\n' + putBlock(html) + '\n\n' : '';
        });

        text = text.replace(/<audio\b([^>]*?)(?:\/>|>([\s\S]*?)<\/audio>)/gi, function (_m, attrStr, inner) {
            const attrs = parseAttrMap(attrStr);
            const children = sanitizeMediaChildren(inner, 'audio');
            const html = buildAudioEmbed(attrs.src, {
                preload: attrs.preload,
                loop: 'loop' in attrs,
                muted: 'muted' in attrs,
                sources: children.sources
            });
            return html ? '\n\n' + putBlock(html) + '\n\n' : '';
        });

        // Strip <script> / <style> blocks completely (never leak inner JS/CSS as text)
        text = text.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');

        // 3. Extract inline code spans before inline formatting & HTML escaping
        text = text.replace(/``([\s\S]+?)``|`([^`\n]+?)`/g, function (_m, doubleBody, singleBody) {
            const code = doubleBody !== undefined ? doubleBody : singleBody;
            return putInline('<code class="md-code">' + escapeHtml(code.trim()) + '</code>');
        });

        // 4. Protect valid inline/structural HTML tags (keeping inner text parseable!)
        text = text.replace(/<\/?[a-zA-Z][a-zA-Z0-9]*(?:\s+[^<>]*)?\/?>/g, function (tag) {
            return putInline(sanitizeInlineHtmlTag(tag));
        });

        // 5. Standalone media shorthand blocks: @[youtube](...), @[vimeo](...), @[iframe](...), @[video](...), @[audio](...)
        text = text.replace(/^[ \t]*@\[(youtube|vimeo|iframe|video|audio)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)[ \t]*$/gim, function (_m, kindRaw, url, title) {
            const kind = kindRaw.toLowerCase();
            let html = '';
            if (kind === 'youtube') {
                const id = extractYouTubeId(url);
                html = id ? buildIframeEmbed('https://www.youtube.com/embed/' + id + '?rel=0', title || 'YouTube video') : '';
            } else if (kind === 'vimeo') {
                const id = extractVimeoId(url);
                html = id ? buildIframeEmbed('https://player.vimeo.com/video/' + id, title || 'Vimeo video') : '';
            } else if (kind === 'iframe') {
                html = buildIframeEmbed(url, title || 'Embedded content');
            } else if (kind === 'video') {
                html = buildVideoEmbed(url, { title: title, caption: title });
            } else if (kind === 'audio') {
                html = buildAudioEmbed(url);
            }
            return html ? putBlock(html) : '';
        });

        function renderInline(raw) {
            let s = String(raw == null ? '' : raw);

            // Handle backslash escapes for punctuation
            s = s.replace(/\\([\\`*_{}[\]()#+\-.!~=<>|])/g, function (_m, ch) {
                return putInline(escapeHtml(ch));
            });

            // Escape stray `<` / `>` (protected HTML tags are already tokenized)
            s = s.replace(/</g, '&lt;').replace(/>/g, '&gt;');

            // Inline media shorthands inside text lines
            s = s.replace(/@\[(youtube|vimeo|iframe|video|audio)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/gi, function (_m, kindRaw, url, title) {
                const kind = kindRaw.toLowerCase();
                let html = '';
                if (kind === 'youtube') {
                    const id = extractYouTubeId(url);
                    html = id ? buildIframeEmbed('https://www.youtube.com/embed/' + id + '?rel=0', title || 'YouTube video') : '';
                } else if (kind === 'vimeo') {
                    const id = extractVimeoId(url);
                    html = id ? buildIframeEmbed('https://player.vimeo.com/video/' + id, title || 'Vimeo video') : '';
                } else if (kind === 'iframe') {
                    html = buildIframeEmbed(url, title || 'Embedded content');
                } else if (kind === 'video') {
                    html = buildVideoEmbed(url, { title: title, caption: title });
                } else if (kind === 'audio') {
                    html = buildAudioEmbed(url);
                }
                return html ? putInline(html) : '';
            });

            // Markdown images / auto-video / auto-youtube: ![alt](url "title")
            s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, function (_m, alt, url, title) {
                const altTrim = String(alt || '').trim();
                const altLower = altTrim.toLowerCase();
                if (altLower === 'youtube' || (altLower === 'video' && extractYouTubeId(url))) {
                    const yt = extractYouTubeId(url);
                    if (yt) return putInline(buildIframeEmbed('https://www.youtube.com/embed/' + yt + '?rel=0', title || 'YouTube video'));
                }
                if (altLower === 'vimeo') {
                    const vm = extractVimeoId(url);
                    if (vm) return putInline(buildIframeEmbed('https://player.vimeo.com/video/' + vm, title || 'Vimeo video'));
                }
                if (altLower === 'iframe') {
                    const emb = buildIframeEmbed(url, title || 'Embedded content');
                    return emb ? putInline(emb) : '';
                }
                if (altLower === 'video' || VIDEO_EXT_RE.test(url)) {
                    const vid = buildVideoEmbed(url, { title: title || altTrim, caption: title || (altLower === 'video' ? '' : altTrim) });
                    return vid ? putInline(vid) : '';
                }
                if (altLower === 'audio' || AUDIO_EXT_RE.test(url)) {
                    const aud = buildAudioEmbed(url);
                    return aud ? putInline(aud) : '';
                }
                const safeSrc = sanitizeUrl(url, { allowDataImage: true });
                if (!safeSrc) return escapeHtml(altTrim);
                const titleAttr = title ? ' title="' + escapeHtml(title) + '"' : '';
                return putInline('<img class="md-img" src="' + escapeHtml(safeSrc) + '" alt="' + escapeHtml(altTrim) + '"' + titleAttr + ' loading="lazy">');
            });

            // Markdown links: [text](url "title")
            s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, function (_m, label, url, title) {
                const safeHref = sanitizeUrl(url);
                const inner = renderInlineFormatting(label);
                if (!safeHref) return inner;
                const isExternal = /^(?:https?:)?\/\//i.test(safeHref);
                const titleAttr = title ? ' title="' + escapeHtml(title) + '"' : '';
                const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
                return putInline('<a class="md-link" href="' + escapeHtml(safeHref) + '"' + titleAttr + targetAttr + '>' + inner + '</a>');
            });

            // Bare http(s) URLs (tokenized so underscores in URLs are never italicized)
            s = s.replace(/(^|[\s(=\[])(https?:\/\/[^\s\u0000<>"')\]]+)/g, function (_m, lead, rawUrl) {
                let url = rawUrl;
                let trail = '';
                while (/(?:[.,;:!?]|==)$/.test(url)) {
                    if (url.endsWith('==')) {
                        trail = '==' + trail;
                        url = url.slice(0, -2);
                    } else {
                        trail = url.slice(-1) + trail;
                        url = url.slice(0, -1);
                    }
                }
                const safeHref = sanitizeUrl(url);
                if (!safeHref) return lead + rawUrl;
                return lead + putInline('<a class="md-link" href="' + escapeHtml(safeHref) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(url) + '</a>') + trail;
            });

            return renderInlineFormatting(s);
        }

        function renderInlineFormatting(s) {
            // Colored marks: ==[color]text==, ==text=={color}, ==text==
            s = s.replace(/==\[([^\]]+)\]((?:(?!==)[^\n])+?)==/g, function (_m, col, body) {
                const spec = resolveMarkSpec(col);
                return '<mark class="' + spec.className + '"' + spec.attr + spec.style + '>' + renderInlineFormatting(body) + '</mark>';
            });
            s = s.replace(/==((?:(?!==)[^\n])+?)==\{([^}]+)\}/g, function (_m, body, col) {
                const spec = resolveMarkSpec(col);
                return '<mark class="' + spec.className + '"' + spec.attr + spec.style + '>' + renderInlineFormatting(body) + '</mark>';
            });
            s = s.replace(/==((?:(?!==)[^\n])+?)==/g, function (_m, body) {
                return '<mark class="mark">' + renderInlineFormatting(body) + '</mark>';
            });

            // Bold + italic
            s = s.replace(/\*\*\*([^\n]+?)\*\*\*/g, '<strong><em>$1</em></strong>');
            s = s.replace(/___([^\n]+?)___/g, '<strong><em>$1</em></strong>');

            // Bold
            s = s.replace(/\*\*([^\n]+?)\*\*/g, '<strong>$1</strong>');
            s = s.replace(/(?<![\p{L}\p{N}_])__([^\n]+?)__(?![\p{L}\p{N}_])/gu, '<strong>$1</strong>');

            // Italic
            s = s.replace(/(?<!\*)\*([^*\n]+?)\*(?!\*)/g, '<em>$1</em>');
            s = s.replace(/(?<![\p{L}\p{N}_])_([^_\n]+?)_(?![\p{L}\p{N}_])/gu, '<em>$1</em>');

            // Strikethrough
            s = s.replace(/~~([^\n]+?)~~/g, '<del>$1</del>');

            return s;
        }

        function isBlockTokenLine(line) {
            return /^\u0000ISTB_\d+\u0000$/.test(line.trim());
        }

        function isHeadingLine(line) {
            return /^#{1,6}\s+/.test(line.trim());
        }

        function isHrLine(line) {
            return /^(?:[-*_]\s*){3,}$/.test(line.trim());
        }

        function isQuoteLine(line) {
            return /^\s*>/.test(line);
        }

        function isListLine(line) {
            return /^(\s*)([-*+]|\d+[.)])\s+(.+)$/.test(line);
        }

        function isTableSepLine(line) {
            return /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/.test(line.trim()) ||
                   /^\|?\s*:?-{2,}:?\s*\|$/.test(line.trim());
        }

        function splitTableRow(line) {
            let trimmed = line.trim();
            if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
            if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1);
            return trimmed.split('|').map(function (cell) { return cell.trim(); });
        }

        function renderBlocks(blockText) {
            const lines = blockText.split('\n');
            const out = [];
            let i = 0;

            while (i < lines.length) {
                const line = lines[i];
                const trimmed = line.trim();

                if (!trimmed) {
                    i++;
                    continue;
                }

                // Standalone block token (code fence / iframe / video / audio)
                if (isBlockTokenLine(trimmed)) {
                    out.push(trimmed);
                    i++;
                    continue;
                }

                // Heading
                const headingMatch = trimmed.match(/^(#{1,6})\s+([\s\S]+?)(?:\s+#+)?$/);
                if (headingMatch) {
                    const level = headingMatch[1].length;
                    out.push('<h' + level + ' class="md-heading md-h' + level + '">' + renderInline(headingMatch[2]) + '</h' + level + '>');
                    i++;
                    continue;
                }

                // Horizontal rule
                if (isHrLine(trimmed)) {
                    out.push('<hr class="md-hr">');
                    i++;
                    continue;
                }

                // Blockquote
                if (isQuoteLine(line)) {
                    const quoteLines = [];
                    while (i < lines.length && isQuoteLine(lines[i])) {
                        quoteLines.push(lines[i].replace(/^\s*>\s?/, ''));
                        i++;
                    }
                    out.push('<blockquote class="md-blockquote">' + renderBlocks(quoteLines.join('\n')) + '</blockquote>');
                    continue;
                }

                // Table (header + separator)
                if (i + 1 < lines.length && trimmed.indexOf('|') !== -1 && isTableSepLine(lines[i + 1])) {
                    const headers = splitTableRow(lines[i]);
                    const sepCells = splitTableRow(lines[i + 1]);
                    const aligns = sepCells.map(function (c) {
                        const left = c.startsWith(':');
                        const right = c.endsWith(':');
                        if (left && right) return 'center';
                        if (right) return 'right';
                        if (left) return 'left';
                        return '';
                    });
                    let tableHtml = '<div class="md-table-wrap"><table class="md-table"><thead><tr>';
                    headers.forEach(function (h, idx) {
                        const align = aligns[idx] ? ' style="text-align:' + aligns[idx] + '"' : '';
                        tableHtml += '<th' + align + '>' + renderInline(h) + '</th>';
                    });
                    tableHtml += '</tr></thead><tbody>';
                    i += 2;
                    while (i < lines.length && lines[i].trim() && lines[i].indexOf('|') !== -1) {
                        const row = splitTableRow(lines[i]);
                        tableHtml += '<tr>';
                        for (let c = 0; c < headers.length; c++) {
                            const align = aligns[c] ? ' style="text-align:' + aligns[c] + '"' : '';
                            tableHtml += '<td' + align + '>' + renderInline(row[c] || '') + '</td>';
                        }
                        tableHtml += '</tr>';
                        i++;
                    }
                    tableHtml += '</tbody></table></div>';
                    out.push(tableHtml);
                    continue;
                }

                // Lists (unordered / ordered / task lists with nesting)
                if (isListLine(line)) {
                    const listItems = [];
                    while (i < lines.length && isListLine(lines[i])) {
                        const lm = lines[i].match(/^(\s*)([-*+]|\d+[.)])\s+([\s\S]+)$/);
                        listItems.push({
                            indent: lm[1].replace(/\t/g, '  ').length,
                            ordered: /\d/.test(lm[2]),
                            body: lm[3]
                        });
                        i++;
                    }
                    out.push(buildNestedList(listItems));
                    continue;
                }

                // Normal paragraph: collect lines until blank line or next block start
                const paraLines = [];
                while (
                    i < lines.length &&
                    lines[i].trim() &&
                    !isBlockTokenLine(lines[i]) &&
                    !isHeadingLine(lines[i]) &&
                    !isHrLine(lines[i]) &&
                    !isQuoteLine(lines[i]) &&
                    !isListLine(lines[i]) &&
                    !(i + 1 < lines.length && lines[i].indexOf('|') !== -1 && isTableSepLine(lines[i + 1]))
                ) {
                    paraLines.push(lines[i]);
                    i++;
                }
                const joined = paraLines.map(function (l) {
                    return l.replace(/\\\s*$/, '').replace(/ {2,}$/, '');
                }).join('<br>');
                out.push('<p class="md-p">' + renderInline(joined) + '</p>');
            }

            return out.join('');
        }

        function buildNestedList(items) {
            let idx = 0;

            function renderLevel(minIndent) {
                if (idx >= items.length) return '';
                const ordered = items[idx].ordered;
                const tag = ordered ? 'ol' : 'ul';
                let html = '<' + tag + ' class="md-list">';

                while (idx < items.length) {
                    const cur = items[idx];
                    if (cur.indent < minIndent) break;
                    if (cur.ordered !== ordered && cur.indent === minIndent) break;

                    if (cur.indent > minIndent) {
                        // Nested under previous item if possible
                        html += renderLevel(cur.indent);
                        continue;
                    }

                    idx++;
                    let itemBody = cur.body;
                    let itemClass = '';
                    const taskMatch = !ordered && itemBody.match(/^\[( |x|X)\]\s+([\s\S]+)$/);
                    if (taskMatch) {
                        const checked = taskMatch[1].toLowerCase() === 'x';
                        itemClass = ' class="md-task-item"';
                        itemBody = '<input type="checkbox" class="md-task-box" disabled' +
                            (checked ? ' checked' : '') + '> ' + renderInline(taskMatch[2]);
                    } else {
                        itemBody = renderInline(itemBody);
                    }

                    let nested = '';
                    if (idx < items.length && items[idx].indent > cur.indent) {
                        nested = renderLevel(items[idx].indent);
                    }
                    html += '<li' + itemClass + '>' + itemBody + nested + '</li>';
                }

                html += '</' + tag + '>';
                return html;
            }

            return renderLevel(items[0].indent);
        }

        let html = opts.inlineOnly ? renderInline(text) : renderBlocks(text);

        // Unwrap single <p class="md-p">...</p> when requested (keeps .paragraph layout clean)
        if (opts.unwrapSingleParagraph) {
            const singleMatch = html.match(/^<p class="md-p">([\s\S]*)<\/p>$/);
            if (singleMatch && singleMatch[1].indexOf('<p class="md-p">') === -1) {
                html = singleMatch[1];
            }
        }

        // Restore inline tokens (may contain nested inline tokens from links)
        for (let pass = 0; pass < 3 && html.indexOf('\u0000ISTI_') !== -1; pass++) {
            html = html.replace(/\u0000ISTI_(\d+)\u0000/g, function (_m, id) {
                return inlineTokens[Number(id)] || '';
            });
        }
        // Restore block tokens
        html = html.replace(/\u0000ISTB_(\d+)\u0000/g, function (_m, id) {
            return blockTokens[Number(id)] || '';
        });

        return html;
    }

    /**
     * Split a story's `content` (string or array) into logical blocks/paragraphs
     * while preserving fenced code blocks and multi-line media tags.
     */
    function splitParagraphs(content) {
        const items = Array.isArray(content) ? content : [String(content == null ? '' : content)];
        const out = [];

        items.forEach(function (entry) {
            const raw = String(entry == null ? '' : entry).replace(/\r\n?/g, '\n').trim();
            if (!raw) return;

            // Only split an entry further if it actually contains blank lines outside code fences
            if (!/\n[ \t]*\n/.test(raw)) {
                out.push(raw);
                return;
            }

            const lines = raw.split('\n');
            let buf = [];
            let inFence = false;
            let fenceChar = '';

            for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                const fenceMatch = line.trim().match(/^(```|~~~)/);
                if (fenceMatch) {
                    if (!inFence) {
                        inFence = true;
                        fenceChar = fenceMatch[1];
                    } else if (fenceMatch[1] === fenceChar) {
                        inFence = false;
                        fenceChar = '';
                    }
                    buf.push(line);
                    continue;
                }

                if (!inFence && line.trim() === '') {
                    if (buf.length) {
                        out.push(buf.join('\n').trim());
                        buf = [];
                    }
                } else {
                    buf.push(line);
                }
            }
            if (buf.length) {
                out.push(buf.join('\n').trim());
            }
        });

        return out;
    }

    /**
     * Split textarea input in Stories Studio: keeps multi-line Markdown blocks
     * (fenced code, lists, blockquotes, tables, multi-line iframes/videos)
     * grouped into one paragraph item, while plain single lines stay separate.
     */
    function splitInputParagraphs(text) {
        const lines = String(text == null ? '' : text).replace(/\r\n?/g, '\n').split('\n');
        const out = [];
        let buf = [];
        let mode = ''; // 'fence' | 'list' | 'quote' | 'table' | 'media'
        let fenceChar = '';

        function flush() {
            if (buf.length) {
                const joined = buf.join('\n').trim();
                if (joined) out.push(joined);
                buf = [];
            }
            mode = '';
        }

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const trimmed = line.trim();

            if (mode === 'fence') {
                buf.push(line);
                if (trimmed.startsWith(fenceChar)) flush();
                continue;
            }

            if (mode === 'media') {
                buf.push(line);
                if (/<\/(?:iframe|video|audio)>/i.test(trimmed)) flush();
                continue;
            }

            const fenceMatch = trimmed.match(/^(```|~~~)/);
            if (fenceMatch) {
                flush();
                mode = 'fence';
                fenceChar = fenceMatch[1];
                buf.push(line);
                continue;
            }

            if (/^<(?:iframe|video|audio)\b/i.test(trimmed) && !/<\/(?:iframe|video|audio)>/i.test(trimmed) && !/\/>$/.test(trimmed)) {
                flush();
                mode = 'media';
                buf.push(line);
                continue;
            }

            if (!trimmed) {
                flush();
                continue;
            }

            let lineMode = '';
            if (/^(\s*)([-*+]|\d+[.)])\s+/.test(line)) lineMode = 'list';
            else if (/^\s*>/.test(line)) lineMode = 'quote';
            else if (trimmed.indexOf('|') !== -1 && (mode === 'table' || (i + 1 < lines.length && /^\|?\s*:?-{2,}:?/.test(lines[i + 1].trim())))) lineMode = 'table';

            if (lineMode) {
                if (mode && mode !== lineMode) flush();
                mode = lineMode;
                buf.push(line);
            } else {
                flush();
                out.push(trimmed);
            }
        }
        flush();
        return out;
    }

    /**
     * Strip Markdown, HTML, and embedded media down to readable plain text
     * (for TTS, word count, search, and story card excerpts).
     */
    function stripMarkdown(content) {
        const raw = Array.isArray(content) ? content.join(' ') : String(content == null ? '' : content);
        if (!raw.trim()) return '';

        return raw
            .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
            .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
            .replace(/<(iframe|video|audio)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
            .replace(/<(iframe|video|audio)\b[^>]*\/?>/gi, ' ')
            .replace(/@\[(youtube|vimeo|iframe|video|audio)\]\([^)]+\)/gi, ' ')
            .replace(/```[^\n]*\n([\s\S]*?)\n```/g, ' $1 ')
            .replace(/!\[([^\]]*)\]\([^)]+\)/g, function (_m, alt) {
                return /^(?:video|youtube|vimeo|iframe|audio)$/i.test((alt || '').trim()) ? ' ' : (' ' + alt + ' ');
            })
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            .replace(/==\[[^\]]+\]([\s\S]+?)==/g, '$1')
            .replace(/==([\s\S]+?)==\{[^}]+\}/g, '$1')
            .replace(/==([^\n]+?)==/g, '$1')
            .replace(/<[^>]+>/g, ' ')
            .replace(/^#{1,6}\s+/gm, '')
            .replace(/^\s*>\s?/gm, '')
            .replace(/^\s*(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?/gm, '')
            .replace(/[*_~`]+/g, '')
            .replace(/\|/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    window.IStoriesMarkdown = {
        render: renderMarkdown,
        renderParagraph: function (paragraph) {
            return renderMarkdown(paragraph, { unwrapSingleParagraph: true });
        },
        splitParagraphs: splitParagraphs,
        splitInputParagraphs: splitInputParagraphs,
        strip: stripMarkdown,
        colors: Array.from(MARK_COLORS),
        sanitizeUrl: sanitizeUrl,
        extractYouTubeId: extractYouTubeId,
        extractVimeoId: extractVimeoId,
        buildIframeEmbed: buildIframeEmbed
    };
})();

/* --------------------------------------------------------------------------
   Offline / PWA support on every page
   --------------------------------------------------------------------------
   The homepage used to be the only page that registered the service worker,
   so opening a library/reader URL directly (or offline) skipped the cache
   entirely. common.js lives at <site>/main/nav/common.js, so the worker URL
   can be resolved reliably from any page.
   -------------------------------------------------------------------------- */
(function registerIStoriesServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    var script = document.currentScript;
    if (!script || !script.src) return;

    try {
        var swUrl = new URL('../../sw.js', new URL(script.src, document.baseURI));
        if (swUrl.origin !== location.origin) return;

        navigator.serviceWorker.register(swUrl.href, { updateViaCache: 'none' })
            .catch(function (error) {
                // Registration failures must never break the page.
                if (window.console && console.warn) {
                    console.warn('[IStories] Service worker registration failed', error);
                }
            });
    } catch (error) { /* ignore malformed script URLs */ }
})();
