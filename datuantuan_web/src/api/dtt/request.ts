import axios, { type AxiosRequestConfig, type InternalAxiosRequestConfig } from 'axios'

export interface DttApiResponse<T = any> {
  code: number
  msg: string
  data: T
}

export interface BackendEnvelope<T = unknown> {
  success: boolean
  error_code: number
  error_msg: string
  result: T
}

const TOKEN_KEY = 'dtt_token'
const USER_KEY = 'dtt_user'
const DEV_LOGIN_BLOCKED_KEY = 'dtt_dev_login_blocked'

export const USE_MOCK = import.meta.env.VITE_DTT_USE_MOCK === 'true'

function resolveApiOrigin(): string {
  const override = String(import.meta.env.VITE_API_BASE || '').trim()
  if (override) return override.replace(/\/$/, '')
  return ''
}

export function getStoredToken(): string {
  try {
    return localStorage.getItem(TOKEN_KEY) || ''
  } catch {
    return ''
  }
}

export function setStoredToken(token: string): void {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {
    // ignore quota / private mode
  }
}

export function getStoredUser<T = Record<string, unknown>>(): T | null {
  try {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

export function setStoredUser(user: unknown): void {
  try {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user))
    else localStorage.removeItem(USER_KEY)
  } catch {
    // ignore
  }
}

export function clearAuthStorage(): void {
  setStoredToken('')
  setStoredUser(null)
}

export function isPlatformAppPath(pathname = typeof location === 'undefined' ? '' : location.pathname): boolean {
  return pathname === '/platform' || pathname.startsWith('/platform/')
}

function allowSilentDevLogin(): boolean {
  if (!import.meta.env.DEV) return false
  if (isPlatformAppPath()) return false
  if (isDevLoginBlocked()) return false
  const flag = String(import.meta.env.VITE_ALLOW_DEV_LOGIN || '').trim().toLowerCase()
  if (flag === 'false' || flag === '0') return false
  if (flag === 'true' || flag === '1') return true
  return true
}

type DttAuthFailureHandler = (redirectPath: string) => void

let dttAuthFailureHandler: DttAuthFailureHandler | null = null

export function setDttAuthFailureHandler(handler: DttAuthFailureHandler | null) {
  dttAuthFailureHandler = handler
}

export function currentDttPath(): string {
  if (typeof location === 'undefined') return '/groups'
  return `${location.pathname}${location.search}` || '/groups'
}

export function redirectToDttLogin(redirectPath = currentDttPath()) {
  clearAuthStorage()
  const safeRedirect =
    redirectPath.startsWith('/') && !redirectPath.startsWith('/login') && !redirectPath.startsWith('/platform')
      ? redirectPath
      : '/groups'
  if (dttAuthFailureHandler) {
    dttAuthFailureHandler(safeRedirect)
    return
  }
  if (typeof location !== 'undefined' && location.pathname !== '/login') {
    location.assign(`/login?redirect=${encodeURIComponent(safeRedirect)}`)
  }
}

function isDevLoginBlocked(): boolean {
  try {
    return sessionStorage.getItem(DEV_LOGIN_BLOCKED_KEY) === '1'
  } catch {
    return false
  }
}

function markDevLoginBlocked(): void {
  try {
    sessionStorage.setItem(DEV_LOGIN_BLOCKED_KEY, '1')
  } catch {
    // ignore quota / private mode
  }
}

function clearDevLoginBlocked(): void {
  try {
    sessionStorage.removeItem(DEV_LOGIN_BLOCKED_KEY)
  } catch {
    // ignore
  }
}

const service = axios.create({
  baseURL: resolveApiOrigin(),
  timeout: 15000,
})

let loginPromise: Promise<string> | null = null

function applyAuthHeaders(config: InternalAxiosRequestConfig, token: string) {
  config.headers = config.headers || {}
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
    config.headers['ktt-token'] = token
  }
}

service.interceptors.request.use((config) => {
  applyAuthHeaders(config, getStoredToken())
  if (typeof FormData !== 'undefined' && config.data instanceof FormData) {
    if (config.headers) {
      delete (config.headers as Record<string, unknown>)['Content-Type']
      delete (config.headers as Record<string, unknown>)['content-type']
    }
  }
  return config
})

