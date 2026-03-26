import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import PromoSection from "../components/PromoSection";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = ({ onAddToCart, onAddToWishlist }) => {
  const featured = products.filter((p) => p.isFeatured);
  const newArrivals = products.filter((p) => p.isNew);

  return (
    <main className="home">
      <Hero />
      <PromoSection />
      <CategorySection />

      {/* Featured Products */}
      <section className="home-section">
        <div className="home-container">
          <div className="section-row-header">
            <div>
              <div className="section-badge">Tavsiya etiladi</div>
              <h2 className="section-title">
                <span className="gradient-text">Tanlangan</span> Mahsulotlar
              </h2>
            </div>
            <Link to="/products" className="see-all-btn">
              Barchasini Ko'rish →
            </Link>
          </div>
          <div className="products-grid">
            {featured.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAddToCart={onAddToCart}
                onAddToWishlist={onAddToWishlist}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="promo-banner">
        <div className="home-container">
          <div className="banner-grid">
            <div className="banner-card banner-big">
              <div className="banner-content">
                <span className="banner-tag">Yozgi Aksiya</span>
                <h3>Konditsionerlarda <br /><strong>30% Chegirma!</strong></h3>
                <p>Samsung, LG, Midea brendlarida</p>
                <Link to="/products?category=Konditsionerlar" className="banner-btn">
                  Hozir Xarid Qilish →
                </Link>
              </div>
              <img
                src="https://images.unsplash.com/photo-1625979401285-14d8ec8d4f17?w=400&h=300&fit=crop"
                alt="AC Sale"
                className="banner-img"
              />
            </div>
            <div className="banner-card banner-sm banner-purple">
              <div className="banner-content">
                <span className="banner-tag">Premium</span>
                <h3>OLED & QLED <br /><strong>Televizorlar</strong></h3>
                <Link to="/products?category=Televizorlar" className="banner-btn">Ko'rish →</Link>
              </div>
            </div>
            <div className="banner-card banner-sm banner-teal">
              <div className="banner-content">
                <span className="banner-tag">Bo'lib to'lash</span>
                <h3>0% foiz bilan <br /><strong>12 oyga!</strong></h3>
                <Link to="/products" className="banner-btn">Batafsil →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="home-section">
          <div className="home-container">
            <div className="section-row-header">
              <div>
                <div className="section-badge">Yangi keldi</div>
                <h2 className="section-title">
                  <span className="gradient-text">Yangi</span> Mahsulotlar
                </h2>
              </div>
              <Link to="/products?filter=new" className="see-all-btn">
                Barchasini Ko'rish →
              </Link>
            </div>
            <div className="products-grid">
              {newArrivals.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={onAddToCart}
                  onAddToWishlist={onAddToWishlist}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="home-container">
          <div className="section-header">
            <div className="section-badge">Mijozlar Fikri</div>
            <h2 className="section-title">
              Ular <span className="gradient-text">Nima Deydi?</span>
            </h2>
          </div>
          <div className="testimonials-grid">
            {[
              { name: "Aziz Karimov", city: "Toshkent", text: "Juda tez yetkazib berishdi, mahsulot sifatli. Samsung muzlatgichdan juda mamnun qoldim!", stars: 5 },
              { name: "Malika Yusupova", city: "Samarqand", text: "LG kir yuvish mashinasi zo'r ishlayapti. Do'kon xizmati ham juda yaxshi!", stars: 5 },
              { name: "Jasur Mirzayev", city: "Namangan", text: "Dyson changyutgichni online buyurtma qildim, ertasi kuni yetib keldi. Tavsiya qilaman!", stars: 5 },
              { name: "Nilufar Rашidova", city: "Farg'ona", text: "Bo'lib to'lash imkoniyati juda qulay. Samsung TV ni 12 oyga olib berdim.", stars: 4 },
            ].map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="t-stars">{"⭐".repeat(t.stars)}</div>
                <p className="t-text">"{t.text}"</p>
                <div className="t-author">
                  <div className="t-avatar">{t.name.charAt(0)}</div>
                  <div>
                    <p className="t-name">{t.name}</p>
                    <p className="t-city">{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
