import { useParams, Link } from "react-router-dom";
import { categories, slugify } from "../data/productsData";
import { productList } from "../data/productList";

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const cat = categories.find((c) => c.slug === category);

  if (!cat) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <Link to="/" className="text-alanka-red hover:opacity-90">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="relative h-60 bg-gradient-to-r from-slate-800 to-slate-700">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div>
            <h1 className="text-4xl font-bold text-white">{cat.name}</h1>
            <p className="text-gray-200 mt-2 max-w-2xl">{cat.description}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Subcategories</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cat.subcategories.map((sub) => {
            const bg = productList.find(p => p && p.category === cat.name && slugify(p.subcategory || "") === sub.slug)?.image;
            const image = bg || cat.heroImage || 
              `https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800`;
            return (
              <Link
                key={sub.slug}
                to={`/products/category/${cat.slug}/${sub.slug}`}
                className="group rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition relative aspect-square bg-white"
              >
                <img src={image} alt={sub.name} className="absolute inset-0 w-full h-full object-contain transition-opacity duration-500 opacity-100 group-hover:opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-white via-white to-transparent">
                  <h3 className="text-lg font-semibold text-gray-900">{sub.name}</h3>
                  <p className="text-sm text-gray-600">Explore {sub.name} range</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}