const DTT_ERROR_MESSAGES: Record<number, string> = {
  40105: '登录已失效或免密登录已关闭，请重新登录',
  40341: '当前团长状态不允许该操作（休市、风控冻结或已停用）',
  40342: '账户存在待追回欠款，提现已被拦截',
  40343: '审打分离：不可由初审人本人确认打款',
  40344: '当前账号无权执行该操作',
  40921: '团员可用积分不足，扣减失败，请核对余额后重试',
  40962: '订单或资金状态已变更，请刷新后重试',
  40963: '当前为模拟支付模式，无法同步微信账单',
  40964: '对账数据冲突，请检查后重试',
  40971: '存在待发货的兑换订单，请先下架或处理完毕后再删除',
  40973: '仅待发货状态的订单可执行发货',
  40974: '仅待发货或已发货状态的订单可核销',
  40975: '当前订单状态不可取消',
  42901: '操作过于频繁，请稍后再试',
}

function friendlyDttError(errorCode: number, fallback: string): string {
  return DTT_ERROR_MESSAGES[errorCode] || fallback
}

function unwrapEnvelope<T>(payload: unknown): T {
  if (payload && typeof payload === 'object' && 'success' in (payload as BackendEnvelope)) {
    const env = payload as BackendEnvelope<T>
    if (!env.success) {
      const err = new Error(friendlyDttError(env.error_code, env.error_msg || '请求失败')) as Error & { error_code?: number }
      err.error_code = env.error_code
      throw err
    }
    return env.result
  }
  return payload as T
}

export async function rawApiRequest<T = any>(config: AxiosRequestConfig): Promise<T> {
  const response = await service.request(config)
  return unwrapEnvelope<T>(response.data)
}

async function postDevLogin(phone = '13800138000', role = 'captain'): Promise<{ token: string; user: Record<string, unknown> }> {
  if (isPlatformAppPath()) {
    throw new Error('平台路由禁止调用团长开发登录')
  }
  const response = await axios.post(
    `${resolveApiOrigin()}/api/auth/dev-login`,
    { phone, role },
    { timeout: 15000, headers: { 'Content-Type': 'application/json' } },
  )
  const result = unwrapEnvelope<{ token: string; user: Record<string, unknown> }>(response.data)
  if (!result?.token) throw new Error('开发登录未返回 token')
  setStoredToken(result.token)
  setStoredUser(result.user || null)
  clearDevLoginBlocked()
  return result
}

export async function silentDevLogin(phone = '13800138000', role = 'captain'): Promise<string> {
  if (isPlatformAppPath() || !allowSilentDevLogin()) {
    return getStoredToken()
  }
  if (!loginPromise) {
    loginPromise = postDevLogin(phone, role)
      .then((r) => r.token)
      .catch(() => {
        markDevLoginBlocked()
        return getStoredToken()
      })
      .finally(() => {
        loginPromise = null
      })
  }
  return loginPromise
}

export async function manualDevLogin(phone = '13800138000', role = 'captain') {
  if (isPlatformAppPath()) {
    throw new Error('平台路由禁止调用团长开发登录')
  }
  return postDevLogin(phone, role)
}

export async function ensureAuth(): Promise<string> {
  if (isPlatformAppPath()) return ''
  const existing = getStoredToken()
  if (existing) return existing
  if (!allowSilentDevLogin()) return ''
  try {
    return await silentDevLogin()
  } catch {
    markDevLoginBlocked()
    return ''
  }
}

export async function fetchCurrentUser() {
  await ensureAuth()
  return apiRequest<Record<string, unknown>>({ url: '/api/auth/me', method: 'GET' })
}

export async function loginWithWxCode(code: string) {
  const wxCode = String(code || '').trim()
  if (!wxCode) throw new Error('请输入微信登录 code')
  const response = await axios.post(
    `${resolveApiOrigin()}/api/auth/wx-login`,
    { code: wxCode },
    { timeout: 15000, headers: { 'Content-Type': 'application/json' } },
  )
  const result = unwrapEnvelope<{ token: string; user: Record<string, unknown> }>(response.data)
  if (!result?.token) throw new Error('微信登录未返回 token')
  setStoredToken(result.token)
  setStoredUser(result.user || null)
  clearDevLoginBlocked()
  return result
}

