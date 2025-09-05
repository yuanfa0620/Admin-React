import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { setUser, setPermissions, setMenus } from '@/store/slices/userSlice'
import { userApi, menuApi } from '@/api'

interface AuthGuardProps {
  children: React.ReactNode
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const { token, isLoggedIn } = useAppSelector((state) => state.user)

  useEffect(() => {
    const initAuth = () => {
      // 如果没有token，跳转到登录页
      if (!token) {
        navigate('/login', { 
          replace: true,
          state: { from: location.pathname }
        })
        return
      }

      // 模拟菜单数据
      const mockMenus = [
        {
          id: '1',
          name: 'dashboard',
          title: '仪表盘',
          path: '/dashboard',
          icon: 'DashboardOutlined',
          sort: 1,
          status: 1,
          permission: 'dashboard:view',
        },
        {
          id: '2',
          name: 'user',
          title: '用户管理',
          path: '/user',
          icon: 'UserOutlined',
          sort: 2,
          status: 1,
          permission: 'user:view',
          children: [
            {
              id: '2-1',
              name: 'user-list',
              title: '用户列表',
              path: '/user/list',
              sort: 1,
              status: 1,
              permission: 'user:list',
            },
            {
              id: '2-2',
              name: 'user-add',
              title: '添加用户',
              path: '/user/add',
              sort: 2,
              status: 1,
              permission: 'user:add',
            },
          ],
        },
        {
          id: '3',
          name: 'role',
          title: '角色管理',
          path: '/role',
          icon: 'TeamOutlined',
          sort: 3,
          status: 1,
          permission: 'role:view',
          children: [
            {
              id: '3-1',
              name: 'role-list',
              title: '角色列表',
              path: '/role/list',
              sort: 1,
              status: 1,
              permission: 'role:list',
            },
            {
              id: '3-2',
              name: 'role-add',
              title: '添加角色',
              path: '/role/add',
              sort: 2,
              status: 1,
              permission: 'role:add',
            },
          ],
        },
        {
          id: '4',
          name: 'menu',
          title: '菜单管理',
          path: '/menu',
          icon: 'MenuOutlined',
          sort: 4,
          status: 1,
          permission: 'menu:view',
          children: [
            {
              id: '4-1',
              name: 'menu-list',
              title: '菜单列表',
              path: '/menu/list',
              sort: 1,
              status: 1,
              permission: 'menu:list',
            },
            {
              id: '4-2',
              name: 'menu-add',
              title: '添加菜单',
              path: '/menu/add',
              sort: 2,
              status: 1,
              permission: 'menu:add',
            },
          ],
        },
        {
          id: '5',
          name: 'permission',
          title: '权限管理',
          path: '/permission',
          icon: 'SafetyOutlined',
          sort: 5,
          status: 1,
          permission: 'permission:view',
          children: [
            {
              id: '5-1',
              name: 'permission-list',
              title: '权限列表',
              path: '/permission/list',
              sort: 1,
              status: 1,
              permission: 'permission:list',
            },
          ],
        },
      ]

      // 设置菜单数据
      dispatch(setMenus(mockMenus))
    }

    initAuth()
  }, [token, navigate, location.pathname, dispatch])

  // 如果没有token，不渲染任何内容
  if (!token) {
    return null
  }

  return <>{children}</>
}

export default AuthGuard
