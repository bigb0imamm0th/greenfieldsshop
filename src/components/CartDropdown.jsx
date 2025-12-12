"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartDropdown() {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-dropdown empty">
        <h1 className="cart-title">Shopping Cart</h1>
        <p>Your cart is empty.</p>
        <Link href="/shop" className="btn btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-dropdown">
      <h1 className="cart-title">Shopping Cart</h1>
      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              <Image
                src={item.image}
                alt={item.name}
                width={150}
                height={150}
                style={{ borderRadius: '8px', objectFit: 'cover' }}
              />
            </div>
            <div className="cart-item-middle">
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p className="cart-item-price">
                  {item.currency === 'THB' ? '฿' : item.currency || 'USD'} {item.price.toFixed(0)} each
                </p>
              </div>
              <div className="cart-item-controls">
                <button
                  className="quantity-btn minus"
                  onClick={() => updateQuantity(item.id, item.qty - 1)}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="quantity-display">{item.qty}</span>
                <button
                  className="quantity-btn plus"
                  onClick={() => updateQuantity(item.id, item.qty + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
            <div className="cart-item-right">
              <div className="cart-item-total">
                <strong>
                  {item.currency === 'THB' ? '฿' : item.currency || 'USD'} {(item.price * item.qty).toFixed(0)}
                </strong>
              </div>
              <button
                className="cart-item-remove"
                onClick={() => removeFromCart(item.id)}
                aria-label="Remove item"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-footer">
        <div className="cart-total-row">
          <span>Subtotal:</span>
          <strong>
            {cartItems.length > 0 && cartItems[0].currency === 'THB' ? '฿' : cartItems[0]?.currency || 'USD'}{' '}
            {cartTotal.toFixed(0)}
          </strong>
        </div>
        <div className="cart-actions">
          <button className="btn btn-secondary" onClick={clearCart}>
            Clear Cart
          </button>
          <Link href="/checkout" className="btn btn-primary">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}