export async function loginWithAccessToken(token: string) {
  const accessToken = String(token || '').trim()
  if (!accessToken) throw new Error('请输入 Access Token')
  setStoredToken(accessToken)
  try {
    const response = await axios.get(`${resolveApiOrigin()}/api/auth/me`, {
      timeout: 15000,
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'ktt-token': accessToken,
      },
    })
    const user = unwrapEnvelope<Record<string, unknown>>(response.data)
    setStoredUser(user || null)
    clearDevLoginBlocked()
    return { token: accessToken, user }
  } catch (error) {
    clearAuthStorage()
    throw error
  }
}

function isUnauthorized(error: any): boolean {
  const status = error?.response?.status
  const code = Number(error?.response?.data?.error_code || 0)
  if (status === 403 || status === 409 || status === 429) return false
  if (code >= 40300 && code < 40400) return false
  if (code >= 40900 && code < 41000) return false
  if (code >= 42900 && code < 43000) return false
  return status === 401 || code === 40101 || code === 40102 || code === 40105
}

export async function apiRequest<T = any>(config: AxiosRequestConfig, retried = false): Promise<T> {
  const url = String(config.url || '')
  const isAuthEndpoint = url.includes('/api/auth/dev-login') || url.includes('/api/auth/wx-login')
  if (!isAuthEndpoint && !isPlatformAppPath()) {
    try {
      await ensureAuth()
    } catch {
      // 开发登录失败时静默继续，避免路由切换反复打 403/429
    }
  }

  try {
    const method = String(config.method || 'GET').toUpperCase()
    const nextConfig = { ...config }
    if ((method === 'POST' || method === 'PUT' || method === 'PATCH') && nextConfig.data === undefined) {
      nextConfig.data = {}
    }
    return await rawApiRequest<T>(nextConfig)
  } catch (error: any) {
    if (!retried && !isAuthEndpoint && !isPlatformAppPath() && isUnauthorized(error)) {
      redirectToDttLogin()
      const wrapped = new Error('登录已失效，请重新登录') as Error & { error_code?: number; status?: number }
      wrapped.error_code = Number(error?.response?.data?.error_code || 40101)
      wrapped.status = 401
      throw wrapped
    }
    const backendMsg = error?.response?.data?.error_msg
    const errorCode = Number(error?.response?.data?.error_code || error?.error_code || 0)
    if (backendMsg || errorCode) {
      const wrapped = new Error(friendlyDttError(errorCode, backendMsg || '请求失败')) as Error & { error_code?: number; status?: number }
      wrapped.error_code = errorCode || error.response?.data?.error_code
      wrapped.status = error.response?.status
      throw wrapped
    }
    throw error
  }
}

export async function logoutCaptainSession(): Promise<void> {
  const token = getStoredToken()
  try {
    if (token) {
      await axios.post(
        `${resolveApiOrigin()}/api/auth/logout`,
        {},
        {
          timeout: 8000,
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
            'ktt-token': token,
          },
        },
      )
    }
  } catch {
    // 团长端登出接口失败时仍清理本地登录态
  } finally {
    clearAuthStorage()
  }
}

/**
 * 兼容旧调用：默认走真实 /api/*；仅当显式开启 mock 或真实请求失败且提供 mockFn 时回退。
 */
export async function dttRequest<T>(
  config: AxiosRequestConfig,
  mockFn?: () => T | Promise<T>,
): Promise<DttApiResponse<T>> {
  if (USE_MOCK && mockFn) {
    const data = await mockFn()
    return { code: 0, msg: 'ok', data }
  }
  try {
    const url = String(config.url || '')
    const normalized = url.startsWith('/api/') || url.startsWith('http') ? url : `/api${url.startsWith('/') ? url : `/${url}`}`
    const data = await apiRequest<T>({ ...config, url: normalized })
    return { code: 0, msg: 'ok', data }
  } catch (error) {
    if (mockFn) {
      const data = await mockFn()
      return { code: 0, msg: 'ok', data }
    }
    throw error
  }
}

export default service
