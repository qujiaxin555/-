import { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { DishCard } from '../components/DishCard';
import { CategoryFilter } from '../components/CategoryFilter';
import { getCanteenById, getMenuByDate, getFavoriteDishIds, toggleFavorite } from '../data/mockData';
import { Dish } from '../types';

interface CanteenMenuProps {
  canteenId: string;
  onBack: () => void;
  onSelectDish: (dish: Dish) => void;
}

export const CanteenMenu = ({ canteenId, onBack, onSelectDish }: CanteenMenuProps) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState<string[]>([]);

  const canteen = getCanteenById(canteenId);
  const menu = getMenuByDate(selectedDate, canteenId);

  useEffect(() => {
    setFavorites(getFavoriteDishIds());
  }, []);

  const handleFavorite = (dishId: string) => {
    toggleFavorite(dishId);
    setFavorites(getFavoriteDishIds());
  };

  const generateDateOptions = () => {
    const options = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      options.push(date.toISOString().split('T')[0]);
    }
    return options;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (dateStr === today.toISOString().split('T')[0]) {
      return '今天';
    } else if (dateStr === tomorrow.toISOString().split('T')[0]) {
      return '明天';
    } else {
      return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric', weekday: 'short' });
    }
  };

  const filteredDishes = menu?.dishes.filter(dish => {
    if (selectedCategory === 'all') return true;
    return dish.category === selectedCategory;
  }) || [];

  if (!canteen) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">食堂不存在</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-all"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-gray-800">{canteen.name}</h2>
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <MapPin className="w-4 h-4" />
                <span>{canteen.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-gray-500" />
            <span className="text-sm text-gray-600">选择日期</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {generateDateOptions().map((date) => (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedDate === date
                    ? 'bg-green-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {formatDate(date)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {filteredDishes.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {filteredDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                isFavorite={favorites.includes(dish.id)}
                onFavorite={() => handleFavorite(dish.id)}
                onClick={() => onSelectDish(dish)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500">暂无菜品</p>
          </div>
        )}
      </div>
    </div>
  );
};
