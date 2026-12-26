import { reactive } from 'vue'
import { fetchCurrentUser, getStoredUser } from '@/api/dtt/request'

export interface SupplierAccountState {
  nickName: string
  kttNickName: string
  supplierAuthId: string
  certifiedType: number
  certifiedStatus: number
  idCardName: string
  idCardNo: string
  phoneNumber: string
  wechatNumber: string
  hasBrandQualification: boolean
  hasBusinessLicense: boolean
  role: string
  loaded: boolean
  loadError: string
}

function emptyAccount(): SupplierAccountState {
  return {
    nickName: '',
    kttNickName: '',
    supplierAuthId: '',
    certifiedType: 0,
    certifiedStatus: 0,
    idCardName: '',
    idCardNo: '',
    phoneNumber: '',
    wechatNumber: '',
    hasBrandQualification: false,
    hasBusinessLicense: false,
    role: '',
    loaded: false,
    loadError: '',
  }
}

const accountState = reactive<SupplierAccountState>(emptyAccount())

function asUser(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : null
}

function pickShopName(user: Record<string, unknown> | null): string {
  if (!user) return ''
  return String(user.shopName || user.shop_name || user.nickname || '').trim()
}

export function isSupplierRole(role: unknown): boolean {
  return String(role || '').trim().toLowerCase() === 'supplier'
}

export function defaultHomePathForStoredUser(): string {
  const user = asUser(getStoredUser())
  return isSupplierRole(user?.role) ? '/supplier/home' : '/groups'
}

export function applySupplierUser(user: Record<string, unknown> | null | undefined) {
  const src = asUser(user)
  const nick = pickShopName(src)
  accountState.nickName = nick
  accountState.kttNickName = nick
  accountState.supplierAuthId = src?.id != null && String(src.id) !== '' ? String(src.id) : ''
  accountState.phoneNumber = String(src?.phone || '').trim()
  accountState.wechatNumber = String(src?.phone || '').trim()
  accountState.idCardName = String(src?.realName || src?.real_name || '').trim()
  accountState.idCardNo = ''
  accountState.role = String(src?.role || '')
}

export function useSupplierAccount() {
  return accountState
}

export function supplierAccountInitial(): string {
  const name = accountState.nickName.trim()
  return name ? name.slice(0, 1) : ''
}

let inflight: Promise<SupplierAccountState> | null = null

export async function loadSupplierAccount(force = false): Promise<SupplierAccountState> {
  if (!force && accountState.loaded && !accountState.loadError) return accountState
  if (inflight) return inflight
  inflight = (async () => {
    applySupplierUser(asUser(getStoredUser()))
    try {
      const user = await fetchCurrentUser()
      applySupplierUser(asUser(user))
      accountState.loaded = true
      accountState.loadError = ''
    } catch (err: any) {
      accountState.loadError = err?.message || '加载当前供货商信息失败'
      accountState.loaded = Boolean(accountState.nickName || accountState.supplierAuthId)
    } finally {
      inflight = null
    }
    return accountState
  })()
  return inflight
}
