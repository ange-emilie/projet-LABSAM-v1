import { useEffect, useRef, useState } from 'react';
import { useLanguage, LANGUAGES } from '../../context/LanguageContext';

export default function LanguageSwitcher({ light = false }) {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  useEffect(() => {
    function onClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <div className="lang-switcher" ref={ref}>
      <button
        className={`header-btn lang-switcher-trigger ${light ? 'lang-switcher-light' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label="Changer de langue"
        title="Changer de langue"
      >
        <i className="fa-solid fa-globe" aria-hidden="true"></i>
        <span>{current.short}</span>
      </button>
      {open && (
        <div className="lang-switcher-dropdown">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              className={l.code === language ? 'active' : ''}
              onClick={() => {
                setLanguage(l.code);
                setOpen(false);
              }}
            >
              <span className="lang-code">{l.short}</span>
              {l.label}
              {l.code === language && <i className="fa-solid fa-check" aria-hidden="true"></i>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
