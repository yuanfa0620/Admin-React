import React, { useState, useEffect } from 'react'
import { Form, Input, Button, Card, message, Checkbox } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAppDispatch } from '@/store/hooks'
import { setUser, setToken, setPermissions, setMenus } from '@/store/slices/userSlice'
import { userApi } from '@/api'
import type { LoginForm } from '@/types'
import './index.less'

const Login: React.FC = () => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()

  // 获取重定向路径
  const from = (location.state as any)?.from || '/dashboard'

  useEffect(() => {
    // 检查是否已经登录
    const token = localStorage.getItem('token')
    if (token) {
      navigate(from, { replace: true })
    }
  }, [navigate, from])

  const handleSubmit = async (values: LoginForm) => {
    setLoading(true)
    try {
      // 模拟登录验证
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // 简单的用户名密码验证
      if (values.username === 'admin' && values.password === '123456') {
        // 模拟用户数据
        const mockUser = {
          id: '1',
          username: 'admin',
          nickname: '管理员',
          email: 'admin@example.com',
          phone: '13800138000',
          status: 1,
          roles: ['admin'],
          permissions: ['dashboard:view', 'user:view', 'user:list', 'user:add', 'user:edit', 'user:delete', 'role:view', 'role:list', 'role:add', 'role:edit', 'role:delete', 'menu:view', 'menu:list', 'menu:add', 'menu:edit', 'menu:delete', 'permission:view', 'permission:list'],
          createTime: '2024-01-01 10:00:00',
          updateTime: '2024-01-01 10:00:00',
        }
        
        const mockToken = 'mock-jwt-token-' + Date.now()
        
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

        // 保存token和用户信息
        dispatch(setToken(mockToken))
        dispatch(setUser(mockUser))
        dispatch(setPermissions(mockUser.permissions || []))
        dispatch(setMenus(mockMenus))
        
        // 记住密码
        if (values.remember) {
          localStorage.setItem('rememberedUsername', values.username)
        } else {
          localStorage.removeItem('rememberedUsername')
        }

        message.success('登录成功')
        
        // 跳转到目标页面
        navigate(from, { replace: true })
      } else {
        message.error('用户名或密码错误')
      }
    } catch (error: any) {
      message.error('登录失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // 自动填充记住的用户名
    const rememberedUsername = localStorage.getItem('rememberedUsername')
    if (rememberedUsername) {
      form.setFieldsValue({
        username: rememberedUsername,
        remember: true,
      })
    }
  }, [form])

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="login-content">
          <Card className="login-card" bordered={false}>
            <div className="login-header">
              <h1 className="login-title">后台管理系统</h1>
              <p className="login-subtitle">欢迎登录</p>
            </div>
            
            <Form
              form={form}
              name="login"
              onFinish={handleSubmit}
              autoComplete="off"
              size="large"
            >
              <Form.Item
                name="username"
                rules={[
                  { required: true, message: '请输入用户名' },
                  { min: 3, message: '用户名至少3个字符' },
                ]}
              >
                <Input
                  prefix={<UserOutlined />}
                  placeholder="用户名"
                  autoComplete="username"
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[
                  { required: true, message: '请输入密码' },
                  { min: 6, message: '密码至少6个字符' },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined />}
                  placeholder="密码"
                  autoComplete="current-password"
                />
              </Form.Item>

              <Form.Item name="remember" valuePropName="checked">
                <Checkbox>记住密码</Checkbox>
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                  className="login-button"
                >
                  登录
                </Button>
              </Form.Item>
            </Form>

            <div className="login-footer">
              <p>默认账号：admin / 123456</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Login
