import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';

export default function AboutUs() {
  return (
    <div className="page-shell">
      <Header />

      <main className="page-main">
        <div className="page-content">
          <h1>About Us</h1>
          <nav className="page-nav">
            <Link href="/about">About Us</Link>
            <Link href="/technology">Our Technology</Link>
            <Link href="/shop">Shop</Link>
          </nav>
          <div className="content-section">
            <div className="team-section">
              <h2 className="team-title">Our Team</h2>
              <div className="team-members">
                <div className="team-member">
                  <div className="team-member-image">
                    <Image
                      src="/image/ting.jpeg"
                      alt="Ting"
                      width={300}
                      height={300}
                      className="member-photo"
                    />
                  </div>
                  <h3 className="member-name">Ting</h3>
                  <p className="member-role">CEO and Engineer</p>
                </div>
                <div className="team-member">
                  <div className="team-member-image">
                    <Image
                      src="/image/james.jpeg"
                      alt="James"
                      width={300}
                      height={300}
                      className="member-photo"
                    />
                  </div>
                  <h3 className="member-name">James</h3>
                  <p className="member-role">Creative and Researcher</p>
                </div>
              </div>
            </div>
            <p>
              Greenfields is revolutionizing farming for a greener future. We combine innovative
              technology with sustainable practices to create a better tomorrow for agriculture.
            </p>
            <p>
              Our mission is to transform the agricultural landscape through cutting-edge solutions
              that benefit both farmers and the environment.
            </p>
          </div>
        </div>
      </main>

      <footer className="site-footer">FreshField 2025</footer>
    </div>
  );
}

