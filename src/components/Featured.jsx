import { products } from '../data/content';

export default function Featured() {
  return (
    <section className="featured">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <h2>Sélection pour vous</h2>
            <p>
              Des articles de qualité, prêts à trouver un nouveau propriétaire.
            </p>
          </div>
          <a href="#decouvrir" className="link-arrow">
            Voir tout →
          </a>
        </div>
        <div className="products__grid">
          {products.map((p) => (
            <article key={p.name} className="product-card">
              <div className="product-card__badge">{p.badge}</div>
              <div
                className="product-card__img"
                style={{ backgroundImage: `url('${p.image}')` }}
              />
              <div className="product-card__body">
                <h3>{p.name}</h3>
                <p className="product-card__price">{p.price}</p>
                <span className="product-card__tag">{p.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
