import { ref } from 'vue'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

export interface WorkWechatActivationState {
    activated: boolean
    corpName: string
    corpId: string
    adminPhone: string
    staffScale: string
    activatedAt: string
    seatsTotal: number
    seatsUsed: number
    expireAt: string
}

const STORAGE_KEY = 'dtt_work_wechat_activation_v1'

const DEFAULT_STATE: WorkWechatActivationState = {
    activated: false,
    corpName: '',
    corpId: '',
    adminPhone: '',
    staffScale: '10-50人',
    activatedAt: '',
    seatsTotal: 20,
    seatsUsed: 6,
    expireAt: '2027-12-31'
}

export const workWechatState = ref<WorkWechatActivationState>(
    loadMockData<WorkWechatActivationState>(STORAGE_KEY, DEFAULT_STATE)
)

export function activateWorkWechat(payload: {
    corpName: string
    corpId: string
    adminPhone: string
    staffScale: string
}) {
    const now = new Date()
    const pad = (n: number) => String(n).padStart(2, '0')
    const ts = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`
    workWechatState.value = {
        ...workWechatState.value,
        activated: true,
        corpName: payload.corpName.trim(),
        corpId: payload.corpId.trim(),
        adminPhone: payload.adminPhone.trim(),
        staffScale: payload.staffScale || '10-50人',
        activatedAt: ts
    }
    saveMockData(STORAGE_KEY, workWechatState.value)
}

export function deactivateWorkWechat() {
    workWechatState.value = {
        ...workWechatState.value,
        activated: false
    }
    saveMockData(STORAGE_KEY, workWechatState.value)
}
