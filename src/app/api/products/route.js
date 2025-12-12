import { NextResponse } from 'next/server';
import { fetchProducts, upsertProduct } from '@/lib/productService';

export async function GET() {
  const products = await fetchProducts();
  return NextResponse.json({ products });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const saved = await upsertProduct(body);
    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

