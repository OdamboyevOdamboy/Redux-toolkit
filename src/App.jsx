import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import ScrollToTop from "./components/ScrollToTop";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(2); // Mock initial state
  const [wishlistCount, setWishlistCount] = useState(1); // Mock initial state

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  const handleAddToWishlist = () => {
    setWishlistCount(prev => prev + 1);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="app-wrapper">
        <Navbar cartCount={cartCount} wishlistCount={wishlistCount} />
        
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                onAddToCart={handleAddToCart} 
                onAddToWishlist={handleAddToWishlist} 
              />
            } 
          />
          <Route 
            path="/products" 
            element={
              <Products 
                onAddToCart={handleAddToCart} 
                onAddToWishlist={handleAddToWishlist} 
              />
            } 
          />
          <Route 
            path="/product/:id" 
            element={
              <ProductDetail 
                onAddToCart={handleAddToCart} 
                onAddToWishlist={handleAddToWishlist} 
              />
            } 
          />
          <Route path="/cart" element={<Cart />} />
          {/* Simple fallback for other routes */}
          <Route path="*" element={<Home />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
