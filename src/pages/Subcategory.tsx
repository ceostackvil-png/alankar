import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { categories, slugify } from "../data/productsData";
import { productList } from "../data/productList";
import AnimatedCard from "../components/AnimatedCard";

export default function SubcategoryPage() {
  const { category, sub } = useParams<{ category: string; sub: string }>();
  const cat = categories.find((c) => c.slug === category);
  const subcat = cat?.subcategories.find((s) => s.slug === sub);
  
  const [selectedVariant, setSelectedVariant] = useState<string>("all");

  // Reset variant filter when subcategory changes
  useEffect(() => {
    setSelectedVariant("all");
  }, [category, sub]);

  if (!cat || !subcat) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Subcategory Not Found</h1>
          <Link to="/" className="text-alanka-red hover:opacity-90">Back to Home</Link>
        </div>
      </div>
    );
  }

  // Use real products from this top-level category so details pages resolve by id
  const itemsInCategory = productList.filter((p) => p && p.category === cat.name);
  
  // Try to find products for this subcategory with multiple matching strategies
  let itemsForSubcategory = itemsInCategory.filter((p) => {
    if (!subcat?.slug) return false;
    const productSubSlug = p.subcategory ? slugify(p.subcategory) : "";
    return productSubSlug === subcat.slug;
  });

  // If no products found with slug matching, try exact name matching
  if (itemsForSubcategory.length === 0) {
    itemsForSubcategory = itemsInCategory.filter((p) => {
      return p.subcategory === subcat.name;
    });
  }

  // Filter by variant if selected
  let items = itemsForSubcategory;
  if (selectedVariant !== "all") {
    items = itemsForSubcategory.filter((p) => {
      const productVariant = p.variant ? slugify(p.variant) : "";
      return productVariant === selectedVariant;
    });
  }


  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <nav className="flex items-center space-x-3 text-sm font-serif">
            <Link to="/" className="text-slate-600 hover:text-slate-900 transition uppercase tracking-widest font-medium">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <Link to={`/products/category/${cat.slug}`} className="text-slate-600 hover:text-slate-900 transition uppercase tracking-widest font-medium">
              {cat.name}
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-900 uppercase tracking-widest font-medium">{subcat.name}</span>
          </nav>
        </div>
      </div>

      {/* Title Section */}
      <div className="bg-white py-8 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-serif font-light text-center text-slate-900 tracking-wide">
            {subcat.name}
          </h1>
        </div>
      </div>

      {/* Variant Filter Buttons - Show only for Metal Storage */}
      {subcat.slug === "metal-storage" && (
        <div className="bg-gray-50 border-y border-gray-200 py-4 mb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3 items-center">
              <span className="text-sm font-medium text-gray-700 mr-2">Filter by:</span>
              <button
                onClick={() => setSelectedVariant("all")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  selectedVariant === "all"
                    ? "bg-alanka-red text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-300 hover:border-alanka-red hover:text-alanka-red"
                }`}
              >
                All Products
              </button>
              <button
                onClick={() => setSelectedVariant("shoe-rack")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  selectedVariant === "shoe-rack"
                    ? "bg-alanka-red text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-300 hover:border-alanka-red hover:text-alanka-red"
                }`}
              >
                Shoe Rack
              </button>
              <button
                onClick={() => setSelectedVariant("locker-m")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  selectedVariant === "locker-m"
                    ? "bg-alanka-red text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-300 hover:border-alanka-red hover:text-alanka-red"
                }`}
              >
                Lockers
              </button>
              <button
                onClick={() => setSelectedVariant("safe-locker")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  selectedVariant === "safe-locker"
                    ? "bg-alanka-red text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-300 hover:border-alanka-red hover:text-alanka-red"
                }`}
              >
                Safe Lockers
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {(() => {
          const lowerName = subcat.name.toLowerCase();
          const isRecliner = lowerName === "recliner chair" || subcat.slug === "recliner-chair";
          const isComingSoonOnly = [
            "cafe dining table",
            "center table",
            "corner table",
            "wood storage",
            "sofa",
            "recliner sofa",
            "lounger",
            "pouffe"
          ].includes(lowerName);
          if (isRecliner || isComingSoonOnly) {
            return (
              <div className="text-center py-12">
                <p className="inline-block text-3xl md:text-5xl font-extrabold leading-tight pb-1 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent tracking-wide">
                  Coming Soon
                </p>
                <p className="mt-3 text-gray-600">
                  {subcat.name} collection will be available shortly.
                </p>
              </div>
            );
          }
          return null;
        })()}

        {subcat.name.toLowerCase() !== "recliner chair" && subcat.slug !== "recliner-chair" && items.length === 0 ? (
          <div className="text-center text-gray-600">
            <p>No items found in {subcat.name}. Please check back soon.</p>
          </div>
        ) : subcat.name.toLowerCase() !== "recliner chair" && subcat.slug !== "recliner-chair" ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <AnimatedCard key={item.id}>
              <div className="relative w-full aspect-square overflow-hidden cursor-pointer bg-white">
                <img
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 w-full h-full object-contain transition-opacity duration-500 opacity-100 group-hover:opacity-0"
                />
                <img
                  src={(item as any).hoverImage || item.image}
                  alt={item.name}
                  className="absolute inset-0 w-full h-full object-contain transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                />
                <Link
                  to={`/products/${item.id}`}
                  aria-label={`View ${item.name}`}
                  className="absolute inset-0 z-10"
                />
                {/* No overlay actions; click image to view details */}
              </div>
              <div className="p-5 text-center">
                <h3 className="text-base font-semibold text-gray-900">
                  <Link to={`/products/${item.id}`} className="hover:text-alanka-red transition">{item.name}</Link>
                </h3>
              </div>
            </AnimatedCard>
          ))}
        </div>
        ) : null}
      </div>
    </div>
  );
}


