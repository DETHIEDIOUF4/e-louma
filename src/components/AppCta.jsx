import { useState } from 'react';
import { APP_STORE_URL, PLAY_STORE_URL } from '../constants/stores';
import DeviceMockup from './DeviceMockup';

export default function AppCta() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section className="app-cta" id="app">
      <div className="container app-cta__inner">
        <div className="app-cta__text">
          <h2>Téléchargez E-louma</h2>
          <p>
            L&apos;application est disponible sur iOS et Android. Rejoignez la
            communauté seconde main.
          </p>
          <div className="app-cta__buttons">
            <a
              href={APP_STORE_URL}
              className="store-btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Télécharger E-louma sur l'App Store"
            >
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <span>
                <small>Télécharger sur</small>
                <strong>App Store</strong>
              </span>
            </a>
            <a
              href={PLAY_STORE_URL}
              className="store-btn store-btn--dark"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Télécharger E-louma sur Google Play"
            >
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
                <path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v17c0 .83-.67 1.5-1.5 1.5S3 21.33 3 20.5zm16.5-9.38L7.5 4.5v15l12-6.62z" />
              </svg>
              <span>
                <small>Disponible sur</small>
                <strong>Google Play</strong>
              </span>
            </a>
          </div>
          <p className="app-cta__note">
            Gratuit · iPhone (iOS 15+) et Android
          </p>
          {submitted ? (
            <p className="newsletter__success">
              Merci ! Nous vous préviendrons des nouveautés E-louma.
            </p>
          ) : (
            <form className="newsletter" onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre e-mail"
                aria-label="E-mail"
                required
              />
              <button type="submit" className="btn btn--primary">
                Me prévenir
              </button>
            </form>
          )}
        </div>
        <div className="app-cta__phones">
          <DeviceMockup
            src="/screenshots/app-welcome.png"
            alt="Écran d’accueil E-louma"
            showLabel={false}
            className="device--cta device--cta-left"
          />
          <DeviceMockup
            src="/screenshots/app-discover.png"
            alt="Catalogue E-louma"
            showLabel={false}
            className="device--cta device--cta-right"
          />
        </div>
      </div>
    </section>
  );
}
