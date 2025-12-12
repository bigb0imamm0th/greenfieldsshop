import { NextResponse } from 'next/server';
import { db } from '@/lib/firebaseAdmin';

const products = [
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

export async function POST() {
  try {
    if (!db) {
      return NextResponse.json(
        { error: 'Firestore is not configured. Please check your environment variables.' },
        { status: 500 }
      );
    }

    const batch = db.batch();
    const collection = db.collection('products');

    // Add all products to batch
    products.forEach((product) => {
      const docRef = collection.doc(product.id);
      batch.set(docRef, product);
    });

    // Commit batch
    await batch.commit();

    return NextResponse.json({
      success: true,
      message: `Successfully imported ${products.length} products`,
      products: products.map((p) => ({ id: p.id, name: p.name })),
    });
  } catch (error) {
    console.error('Error importing products:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to import products' },
      { status: 500 }
    );
  }
}

