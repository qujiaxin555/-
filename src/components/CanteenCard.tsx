import { MapPin, ChevronRight } from 'lucide-react';
import { Canteen } from '../types';

interface CanteenCardProps {
  canteen: Canteen;
  onClick: () => void;
}

export const CanteenCard = ({ canteen, onClick }: CanteenCardProps) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-5 cursor-pointer hover:-translate-y-1 border border-gray-100"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{canteen.name}</h3>
          <p className="text-gray-600 text-sm mb-3">{canteen.description}</p>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <MapPin className="w-4 h-4" />
            <span>{canteen.location}</span>
          </div>
        </div>
        <div className="bg-green-50 p-2 rounded-full">
          <ChevronRight className="w-5 h-5 text-green-600" />
        </div>
      </div>
    </div>
  );
};
