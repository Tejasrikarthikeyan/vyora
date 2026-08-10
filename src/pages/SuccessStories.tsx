const stories = [
  { name: 'Kamala Devi', location: 'Bastar, Chhattisgarh', income: '₹35,000/month', craft: 'Forest Honey', story: 'Before Vyora, I sold honey at local markets for ₹120 a jar. Now I earn ₹449 per jar and have customers across India.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400' },
  { name: 'Raghunath Prajapati', location: 'Khanapur, Gujarat', income: '₹48,000/month', craft: 'Terracotta Pottery', story: 'Vyora helped me set up my online shop in one afternoon. Now I ship 30-40 pots every week to homes all over the country.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
  { name: 'Sumitra Bai', location: 'Dindori, Madhya Pradesh', income: '₹28,000/month', craft: 'Gond Textiles', story: 'Our women\'s collective now has 12 members. Together we weave and sell traditional stoles that people love all over the world.', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
];

export default function SuccessStories() {
  return (
    <div className="min-h-screen bg-soft-cream pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-deep-green mb-4">Success Stories</h1>
          <p className="text-xl text-gray-500 font-medium">Real artisans, real impact</p>
        </div>
        <div className="space-y-8">
          {stories.map((story, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex gap-6">
              <img src={story.image} alt={story.name} className="w-24 h-24 rounded-2xl object-cover shrink-0" />
              <div>
                <p className="text-xs font-bold text-terracotta uppercase tracking-wider mb-1">{story.craft}</p>
                <h2 className="text-xl font-bold text-deep-green mb-0.5">{story.name}</h2>
                <p className="text-sm text-gray-500 font-medium mb-3">{story.location} · Earns {story.income}</p>
                <p className="text-gray-600 font-medium leading-relaxed italic">"{story.story}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
