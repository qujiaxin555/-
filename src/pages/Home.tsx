import { Calendar, Sparkles } from 'lucide-react';
import { CanteenCard } from '../components/CanteenCard';
import { getCanteens } from '../data/mockData';

interface HomeProps {
  onSelectCanteen: (canteenId: string) => void;
}

export const Home = ({ onSelectCanteen }: HomeProps) => {
  const canteens = getCanteens();
  const today = new Date();
  const dateStr = today.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-6">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-6 h-6" />
            <span className="text-green-100">{dateStr}</span>
          </div>
          <h2 className="text-3xl font-bold mb-2">今日食谱</h2>
          <p className="text-green-100">选择一个食堂开始你的美食之旅</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-5 h-5 text-orange-500" />
          <h3 className="text-xl font-semibold text-gray-800">选择食堂</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {canteens.map((canteen) => (
            <CanteenCard
              key={canteen.id}
              canteen={canteen}
              onClick={() => onSelectCanteen(canteen.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
