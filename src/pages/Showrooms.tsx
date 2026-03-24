import { useState, useEffect, useRef } from "react";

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

export default function Showrooms() {
  const [heroRef, heroVisible] = useScrollAnimation();
  const [showroomsRef, showroomsVisible] = useScrollAnimation();

  const showrooms = [
    {
      id: 2,
      // name: "Office Collection Display",
      address: "123 Business Park, Andheri East, Mumbai - 400069",
      phone: "+91 9032578687",
      email: "alankar_steels@yahoo.com",
      hours: "Mon-Sat: 10:00 AM - 8:00 PM",
      image: "/images/showroom/show-2.jpg",
      // description: "Modern showroom in the heart of Mumbai's business district.",
      features: ["Executive Furniture", "Meeting Room Solutions", "Ergonomic Chairs", "Quick Delivery"],
      coordinates: { lat: 19.1136, lng: 72.8697 }
    },
    {
      id: 5,
      // name: "Seating Collection",
      address: "321 Business Center, T. Nagar, Chennai - 600017",
      phone: "+91 9032578687",
      email: "alankar_steels@yahoo.com",
      hours: "Mon-Sat: 10:00 AM - 8:00 PM",
      image: "/images/showroom/show-5.jpg",
      // description: "Comprehensive showroom serving South India's business needs.",
      features: ["Regional Collections", "Local Manufacturing", "Quick Service", "Maintenance Support"],
      coordinates: { lat: 13.0827, lng: 80.2707 }
    }
  ];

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

      {/* Hero Section */}
      <section
        ref={heroRef}
        className={`py-20 bg-gradient-to-r from-slate-900 to-slate-800 text-white fade-slide-up ${
          heroVisible ? "visible" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Our Showrooms</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Visit our showrooms across Vijayawada to experience our furniture collections firsthand. 
              Our expert team is ready to help you find the perfect solutions for your workspace.
            </p>
          </div>
        </div>
      </section>

      {/* Showrooms Grid */}
      <section
        ref={showroomsRef}
        className={`py-20 bg-gray-50 fade-slide-up ${
          showroomsVisible ? "visible" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {showrooms.map((showroom) => (
              <div
                key={showroom.id}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <img
                  src={showroom.image}
                  alt={showroom.address}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="font-bold text-lg mb-1">Showroom</h4>
                  <p className="text-sm opacity-90">{showroom.address}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Virtual Tour Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Can't Visit in Person?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Take a virtual tour of our showrooms or schedule a video consultation with our experts.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-sm text-center hover:shadow-lg transition">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Virtual Tour</h3>
              <p className="text-slate-600">
                Explore our showrooms from the comfort of your home with our 360° virtual tours.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm text-center hover:shadow-lg transition">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💻</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Video Consultation</h3>
              <p className="text-slate-600">
                Schedule a one-on-one video call with our design experts for personalized advice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
