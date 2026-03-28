import { useState } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart, FiHeart, FiStar, FiEye } from "react-icons/fi";
import "./ProductCard.css";
import { useDispatch } from "react-redux";
<<<<<<< HEAD
import { addCart } from "../Feature/magazineSlice";
=======
import { addToCart } from "../slice/productSlice";
>>>>>>> f742d8735fa9a848450be9e28e848001d2367bcb

const ProductCard = ({ product, onAddToCart, onAddToWishlist }) => {
  const [liked, setLiked] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const dispatch = useDispatch()

  const handleLike = (e) => {
    e.preventDefault();
    setLiked(!liked);
    if (!liked && onAddToWishlist) onAddToWishlist(product);
  };
  const dispatch=useDispatch();
  const handleCartClick = (e) => {
    dispatch(addCart(product));
    e.preventDefault();
    if (!product.inStock) return;
    setAddedToCart(true);
    if (onAddToCart) onAddToCart(product);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  const formatPrice = (price) =>
    price.toLocaleString("uz-UZ") + " so'm";

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FiStar
        key={i}
        size={12}
        fill={i < Math.floor(rating) ? "#f6c90e" : "none"}
        stroke={i < Math.floor(rating) ? "#f6c90e" : "#64748b"}
      />
    ));
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      {/* Image Container */}
      <div className="card-image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="card-image"
          loading="lazy"
        />

        {/* Badges */}
        <div className="card-badges">
          {product.badge && (
            <span
              className="badge-tag"
              style={{ background: product.badgeColor }}
            >
              {product.badge}
            </span>
          )}
          {discount && (
            <span className="badge-discount">-{discount}%</span>
          )}
          {!product.inStock && (
            <span className="badge-out">Tugagan</span>
          )}
        </div>

        {/* Hover Actions */}
        <div className="card-hover-actions">
          <button
            className={`action-btn ${liked ? "liked" : ""}`}
            onClick={handleLike}
            aria-label="Sevimliga qo'shish"
          >
            <FiHeart size={18} fill={liked ? "#e63946" : "none"} />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="action-btn"
            aria-label="Ko'rish"
            onClick={(e) => e.stopPropagation()}
          >
            <FiEye size={18} />
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="card-info">
        <p className="card-brand">{product.brand}</p>
        <h3 className="card-name">{product.name}</h3>

        {/* Specs */}
        <div className="card-specs">
          {product.specs.slice(0, 3).map((spec, i) => (
            <span key={i} className="spec-chip">
              {spec}
            </span>
          ))}
        </div>

        {/* Rating */}
        <div className="card-rating">
          <div className="stars">{renderStars(product.rating)}</div>
          <span className="rating-val">{product.rating}</span>
          <span className="rating-count">({product.reviews} ta sharh)</span>
        </div>

        {/* Price */}
        <div className="card-price-row">
          <div className="price-col">
            <span className="card-price">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="card-old-price">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <button
            className={`add-to-cart-btn ${addedToCart ? "added" : ""} ${
              !product.inStock ? "disabled" : ""
            }`}
            onClick={() => dispatch(addToCart(product))}
            disabled={!product.inStock}
            aria-label="Savatchaga qo'shish"
          >
            {addedToCart ? (
              "✓"
            ) : (
              <FiShoppingCart size={18} />
            )}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
