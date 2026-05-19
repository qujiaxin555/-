interface CategoryFilterProps {
  selectedCategory: string;
  onSelect: (category: string) => void;
}

const categories = [
  { id: 'all', name: '全部', icon: '🍽️' },
  { id: 'main', name: '主食', icon: '🍚' },
  { id: 'meat', name: '荤菜', icon: '🥩' },
  { id: 'vegetable', name: '素菜', icon: '🥬' },
  { id: 'soup', name: '汤品', icon: '🥣' },
];

export const CategoryFilter = ({ selectedCategory, onSelect }: CategoryFilterProps) => {
  return (
    <div className="flex gap-3 flex-wrap">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.id)}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 transform ${
            selectedCategory === category.id
              ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg scale-105'
              : 'bg-white text-gray-600 hover:bg-gray-50 hover:scale-102 shadow-sm border border-gray-100'
          }`}
        >
          <span className="text-lg">{category.icon}</span>
          <span>{category.name}</span>
          {selectedCategory === category.id && (
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          )}
        </button>
      ))}
    </div>
  );
};
