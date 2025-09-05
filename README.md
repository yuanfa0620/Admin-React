# 后台管理系统

基于 Vite + React + TypeScript + Ant Design 构建的现代化后台管理系统。

## 功能特性

- 🚀 **现代化技术栈**: Vite + React 18 + TypeScript + Ant Design 5
- 🔐 **完整的权限系统**: 基于角色的权限控制，支持菜单权限和按钮权限
- 🎨 **美观的UI设计**: 使用 Ant Design 组件库，支持暗色主题
- 📱 **响应式布局**: 支持桌面端和移动端适配
- 🔄 **状态管理**: 使用 Redux Toolkit 进行全局状态管理
- 🌐 **路由管理**: 基于 React Router v6 的声明式路由
- 📡 **HTTP请求**: 封装的 Axios 请求库，支持多实例和拦截器
- 🎯 **TypeScript**: 完整的类型定义和类型安全
- 🎨 **样式预处理**: 使用 Less 进行样式开发
- 📦 **构建优化**: 支持开发和生产环境构建，包含代码分割和压缩
- 🎭 **纯前端实现**: 登录和权限验证使用模拟数据，无需后端API

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **开发语言**: TypeScript
- **UI组件库**: Ant Design 5
- **状态管理**: Redux Toolkit
- **路由管理**: React Router v6
- **HTTP客户端**: Axios
- **样式预处理**: Less
- **包管理器**: pnpm

## 项目结构

```
src/
├── api/                    # API接口
│   ├── request.ts         # Axios封装
│   └── index.ts           # API接口定义
├── components/            # 公共组件
│   ├── Layout/           # 主布局组件
│   └── AuthGuard.tsx     # 权限守卫
├── pages/                # 页面组件
│   ├── Login/            # 登录页
│   ├── Dashboard/        # 仪表盘
│   ├── User/             # 用户管理
│   ├── Role/             # 角色管理
│   ├── Menu/             # 菜单管理
│   ├── Permission/       # 权限管理
│   └── NotFound/         # 404页面
├── router/               # 路由配置
│   └── index.tsx         # 路由定义
├── store/                # 状态管理
│   ├── index.ts          # Store配置
│   ├── hooks.ts          # Redux Hooks
│   └── slices/           # Redux Slices
├── types/                # 类型定义
│   └── index.ts          # 全局类型
├── utils/                # 工具函数
│   └── menu.ts           # 菜单工具
├── styles/               # 样式文件
├── App.tsx               # 根组件
└── main.tsx             # 入口文件
```

## 快速开始

### 环境要求

- Node.js >= 16.0.0
- pnpm >= 7.0.0

### 安装依赖

```bash
pnpm install
```

### 开发环境

```bash
pnpm dev
```

项目将在 http://localhost:3000 启动

### 登录测试

访问 http://localhost:3000 后会自动跳转到登录页面，使用以下账号登录：

- **用户名**: `admin`
- **密码**: `123456`

登录成功后即可进入后台管理系统主界面。

### 构建项目

```bash
# 开发环境构建
pnpm build:dev

# 生产环境构建
pnpm build:prod
```

### 预览构建结果

```bash
pnpm preview
```

## 环境配置

项目支持多环境配置，通过 `.env` 文件进行配置：

### 开发环境 (.env.development)

```env
NODE_ENV=development
VITE_APP_TITLE=后台管理系统
VITE_API_BASE_URL=http://localhost:8080
VITE_APP_ENV=development
```

### 生产环境 (.env.production)

```env
NODE_ENV=production
VITE_APP_TITLE=后台管理系统
VITE_API_BASE_URL=https://api.yourdomain.com
VITE_APP_ENV=production
```

## 功能说明

### 权限系统

- **菜单权限**: 根据用户权限动态显示菜单
- **按钮权限**: 页面内按钮级别的权限控制
- **路由权限**: 未授权用户无法访问受保护的路由

### 登录认证

- 支持用户名密码登录（模拟数据，无需后端API）
- 自动保存登录状态
- Token过期自动跳转登录页
- 登录后自动跳转到原页面
- 默认账号：admin / 123456

### 布局系统

- 响应式侧边栏菜单
- 可折叠的侧边栏
- 支持暗色主题切换
- 面包屑导航

### 数据管理

- 用户管理：增删改查用户信息
- 角色管理：角色权限分配
- 菜单管理：动态菜单配置
- 权限管理：细粒度权限控制

## API接口

项目使用封装的 Axios 进行 HTTP 请求，支持：

- 请求/响应拦截器
- 自动添加认证Token
- 统一错误处理
- 多实例支持
- 文件上传/下载

### 使用示例

```typescript
import { userApi } from '@/api'

// 获取用户信息
const userInfo = await userApi.getUserInfo()

// 创建用户
const newUser = await userApi.createUser({
  username: 'test',
  password: '123456'
})
```

## 开发指南

### 添加新页面

1. 在 `src/pages` 下创建页面组件
2. 在 `src/router/index.tsx` 中添加路由配置
3. 在菜单配置中添加菜单项

### 添加API接口

1. 在 `src/api/index.ts` 中定义接口
2. 在 `src/types/index.ts` 中定义类型
3. 在页面组件中调用接口

### 权限控制

1. 在路由配置中添加 `permission` 字段
2. 在菜单配置中添加权限标识
3. 在组件中使用权限判断

## 构建优化

- **代码分割**: 按路由自动分割代码
- **Tree Shaking**: 移除未使用的代码
- **压缩优化**: 生产环境自动压缩
- **资源优化**: 图片和静态资源优化

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 许可证

MIT License