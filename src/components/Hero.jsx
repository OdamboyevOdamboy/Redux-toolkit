import { Link } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      {/* Animated background */}
      <div className="hero-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
        <div className="grid-overlay"></div>
      </div>

      <div className="hero-container">
        <div className="hero-text">
          <div className="hero-badge">🏆 O'zbekistonda №1 Maishiy Texnika Do'koni</div>
          <h1 className="hero-title">
            Uyingizni <span className="gradient-text">Zamonaviy</span>{" "}
            Texnikalar bilan Bezang
          </h1>
          <p className="hero-desc">
            Samsung, LG, Bosch, Dyson va boshqa premium brendlardan 1000+
            mahsulot. Kafolat, yetkazib berish va o'rnatish xizmatlari bilan.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn-primary">
              Mahsulotlarni Ko'rish
              <span className="btn-arrow">→</span>
            </Link>
            <Link to="/products?filter=sale" className="btn-secondary">
              🔥 Aksiyalar
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">1000+</span>
              <span className="stat-label">Mahsulot</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-num">50K+</span>
              <span className="stat-label">Mijozlar</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-num">10+</span>
              <span className="stat-label">Yillik Tajriba</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-num">2 Yil</span>
              <span className="stat-label">Kafolat</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card-stack">
            <div className="floating-card card-1">
              <span className="fc-icon">❄️</span>
              <div>
                <p className="fc-title">Samsung Muzlatgich</p>
                <p className="fc-price">12 500 000 so'm</p>
              </div>
            </div>
            <div className="hero-main-img-wrapper">
              <img
                src="https://media3.bsh-group.com/Images/1200x/26197111_FF_SBS_Content_13_L_1600x1200.webp"
                alt="Premium Home Appliances"
                className="hero-main-img"
              />
              <div className="img-glow"></div>
            </div>
            <div className="floating-card card-2">
              <span className="fc-icon">⭐</span>
              <div>
                <p className="fc-title">4.9 Reyting</p>
                <p className="fc-sub">50K+ Sharh</p>
              </div>
            </div>
            <div className="floating-card card-3">
              <span className="fc-icon">🚚</span>
              <div>
                <p className="fc-title">Bepul Yetkazish</p>
                <p className="fc-sub">1 000 000+ so'm dan</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brand logos */}
      <div className="brand-strip">
        <div className="brand-strip-inner">
          {["Samsung", "LG", "Bosch", "Dyson", "Hisense", "Beko", "Ariston", "Midea"].map(
            (b) => (
              <span key={b} className="brand-name">
                {b}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
