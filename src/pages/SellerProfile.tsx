import { MapPin, Award, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SellerProfile() {
  const { user } = useApp();

  return (
    <div className="min-h-screen bg-soft-cream pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl font-black text-deep-green mb-2">Seller Profile</h1>
        <p className="text-gray-500 font-medium mb-8">Manage your artisan shop details</p>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
          <div className="flex items-center gap-6 pb-6 border-b border-gray-100">
            <div className="w-20 h-20 bg-terracotta text-white rounded-2xl flex items-center justify-center font-black text-3xl shadow-lg shadow-terracotta/20">
              {user?.name?.[0] || 'A'}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-deep-green">{user?.name || 'Kamala Devi'}</h2>
              <p className="text-sm font-semibold text-terracotta mt-0.5">Master Forest Honey Harvester</p>
              <div className="flex items-center gap-4 text-xs font-medium text-gray-500 mt-2">
                <span className="flex items-center gap-1"><MapPin size={14} className="text-terracotta" /> Bastar, Chhattisgarh</span>
                <span className="flex items-center gap-1"><Award size={14} className="text-amber-500" /> 22 Years Experience</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-deep-green">Shop Overview</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-400 font-bold uppercase">Verification Status</p>
                <p className="font-bold text-green-600 flex items-center gap-1 mt-1">
                  <CheckCircle2 size={16} /> Verified Rural Artisan
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-400 font-bold uppercase">Payout Method</p>
                <p className="font-bold text-deep-green mt-1">Bank Transfer (•••• 4921)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
