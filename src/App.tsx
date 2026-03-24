import { BrowserRouter as Router, Routes, Route, useLocation, useParams } from "react-router-dom";
import { useEffect } from "react";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import Showrooms from "./pages/Showrooms";
import Contact from "./pages/Contact";
import Catalogues from "./pages/Catalogues";
import Cart from "./pages/Cart";
import CategoryPage from "./pages/Category";
import SubcategoryPage from "./pages/Subcategory";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

// Wrapper component to force re-mount on route param changes
function SubcategoryWrapper() {
  const { category, sub } = useParams();
  return <SubcategoryPage key={`${category}-${sub}`} />;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <ScrollToTop />
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/products/category/:category" element={<CategoryPage />} />
          <Route path="/products/category/:category/:sub" element={<SubcategoryWrapper />} />
          <Route path="/about" element={<About />} />
          <Route path="/showrooms" element={<Showrooms />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/catalogues" element={<Catalogues />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
