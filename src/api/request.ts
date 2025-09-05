import axios from 'axios'
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios'
import { message } from 'antd'

// 响应数据类型定义
export interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
  success: boolean
}

// 请求配置类型
export interface RequestConfig extends AxiosRequestConfig {
  showLoading?: boolean
  showError?: boolean
}

// 扩展AxiosRequestConfig类型
declare module 'axios' {
  interface AxiosRequestConfig {
    showLoading?: boolean
    showError?: boolean
  }
}

// 创建axios实例的配置
export interface CreateInstanceConfig {
  baseURL?: string
  timeout?: number
  headers?: Record<string, string>
  showLoading?: boolean
  showError?: boolean
}

class Request {
  private instance: AxiosInstance
  private loadingCount = 0
  private defaultShowLoading: boolean
  private defaultShowError: boolean

  constructor(config: CreateInstanceConfig) {
    // 设置默认值
    this.defaultShowLoading = config.showLoading !== false
    this.defaultShowError = config.showError !== false

    this.instance = axios.create({
      baseURL: config.baseURL || '/api',
      timeout: config.timeout || 10000,
      headers: {
        'Content-Type': 'application/json',
        ...config.headers,
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // 请求拦截器
    this.instance.interceptors.request.use(
      (config) => {
        // 添加token
        const token = localStorage.getItem('token')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }

        // 显示loading（使用实例配置的默认值）
        const showLoading = config.showLoading !== undefined ? config.showLoading : this.defaultShowLoading
        if (showLoading) {
          this.showLoading()
        }

        return config
      },
      (error) => {
        this.hideLoading()
        return Promise.reject(error)
      }
    )

    // 响应拦截器
    this.instance.interceptors.response.use(
      (response: AxiosResponse<ApiResponse>) => {
        this.hideLoading()

        const { data } = response
        const { code, message: msg } = data

        // 业务成功
        if (code === 200 || code === 0) {
          return data as any
        }

        // 业务失败
        const showError = response.config.showError !== undefined ? response.config.showError : this.defaultShowError
        if (showError) {
          message.error(msg || '请求失败')
        }

        return Promise.reject(new Error(msg || '请求失败'))
      },
      (error: AxiosError) => {
        this.hideLoading()

        // 处理HTTP错误
        if (error.response) {
          const { status, data } = error.response

          switch (status) {
            case 401:
              // token过期，清除本地存储并跳转到登录页
              localStorage.removeItem('token')
              localStorage.removeItem('userInfo')
              window.location.href = '/login'
              message.error('登录已过期，请重新登录')
              break
            case 403:
              message.error('没有权限访问')
              break
            case 404:
              message.error('请求的资源不存在')
              break
            case 500:
              message.error('服务器内部错误')
              break
            default:
              message.error((data as any)?.message || '请求失败')
          }
        } else if (error.request) {
          message.error('网络连接失败，请检查网络')
        } else {
          message.error('请求配置错误')
        }

        return Promise.reject(error)
      }
    )
  }

  private showLoading() {
    this.loadingCount++
    if (this.loadingCount === 1) {
      // 这里可以集成全局loading组件
      console.log('显示loading')
    }
  }

  private hideLoading() {
    this.loadingCount--
    if (this.loadingCount <= 0) {
      this.loadingCount = 0
      // 这里可以隐藏全局loading组件
      console.log('隐藏loading')
    }
  }

  // GET请求
  get<T = any>(url: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.instance.get(url, config)
  }

  // POST请求
  post<T = any>(url: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.instance.post(url, data, config)
  }

  // PUT请求
  put<T = any>(url: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.instance.put(url, data, config)
  }

  // DELETE请求
  delete<T = any>(url: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.instance.delete(url, config)
  }

  // PATCH请求
  patch<T = any>(url: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.instance.patch(url, data, config)
  }

  // 上传文件
  upload<T = any>(url: string, file: File, config?: RequestConfig): Promise<ApiResponse<T>> {
    const formData = new FormData()
    formData.append('file', file)
    
    return this.instance.post(url, formData, {
      ...config,
      headers: {
        'Content-Type': 'multipart/form-data',
        ...config?.headers,
      },
    })
  }

  // 下载文件
  download(url: string, filename?: string, config?: RequestConfig): Promise<void> {
    return this.instance.get(url, {
      ...config,
      responseType: 'blob',
    }).then((response) => {
      const blob = new Blob([response.data])
      const downloadUrl = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = filename || 'download'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(downloadUrl)
    })
  }
}

// 创建请求实例的工厂函数
export const createRequest = (config: CreateInstanceConfig) => {
  return new Request(config)
}

// 导出Request类，供直接使用
export { Request }
