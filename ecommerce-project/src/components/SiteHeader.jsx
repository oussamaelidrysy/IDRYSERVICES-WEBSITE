import { Link } from 'react-router-dom';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../i18n/useLanguage';

export function SiteHeader() {
  const { t } = useLanguage();

  return (
    <div className="header">
      <div className="left-section shrink-0">
        <Link to="/" className="header-link">
          <img className="logo" src="/images/logo-white.jpeg" alt="IdryServices logo" />
          <img className="mobile-logo" src="/images/logo-tele.jpg" alt="IdryServices logo" />
        </Link>
      </div>

      <div className="middle-section whitespace-nowrap shrink-0">
        <Link to="/" className="whitespace-nowrap">{t('nav.home')}</Link>
        <Link to="/about" className="whitespace-nowrap">{t('nav.about')}</Link>
        <Link to="/realisation" className="whitespace-nowrap">{t('nav.realizations')}</Link>
        <Link to="/contact" className="whitespace-nowrap">{t('nav.contact')}</Link>
      </div>

      <div className="right-section whitespace-nowrap shrink-0">
        <LanguageSelector />
        <a href="https://www.linkedin.com/company/idryservices/" target="_blank" rel="noopener noreferrer">
          <img className="socialmedia-logo" src="/images/linkdin-logo.jpg" alt={t('shared.linkedin')} />
        </a>
        <a href="https://www.facebook.com/profile.php?id=61570981437704" aria-label={t('shared.facebook')}>
          <img className="socialmedia-logo" src="/images/facebook-logo.jpg" alt={t('shared.facebook')} />
        </a>
        <a href="https://www.instagram.com/idryservices/" aria-label={t('shared.instagram')}>
          <img className="socialmedia-logo" src="/images/instagram-logo.jpg" alt={t('shared.instagram')} />
        </a>
      </div>
    </div>
  );
}