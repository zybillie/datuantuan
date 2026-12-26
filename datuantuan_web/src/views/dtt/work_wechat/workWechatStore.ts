import { ref } from 'vue'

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

const DEFAULT_STATE: WorkWechatActivationState = {
    activated: false,
    corpName: '',
    corpId: '',
    adminPhone: '',
    staffScale: '',
    activatedAt: '',
    seatsTotal: 0,
    seatsUsed: 0,
    expireAt: ''
}

export const workWechatState = ref<WorkWechatActivationState>({ ...DEFAULT_STATE })

export function activateWorkWechat(_payload: {
    corpName: string
    corpId: string
    adminPhone: string
    staffScale: string
}) {
    // 开通结果必须来自真实接口，前端不再写入本地 mock
}

export function deactivateWorkWechat() {
    workWechatState.value = { ...DEFAULT_STATE }
}
