export interface PlatformActor {
    adminId: number
    userId: number
    username: string
    nickname: string
    phone: string
    roleCode: string
    roleName: string
    permissions: string[]
}

export interface PlatformDemoAccount {
    roleName: string
    username: string
    phone: string
    password: string
}

export const PLATFORM_TOKEN_KEY = 'dtt_platform_token'
export const PLATFORM_ACTOR_KEY = 'dtt_platform_actor'
export const PLATFORM_DEMO_PASSWORD = 'admin123'

export const PLATFORM_DEMO_ACCOUNTS: PlatformDemoAccount[] = [
    { roleName: '超级管理员', username: 'platform_admin', phone: '13700009001', password: PLATFORM_DEMO_PASSWORD },
    { roleName: '平台运营', username: 'platform_ops', phone: '13700009002', password: PLATFORM_DEMO_PASSWORD },
    { roleName: '商品审核员', username: 'platform_auditor', phone: '13700009003', password: PLATFORM_DEMO_PASSWORD },
    { roleName: '财务结算员', username: 'platform_finance', phone: '13700009004', password: PLATFORM_DEMO_PASSWORD },
    { roleName: '客服/履约专员', username: 'platform_cs', phone: '13700009005', password: PLATFORM_DEMO_PASSWORD },
    { roleName: '出纳员', username: 'platform_cashier', phone: '13700009006', password: PLATFORM_DEMO_PASSWORD },
]

type AuthFailureHandler = (redirectPath: string) => void

let authFailureHandler: AuthFailureHandler | null = null

export function setPlatformAuthFailureHandler(handler: AuthFailureHandler | null) {
    authFailureHandler = handler
}

export function getPlatformToken(): string {
    try {
        return localStorage.getItem(PLATFORM_TOKEN_KEY) || ''
    } catch {
        return ''
    }
}

export function setPlatformToken(token: string) {
    try {
        if (token) localStorage.setItem(PLATFORM_TOKEN_KEY, token)
        else localStorage.removeItem(PLATFORM_TOKEN_KEY)
    } catch {
        // ignore quota / private mode
    }
}

export function getPlatformActor(): PlatformActor | null {
    try {
        const raw = localStorage.getItem(PLATFORM_ACTOR_KEY)
        return raw ? (JSON.parse(raw) as PlatformActor) : null
    } catch {
        return null
    }
}

export function setPlatformActor(actor: PlatformActor | null) {
    try {
        if (actor) localStorage.setItem(PLATFORM_ACTOR_KEY, JSON.stringify(actor))
        else localStorage.removeItem(PLATFORM_ACTOR_KEY)
    } catch {
        // ignore
    }
}

export function clearPlatformAuth() {
    setPlatformToken('')
    setPlatformActor(null)
}

export function currentPlatformPath(): string {
    if (typeof location === 'undefined') return '/platform/dashboard'
    return `${location.pathname}${location.search}` || '/platform/dashboard'
}

export function redirectToPlatformLogin(redirectPath = currentPlatformPath()) {
    clearPlatformAuth()
    const safeRedirect = redirectPath.startsWith('/platform') && !redirectPath.startsWith('/platform/login')
        ? redirectPath
        : '/platform/dashboard'
    if (authFailureHandler) {
        authFailureHandler(safeRedirect)
        return
    }
    if (typeof location !== 'undefined' && !location.pathname.startsWith('/platform/login')) {
        location.assign(`/platform/login?redirect=${encodeURIComponent(safeRedirect)}`)
    }
}

export function isPlatformPhone(value: string): boolean {
    return /^1\d{10}$/.test(value.trim())
}

export function findDemoAccount(account: string): PlatformDemoAccount | undefined {
    const value = account.trim()
    return PLATFORM_DEMO_ACCOUNTS.find((item) => item.username === value || item.phone === value)
}

function asRecord(value: unknown): Record<string, unknown> {
    return value && typeof value === 'object' ? (value as Record<string, unknown>) : {}
}

function asString(value: unknown, fallback = ''): string {
    if (value === null || value === undefined) return fallback
    return String(value)
}

function asNumber(value: unknown, fallback = 0): number {
    const n = Number(value)
    return Number.isFinite(n) ? n : fallback
}

export function normalizePlatformActor(raw: unknown): PlatformActor {
    const rec = asRecord(raw)
    const nested = asRecord(rec.actor || rec.admin || rec.user || rec)
    const permissionsRaw = nested.permissions ?? nested.permissions_json
    let permissions: string[] = []
    if (Array.isArray(permissionsRaw)) permissions = permissionsRaw.map((item) => asString(item)).filter(Boolean)
    return {
        adminId: asNumber(nested.adminId ?? nested.admin_id),
        userId: asNumber(nested.userId ?? nested.user_id),
        username: asString(nested.username),
        nickname: asString(nested.nickname ?? nested.roleName ?? nested.role_name ?? nested.username),
        phone: asString(nested.phone),
        roleCode: asString(nested.roleCode ?? nested.role_code),
        roleName: asString(nested.roleName ?? nested.role_name ?? nested.roleCode ?? nested.role_code),
        permissions,
    }
}

export function extractPlatformLoginPayload(payload: unknown): { token: string; actor: PlatformActor } {
    const rec = asRecord(payload)
    const data = asRecord(rec.data)
    const result = asRecord(rec.result)
    const source = Object.keys(data).length ? data : Object.keys(result).length ? result : rec
    const token = asString(source.token ?? rec.token)
    const actor = normalizePlatformActor(source.actor ?? source.admin ?? source)
    return { token, actor }
}
