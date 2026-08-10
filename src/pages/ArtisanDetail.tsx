import { useParams, Link } from 'react-router-dom';
import { artisans } from '../data/mockData';

export default function ArtisanDetail() {
  const { id } = useParams();
  const artisan = artisans.find((a) => a.id === id);

  if (!artisan) {
    return (
      <div className="min-h-screen bg-soft-cream pt-32 text-center">
        <h2 className="text-2xl font-bold text-deep-green">Artisan not found</h2>
        <Link to="/products" className="text-terracotta font-bold mt-2 inline-block">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-soft-cream pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex gap-8">
          <img src={artisan.image} alt={artisan.name} className="w-32 h-32 rounded-2xl object-cover shrink-0" />
          <div>
            <p className="text-xs font-bold text-terracotta uppercase tracking-wider">{artisan.craft}</p>
            <h1 className="text-3xl font-black text-deep-green mt-1">{artisan.name}</h1>
            <p className="text-sm font-medium text-gray-500 mt-1">{artisan.village}, {artisan.state} · {artisan.yearsExperience} Years Crafting</p>
            <p className="text-gray-600 mt-4 leading-relaxed font-medium">{artisan.story}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
