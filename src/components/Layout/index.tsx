import React, { useState, useEffect } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout as AntLayout, Menu, Avatar, Dropdown, Button, theme } from 'antd'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { setCollapsed, toggleCollapsed, setTheme, logout } from '@/store/slices/userSlice'
import { generateMenuItems, findMenuByPath } from '../../utils/menu'
import './index.less'

const { Header, Sider, Content } = AntLayout

const Layout: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const { collapsed, theme: currentTheme, menus } = useAppSelector((state) => state.user)
  const { user } = useAppSelector((state) => state.user)
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])
  const [openKeys, setOpenKeys] = useState<string[]>([])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken()

  // 如果是登录页面，不显示侧边栏
  const isLoginPage = location.pathname === '/login'

  // 检测是否为移动端
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // 生成菜单项
  const menuItems = generateMenuItems(menus, navigate)

  // 根据当前路径设置选中的菜单项
  useEffect(() => {
    const currentMenu = findMenuByPath(menus, location.pathname)
    if (currentMenu) {
      setSelectedKeys([currentMenu.id])
      // 设置展开的父级菜单
      const parentKeys = getParentKeys(menus, currentMenu.id)
      setOpenKeys(parentKeys)
    }
  }, [location.pathname, menus])

  // 获取父级菜单keys
  const getParentKeys = (menuList: any[], targetId: string, parentKeys: string[] = []): string[] => {
    for (const menu of menuList) {
      if (menu.id === targetId) {
        return parentKeys
      }
      if (menu.children) {
        const found = getParentKeys(menu.children, targetId, [...parentKeys, menu.id])
        if (found.length > 0) {
          return found
        }
      }
    }
    return []
  }

  // 处理菜单点击
  const handleMenuClick = ({ key }: { key: string }) => {
    const menu = findMenuByPath(menus, key)
    if (menu && menu.path) {
      navigate(menu.path)
      // 移动端点击菜单项后关闭菜单
      if (isMobile) {
        setMobileMenuOpen(false)
      }
    }
  }

  // 处理登出
  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  // 用户菜单
  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人中心',
      onClick: () => navigate('/profile'),
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '设置',
      onClick: () => navigate('/settings'),
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: handleLogout,
    },
  ]

  // 如果是登录页面，只显示内容区域
  if (isLoginPage) {
    return (
      <div style={{ height: '100vh', width: '100vw' }}>
        <Outlet />
      </div>
    )
  }

  return (
    <AntLayout className={`admin-layout ${collapsed ? 'collapsed' : ''}`}>
      {/* 移动端遮罩层 */}
      {isMobile && mobileMenuOpen && (
        <div 
          className="mobile-mask"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        className={`admin-sider ${isMobile && mobileMenuOpen ? 'mobile-open' : ''}`}
        theme={currentTheme}
      >
        <div className="admin-logo">
          <h2>{collapsed ? 'A' : 'Admin'}</h2>
        </div>
        <Menu
          theme={currentTheme}
          mode="inline"
          selectedKeys={selectedKeys}
          openKeys={openKeys}
          onOpenChange={setOpenKeys}
          onClick={handleMenuClick}
          items={menuItems}
          className="admin-menu"
        />
      </Sider>
      <AntLayout>
        <Header
          className="admin-header"
          style={{
            background: colorBgContainer,
            padding: '0 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => {
              if (isMobile) {
                setMobileMenuOpen(!mobileMenuOpen)
              } else {
                dispatch(toggleCollapsed())
              }
            }}
            style={{ fontSize: '16px', width: 64, height: 64 }}
          />
          <div className="admin-header-right">
            <Button
              type="text"
              onClick={() => dispatch(setTheme(currentTheme === 'light' ? 'dark' : 'light'))}
            >
              {currentTheme === 'light' ? '🌙' : '☀️'}
            </Button>
            <Dropdown
              menu={{ items: userMenuItems }}
              placement="bottomRight"
              arrow
            >
              <div className="admin-user">
                <Avatar icon={<UserOutlined />} />
                <span className="admin-username">{user?.nickname || user?.username}</span>
              </div>
            </Dropdown>
          </div>
        </Header>
        <Content className="admin-content">
          <div
            className="admin-content-wrapper"
            style={{
              padding: 24,
              minHeight: 280,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </div>
        </Content>
      </AntLayout>
    </AntLayout>
  )
}

export default Layout
