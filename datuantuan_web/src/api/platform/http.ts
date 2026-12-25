import { apiRequest, ensureAuth, manualDevLogin } from '@/api/dtt/request'

export interface PageResult<T> {
    page: number
    pageSize: number
    total: number
    list: T[]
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
    return { page, pageSize, total, list }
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

export function errorMessage(error: unknown, fallback = '接口请求失败'): string {
    const rec = asRecord(error)
    const nested = asRecord(rec.response)
    const data = asRecord(nested.data)
    const backendMsg = str(data.error_msg)
    if (backendMsg) return backendMsg
    const status = Number(nested.status || rec.status || 0)
    if (status === 404) return `${fallback}（接口不存在或尚未接通）`
    if (status === 403) return `${fallback}（无权限）`
    if (status === 401) return `${fallback}（未登录）`
    if (error instanceof Error && error.message && !/^Request failed with status code/.test(error.message) && error.message !== 'Network Error') {
        return error.message
    }
    if (error instanceof Error && error.message === 'Network Error') {
        return `${fallback}（网络未连通）`
    }
    return fallback
}

export async function platformRequest<T = unknown>(config: {
    url: string
    method?: string
    params?: Record<string, unknown>
    data?: unknown
}): Promise<T> {
    await ensureAuth()
    return apiRequest<T>({
        url: config.url,
        method: config.method || 'GET',
        params: config.params,
        data: config.data,
    })
}

export async function loginPlatformAdmin(phone = '13800138000') {
    return manualDevLogin(phone, 'admin')
}

export function cleanParams(params: Record<string, unknown>): Record<string, unknown> {
    const next: Record<string, unknown> = {}
    Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null || value === '') return
        next[key] = value
    })
    return next
}
