
# 校园食谱 - 技术架构文档

## 1. 系统架构

### 1.1 整体架构图

```mermaid
graph TD
    A[用户] --> B[前端应用]
    B --> C[Mock数据层]
    
    subgraph 前端应用
        B1[首页组件]
        B2[食堂菜单组件]
        B3[菜品详情组件]
        B4[搜索组件]
        B5[收藏功能]
    end
    
    subgraph Mock数据层
        C1[食堂数据]
        C2[菜品数据]
        C3[菜单数据]
    end
```

### 1.2 模块划分

| 模块 | 职责 | 状态管理 |
| :--- | :--- | :--- |
| Home | 首页展示、今日推荐 | 本地状态 |
| CanteenMenu | 食堂菜单展示、日期切换 | 本地状态 |
| DishDetail | 菜品详情、营养信息 | 本地状态 |
| Search | 菜品搜索 | 本地状态 |
| Favorites | 收藏管理 | localStorage |

---

## 2. 目录结构

```
src/
├── components/          # 通用组件
│   ├── Header.tsx       # 页面头部
│   ├── DishCard.tsx     # 菜品卡片
│   ├── CanteenCard.tsx  # 食堂卡片
│   └── CategoryFilter.tsx # 分类筛选
├── pages/              # 页面组件
│   ├── Home.tsx        # 首页
│   ├── CanteenMenu.tsx # 食堂菜单页
│   └── DishDetail.tsx  # 菜品详情页
├── data/               # Mock数据
│   └── mockData.ts     # 食堂、菜品、菜单数据
├── types/              # 类型定义
│   └── index.ts        # 接口类型
├── App.tsx             # 主应用组件
├── main.tsx            # 入口文件
└── index.css           # 全局样式
```

---

## 3. 关键类与方法

### 3.1 类型定义

**Canteen**: 食堂信息
- `id`: string - 食堂唯一标识
- `name`: string - 食堂名称
- `location`: string - 食堂位置
- `description`: string - 食堂描述

**Dish**: 菜品信息
- `id`: string - 菜品唯一标识
- `name`: string - 菜品名称
- `price`: number - 价格
- `category`: 'main' | 'meat' | 'vegetable' | 'soup' - 菜品分类
- `image`: string - 图片URL
- `calories`: number - 热量（千卡）
- `protein`: number - 蛋白质（克）
- `carbs`: number - 碳水化合物（克）
- `fat`: number - 脂肪（克）
- `tags`: string[] - 标签列表

**Menu**: 菜单信息
- `date`: string - 日期（YYYY-MM-DD）
- `canteenId`: string - 食堂ID
- `dishes`: Dish[] - 菜品列表

### 3.2 数据访问方法

| 方法名 | 功能描述 | 参数 | 返回值 |
| :--- | :--- | :--- | :--- |
| `getCanteens()` | 获取所有食堂列表 | 无 | Canteen[] |
| `getCanteenById(id)` | 根据ID获取食堂 | id: string | Canteen |
| `getMenuByDate(date, canteenId)` | 获取指定日期和食堂的菜单 | date: string, canteenId: string | Menu |
| `getDishById(id)` | 根据ID获取菜品详情 | id: string | Dish |
| `searchDishes(keyword)` | 搜索菜品 | keyword: string | Dish[] |
| `getFavoriteDishIds()` | 获取收藏菜品ID列表 | 无 | string[] |
| `toggleFavorite(dishId)` | 切换收藏状态 | dishId: string | void |

---

## 4. 数据库与数据结构

本项目使用Mock数据，存储在`src/data/mockData.ts`文件中。

### 4.1 数据结构设计

**食堂数据示例**:
```typescript
{
  id: 'canteen-1',
  name: '第一食堂',
  location: '教学楼A区东侧',
  description: '提供经典中式菜肴，经济实惠'
}
```

**菜品数据示例**:
```typescript
{
  id: 'dish-1',
  name: '红烧肉',
  price: 12,
  category: 'meat',
  image: 'https://example.com/braised-pork.jpg',
  calories: 380,
  protein: 28,
  carbs: 15,
  fat: 25,
  tags: ['招牌', '高蛋白']
}
```

---

## 5. API接口设计

由于使用Mock数据，本项目不涉及后端API。数据访问通过`src/data/mockData.ts`中的函数实现。

---

## 6. 部署与集成方案

### 6.1 开发环境
- 使用Vite作为构建工具
- 运行命令: `npm run dev`

### 6.2 生产环境
- 构建命令: `npm run build`
- 输出目录: `dist/`
- 可部署至静态服务器（如Nginx、GitHub Pages）

---

## 7. 安全性考虑

- 使用localStorage存储收藏数据，不涉及敏感信息
- 所有数据均为Mock数据，无需数据加密
- 前端表单输入进行基本验证
