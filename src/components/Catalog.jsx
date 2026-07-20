import { useCatalog } from '../context/CatalogContext';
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
  const activeLabel =
    categories.find((c) => c.id === selectedCategory)?.name ?? 'Catalogue';

  return (
    <section className="catalog" id="decouvrir">
      <div className="container">
        <div className="section-head">
          <h2>Parcourez par catégorie</h2>
          <p>
            Catalogue en direct depuis l&apos;application E-louma — mêmes
            articles que sur mobile.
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
                  {selectedCategory === 'all' ? 'Catalogue' : activeLabel}
                  <span className="catalog__count"> ({filtered.length})</span>
                </h2>
                <p>
                  {filtered.length > 0
                    ? 'Des articles publiés par les vendeurs E-louma.'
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
              <div className="products__grid">
                {filtered.map((p) => (
                  <article
                    key={p.id}
                    className={`product-card${p.status === 'vendu' ? ' product-card--sold' : ''}`}
                  >
                    <div className="product-card__badge">{p.badge}</div>
                    <div className="product-card__img-wrap">
                      <ProductImage src={p.image} alt={p.name} variant="card" />
                    </div>
                    <div className="product-card__body">
                      <h3>{p.name}</h3>
                      <p className="product-card__price">{p.price}</p>
                      <span className="product-card__tag">{p.tag}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
