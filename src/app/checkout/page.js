"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import Header from '@/components/Header';
import { useState } from 'react';

export default function Checkout() {
  const { cartItems = [], cartTotal = 0, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentSlip, setPaymentSlip] = useState(null);
  const [paymentSlipPreview, setPaymentSlipPreview] = useState('');
  const [paymentSlipUrl, setPaymentSlipUrl] = useState('');
  const [uploadStatus, setUploadStatus] = useState({ state: 'idle', message: '' });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePaymentSlipChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPaymentSlip(file);
      setPaymentSlipPreview(URL.createObjectURL(file));
      setUploadStatus({ state: 'idle', message: '' });
    }
  };

  const handlePaymentSlipUpload = async () => {
    if (!paymentSlip) return;

    setUploadStatus({ state: 'loading', message: 'Uploading payment slip...' });
    const publicId = `payment-slip-${Date.now()}`;

    try {
      const signatureResponse = await fetch('/api/cloudinary-signature', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ publicId, folder: 'payment-slips' }),
      });

      if (!signatureResponse.ok) {
        throw new Error('Signature request failed. Check Cloudinary env vars.');
      }

      const signaturePayload = await signatureResponse.json();

      const data = new FormData();
      data.append('file', paymentSlip);
      data.append('api_key', signaturePayload.apiKey);
      data.append('timestamp', signaturePayload.timestamp);
      data.append('folder', signaturePayload.folder);
      data.append('signature', signaturePayload.signature);
      if (signaturePayload.publicId) {
        data.append('public_id', signaturePayload.publicId);
      }

      const cloudinaryResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${signaturePayload.cloudName}/image/upload`,
        {
          method: 'POST',
          body: data,
        },
      );

      if (!cloudinaryResponse.ok) {
        throw new Error('Cloudinary upload failed');
      }

      const uploaded = await cloudinaryResponse.json();
      setPaymentSlipUrl(uploaded.secure_url);
      setUploadStatus({ state: 'success', message: 'Payment slip uploaded successfully!' });
    } catch (error) {
      setUploadStatus({ state: 'error', message: error.message });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!paymentSlipUrl) {
      alert('Please upload your payment slip before placing the order.');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate order processing
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderPlaced(true);
      clearCart();
    }, 1500);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="page-shell">
        <Header />
        <main className="page-main">
          <div className="page-content">
            <div className="checkout-empty">
              <h1>Your cart is empty</h1>
              <p>Add some items to your cart before checking out.</p>
              <Link href="/shop" className="btn btn-primary">
                Continue Shopping
              </Link>
            </div>
          </div>
        </main>
        <footer className="site-footer">FreshField 2025</footer>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="page-shell">
        <Header />
        <main className="page-main">
          <div className="page-content">
            <div className="checkout-success">
              <h1>Order Placed Successfully!</h1>
              <p>Thank you for your order. We&apos;ll send you a confirmation email shortly.</p>
              <Link href="/shop" className="btn btn-primary">
                Continue Shopping
              </Link>
            </div>
          </div>
        </main>
        <footer className="site-footer">FreshField 2025</footer>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <Header />
      <main className="page-main">
        <div className="page-content">
          <h1>Checkout</h1>
          
          <div className="checkout-container">
            <div className="checkout-form-section">
              <h2>Shipping Information</h2>
              <form onSubmit={handleSubmit} className="checkout-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="address">Address</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">City</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="zipCode">Zip Code</label>
                    <input
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="country">Country</label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="payment-section">
                  <h3>Payment</h3>
                  <div className="qr-code-placeholder">
                    <div className="qr-code-box">
                      <div className="qr-code-placeholder-content">
                        <p>QR Code</p>
                        <span>Scan to pay</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="payment-slip-upload">
                    <label htmlFor="payment-slip">Upload Payment Slip</label>
                    <div className="upload-box">
                      <input
                        type="file"
                        id="payment-slip"
                        accept="image/*"
                        onChange={handlePaymentSlipChange}
                        style={{ display: 'none' }}
                      />
                      <label htmlFor="payment-slip" className="upload-label">
                        {paymentSlipPreview ? (
                          <Image
                            src={paymentSlipPreview}
                            alt="Payment slip preview"
                            width={300}
                            height={300}
                            className="payment-slip-preview"
                          />
                        ) : (
                          <div className="upload-placeholder">
                            <span>Click to upload</span>
                            <span className="upload-hint">or drag and drop</span>
                          </div>
                        )}
                      </label>
                    </div>
                    {paymentSlip && !paymentSlipUrl && (
                      <button
                        type="button"
                        className="btn btn-secondary upload-btn"
                        onClick={handlePaymentSlipUpload}
                        disabled={uploadStatus.state === 'loading'}
                      >
                        {uploadStatus.state === 'loading' ? 'Uploading...' : 'Upload Payment Slip'}
                      </button>
                    )}
                    {uploadStatus.state !== 'idle' && (
                      <p className={`upload-status ${uploadStatus.state}`}>
                        {uploadStatus.message}
                      </p>
                    )}
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary checkout-submit-btn"
                  disabled={isSubmitting || !paymentSlipUrl}
                >
                  {isSubmitting ? 'Processing...' : 'Place Order'}
                </button>
              </form>
            </div>

            <div className="checkout-summary-section">
              <h2>Order Summary</h2>
              <div className="checkout-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="checkout-item">
                    <div className="checkout-item-image">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={80}
                        height={80}
                        style={{ borderRadius: '8px', objectFit: 'cover' }}
                      />
                    </div>
                    <div className="checkout-item-details">
                      <h3>{item.name}</h3>
                      <p>Quantity: {item.qty}</p>
                      <p className="checkout-item-price">
                        {item.currency === 'THB' ? '฿' : item.currency || 'USD'} {(item.price * item.qty).toFixed(0)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="checkout-total">
                <div className="checkout-total-row">
                  <span>Subtotal:</span>
                  <strong>
                    {cartItems.length > 0 && cartItems[0].currency === 'THB' ? '฿' : cartItems[0]?.currency || 'USD'}{' '}
                    {cartTotal.toFixed(0)}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="site-footer">FreshField 2025</footer>
    </div>
  );
}

