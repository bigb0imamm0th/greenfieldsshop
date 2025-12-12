import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';

export default function OurTechnology() {
  return (
    <div className="page-shell">
      <Header />

      <main className="page-main">
        <div className="page-content">
          <h1>Our Technology</h1>
          <nav className="page-nav">
            <Link href="/about">About Us</Link>
            <Link href="/technology">Our Technology</Link>
            <Link href="/shop">Shop</Link>
          </nav>
          <div className="content-section">
            <div className="technology-images">
              <div className="technology-image-box">
                <Image
                  src="/image/image1.jpeg"
                  alt="Technology Image 1"
                  width={600}
                  height={300}
                  className="technology-image"
                />
              </div>
              <div className="technology-image-box">
                <Image
                  src="/image/image2.jpeg"
                  alt="Technology Image 2"
                  width={600}
                  height={300}
                  className="technology-image"
                />
              </div>
            </div>
            <p>
              At Greenfields, we leverage advanced technology to optimize farming operations and
              maximize yield while minimizing environmental impact.
            </p>
            <p>
              Our innovative solutions include precision agriculture, data-driven insights, and
              sustainable farming practices that help farmers achieve better results.
            </p>
          </div>
        </div>
      </main>

      <footer className="site-footer">FreshField 2025</footer>
    </div>
  );
}

