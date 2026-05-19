import { ArrowLeft, Heart, Flame, Leaf, Apple, Droplets } from 'lucide-react';
import { Dish } from '../types';
import { getFavoriteDishIds, toggleFavorite } from '../data/mockData';
import { useState, useEffect } from 'react';

interface DishDetailProps {
  dish: Dish;
  onBack: () => void;
}

export const DishDetail = ({ dish, onBack }: DishDetailProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    setIsFavorite(getFavoriteDishIds().includes(dish.id));
  }, [dish.id]);

  const handleFavorite = () => {
    toggleFavorite(dish.id);
    setIsFavorite(!isFavorite);
  };

  const getCategoryName = (category: string) => {
    const names: Record<string, string> = {
      main: '主食',
      meat: '荤菜',
      vegetable: '素菜',
      soup: '汤品'
    };
    return names[category] || category;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        <div className="absolute top-4 left-4">
          <button
            onClick={onBack}
            className="bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-all"
          >
            <ArrowLeft className="w-6 h-6 text-gray-800" />
          </button>
        </div>

        <div className="absolute top-4 right-4">
          <button
            onClick={handleFavorite}
            className={`p-3 rounded-full shadow-lg transition-all ${
              isFavorite ? 'bg-red-500' : 'bg-white/90 hover:bg-white'
            }`}
          >
            <Heart className={`w-6 h-6 ${isFavorite ? 'text-white fill-current' : 'text-gray-600'}`} />
          </button>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full">
              {getCategoryName(dish.category)}
            </span>
            {dish.tags.map((tag) => (
              <span key={tag} className="bg-white/90 text-gray-700 text-xs px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-2xl font-bold text-white">{dish.name}</h1>
        </div>
      </div>

      <div className="bg-white rounded-t-3xl -mt-6 relative z-10">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-8">
            <span className="text-3xl font-bold text-orange-500">¥{dish.price}</span>
            <div className="flex items-center gap-1 text-orange-400">
              <Flame className="w-5 h-5" />
              <span className="font-medium">{dish.calories} 千卡</span>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">营养信息</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-orange-50 rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 text-orange-500 mb-2">
                  <Flame className="w-5 h-5" />
                  <span className="font-medium">热量</span>
                </div>
                <p className="text-xl font-bold text-gray-800">{dish.calories} kcal</p>
              </div>
              <div className="bg-red-50 rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 text-red-500 mb-2">
                  <Apple className="w-5 h-5" />
                  <span className="font-medium">蛋白质</span>
                </div>
                <p className="text-xl font-bold text-gray-800">{dish.protein} g</p>
              </div>
              <div className="bg-yellow-50 rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 text-yellow-500 mb-2">
                  <Leaf className="w-5 h-5" />
                  <span className="font-medium">碳水</span>
                </div>
                <p className="text-xl font-bold text-gray-800">{dish.carbs} g</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 text-blue-500 mb-2">
                  <Droplets className="w-5 h-5" />
                  <span className="font-medium">脂肪</span>
                </div>
                <p className="text-xl font-bold text-gray-800">{dish.fat} g</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">菜品标签</h2>
            <div className="flex flex-wrap gap-2">
              {dish.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg">
            去点餐
          </button>
        </div>
      </div>
    </div>
  );
};
