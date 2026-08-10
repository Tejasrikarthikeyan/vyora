export default function CategoryCard({ category }: { category: { id: string; name: string; items: string; icon: string; color: string } }) {
  return (
    <div className={`p-6 rounded-2xl ${category.color}`}>
      <div className="text-4xl mb-4">{category.icon}</div>
      <h3 className="font-bold text-lg text-deep-green">{category.name}</h3>
      <p className="text-sm text-gray-500 font-medium">{category.items}</p>
    </div>
  );
}
