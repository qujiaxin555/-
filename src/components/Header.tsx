import { Utensils, Search, Heart, User } from 'lucide-react';

interface HeaderProps {
  onSearch: (keyword: string) => void;
  onShowFavorites: () => void;
  onShowCard: () => void;
}

export const Header = ({ onSearch, onShowFavorites, onShowCard }: HeaderProps) => {
  return (
    <header className="bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <Utensils className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">校园食谱</h1>
              <p className="text-green-100 text-sm">今日吃什么？</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索菜品..."
                onChange={(e) => onSearch(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-full w-64 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-300 transition-all"
              />
            </div>
            
            <button
              onClick={onShowFavorites}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all"
            >
              <Heart className="w-6 h-6" />
            </button>
            
            <button
              onClick={onShowCard}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all"
            >
              <User className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
