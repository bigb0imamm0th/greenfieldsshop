"use client";

import Image from 'next/image';
import { useCart } from '@/context/CartContext';

export default function ProductShelf({ products = [] }) {
  const { addToCart } = useCart();

  return (
    <div className="products-wrapper">
      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <Image
              src={product.image}
              alt={product.name}
              width={480}
              height={320}
              style={{ borderRadius: '20px', height: '220px', objectFit: 'cover', width: '100%' }}
            />
            <div className="tags">
              {product.tags?.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div>
              <h3>{product.name}</h3>
              <p style={{ color: 'var(--muted)', lineHeight: 1.5 }}>{product.description}</p>
            </div>
            <div className="price-row">
              <strong>
                {product.currency === 'THB' ? '฿' : product.currency || 'USD'} {product.price}
              </strong>
              <button className="btn btn-secondary" onClick={() => addToCart(product)}>
                Add
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

