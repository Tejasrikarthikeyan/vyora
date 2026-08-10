import { useState, type FormEvent } from 'react';
import { Award, BadgeCheck, LineChart, ShieldCheck, Upload, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

const benefits = [
  { icon: <Users size={18} />, label: 'Direct customer access' },
  { icon: <BadgeCheck size={18} />, label: 'Fair pricing' },
  { icon: <ShieldCheck size={18} />, label: 'Secure payments' },
  { icon: <Award size={18} />, label: 'AI-assisted quality checks' },
  { icon: <LineChart size={18} />, label: 'Seller analytics' },
];

const inputClass =
  'w-full bg-white border border-[--color-hairline] rounded-[16px] px-4 py-3.5 text-[--color-olive] placeholder:text-[--color-slate]/60 outline-none focus:border-[--color-coral]/60 text-[15px]';
const labelClass = 'text-sm font-semibold text-[--color-olive] mb-1.5 block';

export default function SellNow() {
  const { showToast } = useApp();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      showToast('Application submitted — welcome to Vayora');
      navigate('/dashboard');
    }, 900);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[--color-olive] leading-tight">
          Share Your Craft With The World
        </h1>
        <p className="text-[--color-slate] text-lg mt-4 leading-relaxed">
          Turn your traditional skills into a sustainable livelihood by selling directly to customers.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-10">
        <form onSubmit={onSubmit} className="bg-white border border-[--color-hairline] rounded-[28px] p-7 sm:p-9 space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Artisan Name</label>
              <input required className={inputClass} placeholder="Your full name" />
            </div>
            <div>
              <label className={labelClass}>Phone Number</label>
              <input required className={inputClass} placeholder="+91 98765 43210" />
            </div>
          </div>

          <div>
            <label className={labelClass}>Email</label>
            <input required type="email" className={inputClass} placeholder="you@example.com" />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Village</label>
              <input required className={inputClass} placeholder="e.g. Bastar" />
            </div>
            <div>
              <label className={labelClass}>State</label>
              <input required className={inputClass} placeholder="e.g. Chhattisgarh" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Craft Category</label>
              <select className={inputClass} required defaultValue="">
                <option value="" disabled>Select a category</option>
                <option>Organic Honey</option>
                <option>Handmade Pottery</option>
                <option>Tribal Textiles</option>
                <option>Forest Spices</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Years of Experience</label>
              <input required type="number" min={0} className={inputClass} placeholder="e.g. 12" />
            </div>
          </div>

          <div>
            <label className={labelClass}>Product Description</label>
            <textarea required rows={4} className={inputClass} placeholder="Tell us about what you make and how..." />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Upload Profile Photo</label>
              <div className="border border-dashed border-[--color-hairline] rounded-[16px] px-4 py-6 text-center text-sm text-[--color-slate] flex flex-col items-center gap-2">
                <Upload size={18} className="text-[--color-coral]" />
                Click to upload
              </div>
            </div>
            <div>
              <label className={labelClass}>Upload Product Images</label>
              <div className="border border-dashed border-[--color-hairline] rounded-[16px] px-4 py-6 text-center text-sm text-[--color-slate] flex flex-col items-center gap-2">
                <Upload size={18} className="text-[--color-coral]" />
                Click to upload
              </div>
            </div>
          </div>

          <div>
            <label className={labelClass}>Bank / Payment Details</label>
            <input className={inputClass} placeholder="Account number or UPI ID" />
          </div>

          <Button type="submit" size="lg" fullWidth disabled={submitting}>
            {submitting ? 'Submitting...' : 'Start Selling'}
          </Button>
        </form>

        <aside className="space-y-6">
          <div className="bg-[--color-olive] text-white rounded-[28px] p-7">
            <h3 className="font-bold text-lg mb-5">Why sell on Vayora?</h3>
            <ul className="space-y-4">
              {benefits.map((b) => (
                <li key={b.label} className="flex items-center gap-3 text-[15px]">
                  <span className="w-9 h-9 rounded-[12px] bg-white/10 flex items-center justify-center text-[--color-coral]">
                    {b.icon}
                  </span>
                  {b.label}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[--color-coral-light] rounded-[28px] p-7">
            <p className="text-[--color-olive] font-semibold leading-relaxed">
              "Vayora helped me sell my honey to customers across the country — something I never imagined
              possible from my village."
            </p>
            <p className="text-sm text-[--color-slate] mt-3">— Kamala Devi, Bastar</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
