import './LanguageSelector.css';
import { useLanguage } from '../i18n/useLanguage';

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <label className="language-selector">
      <span className="language-selector__label">{t('language.select')}</span>
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        aria-label={t('language.select')}
      >
        <option value="en">{t('language.english')}</option>
        <option value="ar">{t('language.arabic')}</option>
      </select>
    </label>
  );
}