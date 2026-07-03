import { categories } from '../data/content';

export default function Categories() {
  return (
    <section className="categories" id="decouvrir">
      <div className="container">
        <div className="section-head">
          <h2>Parcourez par catégorie</h2>
          <p>
            Comme sur les grandes marketplaces, trouvez ce qui vous correspond en
            un clin d&apos;œil.
          </p>
        </div>
        <div className="categories__grid">
          {categories.map((cat) => (
            <a key={cat.name} href="#decouvrir" className="category-card">
              <div
                className="category-card__img"
                style={{ backgroundImage: `url('${cat.image}')` }}
              />
              <span>{cat.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
