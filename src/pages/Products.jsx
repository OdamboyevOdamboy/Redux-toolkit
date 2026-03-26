import { useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { products, categories, brands } from "../data/products";
import ProductCard from "../components/ProductCard";
import { FiFilter, FiX } from "react-icons/fi";
import "./Products.css";

const Products = ({ onAddToCart, onAddToWishlist }) => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialCategory = searchParams.get("category") || "Barchasi";
  const initialSearch = searchParams.get("search") || "";
  const initialFilter = searchParams.get("filter") || "";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [activeBrand, setActiveBrand] = useState("Barchasi");
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [priceRange, setPriceRange] = useState(30000000);
  const [showFilters, setShowFilters] = useState(false);

  // Filter logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === "Barchasi" || p.category === activeCategory;
      const matchBrand = activeBrand === "Barchasi" || p.brand === activeBrand;
      const matchPrice = p.price <= priceRange;
      const matchSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchSpecial = true;
      if (initialFilter === "sale") matchSpecial = p.oldPrice !== null;
      if (initialFilter === "new") matchSpecial = p.isNew;

      return matchCat && matchBrand && matchPrice && matchSearch && matchSpecial;
    });
  }, [activeCategory, activeBrand, priceRange, searchQuery, initialFilter]);

  return (
    <div className="products-page">
      {/* Mobile filter toggle */}
      <div className="mobile-filter-bar">
        <button className="filter-toggle" onClick={() => setShowFilters(true)}>
          <FiFilter /> Filtrlar
        </button>
        <span className="results-count">{filteredProducts.length} ta mahsulot</span>
      </div>

      <div className="products-container">
        {/* Sidebar Filters */}
        <aside className={`filters-sidebar ${showFilters ? "open" : ""}`}>
          <div className="filter-header-mobile">
            <h3>Filtrlar</h3>
            <button onClick={() => setShowFilters(false)}><FiX size={24}/></button>
          </div>

          <div className="filter-group">
            <h4 className="filter-title">Kategoriya</h4>
            <div className="filter-options">
              <label className="radio-label">
                <input
                  type="radio"
                  name="category"
                  checked={activeCategory === "Barchasi"}
                  onChange={() => setActiveCategory("Barchasi")}
                />
                <span>Barchasi</span>
              </label>
              {categories.map((c) => (
                <label key={c.id} className="radio-label">
                  <input
                    type="radio"
                    name="category"
                    checked={activeCategory === c.name}
                    onChange={() => setActiveCategory(c.name)}
                  />
                  <span>{c.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4 className="filter-title">Brend</h4>
            <div className="filter-options">
              {brands.map((b) => (
                <label key={b} className="radio-label">
                  <input
                    type="radio"
                    name="brand"
                    checked={activeBrand === b}
                    onChange={() => setActiveBrand(b)}
                  />
                  <span>{b}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4 className="filter-title">Narx (gacha)</h4>
            <input
              type="range"
              min="1000000"
              max="30000000"
              step="1000000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="price-slider"
            />
            <div className="price-val">
              {priceRange.toLocaleString("uz-UZ")} so'm
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="products-main">
          {/* Active Filters Display */}
          <div className="active-filters">
            {searchQuery && (
              <div className="active-chip">
                "{searchQuery}" qidiruvi <button onClick={() => setSearchQuery("")}><FiX/></button>
              </div>
            )}
            {activeCategory !== "Barchasi" && (
              <div className="active-chip">
                {activeCategory} <button onClick={() => setActiveCategory("Barchasi")}><FiX/></button>
              </div>
            )}
            {activeBrand !== "Barchasi" && (
              <div className="active-chip">
                {activeBrand} <button onClick={() => setActiveBrand("Barchasi")}><FiX/></button>
              </div>
            )}
            <div className="results-count-desktop">
              Jami: <strong>{filteredProducts.length}</strong> ta mahsulot
            </div>
          </div>

          {/* Grid */}
          {filteredProducts.length > 0 ? (
            <div className="catalog-grid">
              {filteredProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={onAddToCart}
                  onAddToWishlist={onAddToWishlist}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-icon">🔍</span>
              <h3>Mahsulot topilmadi</h3>
              <p>Boshqa filtrlarni tanlab ko'ring yoki qidiruvni o'zgartiring.</p>
              <button 
                className="btn-primary"
                onClick={() => {
                  setActiveCategory("Barchasi");
                  setActiveBrand("Barchasi");
                  setSearchQuery("");
                  setPriceRange(30000000);
                }}
              >
                Filtrlarni tozalash
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;
