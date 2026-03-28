import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiShoppingCart,
  FiSearch,
  FiMenu,
  FiX,
  FiHeart,
  FiUser,
  FiPhone,
} from "react-icons/fi";
import "./Navbar.css";

const Navbar = ({ cartCount = 0, wishlistCount = 0 }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const count = useSelector(state => state.product.count)
  console.log(count)



  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const navLinks = [
    { label: "Bosh sahifa", path: "/" },
    { label: "Mahsulotlar", path: "/products" },
    { label: "Aksiyalar", path: "/products?filter=sale" },
    { label: "Brendlar", path: "/products?filter=brands" },
    { label: "Biz haqimizda", path: "/about" },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="topbar">
        <div className="topbar-inner">
          <span className="topbar-item">
            <FiPhone size={13} />
            &nbsp;+998 71 200 00 00
          </span>
          <span className="topbar-item">Yetkazib berish: 24 soat ichida</span>
          <span className="topbar-item topbar-right">
            🎁 Yangi a'zolarga 5% chegirma!
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">
              Tech<span className="logo-accent">Pro</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="nav-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="nav-actions">
            <button
              className="nav-icon-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Qidirish"
            >
              <FiSearch size={20} />
            </button>
            <Link to="/wishlist" className="nav-icon-btn" aria-label="Sevimlilar">
              <FiHeart size={20} />
              {wishlistCount > 0 && (
                <span className="badge">{wishlistCount}</span>
              )}
            </Link>
            <Link to="/cart" className="nav-icon-btn cart-btn" aria-label="Savatcha">
              <FiShoppingCart size={20} />
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </Link>
            <Link to="/profile" className="nav-icon-btn" aria-label="Profil">
              <FiUser size={20} />
            </Link>
            <button
              className="nav-hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menyu"
            >
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className={`search-bar ${searchOpen ? "search-open" : ""}`}>
          <form onSubmit={handleSearch} className="search-form">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Mahsulot qidiring... (masalan: Samsung muzlatgich)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus={searchOpen}
            />
            <button type="submit" className="search-btn">
              Qidirish
            </button>
          </form>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${menuOpen ? "mobile-open" : ""}`}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
