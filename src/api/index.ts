import request from './request'

// 用户相关接口
export const userApi = {
  // 登录
  login: (data: { username: string; password: string }) =>
    request.post('/auth/login', data),
  
  // 登出
  logout: () =>
    request.post('/auth/logout'),
  
  // 获取用户信息
  getUserInfo: () =>
    request.get('/user/info'),
  
  // 更新用户信息
  updateUserInfo: (data: any) =>
    request.put('/user/info', data),
  
  // 修改密码
  changePassword: (data: { oldPassword: string; newPassword: string }) =>
    request.post('/user/change-password', data),
}

// 菜单相关接口
export const menuApi = {
  // 获取菜单列表
  getMenuList: () =>
    request.get('/menu/list'),
  
  // 获取用户菜单权限
  getUserMenus: () =>
    request.get('/menu/user-menus'),
}

// 角色相关接口
export const roleApi = {
  // 获取角色列表
  getRoleList: (params?: any) =>
    request.get('/role/list', { params }),
  
  // 创建角色
  createRole: (data: any) =>
    request.post('/role', data),
  
  // 更新角色
  updateRole: (id: string, data: any) =>
    request.put(`/role/${id}`, data),
  
  // 删除角色
  deleteRole: (id: string) =>
    request.delete(`/role/${id}`),
}

// 权限相关接口
export const permissionApi = {
  // 获取权限列表
  getPermissionList: () =>
    request.get('/permission/list'),
  
  // 获取用户权限
  getUserPermissions: () =>
    request.get('/permission/user-permissions'),
}

// 通用接口
export const commonApi = {
  // 上传文件
  uploadFile: (file: File) =>
    request.upload('/common/upload', file),
  
  // 下载文件
  downloadFile: (url: string, filename?: string) =>
    request.download(url, filename),
}
