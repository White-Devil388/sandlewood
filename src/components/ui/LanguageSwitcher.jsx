import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Globe, Search } from 'lucide-react';
import styles from './LanguageSwitcher.module.css';

const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English', popular: true },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', popular: true },
  { code: 'ar', name: 'Arabic', native: 'العربية', popular: true },
  { code: 'zh-CN', name: 'Chinese (Simplified)', native: '简体中文', popular: true },
  { code: 'zh-TW', name: 'Chinese (Traditional)', native: '繁體中文', popular: false },
  { code: 'fr', name: 'French', native: 'Français', popular: true },
  { code: 'de', name: 'German', native: 'Deutsch', popular: true },
  { code: 'es', name: 'Spanish', native: 'Español', popular: true },
  { code: 'ja', name: 'Japanese', native: '日本語', popular: true },
  { code: 'ru', name: 'Russian', native: 'Русский', popular: true },
  { code: 'ko', name: 'Korean', native: '한국어', popular: false },
  { code: 'pt', name: 'Portuguese', native: 'Português', popular: false },
  { code: 'it', name: 'Italian', native: 'Italiano', popular: false },
  { code: 'nl', name: 'Dutch', native: 'Nederlands', popular: false },
  { code: 'tr', name: 'Turkish', native: 'Türkçe', popular: false },
  { code: 'fa', name: 'Persian', native: 'فارسی', popular: false },
  { code: 'ur', name: 'Urdu', native: 'اردو', popular: false },
  { code: 'th', name: 'Thai', native: 'ไทย', popular: false },
  { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt', popular: false },
  { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia', popular: false },
  { code: 'ms', name: 'Malay', native: 'Bahasa Melayu', popular: false },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', popular: false },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', popular: false },
  { code: 'mr', name: 'Marathi', native: 'मराठी', popular: false },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', popular: false },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', popular: false },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', popular: false },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', popular: false },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', popular: false },
  { code: 'ne', name: 'Nepali', native: 'नेपाली', popular: false },
  { code: 'si', name: 'Sinhala', native: 'සිංහල', popular: false },
  { code: 'pl', name: 'Polish', native: 'Polski', popular: false },
  { code: 'uk', name: 'Ukrainian', native: 'Українська', popular: false },
  { code: 'sv', name: 'Swedish', native: 'Svenska', popular: false },
  { code: 'el', name: 'Greek', native: 'Ελληνικά', popular: false },
  { code: 'cs', name: 'Czech', native: 'Čeština', popular: false },
  { code: 'ro', name: 'Romanian', native: 'Română', popular: false },
  { code: 'hu', name: 'Hungarian', native: 'Magyar', popular: false },
  { code: 'da', name: 'Danish', native: 'Dansk', popular: false },
  { code: 'fi', name: 'Finnish', native: 'Suomi', popular: false },
  { code: 'no', name: 'Norwegian', native: 'Norsk', popular: false },
  { code: 'he', name: 'Hebrew', native: 'עברית', popular: false },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili', popular: false },
  { code: 'fil', name: 'Filipino', native: 'Filipino', popular: false },
  { code: 'my', name: 'Myanmar (Burmese)', native: 'မြန်မာ', popular: false },
];

function getActiveLanguageFromCookie() {
  if (typeof document === 'undefined') return 'en';
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
  if (!match) return 'en';
  const decoded = decodeURIComponent(match[1]);
  const parts = decoded.split('/');
  const lang = parts[2];
  return lang && lang !== 'en' ? lang : 'en';
}

