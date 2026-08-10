import { Link } from 'react-router-dom';

export default function SignUp() {
  return (
    <div className="min-h-screen bg-soft-cream pt-32 text-center">
      <h1 className="text-3xl font-black text-deep-green mb-4">Register Account</h1>
      <div className="flex gap-4 justify-center">
        <Link to="/customer/register" className="px-6 py-3 bg-terracotta text-white rounded-xl font-bold">Customer Registration</Link>
        <Link to="/seller/register" className="px-6 py-3 bg-deep-green text-white rounded-xl font-bold">Seller Registration</Link>
      </div>
    </div>
  );
}
