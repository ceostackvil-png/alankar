import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="h-18 w-auto flex items-center">
                <img 
                  src="/images/alankarlogo.png"
                  alt="Alankar Logo" 
                  className="h-18 w-24 mr-2"
                  onError={(e) => {
                    console.error('Logo failed to load:', e);
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Your trusted partner for innovative ergonomic office furniture
              solutions since 1970.
            </p>
          </div>
          <div>
            <h5 className="font-semibold mb-4 text-lg">Quick Links</h5>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link
                  to="/about"
                  className="hover:text-white transition text-left"
                >
                  Our Company
                </Link>
              </li>
              <li>
                <Link
                  to="/showrooms"
                  className="hover:text-white transition text-left"
                >
                  Our Showrooms
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition text-left"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/catalogues"
                  className="hover:text-white transition text-left"
                >
                  Catalogues
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4 text-lg">Categories</h5>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link
                  to="/products/category/seating"
                  className="hover:text-white transition text-left"
                >
                  Seating
                </Link>
              </li>
              <li>
                <Link
                  to="/products/category/table"
                  className="hover:text-white transition text-left"
                >
                  Tables
                </Link>
              </li>
              <li>
                <Link
                  to="/products/category/storage"
                  className="hover:text-white transition text-left"
                >
                  Storage
                </Link>
              </li>
              <li>
                <Link
                  to="/products/category/institutional"
                  className="hover:text-white transition text-left"
                >
                  Institutional
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4 text-lg">Connect</h5>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="https://www.facebook.com/ALANKARSTEELPRODUCTS" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/alankarsteelproducts_1?igsh=NXV3OGQxbTFsOXd4" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>&copy; 2025 Alankar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
