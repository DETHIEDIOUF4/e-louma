export default function Audience() {
  return (
    <section className="audience">
      <div className="container audience__grid">
        <div className="audience-card audience-card--buyer">
          <span className="audience-card__label">Acheteur</span>
          <h2>Trouvez votre coup de cœur</h2>
          <ul>
            <li>Catalogue varié : mode, tech, beauté…</li>
            <li>Réservation sans inscription obligatoire</li>
            <li>Historique de vos réservations en cache</li>
          </ul>
          <a href="#app" className="btn btn--dark">
            Découvrir les articles
          </a>
        </div>
        <div className="audience-card audience-card--seller" id="vendeurs">
          <span className="audience-card__label">Vendeur</span>
          <h2>Vendez ce que vous n&apos;utilisez plus</h2>
          <ul>
            <li>Publiez vos articles en quelques minutes</li>
            <li>Vendez vos articles inutilisés depuis l&apos;app</li>
            <li>Donnez une seconde vie à vos objets</li>
          </ul>
          <a href="#app" className="btn btn--primary">
            Ouvrir ma boutique
          </a>
        </div>
      </div>
    </section>
  );
}
