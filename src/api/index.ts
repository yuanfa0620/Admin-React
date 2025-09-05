import { createRequest } from './request'

// 创建用户服务实例
const userRequest = createRequest({
  baseURL: '/api/user',
  timeout: 10000,
  showLoading: true,
  showError: true,
})

// 用户相关接口
export const userApi = {
  // 登录
  login: (data: { username: string; password: string }) =>
    userRequest.post('/auth/login', data, { showLoading: false }),
  
  // 登出
  logout: () =>
    userRequest.post('/auth/logout', {}, { showLoading: false }),
  
  // 获取用户信息
  getUserInfo: () =>
    userRequest.get('/info'),
  
  // 更新用户信息
  updateUserInfo: (data: any) =>
    userRequest.put('/info', data),
  
  // 修改密码
  changePassword: (data: { oldPassword: string; newPassword: string }) =>
    userRequest.post('/change-password', data),
}

// 创建菜单服务实例
const menuRequest = createRequest({
  baseURL: '/api/menu',
  timeout: 5000,
  showLoading: false, // 菜单数据通常不需要loading
  showError: true,
})

// 菜单相关接口
export const menuApi = {
  // 获取菜单列表
  getMenuList: () =>
    menuRequest.get('/list'),
  
  // 获取用户菜单权限
  getUserMenus: () =>
    menuRequest.get('/user-menus'),
}

// 创建角色服务实例
const roleRequest = createRequest({
  baseURL: '/api/role',
  timeout: 10000,
  showLoading: true,
  showError: true,
})

// 角色相关接口
export const roleApi = {
  // 获取角色列表
  getRoleList: (params?: any) =>
    roleRequest.get('/list', { params }),
  
  // 创建角色
  createRole: (data: any) =>
    roleRequest.post('/', data),
  
  // 更新角色
  updateRole: (id: string, data: any) =>
    roleRequest.put(`/${id}`, data),
  
  // 删除角色
  deleteRole: (id: string) =>
    roleRequest.delete(`/${id}`),
}

// 创建权限服务实例
const permissionRequest = createRequest({
  baseURL: '/api/permission',
  timeout: 8000,
  showLoading: true,
  showError: true,
})

// 权限相关接口
export const permissionApi = {
  // 获取权限列表
  getPermissionList: () =>
    permissionRequest.get('/list'),
  
  // 获取用户权限
  getUserPermissions: () =>
    permissionRequest.get('/user-permissions', { showLoading: false }),
}

// 创建通用服务实例
const commonRequest = createRequest({
  baseURL: '/api/common',
  timeout: 30000, // 文件上传下载需要更长时间
  showLoading: true,
  showError: true,
})

// 通用接口
export const commonApi = {
  // 上传文件
  uploadFile: (file: File) =>
    commonRequest.upload('/upload', file),
  
  // 下载文件
  downloadFile: (url: string, filename?: string) =>
    commonRequest.download(url, filename, { showLoading: false }),
}
