import axios, { type AxiosRequestConfig } from 'axios'
import {
    clearPlatformAuth,
    extractPlatformLoginPayload,
    findDemoAccount,
    getPlatformActor,
    getPlatformToken,
    isPlatformPhone,
    normalizePlatformActor,
    redirectToPlatformLogin,
    setPlatformActor,
    setPlatformToken,
    type PlatformActor,
} from './auth'
import { PLATFORM_ERROR_MESSAGES } from './labels'

export interface PageResult<T> {
    page: number
    pageSize: number
    total: number
    list: T[]
    mode?: string
}

export interface PlatformApiError extends Error {
    error_code?: number
    status?: number
}

export function asRecord(value: unknown): Record<string, unknown> {
    return value && typeof value === 'object' ? (value as Record<string, unknown>) : {}
}

export function asList(value: unknown): unknown[] {
    if (Array.isArray(value)) return value
    const rec = asRecord(value)
    if (Array.isArray(rec.list)) return rec.list
    if (Array.isArray(rec.items)) return rec.items
    if (Array.isArray(rec.rows)) return rec.rows
    return []
}

export function pickPage<T>(value: unknown, mapper: (row: Record<string, unknown>) => T): PageResult<T> {
    const rec = asRecord(value)
    const list = asList(value).map((item) => mapper(asRecord(item)))
    const page = Number(rec.page || rec.page_no || 1) || 1
    const pageSize = Number(rec.pageSize || rec.page_size || list.length || 20) || 20
    const total = Number(rec.total ?? rec.count ?? list.length) || 0
    const mode = String(rec.mode || rec.pay_mode || rec.payment_mode || '').trim()
    return mode ? { page, pageSize, total, list, mode } : { page, pageSize, total, list }
}

export function str(value: unknown, fallback = ''): string {
    if (value === null || value === undefined) return fallback
    return String(value)
}

export function num(value: unknown, fallback = 0): number {
    const n = Number(value)
    return Number.isFinite(n) ? n : fallback
}

export function bool(value: unknown): boolean {
    return value === true || value === 1 || value === '1' || value === 'true'
}

export function mappedPlatformError(errorCode: number, fallback = ''): string {
    return PLATFORM_ERROR_MESSAGES[errorCode] || fallback
}

export function errorMessage(error: unknown, fallback = '接口请求失败'): string {
    const rec = asRecord(error)
    const nested = asRecord(rec.response)
    const data = asRecord(nested.data)
    const errorCode = Number(data.error_code || rec.error_code || 0)
    const mapped = mappedPlatformError(errorCode)
    const backendMsg = str(data.error_msg || rec.message)
    if (backendMsg && backendMsg !== 'Network Error' && backendMsg !== '请求失败' && !/^Request failed with status code/.test(backendMsg)) {
        return backendMsg
    }
    if (mapped) return mapped
    const status = Number(nested.status || rec.status || 0)
    if (status === 404) return `${fallback}（接口不存在或尚未接通）`
    if (status === 403) return `${fallback}（无权限）`
    if (status === 401) return `${fallback}（未登录）`
    if (status === 409) return `${fallback}（状态冲突）`
    if (status === 429) return `${fallback}（操作过于频繁）`
    if (error instanceof Error && error.message === 'Network Error') {
        return `${fallback}（网络未连通）`
    }
    return fallback
}

function resolveApiOrigin(): string {
    const override = String(import.meta.env.VITE_API_BASE || '').trim()
    if (override) return override.replace(/\/$/, '')
    return ''
}

const platformHttp = axios.create({
    baseURL: resolveApiOrigin(),
    timeout: 15000,
})

function unwrapPlatformPayload<T>(payload: unknown): T {
    const rec = asRecord(payload)
    if ('success' in rec) {
        if (!rec.success) {
            const err = new Error(str(rec.error_msg, '请求失败')) as PlatformApiError
            err.error_code = num(rec.error_code)
            throw err
        }
        if (rec.result !== undefined && rec.result !== null) return rec.result as T
        if (rec.data !== undefined && rec.data !== null) return rec.data as T
    }
    return payload as T
}

function readErrorMeta(error: unknown): { status: number; errorCode: number; message: string } {
    const rec = asRecord(error)
    const nested = asRecord(rec.response)
    const data = asRecord(nested.data)
    return {
        status: num(nested.status || rec.status),
        errorCode: num(data.error_code || rec.error_code),
        message: str(data.error_msg || rec.message),
    }
}

function isLoginEndpoint(url: string): boolean {
    return url.includes('/api/platform/auth/login')
}

function isNonAuthBusinessError(status: number, errorCode: number): boolean {
    if (status === 403 || status === 409 || status === 429) return true
    if (errorCode >= 40300 && errorCode < 40400) return true
    if (errorCode >= 40900 && errorCode < 41000) return true
    if (errorCode >= 42900 && errorCode < 43000) return true
    return false
}

function shouldForcePlatformLogin(error: unknown, url: string): boolean {
    if (isLoginEndpoint(url)) return false
    const { status, errorCode, message } = readErrorMeta(error)
    if (isNonAuthBusinessError(status, errorCode)) return false
    if (status === 401 || errorCode === 40101 || errorCode === 40102 || errorCode === 40103 || errorCode === 40105) return true
    if (status !== 403 && (message.includes('未登录') || message.includes('登录态已失效'))) return true
    if (status === 403 || errorCode === 40301) {
        if (errorCode === 40302) return false
        if (message.includes('缺少权限')) return false
        return errorCode === 40301 || message.includes('非平台') || message.includes('无权访问平台') || !getPlatformToken()
    }
    return false
}

