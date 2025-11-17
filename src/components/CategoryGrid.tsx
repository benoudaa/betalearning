import React from 'react';

interface CategoryGridProps {
  onSelectCategory: (category: string) => void;
}

const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory }) => {
  const categories = [
    { name: 'Mathematics', icon: '🔢', color: 'from-blue-400 to-blue-600' },
    { name: 'Technology', icon: '💻', color: 'from-purple-400 to-purple-600' },
    { name: 'Languages', icon: '🌍', color: 'from-green-400 to-green-600' },
    { name: 'Science', icon: '🔬', color: 'from-red-400 to-red-600' },
    { name: 'Art', icon: '🎨', color: 'from-pink-400 to-pink-600' },
    { name: 'Business', icon: '💼', color: 'from-yellow-400 to-yellow-600' },
    { name: 'Music', icon: '🎵', color: 'from-indigo-400 to-indigo-600' },
    { name: 'History', icon: '📜', color: 'from-orange-400 to-orange-600' },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Explore by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category) => (
          <button
            key={category.name}
            onClick={() => onSelectCategory(category.name)}
            className={`bg-gradient-to-br ${category.color} text-white p-8 rounded-2xl hover:shadow-2xl transition-all transform hover:scale-105`}
          >
            <div className="text-5xl mb-3">{category.icon}</div>
            <div className="text-xl font-bold">{category.name}</div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
