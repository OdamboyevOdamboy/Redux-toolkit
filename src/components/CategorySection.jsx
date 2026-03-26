import { Link } from "react-router-dom";
import { categories } from "../data/products";
import "./CategorySection.css";

const CategorySection = () => {
  return (
    <section className="cat-section">
      <div className="cat-container">
        <div className="section-header">
          <div className="section-badge">Kategoriyalar</div>
          <h2 className="section-title">
            Barcha <span className="gradient-text">Texnika Turlari</span>
          </h2>
          <p className="section-desc">
            Kerakli bo'limni tanlang va eng yaxshi mahsulotlarni toping
          </p>
        </div>

        <div className="cat-grid">
          {categories.map((cat) => (
            <Link
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              key={cat.id}
              className="cat-card"
              style={{ "--cat-color": cat.color }}
            >
              <div className="cat-icon-wrapper">
                <span className="cat-icon">{cat.icon}</span>
              </div>
              <h3 className="cat-name">{cat.name}</h3>
              <p className="cat-count">{cat.count} ta mahsulot</p>
              <div className="cat-arrow">→</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
