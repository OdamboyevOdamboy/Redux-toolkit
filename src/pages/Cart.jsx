import { Link } from "react-router-dom";
import { FiTrash2, FiMinus, FiPlus, FiArrowRight } from "react-icons/fi";
import { products } from "../data/products";
import "./Cart.css";
import { useDispatch, useSelector } from "react-redux";
import { removeCart } from "../Feature/magazineSlice";

const Cart = () => {
  // Using some mock data for cart items
  const dispatch=useDispatch();
  const products=useSelector((e)=>e.magazine.materials);
  const cartTotal = products.reduce((acc, item) => acc + item.price, 0);
  if (products.length === 0) {
    return (
      <div className="cart-page empty">
        <div className="cart-container empty-content">
          <span className="empty-cart-icon">🛒</span>
          <h2>Savatchangiz bo'sh</h2>
          <p>Hali hech narsa qo'shilmadi. Katalogga o'tib mahsulotlarni tanlang.</p>
          <Link to="/products" className="btn-primary">Katalogga o'tish</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <div className="cart-header">
          <h1>Savatcha</h1>
          <span className="cart-count">{products.length} ta mahsulot</span>
        </div>

        <div className="cart-layout">
          <div className="cart-items">
            {products.map((item, id) => (
              <div key={id} className="cart-item">
                <Link to={`/product/${item.id}`} className="item-img-link">
                  <img src={item.image} alt={item.name} className="item-img" />
                </Link>
                
                <div className="item-info">
                  <Link to={`/product/${item.id}`} className="item-title">{item.name}</Link>
                  <p className="item-category">{item.category}</p>
                </div>

                <div className="item-quantity">
                  <button className="q-btn" aria-label="Kamaytirish"><FiMinus /></button>
                  <span className="q-val">{item.quantity}</span>
                  <button className="q-btn" aria-label="Ko'paytirish"><FiPlus /></button>
                </div>

                <div className="item-price">
                  <span className="i-total">{(item.price).toLocaleString("uz-UZ")} so'm</span>
                  {products.length > 1 && (
                    <span className="i-unit">{item.price.toLocaleString("uz-UZ")} so'm/dona</span>
                  )}
                </div>

                <button className="item-remove" aria-label="O'chirish">
                  <FiTrash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Buyurtma xulosasi</h3>
            
            <div className="summary-row">
              <span>Mahsulotlar ({products.length}):</span>
              <span>{cartTotal.toLocaleString("uz-UZ")} so'm</span>
            </div>
            <div className="summary-row">
              <span>Yetkazib berish:</span>
              <span className="free">Bepul</span>
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row total">
              <span>Jami:</span>
              <span className="total-val">{cartTotal.toLocaleString("uz-UZ")} so'm</span>
            </div>

            <button className="btn-checkout">
              Rasmiylashtirish <FiArrowRight />
            </button>

            <div className="promo-input">
              <input type="text" placeholder="Promokod" />
              <button>Qo'llash</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
