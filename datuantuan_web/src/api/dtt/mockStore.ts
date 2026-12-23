/**
 * 基于 localStorage 的轻量化本地持久化 Mock 存储，便于前端各模块独立联调与刷新保留状态
 */
const PREFIX = 'dtt_mock_v1_'

export function loadMockData<T>(key: string, defaultValue: T): T {
    try {
        const raw = localStorage.getItem(PREFIX + key)
        if (!raw) {
            saveMockData(key, defaultValue)
            return structuredClone(defaultValue)
        }
        return JSON.parse(raw) as T
    } catch {
        return structuredClone(defaultValue)
    }
}

export function saveMockData<T>(key: string, value: T): void {
    try {
        localStorage.setItem(PREFIX + key, JSON.stringify(value))
    } catch {
        // ignore quota errors
    }
}

export function resetMockData(key: string): void {
    localStorage.removeItem(PREFIX + key)
}