function wrapPlatformError(error: unknown): PlatformApiError {
    const { status, errorCode, message } = readErrorMeta(error)
    const mapped = mappedPlatformError(errorCode)
    const wrapped = new Error(message || mapped || errorMessage(error)) as PlatformApiError
    wrapped.error_code = errorCode || undefined
    wrapped.status = status || undefined
    return wrapped
}

export async function platformRequest<T = unknown>(config: {
    url: string
    method?: string
    params?: Record<string, unknown>
    data?: unknown
    skipAuthRedirect?: boolean
}): Promise<T> {
    const url = String(config.url || '')
    const token = getPlatformToken()
    if (!token && !isLoginEndpoint(url) && !config.skipAuthRedirect) {
        redirectToPlatformLogin()
        throw new Error('未登录平台总后台')
    }

    const requestConfig: AxiosRequestConfig = {
        url,
        method: config.method || 'GET',
        params: config.params,
        data: config.data,
        headers: {},
    }
    if (token && !isLoginEndpoint(url)) {
        requestConfig.headers = {
            Authorization: `Bearer ${token}`,
            'X-Platform-Token': token,
            'ktt-token': token,
        }
    }
    const method = String(requestConfig.method || 'GET').toUpperCase()
    if ((method === 'POST' || method === 'PUT' || method === 'PATCH') && requestConfig.data === undefined) {
        requestConfig.data = {}
    }

    try {
        const response = await platformHttp.request(requestConfig)
        return unwrapPlatformPayload<T>(response.data)
    } catch (error) {
        if (!config.skipAuthRedirect && shouldForcePlatformLogin(error, url)) {
            clearPlatformAuth()
            redirectToPlatformLogin()
        }
        throw wrapPlatformError(error)
    }
}

function buildLoginBody(account: string, password: string): Record<string, string> {
    const value = account.trim()
    const secret = String(password || '').trim()
    if (!secret) {
        throw new Error('平台登录必须提交密码')
    }
    const body: Record<string, string> = {
        account: value,
        username: value,
        password: secret,
    }
    if (isPlatformPhone(value)) {
        body.phone = value
        const demo = findDemoAccount(value)
        if (demo) body.username = demo.username
    } else {
        body.username = value
        const demo = findDemoAccount(value)
        if (demo) body.phone = demo.phone
    }
    return body
}

async function postPlatformLogin(body: Record<string, string>) {
    const response = await platformHttp.post('/api/platform/auth/login', body)
    const raw = response.data
    const unwrapped = unwrapPlatformPayload<unknown>(raw)
    const parsed = extractPlatformLoginPayload(
        asRecord(raw).data || asRecord(raw).result || unwrapped || raw,
    )
    if (!parsed.token) {
        throw new Error('平台登录未返回 token')
    }
    return parsed
}

export async function loginPlatformAdmin(account: string, password: string): Promise<PlatformActor> {
    const secret = String(password || '').trim()
    if (!secret) {
        throw new Error('平台登录必须提交密码')
    }
    const primary = buildLoginBody(account, secret)
    try {
        const parsed = await postPlatformLogin(primary)
        setPlatformToken(parsed.token)
        setPlatformActor(parsed.actor)
        return parsed.actor
    } catch (error) {
        const demo = findDemoAccount(account)
        if (!demo || isPlatformPhone(account)) throw wrapPlatformError(error)
        const parsed = await postPlatformLogin({
            account: demo.phone,
            phone: demo.phone,
            username: demo.username,
            password: secret,
        })
        setPlatformToken(parsed.token)
        setPlatformActor(parsed.actor)
        return parsed.actor
    }
}

export async function fetchPlatformMe(): Promise<PlatformActor> {
    const result = await platformRequest<unknown>({ url: '/api/platform/auth/me' })
    const incoming = normalizePlatformActor(result)
    const prev = getPlatformActor()
    const actor: PlatformActor = {
        adminId: incoming.adminId || prev?.adminId || 0,
        userId: incoming.userId || prev?.userId || 0,
        username: incoming.username || prev?.username || '',
        nickname: incoming.nickname && incoming.nickname !== incoming.roleName
            ? incoming.nickname
            : (prev?.nickname || incoming.nickname || incoming.username),
        phone: incoming.phone || prev?.phone || '',
        roleCode: incoming.roleCode || prev?.roleCode || '',
        roleName: incoming.roleName || prev?.roleName || '',
        permissions: incoming.permissions.length ? incoming.permissions : (prev?.permissions || []),
    }
    setPlatformActor(actor)
    return actor
}

export async function logoutPlatformAdmin(): Promise<void> {
    try {
        if (getPlatformToken()) {
            await platformRequest({
                url: '/api/platform/auth/logout',
                method: 'POST',
                data: {},
                skipAuthRedirect: true,
            })
        }
    } catch {
        // 后端登出接口尚未就绪时仍清理本地平台登录态
    } finally {
        clearPlatformAuth()
    }
}

export function cleanParams(params: Record<string, unknown>): Record<string, unknown> {
    const aliases: Record<string, string> = {
        pageSize: 'page_size',
        activityType: 'activity_type',
        resellMode: 'resell_mode',
        auditStatus: 'audit_status',
        captainId: 'captain_id',
        supplyCaptainId: 'supply_captain_id',
    }
    const next: Record<string, unknown> = {}
    Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null || value === '') return
        next[aliases[key] || key] = value
    })
    return next
}
