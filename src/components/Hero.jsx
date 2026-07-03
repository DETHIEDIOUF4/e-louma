import { useState } from 'react';
import { useCatalog } from '../context/CatalogContext';
import HeroDevices from './HeroDevices';

const stats = [
  { value: '10+', label: 'catégories' },
  { value: '0 FCFA', label: "frais d'inscription" },
  { value: '24h', label: 'réservation simple' },
];

export default function Hero() {
  const { searchQuery, setSearchQuery } = useCatalog();

  const handleSubmit = (e) => {
    e.preventDefault();
    document.getElementById('decouvrir')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__layout">
        <div className="hero__content">
          <h1 className="hero__title">
            Donnez une seconde vie
            <br />
            <span className="hero__highlight">à vos objets</span>
          </h1>
          <p className="hero__subtitle">
            E-louma, c&apos;est la marketplace pensée pour le Sénégal : parcourez,
            réservez et vendez vêtements, tech et accessoires en quelques clics.
          </p>
          <form className="hero__search" onSubmit={handleSubmit}>
            <svg
              className="hero__search-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher robe, montre, tech…"
              aria-label="Rechercher"
            />
            <button type="submit" className="btn btn--primary">
              Explorer
            </button>
          </form>
          <div className="hero__stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero__visual">
          <HeroDevices />
        </div>
      </div>
    </section>
  );
}
