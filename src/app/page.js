import Image from 'next/image';
import Header from '@/components/Header';

export default function Home() {
  return (
    <div className="page-shell">
      <Header />

      <main className="page-main">
        <div className="hero-section">
          <div className="hero-slogan">
            <h2>
              Revolutionized
              <br />
              Farming for a
              <br />
              Greener Future.
            </h2>
          </div>
          <div className="hero-image-box">
            <div className="placeholder-block"></div>
          </div>
        </div>

        <div className="page-content">
          <section className="content-section">
            <div className="info-blocks">
              <div className="info-block">
                <h2 className="info-block-title">How We Grow</h2>
                <div className="info-block-circle content-image-circle">
                  <Image
                    src="/image/image1.jpeg"
                    alt="How We Grow"
                    width={350}
                    height={250}
                    className="content-image"
                  />
                </div>
                <p className="info-block-paragraph">
                  We use the Hydroponic technology (This method is controllable and safe from dirt related plant disease)
                </p>
              </div>
              <div className="info-block">
                <h2 className="info-block-title">Is It Safe</h2>
                <div className="info-block-circle content-image-circle">
                  <Image
                    src="/image/image2.jpeg"
                    alt="Is It Safe"
                    width={350}
                    height={250}
                    className="content-image"
                  />
                </div>
                <p className="info-block-paragraph">
                  Yes, the plant is safe due the constant monitoring and the control of plant fertilizers
                </p>
              </div>
            </div>
          </section>

          <section className="content-section">
            <div className="info-blocks">
              <div className="info-block">
                <h2 className="info-block-title">Ting</h2>
                <div className="info-block-circle team-photo-circle">
                  <Image
                    src="/image/ting.jpeg"
                    alt="Ting"
                    width={150}
                    height={150}
                    className="member-photo"
                  />
                </div>
                <p className="info-block-paragraph">CEO and Engineer</p>
              </div>
              <div className="info-block">
                <h2 className="info-block-title">James</h2>
                <div className="info-block-circle team-photo-circle">
                  <Image
                    src="/image/james.jpeg"
                    alt="James"
                    width={150}
                    height={150}
                    className="member-photo"
                  />
                </div>
                <p className="info-block-paragraph">Creative and Researcher</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="site-footer">FreshField 2025</footer>
    </div>
  );
}

