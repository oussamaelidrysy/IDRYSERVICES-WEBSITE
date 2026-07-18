import './LanguageSelector.css';
import { useLanguage } from '../i18n/useLanguage';

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="language-selector">
      <button 
        className={`lang-btn ${language === 'fr' ? 'active' : ''}`} 
        onClick={() => setLanguage('fr')}
      >
        FR
      </button>
      <button 
        className={`lang-btn ${language === 'ar' ? 'active' : ''}`} 
        onClick={() => setLanguage('ar')}
      >
        AR
      </button>
      <button 
        className={`lang-btn ${language === 'en' ? 'active' : ''}`} 
        onClick={() => setLanguage('en')}
      >
        EN
      </button>
    </div>
  );
}