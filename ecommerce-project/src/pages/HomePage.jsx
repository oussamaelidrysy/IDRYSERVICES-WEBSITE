import './header.css';
import './HomePage.css';

export function HomePage() {
    return (
    <>
        <div className="header">
        <div className="left-section">
            <a href="index.html" className="header-link">
            <img className="logo"
                src="images/logo-white.jpeg" />
            <img className="mobile-logo"
                src="images/mobile-logo-white.png" />
            </a>
        </div>

        <div className="middle-section">
            <a href="">Acceuil</a>
            <a href="">À propos</a>
            <a href="">Réalisations</a>
            <a href="">Contactez-nous</a>
        </div>

        <div className="right-section">
            
        </div>
        </div>

        <div className="home-page">
           <div className="hero">
              <img className="realisation-1" src="images/realisation 1.jpeg" alt="réalisation" />
            <div className="hero-overlay" aria-hidden="true"></div>
            <div className="hero-text">
                   agence d'amenagemnt de vos espaces professionnels
               </div>
           </div>
         <div className="products-grid">
            <div className="product-container">
            
            </div>

            <div className="product-container">
            
            </div>

            <div className="product-container">
            
            </div>
        </div>
        </div>
    </>
    );
}