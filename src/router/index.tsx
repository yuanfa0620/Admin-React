import { createBrowserRouter, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { Spin } from 'antd'
import Layout from '@/components/Layout'
import AuthGuard from '../components/AuthGuard'

// 懒加载页面组件
const Login = lazy(() => import('@/pages/Login'))
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const UserList = lazy(() => import('@/pages/User/List'))
const UserForm = lazy(() => import('@/pages/User/Form'))
const RoleList = lazy(() => import('@/pages/Role/List'))
const RoleForm = lazy(() => import('@/pages/Role/Form'))
const MenuList = lazy(() => import('@/pages/Menu/List'))
const MenuForm = lazy(() => import('@/pages/Menu/Form'))
const PermissionList = lazy(() => import('@/pages/Permission/List'))
const NotFound = lazy(() => import('@/pages/NotFound'))

// 路由配置
export const routes = [
  {
    path: '/login',
    element: <Login />,
    meta: {
      title: '登录',
      hidden: true,
    },
  },
  {
    path: '/',
    element: (
      <AuthGuard>
        <Layout />
      </AuthGuard>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
        meta: {
          title: '仪表盘',
          icon: 'DashboardOutlined',
          permission: 'dashboard:view',
        },
      },
      {
        path: 'user',
        meta: {
          title: '用户管理',
          icon: 'UserOutlined',
          permission: 'user:view',
        },
        children: [
          {
            path: 'list',
            element: <UserList />,
            meta: {
              title: '用户列表',
              permission: 'user:list',
            },
          },
          {
            path: 'add',
            element: <UserForm />,
            meta: {
              title: '添加用户',
              permission: 'user:add',
            },
          },
          {
            path: 'edit/:id',
            element: <UserForm />,
            meta: {
              title: '编辑用户',
              permission: 'user:edit',
            },
          },
        ],
      },
      {
        path: 'role',
        meta: {
          title: '角色管理',
          icon: 'TeamOutlined',
          permission: 'role:view',
        },
        children: [
          {
            path: 'list',
            element: <RoleList />,
            meta: {
              title: '角色列表',
              permission: 'role:list',
            },
          },
          {
            path: 'add',
            element: <RoleForm />,
            meta: {
              title: '添加角色',
              permission: 'role:add',
            },
          },
          {
            path: 'edit/:id',
            element: <RoleForm />,
            meta: {
              title: '编辑角色',
              permission: 'role:edit',
            },
          },
        ],
      },
      {
        path: 'menu',
        meta: {
          title: '菜单管理',
          icon: 'MenuOutlined',
          permission: 'menu:view',
        },
        children: [
          {
            path: 'list',
            element: <MenuList />,
            meta: {
              title: '菜单列表',
              permission: 'menu:list',
            },
          },
          {
            path: 'add',
            element: <MenuForm />,
            meta: {
              title: '添加菜单',
              permission: 'menu:add',
            },
          },
          {
            path: 'edit/:id',
            element: <MenuForm />,
            meta: {
              title: '编辑菜单',
              permission: 'menu:edit',
            },
          },
        ],
      },
      {
        path: 'permission',
        meta: {
          title: '权限管理',
          icon: 'SafetyOutlined',
          permission: 'permission:view',
        },
        children: [
          {
            path: 'list',
            element: <PermissionList />,
            meta: {
              title: '权限列表',
              permission: 'permission:list',
            },
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
    meta: {
      title: '404',
      hidden: true,
    },
  },
]

// 创建路由实例
const router = createBrowserRouter(routes)

// 路由包装组件，用于处理懒加载
const RouteWrapper = ({ children }: { children: React.ReactNode }) => (
  <Suspense
    fallback={
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spin size="large" />
      </div>
    }
  >
    {children}
  </Suspense>
)

export default router
