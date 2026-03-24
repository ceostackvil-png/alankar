import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Award, Users, Factory, Leaf } from "lucide-react";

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

export default function About() {
  const [heroRef, heroVisible] = useScrollAnimation();
  const [valuesRef, valuesVisible] = useScrollAnimation();
  const [certificationsRef, certificationsVisible] = useScrollAnimation();


  const values = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Quality Excellence",
      description: "We maintain the highest standards in manufacturing and design, ensuring every product meets our rigorous quality benchmarks."
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Sustainability",
      description: "Committed to eco-friendly practices and sustainable manufacturing processes that protect our environment."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Customer Focus",
      description: "Our customers are at the heart of everything we do, driving us to continuously innovate and improve."
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: "Innovation",
      description: "We embrace cutting-edge technology and design trends to create furniture that meets modern needs."
    }
  ];


  const certifications = [
    {
      name: "ISO 9001:2015",
      description: "Quality Management System",
      image: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=300",
      category: "Quality"
    },
    {
      name: "ISO 14001:2015",
      description: "Environmental Management",
      image: "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=300",
      category: "Environment"
    },
    {
      name: "BIFMA Compliant",
      description: "Furniture Standards",
      image: "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=300",
      category: "Standards"
    },
    {
      name: "Green Guard",
      description: "Indian Green Building Council.",
      image: "https://images.pexels.com/photos/1957478/pexels-photo-1957478.jpeg?auto=compress&cs=tinysrgb&w=300",
      category: "Sustainability"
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
            <h1 className="text-5xl font-bold mb-6">About Alankar</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Crafting Spaces for Success Since 1970. Discover the perfect blend of innovation, 
              design, and sustainability at Alankar, one of India's leading office  and home furniture manufacturers.
            </p>
          </div>
        </div>
      </section>


      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/images/sho-home.png"
                alt="Alankar Manufacturing"
                className="rounded-lg shadow-xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
                <p>
                  Founded in 1970, Alankar began as a small furniture workshop with a vision to 
                  transform workspaces across Vijayawada. What started as a family business has grown 
                  into one of the country's most trusted furniture manufacturers.
                </p>
                {/* <p>
                  Over the past 35+ years, we have served over 2 million satisfied customers and 
                  completed more than 35,000 projects. Our journey has been marked by continuous 
                  innovation, quality improvement, and a commitment to sustainability.
                </p>
                <p>
                  Today, we operate from a state-of-the-art manufacturing facility spanning 
                  650,000 square feet, equipped with cutting-edge technology and staffed by 
                  skilled craftsmen who share our passion for excellence.
                </p> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section
        ref={valuesRef}
        className={`py-20 bg-slate-50 fade-slide-up ${
          valuesVisible ? "visible" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Values</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section
        ref={certificationsRef}
        className={`py-20 bg-slate-50 fade-slide-up ${
          certificationsVisible ? "visible" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Certifications & Standards</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Committed to maintaining the highest industry standards
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm text-center hover:shadow-lg transition">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {cert.name}
                </h3>
                <p className="text-slate-600 text-sm mb-4">
                  {cert.description}
                </p>
                {cert.category && (
                  <div className="mb-4">
                    <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                      {cert.category}
                    </span>
                  </div>
                )}
                <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 transition text-sm font-medium">
                  View Certificate
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Space?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Let us help you create the perfect workspace with our innovative furniture solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products/category/seating"
              className="bg-white text-orange-600 px-8 py-3 rounded-md hover:bg-gray-100 transition font-medium"
            >
              Explore Products
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-md hover:bg-white hover:text-orange-600 transition font-medium"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
