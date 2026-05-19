
# 校园食谱 - 产品需求文档

## 1. 项目概述

### 1.1 项目背景
校园食谱是一个面向学生、教职工和访客的在线食谱平台，旨在提供校园内各食堂的每日菜单信息，帮助用户快速了解食堂菜品、营养信息和价格，提升就餐体验。

### 1.2 目标用户
- **学生**：主要用户群体，需要便捷查看每日菜单
- **教职工**：需要了解食堂饮食选择
- **访客**：临时就餐人员

### 1.3 产品定位
提供校园食堂菜单查询服务，帮助用户做出更健康、更高效的就餐选择。

---

## 2. 功能需求

### 2.1 核心功能

| 功能模块 | 功能描述 | 优先级 |
| :--- | :--- | :--- |
| 食堂选择 | 用户可选择不同食堂查看菜单 | 高 |
| 日期选择 | 用户可查看今日及未来几天的菜单 | 高 |
| 菜品展示 | 展示菜品名称、价格、图片、营养标签 | 高 |
| 营养信息 | 显示菜品热量、蛋白质、碳水等营养数据 | 中 |
| 收藏功能 | 用户可收藏喜欢的菜品 | 中 |
| 搜索功能 | 按菜品名称搜索 | 中 |
| 菜品分类 | 按类别（主食、荤菜、素菜、汤品）筛选 | 高 |

### 2.2 页面结构

1. **首页** - 展示今日推荐和快捷入口
2. **食堂菜单页** - 展示选定食堂的菜单列表
3. **菜品详情页** - 展示菜品详细信息

---

## 3. 非功能需求

### 3.1 性能要求
- 页面加载时间 ≤ 2秒
- 响应式设计，支持移动端

### 3.2 设计要求
- 清新活泼的校园风格
- 使用绿色、橙色等活力色彩
- 简洁直观的界面布局

### 3.3 数据需求
- 模拟数据：包含3个食堂，7天菜单，约100道菜品

---

## 4. 技术选型

- **框架**: React + TypeScript
- **样式**: TailwindCSS 3
- **图标**: Lucide React
- **构建工具**: Vite

---

## 5. 数据模型

### 5.1 食堂（Canteen）
```typescript
interface Canteen {
  id: string;
  name: string;
  location: string;
  description: string;
}
```

### 5.2 菜品（Dish）
```typescript
interface Dish {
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
```

### 5.3 菜单（Menu）
```typescript
interface Menu {
  date: string;
  canteenId: string;
  dishes: Dish[];
}
```
