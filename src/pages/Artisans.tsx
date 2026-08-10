import { Link } from 'react-router-dom';
import { artisans } from '../data/mockData';

export default function Artisans() {
  return (
    <div className="min-h-screen bg-soft-cream pt-28 pb-20">
      <div className="max-w-screen-xl mx-auto px-6">
        <h1 className="text-4xl font-black text-deep-green mb-2">Our Artisans</h1>
        <p className="text-gray-500 font-medium mb-10">Meet the master craftspeople behind Vyora treasures</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artisans.map((artisan) => (
            <div key={artisan.id} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm text-center">
              <img src={artisan.image} alt={artisan.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-4" />
              <h2 className="text-xl font-bold text-deep-green">{artisan.name}</h2>
              <p className="text-xs font-bold text-terracotta uppercase mt-1">{artisan.craft}</p>
              <p className="text-sm text-gray-500 font-medium mt-1">{artisan.village}, {artisan.state}</p>
              <Link to={`/artisan/${artisan.id}`} className="mt-4 block text-xs font-bold text-deep-green hover:underline">View Profile</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
