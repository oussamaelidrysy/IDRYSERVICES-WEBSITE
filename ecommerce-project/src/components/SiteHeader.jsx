import { Link } from 'react-router-dom';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../i18n/useLanguage';

export function SiteHeader() {
  const { t } = useLanguage();

  return (
    <div className="header">
      <div className="left-section">
        <Link to="/" className="header-link">
          <img className="logo" src="/images/logo-white.jpeg" alt="IdryServices logo" />
          <img className="mobile-logo" src="/images/idryservices-mobile.png" alt="IdryServices logo" />
        </Link>
      </div>

      <div className="middle-section">
        <Link to="/">{t('nav.home')}</Link>
        <Link to="/about">{t('nav.about')}</Link>
        <Link to="/realisation">{t('nav.realizations')}</Link>
        <Link to="/contact">{t('nav.contact')}</Link>
      </div>

      <div className="right-section">
        <LanguageSelector />
        <a href="https://www.linkedin.com/company/idryservices/" target="_blank" rel="noopener noreferrer">
          <img className="socialmedia-logo" src="/images/linkdin-logo.jpg" alt={t('shared.linkedin')} />
        </a>
        <a href="#" aria-label={t('shared.facebook')}>
          <img className="socialmedia-logo" src="/images/facebook-logo.jpg" alt={t('shared.facebook')} />
        </a>
        <a href="#" aria-label={t('shared.instagram')}>
          <img className="socialmedia-logo" src="/images/instagram-logo.jpg" alt={t('shared.instagram')} />
        </a>
      </div>
    </div>
  );
}