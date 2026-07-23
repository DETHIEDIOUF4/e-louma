import { testimonials } from '../data/content';
import FaIcon from './FaIcon';

const features = [
  {
    icon: 'recycle',
    title: 'Seconde main responsable',
    text: 'Moins de gaspillage, plus de bonnes affaires.',
  },
  {
    icon: 'mobile',
    title: 'Application mobile',
    text: 'iOS & Android — achetez et vendez partout.',
  },
  {
    icon: 'lock',
    title: 'Données en local',
    text: 'Vos réservations restent sur votre appareil.',
  },
];

export default function Trust() {
  return (
    <section className="trust">
      <div className="container trust__inner">
        <div className="trust__content">
          <h2>Une marketplace locale, pensée pour vous</h2>
          <p>
            E-louma réinvente le Louma, le marché traditionnel sénégalais, en
            marketplace seconde main — achetez et vendez d&apos;occasion avec
            simplicité, confiance et proximité.
          </p>
          <div className="trust__features">
            {features.map((f) => (
              <div key={f.title} className="trust-feature">
                <div className="trust-feature__icon">
                  <FaIcon name={f.icon} />
                </div>
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="trust__visual">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className={`trust__card${t.offset ? ' trust__card--offset' : ''}`}
            >
              <div className="trust__avatar">{t.avatar}</div>
              <p>{t.quote}</p>
              <span>{t.author}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
