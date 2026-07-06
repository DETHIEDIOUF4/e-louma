export const categories = [
  {
    id: 'all',
    name: 'Tout',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
  },
  {
    id: 'Tech',
    name: 'Tech',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
  },
  {
    id: 'Montre',
    name: 'Montre',
    image:
      'https://images.unsplash.com/photo-1524592117802-aeb342bdab53?w=600&q=80',
  },
  {
    id: 'Parfum',
    name: 'Parfum',
    image:
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80',
  },
  {
    id: 'Lunettes',
    name: 'Lunettes',
    image:
      'https://images.unsplash.com/photo-1572635196233-14f3f21499e5?w=600&q=80',
  },
  {
    id: 'Beauté',
    name: 'Beauté',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bf403329ba?w=600&q=80',
  },
  {
    id: 'Vêtements',
    name: 'Vêtements',
    image:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80',
  },
  {
    id: 'Divers',
    name: 'Divers',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80',
  },
];

export const products = [
  {
    id: 'p1',
    categoryId: 'Tech',
    badge: 'Tech',
    name: 'Écouteurs sans fil',
    price: '35 000 FCFA',
    tag: 'Neuf',
    image:
      'https://images.unsplash.com/photo-1505744386214-51dba16a26fc?w=600&q=80',
  },
  {
    id: 'p2',
    categoryId: 'Montre',
    badge: 'Montre',
    name: 'Montre classique',
    price: '42 000 FCFA',
    tag: 'Très bon état',
    image:
      'https://images.unsplash.com/photo-1524592117802-aeb342bdab53?w=600&q=80',
  },
  {
    id: 'p3',
    categoryId: 'Parfum',
    badge: 'Parfum',
    name: 'Parfum signature 50ml',
    price: '18 500 FCFA',
    tag: 'Neuf',
    image:
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80',
  },
  {
    id: 'p4',
    categoryId: 'Lunettes',
    badge: 'Lunettes',
    name: 'Lunettes de soleil',
    price: '12 000 FCFA',
    tag: 'Bon état',
    image:
      'https://images.unsplash.com/photo-1572635196233-14f3f21499e5?w=600&q=80',
  },
  {
    id: 'p5',
    categoryId: 'Beauté',
    badge: 'Beauté',
    name: 'Kit soin visage',
    price: '22 000 FCFA',
    tag: 'Neuf',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bf403329ba?w=600&q=80',
  },
  {
    id: 'p6',
    categoryId: 'Beauté',
    badge: 'Beauté',
    name: 'Soin capillaire premium',
    price: '15 000 FCFA',
    tag: 'Neuf',
    image:
      'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600&q=80',
  },
  {
    id: 'p7',
    categoryId: 'Vêtements',
    badge: 'Vêtements',
    name: 'Sweat street',
    price: '10 000 FCFA',
    tag: 'Très bon état',
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80',
  },
  {
    id: 'p8',
    categoryId: 'Vêtements',
    name: 'Robe élégante',
    badge: 'Vêtements',
    price: '28 000 FCFA',
    tag: 'Taille M',
    image:
      'https://images.unsplash.com/photo-1594633312681-425a7b956cc9?w=600&q=80',
  },
  {
    id: 'p9',
    categoryId: 'Parfum',
    badge: 'Parfum',
    name: 'Eau de toilette floral',
    price: '14 500 FCFA',
    tag: 'Neuf',
    image:
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80',
  },
  {
    id: 'p10',
    categoryId: 'Divers',
    badge: 'Divers',
    name: 'Accessoires lifestyle',
    price: '8 000 FCFA',
    tag: 'Bon état',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80',
  },
];

export const howSteps = [
  {
    num: '1',
    icon: 'search',
    title: 'Parcourez & trouvez',
    text: 'Recherchez par catégorie ou mot-clé. Filtrez les articles qui vous plaisent.',
  },
  {
    num: '2',
    icon: 'clipboard',
    title: 'Réservez en un clic',
    text: "Indiquez vos coordonnées — pas besoin de compte. Votre réservation est enregistrée sur l'app.",
  },
  {
    num: '3',
    icon: 'handshake',
    title: 'Rencontrez le vendeur',
    text: 'Échangez directement et finalisez la transaction en toute simplicité.',
  },
];

export const testimonials = [
  {
    avatar: 'A',
    quote:
      "« J'ai trouvé une montre en excellent état à moitié prix. Réservation super simple ! »",
    author: '— Awa, Dakar',
    offset: false,
  },
  {
    avatar: 'M',
    quote: "« En une semaine j'ai vendu 5 articles que je n'utilisais plus. »",
    author: '— Moussa, Thiès',
    offset: true,
  },
];

export function filterProducts(productsList, categoryId, searchQuery) {
  const q = searchQuery.trim().toLowerCase();
  return productsList.filter((p) => {
    const matchCategory =
      !categoryId || categoryId === 'all' || p.categoryId === categoryId;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.badge.toLowerCase().includes(q) ||
      p.categoryId.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });
}
