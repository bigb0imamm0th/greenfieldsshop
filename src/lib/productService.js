import { db } from './firebaseAdmin';

const COLLECTION_NAME = 'products';

export async function fetchProducts() {
  try {
    if (!db) {
      throw new Error('Firestore is not configured yet');
    }

    const snapshot = await db.collection(COLLECTION_NAME).get();

    if (snapshot.empty) {
      return getFallbackProducts();
    }

    return snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }));
  } catch (error) {
    console.warn('Falling back to demo products because Firestore failed', error);
    return getFallbackProducts();
  }
}

export async function upsertProduct(product) {
  if (!product?.id) {
    throw new Error('Product payload requires an id');
  }

  if (!db) {
    throw new Error('Firestore is not configured yet');
  }

  await db.collection(COLLECTION_NAME).doc(product.id).set(product, { merge: true });
  return product;
}

function getFallbackProducts() {
  return [
    {
      id: 'curled-kale',
      name: 'Curled Kale',
      price: 250,
      currency: 'THB',
      description: 'Fresh organic curled kale, perfect for salads and smoothies. 250 grams.',
      image: '/plantimages/kale.png',
      tags: ['vegetable', 'salad'],
    },
    {
      id: 'red-oak',
      name: 'Red Oak',
      price: 250,
      currency: 'THB',
      description: 'Premium red oak lettuce, crisp and flavorful. 250 grams.',
      image: '/plantimages/redoak.png',
      tags: ['vegetable', 'salad'],
    },
    {
      id: 'green-oak',
      name: 'Green Oak',
      price: 250,
      currency: 'THB',
      description: 'Fresh green oak lettuce, tender and sweet. 250 grams.',
      image: '/plantimages/greenoak.png',
      tags: ['vegetable', 'salad'],
    },
    {
      id: 'sweet-basil',
      name: 'Sweet Basil',
      price: 250,
      currency: 'THB',
      description: 'Aromatic sweet basil, perfect for Italian dishes and pesto. 250 grams.',
      image: '/plantimages/sweetbasil.png',
      tags: ['vegetable', 'ingredient', 'herb'],
    },
    {
      id: 'holy-basil',
      name: 'Holy Basil',
      price: 250,
      currency: 'THB',
      description: 'Sacred holy basil (Tulsi), known for its medicinal properties. 250 grams.',
      image: '/plantimages/holybasil.png',
      tags: ['vegetable', 'ingredient', 'herb'],
    },
    {
      id: 'italian-basil',
      name: 'Italian Basil',
      price: 250,
      currency: 'THB',
      description: 'Classic Italian basil with large, fragrant leaves. 250 grams.',
      image: '/plantimages/ltalianbasil.png',
      tags: ['vegetable', 'ingredient', 'herb'],
    },
  ];
}

