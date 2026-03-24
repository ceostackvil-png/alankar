import {
  X,
  ChevronDown,
  ShoppingCart,
  Search,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { categories } from "../data/productsData";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set());
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const searchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);

  // Build dropdown from data
  const productsMenu = {
    Seating: [
      "Mesh Office Chair",
      "Leatherette Office Chair",
      "Fabric Office Chair",
      "Recliner Chair",
      "Auditorium Chair",
      "Lounge Chair",
    ],
    Table: [
      "Cabin Table",
      "Workstation",
      "Meeting Table",
      "Reception Table",
      "Cafe Dining Table",
      "Center Table",
      "Corner Table",
    ],
    Storage: ["Metal Storage", "Wood Storage", "Compactor Storage", "Almirah", "Supermarket Rack"],
    "Sofa/ Lounger": ["Sofa", "Visitor Bench", "Recliner Sofa", "Lounger", "Pouffe"],
    Institutional: [
      "Training Chair",
      "Student Desk",
      "Library Rack",
      "Lab Table",
      "Hostel Furniture",
      "Kindergarten Furniture",
      "Sliding Board",
    ],
    Healthcare: [
      "Hospital Bed",
      "Ward Utility",
      "Equipment Trolley/ Cart",
      "Wheel Chair/ Stretcher",
    ],
  } as const;

  const aboutUsMenu = [
    "Our Company",
    "Our Showrooms",
    "Our Location",
  ];

  const resourcesMenu = ["Catalogues", "Certificates"];

  const handleMouseEnter = (menu: string) => {
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const toggleMenuExpansion = (menu: string) => {
    setExpandedMenus(prev => {
      const newSet = new Set(prev);
      if (newSet.has(menu)) {
        newSet.delete(menu);
      } else {
        newSet.add(menu);
      }
      return newSet;
    });
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  // Filter subcategories based on search query
  const filteredSubcategories = searchQuery.trim() 
    ? categories.flatMap(category => 
        category.subcategories
          .filter(sub => 
            sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            category.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map(sub => ({
            ...sub,
            categoryName: category.name,
            categorySlug: category.slug
          }))
      )
    : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim() && filteredSubcategories.length > 0) {
      // Navigate to the first matching subcategory
      navigate(`/products/category/${filteredSubcategories[0].categorySlug}/${filteredSubcategories[0].slug}`);
    }
    setSearchOpen(false);
    setSearchQuery("");
  };

  const handleSubcategoryClick = (categorySlug: string, subcategorySlug: string) => {
    navigate(`/products/category/${categorySlug}/${subcategorySlug}`);
    setSearchOpen(false);
    setSearchQuery("");
  };

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const targetNode = event.target as Node;
      
      // Check if click is inside desktop search
      const isInsideDesktopSearch = searchRef.current?.contains(targetNode);
      
      // Check if click is inside mobile search
      const isInsideMobileSearch = mobileSearchRef.current?.contains(targetNode);
      
      // Close search only if click is outside both search areas
      if (!isInsideDesktopSearch && !isInsideMobileSearch) {
        setSearchOpen(false);
      }
    };

    if (searchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [searchOpen]);

  return (
    <>
      {/* Navigation */}
      <nav className="sticky top-0 w-full bg-white z-50 relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative">
          <div className="flex items-center h-28 sm:h-32 lg:h-36 relative">
            {/* Hamburger Menu - Mobile Only (Left Side) */}
            <button
              className="lg:hidden text-slate-800 hover:text-slate-600 absolute left-2 sm:left-3 z-10 p-2 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              ) : (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="4" y1="7" x2="20" y2="7"></line>
                  <line x1="4" y1="12" x2="20" y2="12"></line>
                  <line x1="4" y1="17" x2="20" y2="17"></line>
                </svg>
              )}
            </button>

            {/* Logo - Centered on Mobile, Left on Desktop */}
            <div className="flex items-center lg:flex-none flex-1 justify-center lg:justify-start lg:mr-auto">
              <Link to="/" className="flex items-center py-2">
                <img 
                  src="/images/logo-2.png" 
                  alt="Alankar Logo" 
                  className="h-24 sm:h-[104px] lg:h-28 w-auto object-contain"
                  onError={(e) => {
                    // Fallback to PNG if SVG fails
                    e.currentTarget.src = '/images/logo-2.png';
                  }}
                />
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-10">
              {/* Home */}
              <Link
                to="/"
                className={`transition-colors duration-200 font-serif font-normal text-[17px] ${
                  isActive("/") ? "text-alanka-red" : "text-slate-900 hover:text-alanka-red"
                }`}
              >
                Home
              </Link>

              {/* Products Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("products")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className="flex items-center transition-colors duration-200 font-serif font-normal text-[17px] text-slate-900 hover:text-alanka-red"
                >
                  Products
                  <ChevronDown 
                    size={16} 
                    className={`ml-1.5 transition-transform duration-200 ${
                      activeDropdown === "products" ? "rotate-180" : ""
                    }`} 
                  />
                </button>
                {activeDropdown === "products" && (
                  <div
                    className="absolute left-1/2 transform -translate-x-1/2 top-full w-screen max-w-6xl bg-white shadow-2xl rounded-lg p-10"
                    onMouseEnter={() => handleMouseEnter("products")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="grid grid-cols-7 gap-8">
                      {Object.entries(productsMenu).map(([category, items]) => (
                        <div key={category}>
                          <h3 className="font-serif font-semibold text-slate-900 mb-4 text-base">
                            {category}
                          </h3>
                          <ul className="space-y-2.5">
                            {items.map((item) => (
                              <li key={item}>
                                <Link to={`/products/category/${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="font-serif text-slate-600 hover:text-alanka-red transition text-[15px] block text-left">{item}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* About Us Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("about")}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  to="/about"
                  className={`flex items-center transition-colors duration-200 font-serif font-normal text-[17px] ${
                    isActive("/about") ? "text-alanka-red" : "text-slate-900 hover:text-alanka-red"
                  }`}
                >
                  About Us
                  <ChevronDown 
                    size={16} 
                    className={`ml-1.5 transition-transform duration-200 ${
                      activeDropdown === "about" ? "rotate-180" : ""
                    }`} 
                  />
                </Link>
                {activeDropdown === "about" && (
                  <div
                    className="absolute right-0 top-full w-64 bg-white shadow-xl rounded-lg p-5"
                    onMouseEnter={() => handleMouseEnter("about")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <ul className="space-y-2.5">
                      {aboutUsMenu.map((item) => (
                        <li key={item}>
                          {item === "Our Location" ? (
                            <a
                              href="https://maps.app.goo.gl/d2YeCuejAbUpXv8t6?g_st=aw"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-serif text-slate-700 hover:text-alanka-red transition block py-2 text-left w-full text-[15px]"
                            >
                              {item}
                            </a>
                          ) : item === "Our Showrooms" ? (
                            <Link
                              to="/showrooms"
                              className="font-serif text-slate-700 hover:text-alanka-red transition block py-2 text-left w-full text-[15px]"
                            >
                              {item}
                            </Link>
                          ) : (
                            <Link
                              to="/about"
                              className="font-serif text-slate-700 hover:text-alanka-red transition block py-2 text-left w-full text-[15px]"
                            >
                              {item}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Resources Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("resources")}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  to="/catalogues"
                  className={`flex items-center transition-colors duration-200 font-serif font-normal text-[17px] ${
                    isActive("/catalogues") ? "text-alanka-red" : "text-slate-900 hover:text-alanka-red"
                  }`}
                >
                  Resources
                  <ChevronDown 
                    size={16} 
                    className={`ml-1.5 transition-transform duration-200 ${
                      activeDropdown === "resources" ? "rotate-180" : ""
                    }`} 
                  />
                </Link>
                {activeDropdown === "resources" && (
                  <div
                    className="absolute right-0 top-full w-56 bg-white shadow-xl rounded-lg p-5"
                    onMouseEnter={() => handleMouseEnter("resources")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <ul className="space-y-2.5">
                      {resourcesMenu.map((item) => (
                        <li key={item}>
                          <Link
                            to="/catalogues"
                            className="font-serif text-slate-700 hover:text-alanka-red transition block py-2 text-left w-full text-[15px]"
                          >
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Contact Us */}
              <Link
                to="/contact"
                className={`transition-colors duration-200 font-serif font-normal text-[17px] ${
                  isActive("/contact") ? "text-alanka-red" : "text-slate-900 hover:text-alanka-red"
                }`}
              >
                Contact Us
              </Link>

              {/* Search Icon */}
              <div className="relative" ref={searchRef}>
                <button 
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="text-slate-700 hover:text-alanka-red transition-colors duration-200"
                >
                  <Search size={22} />
                </button>
                
                {/* Search Input Dropdown */}
                {searchOpen && (
                  <div className="absolute top-full right-0 mt-2 w-96 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                    <form onSubmit={handleSearch} className="p-4">
                      <div className="flex gap-3">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search categories..."
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-alanka-red focus:border-transparent"
                          autoFocus
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 bg-alanka-red text-white rounded-md hover:bg-red-700 transition-colors"
                        >
                          Search
                        </button>
                      </div>
                    </form>
                    
                    {/* Search Results */}
                    {searchQuery.trim() && (
                      <div className="border-t border-gray-200 max-h-60 overflow-y-auto">
                        {filteredSubcategories.length > 0 ? (
                          <div className="p-2">
                            <div className="text-xs text-gray-500 px-2 py-1 mb-2">
                              Found {filteredSubcategories.length} subcategor{filteredSubcategories.length === 1 ? 'y' : 'ies'}
                            </div>
                            {filteredSubcategories.map((subcategory) => (
                              <button
                                key={`${subcategory.categorySlug}-${subcategory.slug}`}
                                onClick={() => handleSubcategoryClick(subcategory.categorySlug, subcategory.slug)}
                                className="w-full text-left px-3 py-3 hover:bg-gray-50 rounded-md transition-colors flex items-center space-x-3"
                              >
                                {/* Subcategory Image */}
                                <div className="w-12 h-12 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                                  {subcategory.heroImage ? (
                                    <img
                                      src={subcategory.heroImage}
                                      alt={subcategory.name}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                                      <span className="text-white font-bold text-lg">
                                        {subcategory.name.charAt(0)}
                                      </span>
                                    </div>
                                  )}
                                </div>
                                
                                {/* Subcategory Info */}
                                <div className="flex-1 min-w-0">
                                  <div className="font-medium text-gray-900 truncate">{subcategory.name}</div>
                                  <div className="text-sm text-gray-500">{subcategory.categoryName}</div>
                                  {subcategory.description && (
                                    <div className="text-xs text-gray-400 mt-1 line-clamp-1">
                                      {subcategory.description}
                                    </div>
                                  )}
                                </div>
                                
                                <ChevronDown className="w-4 h-4 text-gray-400 rotate-[-90deg] flex-shrink-0" />
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="p-4 text-center text-gray-500">
                            No subcategories found for "{searchQuery}"
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Cart Icon */}
              <Link to="/cart" className="relative text-slate-700 hover:text-alanka-red transition-colors duration-200">
                <ShoppingCart size={22} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-alanka-red text-white text-xs px-1.5 py-0.5 rounded-full">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>

            {/* Mobile Icons - Right Side (Absolute positioned) */}
            <div className="lg:hidden flex items-center space-x-2 absolute right-2 sm:right-3 z-10">
              {/* Mobile Search Icon */}
              <button 
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-slate-700 hover:text-slate-900 transition-colors duration-200 p-2"
                aria-label="Search"
              >
                <Search size={24} strokeWidth={2} />
              </button>

              {/* Mobile Cart Icon */}
              <Link 
                to="/cart" 
                className="relative text-slate-700 hover:text-slate-900 transition-colors duration-200 p-2"
                aria-label="Cart"
              >
                <ShoppingCart size={24} strokeWidth={2} />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 bg-alanka-red text-white text-[10px] px-1.5 py-0.5 rounded-full min-w-[18px] h-[18px] flex items-center justify-center font-bold leading-none">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
        
        {/* Gray bar below header - Mobile only (Geeken style) */}
        <div className="lg:hidden bg-gray-500 h-[3px]"></div>

        {/* Mobile Search Dropdown - Separate from menu */}
        {searchOpen && (
          <div ref={mobileSearchRef} className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-b shadow-lg z-50">
            <div className="p-4 relative">
              <button
                onClick={() => setSearchOpen(false)}
                className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors p-2"
                aria-label="Close search"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
              <form onSubmit={handleSearch} className="flex gap-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-alanka-red focus:border-transparent text-sm"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-alanka-red text-white rounded-md hover:bg-red-700 transition-colors text-sm whitespace-nowrap"
                >
                  Search
                </button>
              </form>
              
              {/* Search Results for Mobile */}
              {searchQuery.trim() && (
                <div className="border-t border-gray-200 max-h-60 overflow-y-auto mt-3">
                  {filteredSubcategories.length > 0 ? (
                    <div className="space-y-2">
                      <div className="text-xs text-gray-500 py-1">
                        Found {filteredSubcategories.length} result{filteredSubcategories.length === 1 ? '' : 's'}
                      </div>
                      {filteredSubcategories.map((subcategory) => (
                        <button
                          key={`${subcategory.categorySlug}-${subcategory.slug}`}
                          onClick={() => {
                            handleSubcategoryClick(subcategory.categorySlug, subcategory.slug);
                            setMobileMenuOpen(false);
                          }}
                          className="w-full text-left p-2 hover:bg-gray-50 rounded-md transition-colors flex items-center space-x-3"
                        >
                          <div className="w-10 h-10 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                            {subcategory.heroImage ? (
                              <img
                                src={subcategory.heroImage}
                                alt={subcategory.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                                <span className="text-white font-bold text-sm">
                                  {subcategory.name.charAt(0)}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-gray-900 text-sm truncate">{subcategory.name}</div>
                            <div className="text-xs text-gray-500">{subcategory.categoryName}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-gray-500 text-sm">
                      No results for "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Menu Drawer - Geeken Style */}
        {mobileMenuOpen && (
          <>
            {/* Overlay */}
            <div 
              className="fixed inset-0 bg-black/50 z-40 lg:hidden animate-fadeIn"
              onClick={() => setMobileMenuOpen(false)}
              style={{ animation: 'fadeIn 0.3s ease-in-out' }}
            ></div>
            
            {/* Slide-in Drawer */}
            <div 
              className="fixed inset-y-0 left-0 w-[280px] bg-white z-50 shadow-2xl lg:hidden flex flex-col"
              style={{ animation: 'slideInFromLeft 0.3s ease-out' }}
            >
              {/* Header with Logo and Close */}
              <div className="flex items-center justify-between p-4 border-b flex-shrink-0">
                <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                  <img 
                    src="/images/alankarlogo.svg" 
                    alt="Alankar Logo" 
                    className="h-10 w-auto"
                  />
                </Link>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-600 hover:text-alanka-red transition"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Menu Items - Scrollable */}
              <div className="flex-1 overflow-y-auto p-4 space-y-1 pb-4">
                {/* Home */}
                <div className="border-b pb-2">
                  <Link
                    to="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-left py-3 text-slate-900 font-medium hover:text-alanka-red transition text-[15px]"
                  >
                    Home
                  </Link>
                </div>

                {/* Products */}
                <div className="border-b pb-2">
                  <button
                    onClick={() => toggleMenuExpansion("products")}
                    className="flex items-center justify-between w-full py-3 text-slate-900 font-medium hover:text-alanka-red transition text-[15px]"
                  >
                    <span>Products</span>
                    <span className="text-alanka-red text-xl">
                      {expandedMenus.has("products") ? "−" : "+"}
                    </span>
                  </button>
                  {expandedMenus.has("products") && (
                    <div className="ml-3 mt-2 space-y-1">
                      {Object.entries(productsMenu).map(([category, items]) => (
                        <div key={category} className="mb-3">
                          <div className="font-medium text-slate-800 mb-1.5 text-sm">{category}</div>
                          <ul className="space-y-1.5 ml-2">
                            {items.map((item) => (
                              <li key={item}>
                                <Link
                                  to={`/products/category/${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="text-slate-600 hover:text-alanka-red transition text-[13px] block"
                                >
                                  {item}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* About Us */}
                <div className="border-b pb-2">
                  <button
                    onClick={() => toggleMenuExpansion("about")}
                    className="flex items-center justify-between w-full py-3 text-slate-900 font-medium hover:text-alanka-red transition text-[15px]"
                  >
                    <span>About Us</span>
                    <span className="text-alanka-red text-xl">
                      {expandedMenus.has("about") ? "−" : "+"}
                    </span>
                  </button>
                  {expandedMenus.has("about") && (
                    <div className="ml-3 mt-2 space-y-2">
                      {aboutUsMenu.map((item) => (
                        <div key={item}>
                          {item === "Our Location" ? (
                            <a
                              href="https://maps.app.goo.gl/d2YeCuejAbUpXv8t6?g_st=aw"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block py-1.5 text-slate-600 hover:text-alanka-red transition text-[13px]"
                            >
                              {item}
                            </a>
                          ) : item === "Our Showrooms" ? (
                            <Link
                              to="/showrooms"
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-1.5 text-slate-600 hover:text-alanka-red transition text-[13px]"
                            >
                              {item}
                            </Link>
                          ) : (
                            <Link
                              to="/about"
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-1.5 text-slate-600 hover:text-alanka-red transition text-[13px]"
                            >
                              {item}
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Resources */}
                <div className="border-b pb-2">
                  <button
                    onClick={() => toggleMenuExpansion("resources")}
                    className="flex items-center justify-between w-full py-3 text-slate-900 font-medium hover:text-alanka-red transition text-[15px]"
                  >
                    <span>Resources</span>
                    <span className="text-alanka-red text-xl">
                      {expandedMenus.has("resources") ? "−" : "+"}
                    </span>
                  </button>
                  {expandedMenus.has("resources") && (
                    <div className="ml-3 mt-2 space-y-2">
                      {resourcesMenu.map((item) => (
                        <Link
                          key={item}
                          to="/catalogues"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1.5 text-slate-600 hover:text-alanka-red transition text-[13px]"
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Contact Us */}
                <div className="border-b pb-2">
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-left py-3 text-slate-900 font-medium hover:text-alanka-red transition text-[15px]"
                  >
                    Contact Us
                  </Link>
                </div>

                {/* Search */}
                <div className="border-b pb-2">
                  <button
                    onClick={() => {
                      setSearchOpen(true);
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-2 w-full py-3 text-slate-900 font-medium hover:text-alanka-red transition text-[15px]"
                  >
                    <Search size={18} />
                    <span>Search</span>
                  </button>
                </div>

                {/* Enquiry Cart */}
                <div className="pb-2">
                  <Link
                    to="/cart"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 w-full py-3 text-slate-900 font-medium hover:text-alanka-red transition text-[15px]"
                  >
                    <ShoppingCart size={18} />
                    <span>Enquiry Cart</span>
                    {totalItems > 0 && (
                      <span className="ml-auto bg-alanka-red text-white text-xs px-2 py-0.5 rounded-full">
                        {totalItems}
                      </span>
                    )}
                  </Link>
                </div>
              </div>

              {/* Social Media Icons - Fixed at Bottom */}
              <div className="flex-shrink-0 p-4 border-t bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
                <div className="flex items-center justify-center gap-3">
                  <a 
                    href="https://www.instagram.com/alankarsteelproducts_1?igsh=NXV3OGQxbTFsOXd4" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-9 h-9 border border-slate-300 rounded-md flex items-center justify-center text-slate-600 hover:text-alanka-red hover:border-alanka-red transition-all duration-200 hover:scale-110"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://www.linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-9 h-9 border border-slate-300 rounded-md flex items-center justify-center text-slate-600 hover:text-alanka-red hover:border-alanka-red transition-all duration-200 hover:scale-110"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://www.facebook.com/ALANKARSTEELPRODUCTS" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-9 h-9 border border-slate-300 rounded-md flex items-center justify-center text-slate-600 hover:text-alanka-red hover:border-alanka-red transition-all duration-200 hover:scale-110"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://www.youtube.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-9 h-9 border border-slate-300 rounded-md flex items-center justify-center text-slate-600 hover:text-alanka-red hover:border-alanka-red transition-all duration-200 hover:scale-110"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </>
        )}
      </nav>
    </>
  );
}
