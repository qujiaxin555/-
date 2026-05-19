import { useState } from 'react';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { CanteenMenu } from './pages/CanteenMenu';
import { DishDetail } from './pages/DishDetail';
import { PersonalCard } from './pages/PersonalCard';
import { Dish } from './types';
import { searchDishes, getFavoriteDishIds } from './data/mockData';
import { DishCard } from './components/DishCard';
import { toggleFavorite } from './data/mockData';

type Page = 'home' | 'canteen' | 'dish' | 'search' | 'favorites' | 'card';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedCanteen, setSelectedCanteen] = useState('');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [searchResults, setSearchResults] = useState<Dish[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  const handleSelectCanteen = (canteenId: string) => {
    setSelectedCanteen(canteenId);
    setCurrentPage('canteen');
  };

  const handleSelectDish = (dish: Dish) => {
    setSelectedDish(dish);
    setCurrentPage('dish');
  };

  const handleBack = () => {
    if (currentPage === 'dish') {
      setCurrentPage('canteen');
    } else {
      setCurrentPage('home');
    }
  };

  const handleSearch = (keyword: string) => {
    if (keyword.trim()) {
      const results = searchDishes(keyword);
      setSearchResults(results);
      setCurrentPage('search');
    } else {
      setCurrentPage('home');
    }
  };

  const handleShowFavorites = () => {
    setFavorites(getFavoriteDishIds());
    setCurrentPage('favorites');
  };

  const handleShowCard = () => {
    setCurrentPage('card');
  };

  const handleFavorite = (dishId: string) => {
    toggleFavorite(dishId);
    if (currentPage === 'favorites') {
      setFavorites(getFavoriteDishIds());
    }
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'card':
        return <PersonalCard onBack={() => setCurrentPage('home')} />;
      case 'home':
        return <Home onSelectCanteen={handleSelectCanteen} />;
      case 'canteen':
        return (
          <CanteenMenu
            canteenId={selectedCanteen}
            onBack={handleBack}
            onSelectDish={handleSelectDish}
          />
        );
      case 'dish':
        return selectedDish ? (
          <DishDetail dish={selectedDish} onBack={handleBack} />
        ) : null;
      case 'search':
        return (
          <div className="min-h-screen bg-gray-50">
            <div className="bg-white shadow-sm">
              <div className="container mx-auto px-4 py-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setCurrentPage('home')}
                    className="p-2 hover:bg-gray-100 rounded-full transition-all"
                  >
                    <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <span className="text-lg font-semibold text-gray-800">搜索结果</span>
                </div>
              </div>
            </div>
            <div className="container mx-auto px-4 py-6">
              {searchResults.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {searchResults.map((dish) => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      isFavorite={favorites.includes(dish.id)}
                      onFavorite={() => handleFavorite(dish.id)}
                      onClick={() => handleSelectDish(dish)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-gray-500">未找到相关菜品</p>
                </div>
              )}
            </div>
          </div>
        );
      case 'favorites':
        const favoriteDishes = searchDishes('').filter(d => favorites.includes(d.id));
        return (
          <div className="min-h-screen bg-gray-50">
            <div className="bg-white shadow-sm">
              <div className="container mx-auto px-4 py-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setCurrentPage('home')}
                    className="p-2 hover:bg-gray-100 rounded-full transition-all"
                  >
                    <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <span className="text-lg font-semibold text-gray-800">我的收藏</span>
                </div>
              </div>
            </div>
            <div className="container mx-auto px-4 py-6">
              {favoriteDishes.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {favoriteDishes.map((dish) => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      isFavorite={true}
                      onFavorite={() => handleFavorite(dish.id)}
                      onClick={() => handleSelectDish(dish)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <p className="text-gray-500">还没有收藏任何菜品</p>
                </div>
              )}
            </div>
          </div>
        );
      default:
        return <Home onSelectCanteen={handleSelectCanteen} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {(currentPage === 'home' || currentPage === 'search' || currentPage === 'favorites') && (
        <Header onSearch={handleSearch} onShowFavorites={handleShowFavorites} onShowCard={handleShowCard} />
      )}
      {renderContent()}
    </div>
  );
}

export default App;
