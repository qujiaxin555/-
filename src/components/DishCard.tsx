import { Heart, Flame } from 'lucide-react';
import { Dish } from '../types';

interface DishCardProps {
  dish: Dish;
  isFavorite: boolean;
  onFavorite: () => void;
  onClick: () => void;
}

export const DishCard = ({ dish, isFavorite, onFavorite, onClick }: DishCardProps) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
    >
      <div className="relative">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFavorite();
          }}
          className={`absolute top-2 right-2 p-2 rounded-full transition-all ${
            isFavorite
              ? 'bg-red-500 text-white'
              : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        {dish.tags.length > 0 && (
          <div className="absolute bottom-2 left-2">
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
              {dish.tags[0]}
            </span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h4 className="font-semibold text-gray-800">{dish.name}</h4>
          <span className="text-orange-500 font-bold">¥{dish.price}</span>
        </div>
        
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Flame className="w-3 h-3 text-orange-400" />
            <span>{dish.calories}卡</span>
          </div>
          <span>{dish.protein}g蛋白</span>
        </div>
      </div>
    </div>
  );
};
