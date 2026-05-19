# 校园食谱

一个面向校园师生的食谱查询Web应用，帮助用户快速了解食堂菜品信息。

## 功能特性

- 🏫 **食堂选择** - 浏览不同食堂的菜单
- 📅 **日期选择** - 查看今日及未来7天的菜单
- 🔍 **菜品搜索** - 按名称搜索喜欢的菜品
- 📂 **分类筛选** - 主食、荤菜、素菜、汤品分类浏览
- ❤️ **收藏功能** - 保存喜欢的菜品
- 📊 **营养信息** - 查看热量、蛋白质、碳水等数据

## 技术栈

- **React 18** - 前端框架
- **TypeScript** - 类型安全
- **TailwindCSS 3** - 样式框架
- **Lucide React** - 图标库
- **Vite** - 构建工具

## 项目结构

```
xiaoyuahnshipu/
├── src/
│   ├── components/     # 通用组件
│   │   ├── Header.tsx
│   │   ├── CanteenCard.tsx
│   │   ├── DishCard.tsx
│   │   └── CategoryFilter.tsx
│   ├── pages/          # 页面组件
│   │   ├── Home.tsx
│   │   ├── CanteenMenu.tsx
│   │   └── DishDetail.tsx
│   ├── data/           # Mock数据
│   │   └── mockData.ts
│   ├── types/          # 类型定义
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tsconfig.json
├── vite.config.ts
└── index.html
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 生产构建

```bash
npm run build
```

### 预览构建

```bash
npm run preview
```

## 使用说明

1. 选择食堂进入菜单页面
2. 点击日期切换不同日期的菜单
3. 使用分类筛选快速找到目标菜品
4. 点击菜品查看详细信息
5. 点击爱心图标收藏喜欢的菜品

## 数据说明

项目使用Mock数据，包含：
- 3个食堂
- 22道菜品
- 7天的菜单数据

所有数据存储在 `src/data/mockData.ts` 中，可根据需要进行修改。

## 许可证

MIT License
