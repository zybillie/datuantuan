import axios, { type AxiosRequestConfig } from 'axios'

export interface DttApiResponse<T = any> {
    code: number
    msg: string
    data: T
}

export const USE_MOCK = import.meta.env.VITE_DTT_USE_MOCK !== 'false'

const service = axios.create({
    baseURL: import.meta.env.VITE_DTT_API_BASE || '/api',
    timeout: 15000
})

service.interceptors.request.use(config => {
    const token = localStorage.getItem('dtt_token') || ''
    if (token) {
        config.headers = config.headers || {}
        config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
})

service.interceptors.response.use(
    response => response.data,
    error => Promise.reject(error)
)

/**
 * 统一请求封装：后端联调未开启时自动回退到 mockFn，开启后端后直接走真实 API
 */
export async function dttRequest<T>(
    config: AxiosRequestConfig,
    mockFn?: () => T | Promise<T>
): Promise<DttApiResponse<T>> {
    if (USE_MOCK && mockFn) {
        const data = await mockFn()
        return { code: 0, msg: 'ok', data }
    }
    return service(config) as Promise<DttApiResponse<T>>
}

export default service