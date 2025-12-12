"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { cartCount = 0 } = useCart();

  return (
    <header className="site-header">
      <nav className="nav-left">
        <Link href="/shop">Shop</Link>
      </nav>
      <div className="brand-center">
        <Link href="/">
          <Image 
            src="/image/greenfield logo.png" 
            alt="Greenfields Logo" 
            width={150} 
            height={50}
            priority
            className="brand-logo"
          />
        </Link>
      </div>
      <nav className="nav-right">
        <Link href="/cart" className="cart-link">
          <div className="cart-icon-wrapper">
            <Image 
              src="/icon/basket.png" 
              alt="Cart" 
              width={24} 
              height={24}
              className="cart-icon"
            />
            {cartCount > 0 && (
              <span className="cart-count-badge">{cartCount}</span>
            )}
          </div>
        </Link>
      </nav>
    </header>
  );
}

