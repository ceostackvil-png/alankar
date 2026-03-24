import { useState, useEffect, useRef } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { Star, Truck, Shield, Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { productById, productList } from "../data/productList";

// Reusable hook for scroll-triggered animation
function useScrollAnimation() {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return [ref, isVisible] as const;
}

// We build a product view from the central product list so each route shows
// the correct item details based on its id.

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const location = useLocation() as { state?: { product?: any } };
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  // Color selection removed per requirements
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'warranty'>('overview');

  const [heroRef, heroVisible] = useScrollAnimation();
  const [specsRef, specsVisible] = useScrollAnimation();
  const [reviewsRef, reviewsVisible] = useScrollAnimation();

  const parsedId = Number.parseInt(id || '');
  const productFromList = Number.isFinite(parsedId) ? productById(parsedId) : undefined;
  const productFromState = location.state?.product || (() => {
    try {
      const raw = sessionStorage.getItem('lastProduct');
      return raw ? JSON.parse(raw) : undefined;
    } catch {
      return undefined;
    }
  })();

  if (!productFromList && !productFromState) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link to="/" className="text-alanka-red hover:opacity-90">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const base = productFromList || productFromState;

  const product = {
    id: base.id,
    name: base.name,
    images: base.images && base.images.length > 0 ? base.images : [base.image, base.hoverImage || base.image].filter(Boolean),
    description: base.description,
    features: base.features || [],
    category: base.category,
    // Generic metadata to enrich the page without using a hardcoded product
    rating: 4.7,
    reviews: 120,
    sku: `${String(base.name).toUpperCase().replace(/[^A-Z0-9]/g, '-')}-${String(base.id).padStart(3, '0')}`,
    model: `MODEL-${String(base.id)}`,
    tags: [],
    specifications: {
      Dimensions: "Refer to brochure",
      Material: "Premium materials",
      // Color removed from specs
      Warranty: "Manufacturer warranty",
      Assembly: "Required",
    },
    inStock: true,
    stockCount: 25,
  } as const;

  const relatedProducts = productList
    .filter((p) => 
      p.category === product.category && 
      p.id !== product.id && 
      String(p.subcategory).toLowerCase() !== "cafe dining chair"
    )
    .slice(0, 8);

  

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stockCount) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    addItem({ id: product.id, name: product.name, image: product.images[0] }, quantity);
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        .fade-slide-up {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .fade-slide-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-alanka-red">Home</Link>
            <span className="text-gray-400">/</span>
            <Link to={`/products/category/${product.category?.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="text-gray-500 hover:text-alanka-red">{product.category}</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Details */}
      <section
        ref={heroRef}
        className={`py-12 fade-slide-up ${heroVisible ? "visible" : ""}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div>
              <div className="mb-4 relative w-full aspect-square overflow-hidden rounded-lg bg-white">
                {/* Main image - no hover effect */}
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-md overflow-hidden bg-white transition-all duration-200 ${
                      selectedImage === index ? 'ring-2 ring-alanka-red' : 'ring-1 ring-gray-200 hover:ring-2 hover:ring-orange-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-3">
                  {product.sku && <span className="px-2 py-1 bg-gray-100 rounded">SKU: {product.sku}</span>}
                  {product.model && <span className="px-2 py-1 bg-gray-100 rounded">Model: {product.model}</span>}
                  {product.tags && (
                    <span className="flex items-center gap-1">
                      {product.tags.map((t) => (
                        <span key={t} className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded text-xs">{t}</span>
                      ))}
                    </span>
                  )}
                </div>
                {/* Rating removed */}
              </div>

              {/* Stock indicator removed */}

              <div className="mb-6">
                <p className="text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Color selection UI removed */}

              {/* Quantity Selection */}
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Quantity</h3>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 border border-gray-300 rounded-md min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stockCount}
                    className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4 mb-8">
                <div className="flex">
                  <button
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className="w-full bg-alanka-red text-white py-3 px-6 rounded-md hover:opacity-90 transition font-medium disabled:opacity-50"
                  >
                    Add to Cart
                  </button>
                </div>
                {/* Get Quote button removed */}
              </div>

              {/* Key Features removed */}
            </div>
          </div>
        </div>
      </section>

      {/* Details Tabs */}
      <section ref={specsRef} className={`py-20 bg-gray-50 fade-slide-up ${specsVisible ? 'visible' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm">
            <div className="border-b border-gray-200 flex flex-wrap">
              {([
                { id: 'overview', label: 'Overview' },
                { id: 'specs', label: 'Specifications' },
                { id: 'warranty', label: 'Warranty' },
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-3 text-sm font-medium border-r border-gray-200 ${
                    activeTab === tab.id ? 'text-alanka-red' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'overview' && (
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Product Overview</h3>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="p-0">
                <div className="grid md:grid-cols-2">
                  {Object.entries(product.specifications).map(([key, value], index) => (
                    <div
                      key={index}
                      className={`p-6 border-b border-gray-200 ${index % 2 === 0 ? 'border-r border-gray-200' : ''}`}
                    >
                      <dt className="text-sm font-medium text-gray-500">{key}</dt>
                      <dd className="mt-1 text-sm text-gray-900">{value}</dd>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'warranty' && (
              <div className="p-6 text-gray-700 leading-relaxed">
                This product is covered by a comprehensive manufacturer warranty. Coverage includes material and workmanship defects for the specified warranty period. For full terms, contact our support team.
              </div>
            )}

          </div>

        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Why Choose This Product?
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#ffe5e6] rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-alanka-red" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Home Delivery Available</h3>
              <p className="text-gray-600">Home delivery available across India for orders above ₹5,000</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#ffe5e6] rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-alanka-red" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Warranty</h3>
              <p className="text-gray-600">Comprehensive warranty coverage for peace of mind</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#ffe5e6] rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-alanka-red" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Premium Quality</h3>
              <p className="text-gray-600">Built to last with premium materials and craftsmanship</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section
        ref={reviewsRef}
        className={`py-20 bg-gray-50 fade-slide-up ${
          reviewsVisible ? "visible" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Customer Reviews</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((review) => (
              <div key={review} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">2 days ago</span>
                </div>
                <p className="text-gray-700 mb-4">
                  "Excellent quality and comfort. Perfect for long working hours. Highly recommended!"
                </p>
                <div className="text-sm text-gray-600">
                  <strong>Rajesh K.</strong> - Verified Purchase
                </div>
              </div>
            ))}
          </div>
          {/* Related Models */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Models</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rp) => (
                <div key={rp.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition group">
                  <Link to={`/products/${rp.id}`} state={{ product: rp }}>
                    <div className="w-full aspect-square bg-white relative">
                      <img src={rp.image} alt={rp.name} className="absolute inset-0 w-full h-full object-contain transition-opacity duration-500 opacity-100 group-hover:opacity-0" />
                      <img src={(rp as any).hoverImage || rp.image} alt={rp.name} className="absolute inset-0 w-full h-full object-contain transition-opacity duration-500 opacity-0 group-hover:opacity-100" />
                    </div>
                  </Link>
                  <div className="p-4">
                    <div className="text-sm text-gray-700">{rp.category}</div>
                    <div className="font-semibold text-gray-900">{rp.name}</div>
                    <div className="flex gap-2 mt-3">
                      <Link to={`/products/${rp.id}`} state={{ product: rp }} className="px-3 py-1 bg-orange-600 text-white rounded hover:bg-orange-700 text-sm">Details</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
