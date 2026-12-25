import { ref, type Ref } from 'vue'
import { errorMessage } from '@/api/platform/http'

export function usePlatformQuery<T>(loader: () => Promise<T>, emptyValue: T) {
    const loading = ref(false)
    const error = ref('')
    const data = ref(emptyValue) as Ref<T>
    const loaded = ref(false)

    async function reload() {
        loading.value = true
        error.value = ''
        try {
            data.value = await loader()
            loaded.value = true
        } catch (err) {
            error.value = errorMessage(err, '平台接口未连通或请求失败')
            data.value = emptyValue
            loaded.value = true
        } finally {
            loading.value = false
        }
    }

    return { loading, error, data, loaded, reload }
}
