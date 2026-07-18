import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import './header.css';
import './AboutPage.css';
import { useLanguage } from '../i18n/useLanguage';
import { SiteHeader } from '../components/SiteHeader';

export function AboutPage() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t('about.title');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    });

    const elementsToAnimate = document.querySelectorAll(
      '.about-hero__right h1, .about-hero__right h2, .about-hero__right h3, .about-hero__right h5, .about-hero__btn, .TopSection span, .MidleSection h1, .MidleSection span, .BottomSection span, .expertise-title, .expertise-card, .interest-bar__inner, .contact-title, .contact-sub, .coord'
    );

    elementsToAnimate.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [t]);

  return (
    <>
      <SiteHeader />

      <section className="about-hero" role="region" aria-label="Bannière about">
        <div
          className="about-hero__bg"
          style={{ backgroundImage: "url('/images/relalisation -about.jpeg')" }}
        />
        <div className="about-hero__inner">
          <div className="about-hero__left" />
          <div className="about-hero__right">
            <h3>{t('about.heroEyebrow')}</h3>
            <h2>{t('about.heroWelcome')}</h2>
            <h1>{t('about.heroTitle')}</h1>
            <h5>{t('about.heroText')}</h5>
            <Link to="/contact" className="about-hero__btn">
              {t('about.heroButton')}
            </Link>
          </div>
        </div>
      </section>

      <section className="blueGround">
        <div className="TopSection">
          <span>
            <img src="/images/building-logo.png" alt="" />
            <p>{t('about.services.construction')}</p>
          </span>
          <span>
            <img src="/images/house-logo.png" alt="" />
            <p>{t('about.services.architecture')}</p>
          </span>
          <span>
            <img src="/images/decoration-logo.png" alt="" />
            <p>{t('about.services.decoration')}</p>
          </span>
        </div>

        <div className="MidleSection">
          <h1>{t('about.introTitle')}</h1>
          <span style={{ whiteSpace: 'pre-line' }}>
            {t('about.introText')}
            {'\n\n'}
            {t('about.introHighlight')}
            {'\n'}
            {t('about.introPoints.skilledTeam')}
            {'\n'}
            {t('about.introPoints.bestPrice')}
          </span>
        </div>

        <div className="BottomSection">
          <span>
            <img src="/images/location-logo.png" alt="" />
            <p>{t('shared.location')}</p>
          </span>
          <span>
            <img src="/images/dollar-logo.png" alt="" />
            <p>{t('about.introPoints.bestPrice')}</p>
          </span>
          <span>
            <img src="/images/group-logo.png" alt="" />
            <p>{t('about.introPoints.skilledTeam')}</p>
          </span>
        </div>
      </section>

      <section className="light-blue-ground">
        <h1 className="expertise-title">{t('about.expertiseTitle')}</h1>

        <div className="expertise-grid">
          <div className="expertise-card">
            <img src="/images/realisation-num28.jpeg" alt={t('about.expertiseCards.villas.title')} />
            <h2>{t('about.expertiseCards.villas.title')}</h2>
            <div className="card-divider" />
            <p>{t('about.expertiseCards.villas.text')}</p>
          </div>

          <div className="expertise-card">
            <img src="/images/construction.jpeg" alt={t('about.expertiseCards.industrial.title')} />
            <h2>{t('about.expertiseCards.industrial.title')}</h2>
            <div className="card-divider" />
            <p>{t('about.expertiseCards.industrial.text')}</p>
          </div>

          <div className="expertise-card">
            <img src="/images/realisation-num1.jpeg" alt={t('about.expertiseCards.commercial.title')} />
            <h2>{t('about.expertiseCards.commercial.title')}</h2>
            <div className="card-divider" />
            <p>{t('about.expertiseCards.commercial.text')}</p>
          </div>
        </div>
      </section>

      <section className="interest-bar">
        <div className="interest-bar__inner">
          <span dangerouslySetInnerHTML={{ __html: t('home.interested') }} />
        </div>
      </section>

      <section className="contact-hero">
        <div className="contact-hero__bg" />
        <div className="contact-hero__content">
          <p className="contact-sub">{t('home.contactPrompt')}</p>
          <Link to="/contact" className="contact-btn">
            {t('home.contactButton')}
          </Link>
        </div>
      </section>

      <div className="big-logo-wrap">
        <img className="big-logo" src="/images/logo-white.jpeg" alt="IdryServices logo" />
      </div>

      <section className="contact-info-section">
        <h3 className="contact-title">{t('shared.coordinates')}</h3>

        <div className="coords-grid">
          <div className="coord">
            <strong>{t('shared.phone')} :</strong>
            <div className="phone-numbers">
              <span>+212 662-410203</span>
              <span>+212 631-584519</span>
            </div>
          </div>
          <div className="coord"><strong>{t('shared.email')} :</strong> <span>IDRYServices@gmail.com</span></div>
          <div className="coord"><strong>{t('shared.site')} :</strong> <span>Idryservices.com</span></div>
          <div className="coord"><strong>{t('shared.linkedin')} :</strong> <span>IDRYServices</span></div>
        </div>

        <div className="credits">{t('shared.producedBy')}</div>
      </section>
    </>
  );
}
