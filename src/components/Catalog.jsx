import { useCatalog } from '../context/CatalogContext';
import { SITE_PRODUCTS_DISPLAY_LIMIT } from '../config/api';
import { APP_STORE_URL, PLAY_STORE_URL } from '../constants/stores';
import { filterProducts } from '../services/catalogApi';
import ProductImage from './ProductImage';

export default function Catalog() {
  const {
    searchQuery,
    selectedCategory,
    setSelectedCategory,
    categories,
    products,
    loading,
    error,
    reloadCatalog,
  } = useCatalog();

  const filtered = filterProducts(products, selectedCategory, searchQuery);
  const displayed = filtered.slice(0, SITE_PRODUCTS_DISPLAY_LIMIT);
  const hasMore = filtered.length > SITE_PRODUCTS_DISPLAY_LIMIT;
  const activeLabel =
    categories.find((c) => c.id === selectedCategory)?.name ?? 'Catalogue';

  return (
    <section className="catalog" id="decouvrir">
      <div className="container">
        <div className="section-head">
          <h2>Parcourez par catégorie</h2>
          <p>
            Aperçu du catalogue E-louma — téléchargez l&apos;application pour
            découvrir tous les articles.
          </p>
        </div>

        {loading && (
          <div className="catalog__loading" aria-live="polite">
            <div className="catalog__spinner" aria-hidden="true" />
            <p>Chargement du catalogue…</p>
          </div>
        )}

        {error && !loading && (
          <div className="catalog__error" role="alert">
            <p>{error}</p>
            <button type="button" className="btn btn--primary" onClick={reloadCatalog}>
              Réessayer
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div
              className="catalog__filters"
              role="tablist"
              aria-label="Catégories"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`category-pill${active ? ' category-pill--active' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    <span className="category-pill__thumb">
                      <ProductImage src={cat.image} alt="" variant="pill" />
                    </span>
                    <span className="category-pill__name">{cat.name}</span>
                  </button>
                );
              })}
            </div>

            {searchQuery.trim() && (
              <p className="catalog__hint">
                Résultats pour « <strong>{searchQuery.trim()}</strong> »
                {selectedCategory !== 'all' && (
                  <>
                    {' '}
                    dans <strong>{activeLabel}</strong>
                  </>
                )}
              </p>
            )}

            <div className="section-head section-head--row catalog__products-head">
              <div>
                <h2>
                  {selectedCategory === 'all' ? 'Nos produits' : activeLabel}
                  {filtered.length > 0 && (
                    <span className="catalog__count">
                      {' '}
                      ({displayed.length}
                      {hasMore ? ` sur ${filtered.length}` : ''})
                    </span>
                  )}
                </h2>
                <p>
                  {filtered.length > 0
                    ? hasMore
                      ? `Aperçu de ${SITE_PRODUCTS_DISPLAY_LIMIT} articles — plus encore dans l'application.`
                      : 'Des articles publiés par les vendeurs E-louma.'
                    : 'Aucun article dans cette catégorie pour le moment.'}
                </p>
              </div>
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  className="link-arrow catalog__reset"
                  onClick={() => setSelectedCategory('all')}
                >
                  Voir tout →
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="catalog__empty">
                <p>
                  Aucun résultat. Essayez une autre catégorie ou un autre
                  mot-clé.
                </p>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => setSelectedCategory('all')}
                >
                  Afficher tout le catalogue
                </button>
              </div>
            ) : (
              <>
                <div className="products__grid">
                  {displayed.map((p) => {
                    const isSold = p.status === 'vendu';
                    return (
                    <article
                      key={p.id}
                      className={`product-card${isSold ? ' product-card--sold' : ''}`}
                    >
                      <div className="product-card__badge">{p.badge}</div>
                      {isSold && (
                        <span className="product-card__sold-label">Vendu</span>
                      )}
                      <div className="product-card__img-wrap">
                        <ProductImage src={p.image} alt={p.name} variant="card" />
                      </div>
                      <div className="product-card__body">
                        <h3>{p.name}</h3>
                        <p className="product-card__price">{p.price}</p>
                        <span
                          className={`product-card__tag${isSold ? ' product-card__tag--sold' : ''}`}
                        >
                          {p.tag}
                        </span>
                      </div>
                    </article>
                    );
                  })}
                </div>

                {hasMore && (
                  <div className="catalog__more">
                    <h3>Encore plus d&apos;articles dans l&apos;app</h3>
                    <p>
                      Découvrez des milliers de produits supplémentaires sur
                      E-louma. Téléchargez l&apos;application pour parcourir
                      tout le catalogue, réserver et vendre.
                    </p>
                    <div className="catalog__more-actions">
                      <a href="#app" className="btn btn--primary">
                        Télécharger l&apos;application
                      </a>
                      <a
                        href={APP_STORE_URL}
                        className="btn btn--dark"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        App Store
                      </a>
                      <a
                        href={PLAY_STORE_URL}
                        className="btn btn--ghost"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Google Play
                      </a>
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
