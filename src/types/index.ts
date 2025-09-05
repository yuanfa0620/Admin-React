// 用户相关类型
export interface User {
  id: string
  username: string
  nickname: string
  email: string
  avatar?: string
  phone?: string
  status: number
  roles: string[]
  permissions: string[]
  createTime: string
  updateTime: string
}

// 登录表单类型
export interface LoginForm {
  username: string
  password: string
  remember?: boolean
}

// 登录响应类型
export interface LoginResponse {
  token: string
  user: User
  expires: number
}

// 菜单项类型
export interface MenuItem {
  id: string
  parentId?: string
  name: string
  title: string
  path: string
  component?: string
  icon?: string
  sort: number
  status: number
  children?: MenuItem[]
  permission?: string
  hidden?: boolean
  keepAlive?: boolean
}

// 角色类型
export interface Role {
  id: string
  name: string
  code: string
  description?: string
  status: number
  permissions: string[]
  createTime: string
  updateTime: string
}

// 权限类型
export interface Permission {
  id: string
  name: string
  code: string
  type: 'menu' | 'button' | 'api'
  parentId?: string
  path?: string
  method?: string
  status: number
  sort: number
  children?: Permission[]
}

// 路由配置类型
export interface RouteConfig {
  path: string
  component: React.ComponentType
  exact?: boolean
  meta?: {
    title: string
    icon?: string
    permission?: string
    hidden?: boolean
    keepAlive?: boolean
  }
  children?: RouteConfig[]
}

// 分页参数类型
export interface PaginationParams {
  current: number
  pageSize: number
  total?: number
}

// 分页响应类型
export interface PaginationResponse<T> {
  list: T[]
  pagination: {
    current: number
    pageSize: number
    total: number
    totalPages: number
  }
}

// 表格列配置类型
export interface TableColumn {
  title: string
  dataIndex: string
  key?: string
  width?: number
  align?: 'left' | 'center' | 'right'
  sorter?: boolean
  filters?: Array<{ text: string; value: any }>
  render?: (value: any, record: any, index: number) => React.ReactNode
}

// 表单字段类型
export interface FormField {
  name: string
  label: string
  type: 'input' | 'select' | 'textarea' | 'date' | 'number' | 'switch' | 'upload'
  required?: boolean
  placeholder?: string
  options?: Array<{ label: string; value: any }>
  rules?: any[]
  span?: number
  disabled?: boolean
}

// 状态管理相关类型
export interface AppState {
  user: User | null
  token: string | null
  permissions: string[]
  menus: MenuItem[]
  collapsed: boolean
  theme: 'light' | 'dark'
  loading: boolean
}

// 操作类型
export type AppAction = 
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_TOKEN'; payload: string | null }
  | { type: 'SET_PERMISSIONS'; payload: string[] }
  | { type: 'SET_MENUS'; payload: MenuItem[] }
  | { type: 'SET_COLLAPSED'; payload: boolean }
  | { type: 'SET_THEME'; payload: 'light' | 'dark' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'LOGOUT' }
