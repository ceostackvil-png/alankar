import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { categories as categoryTree } from "../data/productsData";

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
            observer.unobserve(entry.target); // Animate once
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

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isClientsOpen, setIsClientsOpen] = useState(false);

  const slides = [
    {
      image: "/images/hero-1.jpg",
      caption: "Office Chairs Colections",
      cta1: "Explore Products",
      cta2: "Visit Showroom",
    },{
      image: "/images/hero-2.jpg",
      caption: "Office Administration Spaces Collections",
      cta1: "Explore Products",
      cta2: "Visit Showroom",
    },
    {
      image: "/images/hero-4.jpg",
      caption: "Office Desks Solutions",
      cta1: "Explore Products",
      cta2: "Visit Showroom",
    },
    {
      image: "/images/hero-5.png",
      caption: "Modern Wardrobe collection",
      cta1: "Premium Furniture Collections",
      cta2: "Explore Designs",
    },
    {
      image: "/images/hero-6.jpg",
      caption: "Healthcare Solutions",
      cta1: "Premium Furniture Collections",
      cta2: "Explore Designs",
    },
    {
      image: "/images/hero-7.jpg",
      caption: "Educational Furniture",
      cta1: "Premium Furniture Collections",
      cta2: "Explore Designs",
    },
  ];


  // Auto slide rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // WhatsApp redirect function
  const handleWhatsAppRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert("Please fill in all fields before sending.");
      return;
    }
    
    // WhatsApp business number (with country code)
    const phoneNumber = "919032578687";
    
    // Create message - encode each part to handle special characters properly
    const message = 
      "Hello! I have an inquiry from Alankar Furniture website." +
      "%0A%0A" +
      "Name: " + encodeURIComponent(formData.name) +
      "%0A" +
      "Email: " + encodeURIComponent(formData.email) +
      "%0A" +
      "Subject: " + encodeURIComponent(formData.subject) +
      "%0A%0A" +
      "Message:" +
      "%0A" + encodeURIComponent(formData.message) +
      "%0A%0A" +
      "Please get back to me with more information. Thank you!";
    
    // Create WhatsApp URL - using wa.me which is most reliable
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    // Debug logging
    console.log('=== WhatsApp Debug ===');
    console.log('Phone:', phoneNumber);
    console.log('URL:', whatsappUrl);
    console.log('Message Preview:');
    console.log('  Name:', formData.name);
    console.log('  Email:', formData.email);
    console.log('  Subject:', formData.subject);
    console.log('  Message:', formData.message);
    console.log('====================');
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Optional: Reset form
    // setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Scroll animation hooks
  const [productsRef, productsVisible] = useScrollAnimation();
  const [aboutRef, aboutVisible] = useScrollAnimation();
  const [showroomRef, showroomVisible] = useScrollAnimation();
  const [contactRef, contactVisible] = useScrollAnimation();

  // Product images for each category
  const productImages: { [key: string]: string } = {
    "Seating": "/images/leatherchairs/ASLC07.jpg",
    "Sofa/ Lounger": "/images/Sofa and lounger icons/sofa/single.webp",
    "Table": "/images/OFFICE TABLE/AMCT7.jpg", 
    "Storage": "/images/ALMAIRAH/ASAL01-1.jpg",
    "Institutional": "/images/training chairs/ASTC01.jpg",
    "Healthcare": "/images/hospitalbed/ASHB01.jpg",
  };

  // Clients logos with names - Educational Institutions & Organizations
  const clients: { logo: string; name: string; type: string }[] = [
    { logo: "/images/clients/client1.png.webp", name: "SRM University", type: "University" },
    { logo: "/images/clients/client2.png.jpg", name: "Siddhartha Academy of Higher Education", type: "Educational Institution" },
    { logo: "/images/clients/client3.png.jpg", name: "NRI Institute of Technology", type: "Engineering College" },
    { logo: "/images/clients/client4.png.png", name: "Siddhartha Engineering College", type: "Engineering College" },
    { logo: "/images/clients/client5.png.jpg", name: "Prasad V. Potluri Siddhartha Institute of Technology", type: "Engineering College" },
    { logo: "/images/clients/client6.png.webp", name: "Govt. Siddhartha Medical College", type: "Medical College" },
    { logo: "/images/clients/client7.png.jpg", name: "DhaneKula Institute of Engineering & Technology", type: "Engineering College" },
    { logo: "/images/clients/client8.png.png", name: "Vellore Institute of Technology", type: "University" },
    { logo: "/images/clients/client9.png.jpg", name: "South Central Railway", type: "Government Organization" },
    { logo: "/images/clients/client10.jpg", name: "Amritha Viswavidypeetham", type: "University" },
    { logo: "/images/clients/client11.jpg", name: "Sree Vidyanikethan", type: "Educational Institution" },
    { logo: "/images/clients/client12.jpg", name: "Aster Ramesh Hospital", type: " Medical" },
    { logo: "/images/clients/client13.jpg", name: "Pi Datacenter", type: "Datacenter" },
    { logo: "/images/clients/client14.png", name: "KL University", type: "Educational Institution" },
  ];

  return (
    <>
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
        .group:hover img {
          transform: scale(1.1);
          transition: transform 0.3s ease;
        }
        /* Advanced Our Clients marquee animation */
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.1); }
          50% { box-shadow: 0 0 30px rgba(59, 130, 246, 0.2); }
        }
        .clients-track {
          display: flex;
          width: max-content;
          animation: marquee 45s linear infinite;
          gap: 2.5rem;
        }
        .clients-mask {
          mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
          position: relative;
        }
        .clients-mask::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(59,130,246,0.03) 0%, rgba(16,185,129,0.02) 50%, rgba(59,130,246,0.03) 100%);
          pointer-events: none;
          z-index: 1;
        }
        .clients-mask::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 70%);
          pointer-events: none;
          z-index: 2;
        }
        .client-logo {
          height: 65px;
          width: auto;
          max-width: 150px;
          object-fit: contain;
          opacity: 0.85;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          filter: brightness(1) contrast(1.1) saturate(1.1);
        }
        .client-item {
          position: relative;
          overflow: hidden;
        }
        .client-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(59,130,246,0.1), transparent);
          transition: left 0.6s ease;
          z-index: 1;
        }
        .client-item:hover::before {
          left: 100%;
        }
        .client-item:hover .client-logo { 
          opacity: 1; 
          transform: scale(1.08) rotate(2deg);
          filter: brightness(1.15) contrast(1.2) saturate(1.2);
        }
        .client-name {
          font-size: 0.8rem;
          font-weight: 700;
          color: #334155;
          text-align: center;
          margin-top: 0.75rem;
          opacity: 0.9;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          line-height: 1.2;
          letter-spacing: 0.025em;
        }
        .client-type {
          font-size: 0.65rem;
          font-weight: 500;
          color: #64748b;
          text-align: center;
          margin-top: 0.25rem;
          opacity: 0.7;
          transition: all 0.4s ease;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .client-item:hover .client-name {
          color: #1e40af;
          opacity: 1;
          transform: translateY(-2px);
        }
        .client-item:hover .client-type {
          color: #3b82f6;
          opacity: 1;
        }
        .client-card {
          background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
          border: 1px solid rgba(59, 130, 246, 0.1);
          box-shadow: 0 8px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }
        .client-card::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #3b82f6, #10b981, #f59e0b, #ef4444);
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .client-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.15), 0 8px 16px -4px rgba(59, 130, 246, 0.1);
          border-color: rgba(59, 130, 246, 0.3);
          animation: glow 2s ease-in-out infinite;
        }
        .client-card:hover::after {
          opacity: 1;
        }
        .client-card:hover {
          animation: float 3s ease-in-out infinite;
        }
        /* Stylish Product Scroll - Original Layout Enhanced */
        .product-range-scroll {
          display: flex;
          gap: 1rem;
          padding: 1rem 0;
          overflow-x: auto;
          scroll-behavior: smooth;
          scrollbar-width: none;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
        }
        .product-range-scroll::-webkit-scrollbar {
          display: none;
        }
        @media (min-width: 640px) {
          .product-range-scroll {
            gap: 1.5rem;
            padding: 1.5rem 0;
          }
        }
        @media (min-width: 1024px) {
          .product-range-scroll {
            gap: 2rem;
            padding: 2rem 0;
          }
        }
        
        /* Stylish Product Items */
        .product-item {
          flex: 0 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          background: white;
          border-radius: 1rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          scroll-snap-align: start;
          min-width: 140px;
          border: 1px solid rgba(0, 0, 0, 0.05);
          position: relative;
          overflow: hidden;
        }
        @media (min-width: 640px) {
          .product-item {
            gap: 1rem;
            padding: 1.25rem;
            border-radius: 1.25rem;
            min-width: 160px;
          }
        }
        @media (min-width: 1024px) {
          .product-item {
            gap: 1rem;
            padding: 1.5rem;
            border-radius: 1.5rem;
            min-width: 180px;
          }
        }
        .product-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #3b82f6, #10b981, #f59e0b);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .product-item:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          border-color: rgba(59, 130, 246, 0.2);
        }
        .product-item:hover::before {
          opacity: 1;
        }
        
        /* Product Image Wrapper */
        .product-image-wrapper {
          position: relative;
          width: 80px;
          height: 80px;
          border-radius: 0.75rem;
          overflow: hidden;
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        @media (min-width: 640px) {
          .product-image-wrapper {
            width: 100px;
            height: 100px;
            border-radius: 0.875rem;
          }
        }
        @media (min-width: 1024px) {
          .product-image-wrapper {
            width: 120px;
            height: 120px;
            border-radius: 1rem;
          }
        }
        .product-item:hover .product-image-wrapper {
          transform: scale(1.05);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        }
        .product-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.3s ease;
        }
        .product-item:hover .product-image {
          transform: scale(1.1);
        }
        
        /* Product Name */
        .product-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: #1e293b;
          text-align: center;
          transition: color 0.3s ease;
        }
        @media (min-width: 640px) {
          .product-name {
            font-size: 0.95rem;
          }
        }
        @media (min-width: 1024px) {
          .product-name {
            font-size: 1rem;
          }
        }
        .product-item:hover .product-name {
          color: #3b82f6;
        }
        
        @media (max-width: 768px) {
          .product-range-scroll {
            gap: 1.5rem;
          }
          .product-item {
            min-width: 150px;
            padding: 1rem;
          }
          .product-image-wrapper {
            width: 100px;
            height: 100px;
          }
        }
      `}</style>

      <div className="min-h-screen bg-white">
        {/* Hero Slider Section */}
        <section
          id="home"
          className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] overflow-hidden bg-gray-100"
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={index !== currentSlide}
            >
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={`Slide ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-1000"
                />
              </div>
              
              {/* Caption Overlay */}
              <div className="absolute left-0 bottom-16 sm:bottom-20 md:bottom-24 lg:bottom-28 bg-slate-900/70 px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5">
                <h2 className="text-white font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl whitespace-nowrap">
                  {slide.caption}
                </h2>
              </div>
            </div>
          ))}

          {/* Slider Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 sm:p-3 rounded-full transition-all duration-300 backdrop-blur-md hover:scale-110 shadow-lg touch-manipulation"
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 sm:p-3 rounded-full transition-all duration-300 backdrop-blur-md hover:scale-110 shadow-lg touch-manipulation"
            aria-label="Next slide"
          >
            <ChevronRight size={20} className="sm:w-6 sm:h-6" />
          </button>

          {/* Slider Indicators */}
          <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 sm:space-x-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 sm:h-3 rounded-full transition-all duration-300 touch-manipulation ${
                  index === currentSlide
                    ? "bg-gradient-to-r from-alanka-red to-red-600 w-6 sm:w-8 shadow-lg"
                    : "bg-white/60 w-2 sm:w-3 hover:bg-white/80"
                }`}
                aria-current={index === currentSlide ? "true" : undefined}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>
        </section>
        {/* Stylish Products Section - Original Layout with Enhanced Styling */}
        <section
          ref={productsRef}
          id="products"
          className={`py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden fade-slide-up ${
            productsVisible ? "visible" : ""
          }`}
        >
          {/* Subtle background decoration */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.03),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.03),transparent_50%)]"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-8 sm:mb-12 lg:mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-50 rounded-full text-blue-600 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
                <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                </svg>
                Our Product Range
              </div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 sm:mb-6">
                Premium Furniture Solutions
              </h3>
              <p className="text-lg sm:text-xl lg:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed px-4">
                Discover our comprehensive collection of ergonomic furniture solutions designed for modern workspaces
              </p>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <button
                onClick={() => {
                  const el = document.querySelector('.product-range-scroll') as HTMLElement | null;
                  if (el) el.scrollBy({ left: -200, behavior: 'smooth' });
                }}
                className="group flex items-center gap-1 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg text-slate-700 transition-all duration-200 hover:shadow-md touch-manipulation"
                aria-label="Scroll left"
              >
                <ChevronLeft size={16} className="sm:w-[18px] sm:h-[18px] group-hover:-translate-x-0.5 transition-transform" />
                <span className="text-xs sm:text-sm font-medium">Previous</span>
              </button>
              <button
                onClick={() => {
                  const el = document.querySelector('.product-range-scroll') as HTMLElement | null;
                  if (el) el.scrollBy({ left: 200, behavior: 'smooth' });
                }}
                className="group flex items-center gap-1 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg text-slate-700 transition-all duration-200 hover:shadow-md touch-manipulation"
                aria-label="Scroll right"
              >
                <span className="text-xs sm:text-sm font-medium">Next</span>
                <ChevronRight size={16} className="sm:w-[18px] sm:h-[18px] group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Horizontal scrollable product range */}
            <div className="product-range-scroll">
              {categoryTree.map((cat, index) => (
                <Link
                  key={index}
                  to={`/products/category/${cat.slug}`}
                  className="product-item group"
                >
                  <div className="product-image-wrapper">
                    <img
                      src={productImages[cat.name] || "/images/product_green_chair.png.webp"}
                      alt={cat.name}
                      className="product-image"
                    />
                  </div>
                  <span className="product-name">{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Our Clients Section - Modern & Advanced */}
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.05),transparent_50%)]"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-8 sm:mb-12 lg:mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-50 rounded-full text-blue-600 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
                <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                Trusted Partners
              </div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-4 sm:mb-6">
                Our Esteemed Partners
              </h3>
              <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed px-4">
                Trusted by leading educational institutions, universities, and government organizations across India
              </p>
            </div>

            {/* Modern client showcase */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-white z-10 pointer-events-none"></div>
              <div className="relative overflow-hidden clients-mask rounded-2xl bg-white/50 backdrop-blur-sm border border-white/20 shadow-xl">
                <div className="clients-track py-8">
                  {[...clients, ...clients].map((client, idx) => (
                    <div key={idx} className="inline-flex items-center justify-center min-w-[240px] px-4">
                      <div className="client-card rounded-2xl p-5 client-item">
                        <div className="flex flex-col items-center">
                          <img src={client.logo} alt={client.name} className="client-logo" />
                          <div className="client-name">{client.name}</div>
                          <div className="client-type">{client.type}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* View All Button */}
            <div className="text-center mt-8 sm:mt-12">
              <button
                onClick={() => setIsClientsOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                aria-label="View all clients"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                View All Clients
              </button>
            </div>
          </div>

          {/* All Clients Modal - Enhanced */}
          {isClientsOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsClientsOpen(false)} />
              <div className="relative bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
                {/* Modal Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-3xl font-bold text-white">Our Valued Clients</h4>
                      <p className="text-blue-100 mt-2">Trusted partners across various industries</p>
                    </div>
                    <button
                      onClick={() => setIsClientsOpen(false)}
                      className="text-white/80 hover:text-white hover:bg-white/20 rounded-full p-2 transition-all duration-200"
                      aria-label="Close"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
                
                {/* Modal Content */}
                <div className="p-8 overflow-y-auto max-h-[calc(90vh-120px)]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {clients.map((client, i) => (
                      <div key={i} className="group">
                        <div className="bg-gradient-to-br from-white via-slate-50 to-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-200 hover:border-blue-300 transform hover:scale-105 hover:-translate-y-2 relative overflow-hidden">
                          {/* Animated background gradient */}
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-green-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          
                          {/* Shimmer effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                          
                          <div className="relative z-10">
                            <div className="flex items-center justify-center h-24 mb-4">
                              <img 
                                src={client.logo} 
                                alt={client.name} 
                                className="max-h-20 max-w-full object-contain opacity-85 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110 group-hover:rotate-2" 
                              />
                            </div>
                            <div className="text-center space-y-2">
                              <div className="text-base font-bold text-slate-800 group-hover:text-blue-700 transition-colors duration-300 leading-tight">
                                {client.name}
                              </div>
                              <div className="text-xs font-medium text-slate-500 group-hover:text-blue-600 transition-colors duration-300 uppercase tracking-wide">
                                {client.type}
                              </div>
                            </div>
                          </div>
                          
                          {/* Hover indicator */}
                          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-blue-500 to-green-500 group-hover:w-full transition-all duration-500"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* About Section */}
        <section
          ref={aboutRef}
          id="about"
          className={`py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 to-white fade-slide-up ${
            aboutVisible ? "visible" : ""
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
              <div className="relative order-2 lg:order-1">
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/sho-home.png"
                    alt="About Alankar"
                    className="w-full h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px] xl:h-[600px] object-cover bg-gray-100 transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                <div className="absolute -top-2 -left-2 sm:-top-4 sm:-left-4 w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-br from-alanka-red to-red-600 rounded-full opacity-20"></div>
                <div className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 w-20 h-20 sm:w-32 sm:h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full opacity-20"></div>
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 sm:mb-8 leading-tight">
                  Crafting Excellence Since 1970
                </h3>
                <p className="text-lg sm:text-xl text-slate-600 mb-6 sm:mb-8 leading-relaxed">
                  Since 1970, Alankar has been at the forefront of ergonomic
                  furniture design and manufacturing. We serve both B2B and B2G
                  clients with innovative solutions that prioritize comfort,
                  sustainability, and durability.
                </p>
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-start group">
                    <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl sm:rounded-2xl flex items-center justify-center mr-4 sm:mr-6 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl sm:text-3xl">🏆</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 mb-1 sm:mb-2 text-lg sm:text-xl">
                        Industry Leader
                      </h5>
                      <p className="text-slate-600 text-base sm:text-lg">
                        Trusted by thousands of businesses nationwide with proven
                        track record of excellence
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start group">
                    <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl sm:rounded-2xl flex items-center justify-center mr-4 sm:mr-6 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl sm:text-3xl">🌱</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 mb-1 sm:mb-2 text-lg sm:text-xl">
                        Sustainable Practice
                      </h5>
                      <p className="text-slate-600 text-base sm:text-lg">
                        Environmentally responsible manufacturing with
                        eco-friendly materials and processes
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start group">
                    <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl sm:rounded-2xl flex items-center justify-center mr-4 sm:mr-6 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl sm:text-3xl">✨</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 mb-1 sm:mb-2 text-lg sm:text-xl">
                        Premium Quality
                      </h5>
                      <p className="text-slate-600 text-base sm:text-lg">
                        Built to last with comprehensive warranties and rigorous
                        quality control standards
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 sm:mt-10">
                  <Link
                    to="/about"
                    className="bg-gradient-to-r from-alanka-red to-red-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold text-base sm:text-lg"
                  >
                    Learn More About Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Showroom Section */}
        <section
          ref={showroomRef}
          id="showroom"
          className={`py-12 sm:py-16 md:py-20 bg-white fade-slide-up ${
            showroomVisible ? "visible" : ""
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
                Visit Our Showrooms
              </h3>
              <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto px-4">
                Experience our furniture collections firsthand at our showrooms
                across India
              </p>
            </div>
            <div className="text-center mt-6 sm:mt-8">
              <Link
                to="/showrooms"
                className="bg-alanka-red text-white px-6 py-3 rounded-md hover:opacity-90 transition text-sm sm:text-base"
              >
                View All Showrooms
              </Link>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          ref={contactRef}
          id="contact"
          className={`py-12 sm:py-16 md:py-20 bg-slate-50 fade-slide-up ${
            contactVisible ? "visible" : ""
          }`}
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
                Contact Us
              </h3>
              <p className="text-lg sm:text-xl text-slate-600">We'd love to hear from you!</p>
            </div>
            <form onSubmit={handleWhatsAppRedirect} className="bg-white p-6 sm:p-8 rounded-lg shadow-lg">
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div>
                  <label className="block text-slate-700 font-medium mb-2 text-sm sm:text-base">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 sm:px-4 sm:py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e11b22] text-sm sm:text-base"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-2 text-sm sm:text-base">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 sm:px-4 sm:py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e11b22] text-sm sm:text-base"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>
              <div className="mb-4 sm:mb-6">
                <label className="block text-slate-700 font-medium mb-2 text-sm sm:text-base">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2.5 sm:px-4 sm:py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e11b22] text-sm sm:text-base"
                  placeholder="How can we help?"
                  required
                />
              </div>
              <div className="mb-4 sm:mb-6">
                <label className="block text-slate-700 font-medium mb-2 text-sm sm:text-base">
                  Message
                </label>
                <textarea
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2.5 sm:px-4 sm:py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e11b22] text-sm sm:text-base resize-none"
                  placeholder="Your message..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700 transition font-medium flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                </svg>
                Send via WhatsApp
              </button>
            </form>
            <div className="text-center mt-4 sm:mt-6">
              <Link to="/contact" className="text-alanka-red hover:opacity-90 font-medium text-sm sm:text-base">
                Visit our full contact page for more options
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}