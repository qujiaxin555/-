import { Canteen, Dish, Menu } from '../types';

export const canteens: Canteen[] = [
  {
    id: 'canteen-1',
    name: '第一食堂',
    location: '教学楼A区东侧',
    description: '提供经典中式菜肴，经济实惠'
  },
  {
    id: 'canteen-2',
    name: '第二食堂',
    location: '图书馆南侧',
    description: '特色风味餐厅，汇聚各地美食'
  },
  {
    id: 'canteen-3',
    name: '第三食堂',
    location: '学生公寓区',
    description: '快餐简餐，方便快捷'
  }
];

export const dishes: Dish[] = [
  {
    id: 'dish-1',
    name: '红烧肉',
    price: 12,
    category: 'meat',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=braised%20pork%20belly%20chinese%20style%20delicious&image_size=portrait_4_3',
    calories: 380,
    protein: 28,
    carbs: 15,
    fat: 25,
    tags: ['招牌', '高蛋白']
  },
  {
    id: 'dish-2',
    name: '宫保鸡丁',
    price: 10,
    category: 'meat',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=kung%20pao%20chicken%20with%20peanuts%20chinese%20food&image_size=portrait_4_3',
    calories: 320,
    protein: 25,
    carbs: 18,
    fat: 18,
    tags: ['经典', '微辣']
  },
  {
    id: 'dish-3',
    name: '鱼香肉丝',
    price: 10,
    category: 'meat',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shredded%20pork%20with%20garlic%20sauce%20chinese%20food&image_size=portrait_4_3',
    calories: 290,
    protein: 22,
    carbs: 16,
    fat: 16,
    tags: ['酸甜', '下饭']
  },
  {
    id: 'dish-4',
    name: '青椒土豆丝',
    price: 6,
    category: 'vegetable',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shredded%20potato%20with%20green%20pepper%20chinese%20food&image_size=portrait_4_3',
    calories: 120,
    protein: 4,
    carbs: 22,
    fat: 3,
    tags: ['清爽', '素食']
  },
  {
    id: 'dish-5',
    name: '蒜蓉西兰花',
    price: 7,
    category: 'vegetable',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=garlic%20broccoli%20chinese%20style%20healthy&image_size=portrait_4_3',
    calories: 85,
    protein: 5,
    carbs: 12,
    fat: 3,
    tags: ['健康', '素食']
  },
  {
    id: 'dish-6',
    name: '番茄炒蛋',
    price: 6,
    category: 'vegetable',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tomato%20scrambled%20eggs%20chinese%20food&image_size=portrait_4_3',
    calories: 180,
    protein: 12,
    carbs: 15,
    fat: 10,
    tags: ['家常', '营养']
  },
  {
    id: 'dish-7',
    name: '米饭',
    price: 2,
    category: 'main',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=steamed%20white%20rice%20bowl%20asian%20food&image_size=portrait_4_3',
    calories: 130,
    protein: 2,
    carbs: 28,
    fat: 0.5,
    tags: ['主食']
  },
  {
    id: 'dish-8',
    name: '馒头',
    price: 1,
    category: 'main',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20steamed%20bun%20mantou%20white&image_size=portrait_4_3',
    calories: 80,
    protein: 3,
    carbs: 18,
    fat: 0.5,
    tags: ['主食']
  },
  {
    id: 'dish-9',
    name: '小米粥',
    price: 2,
    category: 'main',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=millet%20porridge%20chinese%20breakfast%20healthy&image_size=portrait_4_3',
    calories: 90,
    protein: 2,
    carbs: 20,
    fat: 1,
    tags: ['清淡', '早餐']
  },
  {
    id: 'dish-10',
    name: '酸辣汤',
    price: 4,
    category: 'soup',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hot%20and%20sour%20soup%20chinese%20style%20bowl&image_size=portrait_4_3',
    calories: 60,
    protein: 4,
    carbs: 8,
    fat: 2,
    tags: ['开胃', '酸辣']
  },
  {
    id: 'dish-11',
    name: '紫菜蛋花汤',
    price: 3,
    category: 'soup',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=seaweed%20egg%20drop%20soup%20chinese%20style&image_size=portrait_4_3',
    calories: 50,
    protein: 5,
    carbs: 4,
    fat: 2,
    tags: ['清淡', '营养']
  },
  {
    id: 'dish-12',
    name: '红烧排骨',
    price: 15,
    category: 'meat',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=braised%20pork%20ribs%20chinese%20style%20delicious&image_size=portrait_4_3',
    calories: 420,
    protein: 30,
    carbs: 12,
    fat: 30,
    tags: ['招牌', '高蛋白']
  },
  {
    id: 'dish-13',
    name: '清蒸鱼',
    price: 14,
    category: 'meat',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=steamed%20fish%20chinese%20style%20healthy&image_size=portrait_4_3',
    calories: 280,
    protein: 35,
    carbs: 5,
    fat: 12,
    tags: ['清淡', '高蛋白']
  },
  {
    id: 'dish-14',
    name: '麻婆豆腐',
    price: 8,
    category: 'vegetable',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mapo%20tofu%20sichuan%20chinese%20food%20spicy&image_size=portrait_4_3',
    calories: 260,
    protein: 15,
    carbs: 12,
    fat: 18,
    tags: ['麻辣', '下饭']
  },
  {
    id: 'dish-15',
    name: '炒青菜',
    price: 5,
    category: 'vegetable',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stir%20fried%20green%20vegetables%20chinese%20food&image_size=portrait_4_3',
    calories: 70,
    protein: 3,
    carbs: 8,
    fat: 4,
    tags: ['健康', '素食']
  },
  {
    id: 'dish-16',
    name: '葱油拌面',
    price: 8,
    category: 'main',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=scallion%20oil%20noodles%20chinese%20style%20delicious&image_size=portrait_4_3',
    calories: 350,
    protein: 10,
    carbs: 50,
    fat: 12,
    tags: ['主食', '香']
  },
  {
    id: 'dish-17',
    name: '牛肉面',
    price: 12,
    category: 'main',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beef%20noodle%20soup%20chinese%20style%20delicious&image_size=portrait_4_3',
    calories: 450,
    protein: 25,
    carbs: 55,
    fat: 18,
    tags: ['招牌', '饱腹']
  },
  {
    id: 'dish-18',
    name: '冬瓜海带汤',
    price: 4,
    category: 'soup',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=winter%20melon%20kelp%20soup%20chinese%20healthy&image_size=portrait_4_3',
    calories: 45,
    protein: 2,
    carbs: 8,
    fat: 1,
    tags: ['清淡', '养生']
  },
  {
    id: 'dish-19',
    name: '回锅肉',
    price: 11,
    category: 'meat',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=twice%20cooked%20pork%20sichuan%20chinese%20food&image_size=portrait_4_3',
    calories: 360,
    protein: 22,
    carbs: 10,
    fat: 28,
    tags: ['经典', '下饭']
  },
  {
    id: 'dish-20',
    name: '凉拌黄瓜',
    price: 4,
    category: 'vegetable',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cold%20cucumber%20salad%20chinese%20style%20refreshing&image_size=portrait_4_3',
    calories: 40,
    protein: 1,
    carbs: 5,
    fat: 2,
    tags: ['清爽', '开胃']
  },
  {
    id: 'dish-21',
    name: '蛋炒饭',
    price: 7,
    category: 'main',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=egg%20fried%20rice%20chinese%20style%20delicious&image_size=portrait_4_3',
    calories: 280,
    protein: 8,
    carbs: 40,
    fat: 10,
    tags: ['主食', '快捷']
  },
  {
    id: 'dish-22',
    name: '老鸭汤',
    price: 18,
    category: 'soup',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=duck%20soup%20chinese%20style%20nourishing&image_size=portrait_4_3',
    calories: 320,
    protein: 25,
    carbs: 8,
    fat: 22,
    tags: ['滋补', '营养']
  }
];

