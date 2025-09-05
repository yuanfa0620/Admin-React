import { createRequest, Request, type CreateInstanceConfig } from './request'

// 示例1：使用工厂函数创建实例
const apiClient = createRequest({
  baseURL: '/api',
  timeout: 10000,
  showLoading: true,
  showError: true,
  headers: {
    'X-Custom-Header': 'custom-value'
  }
})

// 示例2：直接使用Request类
const customConfig: CreateInstanceConfig = {
  baseURL: 'https://api.example.com',
  timeout: 15000,
  showLoading: false, // 这个实例默认不显示loading
  showError: true,
  headers: {
    'Authorization': 'Bearer token',
    'Content-Type': 'application/json'
  }
}

const customClient = new Request(customConfig)

// 示例3：创建不同用途的实例
const authClient = createRequest({
  baseURL: '/api/auth',
  timeout: 5000,
  showLoading: false, // 登录注册不需要loading
  showError: true
})

const uploadClient = createRequest({
  baseURL: '/api/upload',
  timeout: 60000, // 文件上传需要更长时间
  showLoading: true,
  showError: true
})

// 使用示例
export const exampleUsage = {
  // 使用默认配置的请求
  getData: () => apiClient.get('/data'),
  
  // 覆盖实例默认配置
  getDataWithoutLoading: () => apiClient.get('/data', { showLoading: false }),
  
  // 使用自定义实例
  customRequest: () => customClient.post('/endpoint', { data: 'test' }),
  
  // 认证相关请求
  login: (credentials: any) => authClient.post('/login', credentials),
  
  // 文件上传
  uploadFile: (file: File) => uploadClient.upload('/file', file)
}

// 导出实例供其他地方使用
export { apiClient, customClient, authClient, uploadClient }
