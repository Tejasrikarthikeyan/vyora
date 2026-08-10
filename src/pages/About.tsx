export default function About() {
  return (
    <div className="min-h-screen bg-soft-cream pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-deep-green mb-4">About Vyora</h1>
          <p className="text-xl text-gray-500 font-medium">Bridging rural artisans with global markets</p>
        </div>
        <div className="prose max-w-none space-y-8">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            <h2 className="text-2xl font-bold text-deep-green mb-4">Our Story</h2>
            <p className="text-gray-600 font-medium leading-relaxed">
              Vyora was born from a simple belief: the world deserves access to India's extraordinary rural craftsmanship, and India's artisans deserve fair compensation for their centuries-old skills. Founded in 2023, we've built a platform that eliminates middlemen, empowers artisans with technology, and brings authentic handcrafted products directly to consumers worldwide.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            <h2 className="text-2xl font-bold text-deep-green mb-4">Our Mission</h2>
            <p className="text-gray-600 font-medium leading-relaxed">
              To empower 1 million rural artisans across India by 2030 through digital commerce, fair trade, and AI-powered tools that make running a business accessible to everyone, regardless of education or technical background.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { value: '5,000+', label: 'Artisans Empowered' },
              { value: '50,000+', label: 'Products Sold' },
              { value: '28', label: 'States Covered' },
            ].map((stat) => (
              <div key={stat.label} className="bg-terracotta/5 rounded-2xl p-6 text-center">
                <p className="text-4xl font-black text-terracotta mb-1">{stat.value}</p>
                <p className="text-gray-600 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
