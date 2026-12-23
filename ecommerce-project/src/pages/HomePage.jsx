import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';
import './header.css';
import { useLanguage } from '../i18n/useLanguage';
import { SiteHeader } from '../components/SiteHeader';

export function HomePage() {
  const { t } = useLanguage();
  const [showMore, setShowMore] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState(null);

  useEffect(() => {
    document.title = t('home.title');
  }, [t]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Select all elements to animate
    const elementsToAnimate = document.querySelectorAll(`
      .about-container h1,
      .about-text,
      .services-title,
      .services-text,
      .feature h3,
      .feature p,
      .gallery-item,
      .coord,
      .contact-title,
      .contact-sub,
      .interest-bar__inner,
      .big-logo,
      .contact-info-section
    `);

    elementsToAnimate.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [showMore]);
  

  const allGallery = [
    '/images/realisation-num1.jpeg','/images/realisation-num2.jpeg','/images/realisation-num3.jpeg','/images/realisation-num4.jpeg',
    '/images/realisation-num5.jpeg','/images/realisation-num6.jpeg','/images/realisation-num7.jpeg','/images/realisation-num8.jpeg',
    '/images/realisation-num9.jpg','/images/realisation-num10.jpeg','/images/realisation-num11.jpeg','/images/realisation-num12.jpeg'
  ];

  const imagesToShow = showMore ? allGallery : allGallery.slice(0, 8);
  return (
    <>
      <SiteHeader />

      <div className="home-page">
        <section className="hero">
          <img className="realisation-1" src="/images/communication-acceil.jpeg" alt={t('home.realizationsTitle')} />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-text">
            <div className="hero-title">{t('home.heroTitle')}</div>
            <div className="hero-cta">
              <Link to="/about" className="AboutButton">
                {t('home.heroCta')}
              </Link>
            </div>
          </div>
        </section>

          <section className="about-rectangle" aria-label="Qui sommes-nous">
            <div className="about-container">

              <h1>{t('home.aboutTitle')}</h1>
              <div className="thin-bar" aria-hidden="true"></div>

              <p className="about-text">{t('home.aboutText')}</p>

              <Link to="/about" className="about-rect-button">{t('home.aboutButton')}</Link>
            </div>
          </section>

         <section className="services-section" aria-label="Nos services">
           <h1 className="services-title">{t('home.servicesTitle')}</h1>

           <div className="services-row">
             <div className="services-bar" aria-hidden="true"></div>

             <div className="services-text">
               {t('home.servicesText')}
             </div>

             <div className="services-bar" aria-hidden="true"></div>
           </div>
         </section>

         <section className="features-section" aria-label="Trois services">
          <div className="features-container">
            <div className="features-row">
              <a href="rrr" className="feature">
                <img src="/images/realisation-3D.jpeg" alt={t('home.feature1Title')} />
                <h3>{t('home.feature1Title')}</h3>
                <p>{t('home.feature1Text')}</p>
              </a>

              <a href="rrr" className="feature">
                <img src="/images/communication-acceil.jpeg" alt={t('home.feature2Title')} />
                <h3>{t('home.feature2Title')}</h3>
                <p>{t('home.feature2Text')}</p>
              </a>

              <a href="rrr" className="feature">
                <img src="/images/amenagement-acceuil.jpeg" alt={t('home.feature3Title')} />
                <h3>{t('home.feature3Title')}</h3>
                <p>{t('home.feature3Text')}</p>
              </a>
            </div>
          </div>
        </section>

        <section className="realizations-section">
          <h1 className="services-title">{t('home.realizationsTitle')}</h1>

          <div className="gallery-grid">
            {imagesToShow.map((src, idx) => (
              <div key={idx} className="gallery-item">
                <img
                  src={src}
                  alt={`${t('home.realizationsTitle')} ${idx + 1}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => setLightboxSrc(src)}
                  onKeyDown={(e) => { if (e.key === 'Enter') setLightboxSrc(src); }}
                />
              </div>
            ))}
          </div>

          {lightboxSrc && (
            <div className="lightbox" onClick={() => setLightboxSrc(null)}>
              <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                <button type="button" className="lightbox-close" onClick={() => setLightboxSrc(null)}>
                  ×
                </button>
                <img src={lightboxSrc} alt="Agrandie" />
              </div>
            </div>
          )}

          <div className="gallery-actions">
            <button className="toggle-gallery" onClick={() => setShowMore((value) => !value)}>
              {showMore ? t('home.showLess') : t('home.showMore')}
            </button>
            <Link to="/realisation" className="see-all">
              {t('home.allRealizations')}
            </Link>
          </div>
        </section>

        <section className="interest-bar" aria-label="Contact prompt">
          <div className="interest-bar__inner">
            <p className="contact-sub" dangerouslySetInnerHTML={{ __html: t('home.interested') }} />
            <Link to="/contact" className="contact-btn">
              {t('home.contactButton')}
            </Link>
          </div>
        </section>

        <section className="contact-hero">
          <img className="big-logo" src="/images/logo-white.jpeg" alt="IdryServices logo" />
          <div className="contact-hero__content">
            <p className="contact-sub">Contactez-nous! C'est par ICI:</p>
            <Link to="/contact" className="contact-btn">
              Contactez nous!
            </Link>
            <h3 className="contact-title">{t('home.contactsTitle')}</h3>
          </div>
        </section>

        <section className="contact-info-section">
          <h3 className="contact-title">Coordonnées</h3>

          <div className="coord"><strong>{t('home.phone')} :</strong> <span>+212 661-783868</span></div>
          <div className="coord"><strong>{t('home.email')} :</strong> <span>idryservices@gmail.com</span></div>
          <div className="coord"><strong>{t('home.site')} :</strong> <span>Idryservices.com</span></div>
          <div className="coord"><strong>{t('home.linkedin')} :</strong> <span>IDRYServices</span></div>

          <div className="credits">{t('shared.producedBy')}</div>
        </section>
      </div>
    </>
  );
}