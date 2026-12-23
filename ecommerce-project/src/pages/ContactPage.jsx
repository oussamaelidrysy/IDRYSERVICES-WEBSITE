import './header.css';
import './ContactPage.css';
import { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import { SiteHeader } from '../components/SiteHeader';

export function ContactPage() {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
      document.title = t('contact.title');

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

      const elementsToAnimate = document.querySelectorAll(`
        .contact-hero__title,
        .contact-hero__subtitle,
        .contact-form-container,
        .form-group,
        .submit-btn,
        .contact-info-box,
        .info-item
      `);

      elementsToAnimate.forEach(el => observer.observe(el));

      return () => observer.disconnect();
    }, [t]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  setErrorMessage('');

  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    // Safely parse JSON response
    let data = {};
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const errorText = await response.text();
      throw new Error(errorText || `Server error (${response.status})`);
    }

    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Failed to send message.');
    }

    setSubmitted(true);
  } catch (err) {
    console.error('Submission error:', err);
    setErrorMessage(err.message || 'An error occurred while sending your message.');
  } finally {
    setIsSubmitting(false);
  }
};

    return (
    <>
    <SiteHeader />

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero__bg"></div>
        <div className="contact-hero__overlay"></div>
        <div className="contact-hero__content">
          <h1 className="contact-hero__title">{t('contact.heroTitle')}</h1>
          <p className="contact-hero__subtitle">{t('contact.heroSubtitle')}</p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main">
        <div className="contact-container">
          <div className="contact-wrapper">
            {/* Contact Form */}
            <div className="contact-form-section">
              <h2>{t('contact.formTitle')}</h2>
              
              {submitted && (
                <div className="success-message">
                  ✓ {t('contact.successMessage')}
                </div>
              )}

              {errorMessage && (
                <div className="error-message">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form-container">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">{t('contact.nameLabel')}</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder={t('contact.namePlaceholder')}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">{t('contact.emailLabel')}</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder={t('contact.emailPlaceholder')}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">{t('contact.phoneLabel')}</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t('contact.phonePlaceholder')}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">{t('contact.subjectLabel')}</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder={t('contact.subjectPlaceholder')}
                    />
                  </div>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message">{t('contact.messageLabel')}</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder={t('contact.messagePlaceholder')}
                    rows="6"
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? '...' : t('contact.sendButton')}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="contact-info-section">
              <h2>{t('contact.infoTitle')}</h2>
              
              <div className="contact-info-box">
                <div className="info-item">
                  <div className="info-icon">📞</div>
                  <div className="info-content">
                    <h3>{t('contact.phone')}</h3>
                    <p>+212 661-783868</p>
                    <p>+212 631-584519</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">✉️</div>
                  <div className="info-content">
                    <h3>{t('contact.email')}</h3>
                    <p><a href="mailto:idryservices@gmail.com">idryservices@gmail.com</a></p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">🌐</div>
                  <div className="info-content">
                    <h3>{t('contact.site')}</h3>
                    <p>Idryservices.com</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">💼</div>
                  <div className="info-content">
                    <h3>{t('contact.linkedin')}</h3>
                    <p><a href="https://www.linkedin.com/company/idryservices/" target="_blank" rel="noopener noreferrer">IDRYServices</a></p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">📍</div>
                  <div className="info-content">
                    <h3>{t('contact.location')}</h3>
                    <p>{t('contact.locationValue')}</p>
                  </div>
                </div>
              </div>

              <div className="working-hours">
                <h3>{t('contact.hoursTitle')}</h3>
                <p>{t('contact.monFri')}</p>
                <p>{t('contact.saturday')}</p>
                <p>{t('contact.sunday')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="contact-cta">
        <div className="cta-content">
          <h2>{t('contact.ctaTitle')}</h2>
          <p>{t('contact.ctaText')}</p>
        </div>
      </section>
    </>
    );
}