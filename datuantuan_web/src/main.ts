import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import pinia from './stores'
import '@/styles/dtt.scss'
import '@/styles/platform.scss'
import { ensureAuth, isPlatformAppPath } from '@/api/dtt/request'

const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
app.use(pinia)
app.use(router)
app.use(ElementPlus)

const boot = isPlatformAppPath()
    ? Promise.resolve('')
    : ensureAuth().catch(() => '')

boot.finally(() => {
    app.mount('#app')
})