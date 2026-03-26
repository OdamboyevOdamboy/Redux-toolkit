import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { FiShoppingCart, FiHeart, FiCheck, FiTruck, FiShield, FiRotateCcw } from "react-icons/fi";
import "./ProductDetail.css";

const ProductDetail = ({ onAddToCart, onAddToWishlist }) => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const [activeTab, setActiveTab] = useState("desc");
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  if (!product) {
    return (
      <div className="detail-error">
        <h2>Mahsulot topilmadi</h2>
        <Link to="/products" className="btn-primary">Katalogga qaytish</Link>
      </div>
    );
  }

  const handleAdd = () => {
    if (!product.inStock) return;
    setAdded(true);
    if (onAddToCart) onAddToCart(product);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleLike = () => {
    setLiked(!liked);
    if (!liked && onAddToWishlist) onAddToWishlist(product);
  };

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  return (
    <div className="product-detail-page">
      <div className="detail-container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/">Bosh sahifa</Link>
          <span className="bc-sep">/</span>
          <Link to="/products">Katalog</Link>
          <span className="bc-sep">/</span>
          <Link to={`/products?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
          <span className="bc-sep">/</span>
          <span className="bc-current">{product.name}</span>
        </div>

        <div className="detail-main">
          {/* Gallery */}
          <div className="detail-gallery">
            <div className="main-image-wrapper">
              <img src={product.image} alt={product.name} className="main-image" />
              <div className="detail-badges">
                {product.badge && (
                  <span className="d-badge" style={{ background: product.badgeColor }}>
                    {product.badge}
                  </span>
                )}
                {discount && <span className="d-badge d-discount">-{discount}%</span>}
              </div>
            </div>
            <div className="thumbnails">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className={`thumbnail ${i === 0 ? "active" : ""}`}>
                  <img src={product.image} alt="thumb" />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="detail-info">
            <div className="d-brand-row">
              <span className="d-brand">{product.brand}</span>
              <div className="d-rating">
                <span className="stars">{"⭐".repeat(Math.floor(product.rating))}</span>
                <span className="r-val">{product.rating}</span>
                <span className="r-count">({product.reviews} ta sharh)</span>
              </div>
            </div>
            
            <h1 className="d-title">{product.name}</h1>
            
            <div className="d-price-section">
              <div className="d-prices">
                <span className="d-price">{product.price.toLocaleString("uz-UZ")} so'm</span>
                {product.oldPrice && (
                  <span className="d-old-price">{product.oldPrice.toLocaleString("uz-UZ")} so'm</span>
                )}
              </div>
              <div className={`d-stock ${product.inStock ? "in" : "out"}`}>
                {product.inStock ? (
                  <><FiCheck /> Omborlarda mavjud</>
                ) : (
                  "Vaqtincha tugagan"
                )}
              </div>
            </div>

            <div className="d-actions">
              <button 
                className={`btn-add-cart ${added ? "added" : ""} ${!product.inStock ? "disabled" : ""}`}
                onClick={handleAdd}
                disabled={!product.inStock}
              >
                {added ? "Savatchaga qo'shildi" : "Savatchaga qo'shish"}
              </button>
              <button 
                className={`btn-like ${liked ? "liked" : ""}`}
                onClick={handleLike}
              >
                <FiHeart fill={liked ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Features list */}
            <div className="d-features">
              <div className="d-feature">
                <div className="d-f-icon"><FiTruck /></div>
                <div>
                  <h4>Bepul Yetkazib Berish</h4>
                  <p>Butun O'zbekiston bo'ylab 1-3 kun</p>
                </div>
              </div>
              <div className="d-feature">
                <div className="d-f-icon"><FiShield /></div>
                <div>
                  <h4>Rasmiy Kafolat</h4>
                  <p>Ishlab chiqaruvchidan 1-3 yil kafolat</p>
                </div>
              </div>
              <div className="d-feature">
                <div className="d-f-icon"><FiRotateCcw /></div>
                <div>
                  <h4>14 Kun Qaytarish</h4>
                  <p>Qoniqtirmasa bepul qaytarish imkoni</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs section */}
        <div className="detail-tabs-section">
          <div className="d-tabs">
            <button 
              className={`d-tab ${activeTab === "desc" ? "active" : ""}`}
              onClick={() => setActiveTab("desc")}
            >
              Ta'rif
            </button>
            <button 
              className={`d-tab ${activeTab === "specs" ? "active" : ""}`}
              onClick={() => setActiveTab("specs")}
            >
              Xususiyatlar
            </button>
          </div>
          
          <div className="d-tab-content">
            {activeTab === "desc" && (
              <div className="d-desc-tab">
                <h3>{product.name} haqida</h3>
                <p>{product.description}</p>
                <p>
                  Ushbu {product.category.toLowerCase()} uyingiz uchun mukammal yechimdir.
                  Zamonaviy dizayn va ilg'or texnologiyalar uyg'unligi tufayli
                  sizga uzoq yillar xizmat qiladi. Energiyani tejash, qulay boshqaruv va 
                  ishonchlilik - bularning barchasi aynan shu modelda mujassam.
                </p>
              </div>
            )}
            {activeTab === "specs" && (
              <div className="d-specs-tab">
                <ul className="d-specs-list">
                  <li><strong>Brend:</strong> <span>{product.brand}</span></li>
                  <li><strong>Kategoriya:</strong> <span>{product.category}</span></li>
                  {product.specs.map((s, i) => {
                    const [key, ...rest] = s.split(" ");
                    return (
                      <li key={i}>
                        <strong>Asosiy:</strong> 
                        <span>{s}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