function setGoogleTranslateCookie(langCode) {
  const host = window.location.hostname;
  const parts = host.split('.');
  const rootDomain = parts.length > 2 ? `.${parts.slice(-2).join('.')}` : '';

  if (langCode === 'en') {
    const expired = 'expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = `googtrans=; ${expired}`;
    document.cookie = `googtrans=; ${expired} domain=${host};`;
    document.cookie = `googtrans=; ${expired} domain=.${host};`;
    if (rootDomain) {
      document.cookie = `googtrans=; ${expired} domain=${rootDomain};`;
    }
    return;
  }

  const value = `/en/${langCode}`;
  document.cookie = `googtrans=${value}; path=/;`;
  if (host && host !== 'localhost') {
    document.cookie = `googtrans=${value}; path=/; domain=.${host};`;
    if (rootDomain) {
      document.cookie = `googtrans=${value}; path=/; domain=${rootDomain};`;
    }
  }
}

function applyTranslation(langCode, attempt = 0) {
  setGoogleTranslateCookie(langCode);

  const select = document.querySelector('#google_translate_element .goog-te-combo');
  if (select) {
    select.value = langCode === 'en' ? '' : langCode;
    select.dispatchEvent(new Event('change'));
    return true;
  }

  if (attempt < 15) {
    window.setTimeout(() => applyTranslation(langCode, attempt + 1), 200);
    return false;
  }

  return false;
}

export default function LanguageSwitcher({ tone = 'dark', variant = 'desktop' }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeCode, setActiveCode] = useState(() => getActiveLanguageFromCookie());
  const wrapRef = useRef(null);
  const searchRef = useRef(null);

  const activeLang = useMemo(
    () => LANGUAGES.find((l) => l.code === activeCode) || LANGUAGES[0],
    [activeCode],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.native.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return undefined;
    }

    const focusTimer = window.setTimeout(() => {
      searchRef.current?.focus();
    }, 60);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [open]);

  const handleSelect = (code) => {
    if (code === activeCode) {
      setOpen(false);
      return;
    }

    setActiveCode(code);
    setOpen(false);

    if (code === 'en') {
      setGoogleTranslateCookie('en');
      // Reloading cleanly restores the exact original English DOM after Google Translate mutates text nodes.
      window.location.reload();
      return;
    }

    applyTranslation(code);
  };

  const isMobile = variant === 'mobile';
  const shortCode = activeLang.code.split('-')[0].toUpperCase();

  return (
    <div
      ref={wrapRef}
      className={`${styles.wrap} ${isMobile ? styles.mobileWrap : ''} notranslate`}
      translate="no"
    >
      <button
        type="button"
        className={`${styles.trigger} ${
          isMobile
            ? styles.triggerMobile
            : tone === 'light'
              ? styles.triggerLight
              : styles.triggerDark
        }`}
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Translate website language"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Globe size={isMobile ? 17 : 15} aria-hidden="true" />
        <span className={styles.triggerLabel}>
          {isMobile ? `${activeLang.native} (${activeLang.name})` : shortCode}
        </span>
        <ChevronDown
          size={isMobile ? 16 : 13}
          aria-hidden="true"
          className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className={`${styles.panel} ${isMobile ? styles.panelMobile : ''}`}
            initial={{ opacity: 0, y: isMobile ? 8 : -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: isMobile ? 8 : -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Choose language"
          >
            <div className={styles.searchWrap}>
              <Search size={14} className={styles.searchIcon} aria-hidden="true" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search language..."
                className={styles.searchInput}
                aria-label="Search language"
              />
            </div>

            <div className={styles.list} role="listbox" aria-label="Available languages">
              {filtered.length === 0 ? (
                <div className={styles.empty}>No language found</div>
              ) : (
                filtered.map((lang) => {
                  const selected = lang.code === activeCode;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      className={`${styles.option} ${selected ? styles.optionActive : ''}`}
                      onClick={() => handleSelect(lang.code)}
                    >
                      <span className={styles.optionText}>
                        <span className={styles.optionNative}>{lang.native}</span>
                        <span className={styles.optionName}>{lang.name}</span>
                      </span>
                      {selected && <Check size={15} className={styles.check} aria-hidden="true" />}
                    </button>
                  );
                })
              )}
            </div>

            <div className={styles.panelFoot}>Powered by Google Translate</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