const generateMenus = (): Menu[] => {
  const menus: Menu[] = [];
  const today = new Date();
  
  for (let day = 0; day < 7; day++) {
    const date = new Date(today);
    date.setDate(today.getDate() + day);
    const dateStr = date.toISOString().split('T')[0];
    
    canteens.forEach(canteen => {
      const shuffled = [...dishes].sort(() => Math.random() - 0.5);
      const dayDishes = shuffled.slice(0, 12);
      
      menus.push({
        date: dateStr,
        canteenId: canteen.id,
        dishes: dayDishes
      });
    });
  }
  
  return menus;
};

export const menus = generateMenus();

export const getCanteens = () => canteens;

export const getCanteenById = (id: string): Canteen | undefined => {
  return canteens.find(c => c.id === id);
};

export const getMenuByDate = (date: string, canteenId: string): Menu | undefined => {
  return menus.find(m => m.date === date && m.canteenId === canteenId);
};

export const getDishById = (id: string): Dish | undefined => {
  return dishes.find(d => d.id === id);
};

export const searchDishes = (keyword: string): Dish[] => {
  const lowerKeyword = keyword.toLowerCase();
  return dishes.filter(d => d.name.toLowerCase().includes(lowerKeyword));
};

export const getFavoriteDishIds = (): string[] => {
  const stored = localStorage.getItem('favoriteDishes');
  return stored ? JSON.parse(stored) : [];
};

export const toggleFavorite = (dishId: string): void => {
  const favorites = getFavoriteDishIds();
  const index = favorites.indexOf(dishId);
  
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(dishId);
  }
  
  localStorage.setItem('favoriteDishes', JSON.stringify(favorites));
};
