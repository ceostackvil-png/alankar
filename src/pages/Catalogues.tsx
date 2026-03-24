import { useState, useEffect, useRef } from "react";
import { Award } from "lucide-react";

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

export default function Catalogues() {
  const [heroRef, heroVisible] = useScrollAnimation();
  const [cataloguesRef, cataloguesVisible] = useScrollAnimation();
  const [certificatesRef, certificatesVisible] = useScrollAnimation();

  const catalogues = [
    {
      id: 1,
      title: "Seating Solutions Catalogue 2025",
      description: "Complete range of ergonomic chairs including mesh, leatherette, fabric office chairs, recliners, and more.",
      category: "Seating",
      image: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400",
      pages: 48,
      size: "12.5 MB",
      date: "2025-01-15",
      downloads: 1250,
      featured: true
    },
    {
      id: 2,
      title: "Table Collection Guide",
      description: "Comprehensive range of tables including cabin tables, workstations, meeting tables, and dining solutions.",
      category: "Table",
      image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=400",
      pages: 36,
      size: "9.1 MB",
      date: "2025-01-10",
      downloads: 890,
      featured: false
    },
    {
      id: 3,
      title: "Storage Solutions Catalogue",
      description: "Durable storage solutions including metal storage, wood storage, compactor storage, and almirahs.",
      category: "Storage",
      image: "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=400",
      pages: 32,
      size: "8.2 MB",
      date: "2025-01-08",
      downloads: 720,
      featured: false
    },
    {
      id: 4,
      title: "Sofa & Lounger Collection",
      description: "Premium sofas, visitor benches, recliner sofas, loungers, and pouffes for comfortable seating.",
      category: "Sofa/ Lounger",
      image: "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=400",
      pages: 28,
      size: "7.8 MB",
      date: "2025-01-05",
      downloads: 650,
      featured: false
    },
    {
      id: 5,
      title: "Institutional Furniture Guide",
      description: "Ergonomic furniture for education including training chairs, student desks, lab tables, and hostel furniture.",
      category: "Institutional",
      image: "https://images.pexels.com/photos/1082355/pexels-photo-1082355.jpeg?auto=compress&cs=tinysrgb&w=400",
      pages: 40,
      size: "11.2 MB",
      date: "2025-01-03",
      downloads: 580,
      featured: false
    },
    {
      id: 6,
      title: "Healthcare Furniture Collection",
      description: "Specialized healthcare furniture including hospital beds, ward utilities, trolleys, and wheelchairs.",
      category: "Healthcare",
      image: "https://images.pexels.com/photos/1957478/pexels-photo-1957478.jpeg?auto=compress&cs=tinysrgb&w=400",
      pages: 24,
      size: "6.5 MB",
      date: "2024-12-28",
      downloads: 420,
      featured: false
    },
    {
      id: 7,
      title: "Audio/Visual Solutions",
      description: "Technology-integrated furniture including digital podiums and interactive flat panels.",
      category: "Audio/ Visual",
      image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=400",
      pages: 16,
      size: "4.2 MB",
      date: "2024-12-20",
      downloads: 320,
      featured: false
    }
  ];

  const certificates = [
    {
      id: 1,
      title: "ISO 9001:2015 Quality Management",
      description: "Certification for our quality management system ensuring consistent product quality.",
      image: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=300",
      issuedBy: "International Organization for Standardization",
      validUntil: "2026-12-31",
      category: "Quality"
    },
    {
      id: 2,
      title: "ISO 14001:2015 Environmental Management",
      description: "Certification for our environmental management system promoting sustainable practices.",
      image: "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=300",
      issuedBy: "International Organization for Standardization",
      validUntil: "2026-12-31",
      category: "Environment"
    },
    {
      id: 3,
      title: "Green Guard Certification",
      description: "Indian Green Building Council certification for our sustainable manufacturing practices.",
      image: "https://images.pexels.com/photos/1957478/pexels-photo-1957478.jpeg?auto=compress&cs=tinysrgb&w=300",
      issuedBy: "Indian Green Building Council",
      validUntil: "2025-12-31",
      category: "Sustainability"
    },
    {
      id: 4,
      title: "BIFMA Compliance Certificate",
      description: "Business and Institutional Furniture Manufacturers Association compliance certification.",
      image: "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=300",
      issuedBy: "BIFMA International",
      validUntil: "2025-06-30",
      category: "Standards"
    }
  ];

  const handleDownload = (catalogue: typeof catalogues[0]) => {
    // Simulate download
    console.log('Downloading:', catalogue.title);
    // In a real app, this would trigger an actual download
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

      {/* Hero Section */}
      <section
        ref={heroRef}
        className={`py-20 bg-gradient-to-r from-slate-900 to-slate-800 text-white fade-slide-up ${
          heroVisible ? "visible" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Resources & Catalogues</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Download our comprehensive product catalogues, view certifications, and access 
              detailed specifications for all our furniture solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Our Catalogues Section */}
      <section
        ref={cataloguesRef}
        className={`py-20 bg-white fade-slide-up ${
          cataloguesVisible ? "visible" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4 font-serif">
              Our Catalogues
            </h2>
          </div>

          {/* Main Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
            {/* Chairs */}
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="aspect-square bg-gray-50 rounded-t-lg overflow-hidden">
                <img
                  src="/images/mesh chairs/ASMC01.jpg"
                  alt="Chairs"
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-slate-900 mb-4 font-serif">Chairs</h3>
                <button
                  onClick={() => handleDownload(catalogues[0])}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-3 px-4 rounded-md hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 font-medium shadow-md hover:shadow-lg"
                >
                  Download
                </button>
              </div>
            </div>

            {/* Tables */}
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="aspect-square bg-gray-50 rounded-t-lg overflow-hidden">
                <img
                  src="/images/OFFICE TABLE/AMCT1.jpg"
                  alt="Tables"
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-slate-900 mb-4 font-serif">Tables</h3>
                <button
                  onClick={() => handleDownload(catalogues[1])}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-3 px-4 rounded-md hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 font-medium shadow-md hover:shadow-lg"
                >
                  Download
                </button>
              </div>
            </div>

            {/* Workstations */}
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="aspect-square bg-gray-50 rounded-t-lg overflow-hidden">
                <img
                  src="/images/workstation/ASWS02.webp"
                  alt="Workstations"
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-slate-900 mb-4 font-serif">Workstations</h3>
                <button
                  onClick={() => handleDownload(catalogues[1])}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-3 px-4 rounded-md hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 font-medium shadow-md hover:shadow-lg"
                >
                  Download
                </button>
              </div>
            </div>

            {/* Storage */}
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="aspect-square bg-gray-50 rounded-t-lg overflow-hidden">
                <img
                  src="/images/ALMAIRAH/ASAL01-1.jpg"
                  alt="Storage"
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-slate-900 mb-4 font-serif">Storage</h3>
                <button
                  onClick={() => handleDownload(catalogues[2])}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-3 px-4 rounded-md hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 font-medium shadow-md hover:shadow-lg"
                >
                  Download
                </button>
              </div>
            </div>

            {/* Institutional */}
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="aspect-square bg-gray-50 rounded-t-lg overflow-hidden">
                <img
                  src="/images/Institutional icons/student desk/single seat desk.png"
                  alt="Institutional"
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-slate-900 mb-4 font-serif">Institutional</h3>
                <button
                  onClick={() => handleDownload(catalogues[4])}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-3 px-4 rounded-md hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 font-medium shadow-md hover:shadow-lg"
                >
                  Download
                </button>
              </div>
            </div>
          </div>

          {/* Additional Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Sofa & Lounger */}
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="aspect-video bg-gray-50 rounded-t-lg overflow-hidden">
                <img
                  src="/images/sofa & lounger/so-d-10.jpg"
                  alt="Sofa & Lounger"
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-slate-900 mb-4 font-serif">Sofa & Lounger</h3>
                <button
                  onClick={() => handleDownload(catalogues[3])}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-3 px-4 rounded-md hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 font-medium shadow-md hover:shadow-lg"
                >
                  Download
                </button>
              </div>
            </div>

            {/* Healthcare */}
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="aspect-video bg-gray-50 rounded-t-lg overflow-hidden">
                <img
                  src="/images/Healthcare icons/Hospital beds/icu bed.webp"
                  alt="Healthcare"
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-slate-900 mb-4 font-serif">Healthcare</h3>
                <button
                  onClick={() => handleDownload(catalogues[5])}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-3 px-4 rounded-md hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 font-medium shadow-md hover:shadow-lg"
                >
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section
        ref={certificatesRef}
        className={`py-20 bg-white fade-slide-up ${
          certificatesVisible ? "visible" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Certifications & Standards
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Committed to maintaining the highest industry standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certificates.map((cert) => (
              <div key={cert.id} className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-lg transition">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {cert.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {cert.description}
                </p>
                <div className="space-y-2 text-xs text-gray-500">
                  <div>
                    <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded">
                      {cert.category}
                    </span>
                  </div>
                </div>
                <button className="mt-4 w-full bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 transition text-sm">
                  View Certificate
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
