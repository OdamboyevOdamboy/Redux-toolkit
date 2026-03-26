import { Link } from "react-router-dom";
import { FiPhone, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { FaTelegram, FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-container">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">⚡</span>
              <span>Tech<span className="logo-accent">Pro</span></span>
            </Link>
            <p className="footer-about">
              O'zbekistonda maishiy texnikalari sohasidagi eng ishonchli do'kon. 
              2014 yildan beri 50 000+ mijozlarga xizmat ko'rsatib kelmoqdamiz.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-btn telegram" aria-label="Telegram">
                <FaTelegram />
              </a>
              <a href="#" className="social-btn instagram" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className="social-btn youtube" aria-label="YouTube">
                <FaYoutube />
              </a>
              <a href="#" className="social-btn facebook" aria-label="Facebook">
                <FaFacebook />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Kategoriyalar</h4>
            <ul className="footer-links">
              {["Muzlatgichlar","Kir Yuvish Mashinalari","Televizorlar","Konditsionerlar","Mikroto'lqinli Pechlar","Changyutgichlar"].map(c => (
                <li key={c}>
                  <Link to={`/products?category=${encodeURIComponent(c)}`}>{c}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Ma'lumot</h4>
            <ul className="footer-links">
              <li><Link to="/about">Biz haqimizda</Link></li>
              <li><Link to="/">Yetkazib berish</Link></li>
              <li><Link to="/">Kafolat va Qaytarish</Link></li>
              <li><Link to="/">Bo'lib to'lash</Link></li>
              <li><Link to="/">Hamkorlik</Link></li>
              <li><Link to="/">Karyera</Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="footer-col footer-col-wide">
            <h4 className="footer-col-title">Aloqa</h4>
            <div className="footer-contacts">
              <a href="tel:+998712000000" className="contact-item">
                <FiPhone className="contact-icon" />
                <span>+998 71 200 00 00</span>
              </a>
              <a href="mailto:info@techpro.uz" className="contact-item">
                <FiMail className="contact-icon" />
                <span>info@techpro.uz</span>
              </a>
              <div className="contact-item">
                <FiMapPin className="contact-icon" />
                <span>Toshkent, Chilonzor tumani, Bunyodkor ko'chasi 12</span>
              </div>
            </div>

            <h4 className="footer-col-title" style={{ marginTop: 24 }}>Yangiliklar</h4>
            <p className="newsletter-desc">Aksiya va yangiliklarda birinchi bo'ling!</p>
            <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="Email manzilingiz" className="newsletter-input" />
              <button type="submit" className="newsletter-btn">
                <FiSend size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-container footer-bottom-inner">
          <p>© 2024 TechPro. Barcha huquqlar himoyalangan.</p>
          <div className="footer-payment">
            <span className="payment-badge">💳 Uzcard</span>
            <span className="payment-badge">💳 Humo</span>
            <span className="payment-badge">💳 Visa</span>
            <span className="payment-badge">💳 Mastercard</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
