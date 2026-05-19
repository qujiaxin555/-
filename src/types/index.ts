export interface Canteen {
  id: string;
  name: string;
  location: string;
  description: string;
}

export interface Dish {
  id: string;
  name: string;
  price: number;
  category: 'main' | 'meat' | 'vegetable' | 'soup';
  image: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  tags: string[];
}

export interface Menu {
  date: string;
  canteenId: string;
  dishes: Dish[];
}
