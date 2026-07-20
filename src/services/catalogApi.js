import { API_BASE_URL, PRODUCTS_LIMIT } from '../config/api';

const ALL_CATEGORY_ID = 'all';

const CONDITION_LABELS = {
  neuf: 'Neuf',
  tres_bon_etat: 'Très bon état',
  bon_etat: 'Bon état',
  etat_correct: 'État correct',
};

function formatPrice(price) {
  const n = typeof price === 'number' ? price : Number(price) || 0;
  return `${n.toLocaleString('fr-FR')} FCFA`;
}

function formatCondition(condition) {
  if (!condition) return '—';
  const key = String(condition).toLowerCase().replace(/\s+/g, '_');
  return CONDITION_LABELS[key] ?? condition.replace(/_/g, ' ');
}

function normalizeCategory(raw) {
  return {
    id: raw._id ?? raw.id ?? '',
    name: raw.name ?? 'Catégorie',
    image: raw.image ?? '',
  };
}

function normalizeProduct(raw) {
  const category = raw.category?.name
    ? normalizeCategory(raw.category)
    : { id: '', name: 'Autre', image: '' };

  const images = Array.isArray(raw.images) ? raw.images : [];
  const image = images[0] ?? category.image ?? '';

  const status = (raw.status ?? '').toLowerCase();
  const tag =
    status === 'vendu'
      ? 'Vendu'
      : formatCondition(raw.condition);

  return {
    id: raw._id ?? raw.id ?? String(Math.random()),
    categoryId: category.id,
    badge: category.name,
    name: raw.title ?? raw.name ?? 'Article',
    price: formatPrice(raw.price),
    priceValue: raw.price ?? 0,
    tag,
    status,
    image: String(image),
    brand: raw.brand ?? '',
  };
}

export async function fetchCategories() {
  const res = await fetch(`${API_BASE_URL}/categories`);
  if (!res.ok) {
    throw new Error(`Catégories indisponibles (${res.status})`);
  }
  const data = await res.json();
  const list = Array.isArray(data) ? data.map(normalizeCategory) : [];
  return [
    {
      id: ALL_CATEGORY_ID,
      name: 'Tout',
      image:
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
    },
    ...list,
  ];
}

export async function fetchProducts() {
  const res = await fetch(
    `${API_BASE_URL}/products/index?limit=${PRODUCTS_LIMIT}`,
  );
  if (!res.ok) {
    throw new Error(`Produits indisponibles (${res.status})`);
  }
  const data = await res.json();
  const list = Array.isArray(data?.products) ? data.products : [];
  return list.map(normalizeProduct).filter((p) => p.image);
}

export function filterProducts(products, categoryId, searchQuery) {
  const q = searchQuery.trim().toLowerCase();
  return products.filter((p) => {
    const matchCategory =
      !categoryId || categoryId === ALL_CATEGORY_ID || p.categoryId === categoryId;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.badge.toLowerCase().includes(q) ||
      (p.brand && p.brand.toLowerCase().includes(q));
    return matchCategory && matchSearch;
  });
}

export { ALL_CATEGORY_ID };
