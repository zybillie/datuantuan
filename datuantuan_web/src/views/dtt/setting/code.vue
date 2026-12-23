<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <h3 class="page-title">二维码设置</h3>
            <div class="code-grid">
                <div v-for="item in qrItems" :key="item.key" class="code-card">
                    <div class="qr-box">
                        <svg viewBox="0 0 100 100" class="qr-svg" aria-label="qr">
                            <rect width="100" height="100" fill="#fff" />
                            <rect x="8" y="8" width="24" height="24" fill="none" stroke="#1f2329" stroke-width="5" />
                            <rect x="15" y="15" width="10" height="10" fill="#1f2329" />
                            <rect x="68" y="8" width="24" height="24" fill="none" stroke="#1f2329" stroke-width="5" />
                            <rect x="75" y="15" width="10" height="10" fill="#1f2329" />
                            <rect x="8" y="68" width="24" height="24" fill="none" stroke="#1f2329" stroke-width="5" />
                            <rect x="15" y="75" width="10" height="10" fill="#1f2329" />
                            <rect x="42" y="14" width="6" height="6" :fill="item.color" />
                            <rect x="52" y="24" width="8" height="8" fill="#1f2329" />
                            <rect x="40" y="40" width="20" height="20" :fill="item.color" rx="3" />
                            <rect x="12" y="44" width="10" height="10" fill="#1f2329" />
                            <rect x="70" y="46" width="14" height="8" fill="#1f2329" />
                            <rect x="44" y="72" width="12" height="12" fill="#1f2329" />
                            <rect x="68" y="70" width="18" height="18" :fill="item.color" opacity="0.85" />
                        </svg>
                    </div>
                    <div class="code-title">{{ item.title }}</div>
                    <div class="code-desc">{{ item.desc }}</div>
                    <div class="code-actions">
                        <el-button size="small" @click="openPreview(item)">预览</el-button>
                        <el-button size="small" type="primary" plain @click="downloadQr(item)">保存</el-button>
                    </div>
                </div>
            </div>
        </div>

        <el-dialog v-model="previewVisible" :title="currentItem?.title || '二维码预览'" width="360px">
            <div v-if="currentItem" class="preview-body">
                <div class="preview-poster" :style="{ borderColor: currentItem.color }">
                    <div class="poster-brand">大团团 · 鲜果邻里严选</div>
                    <div class="poster-title">{{ currentItem.title }}</div>
                    <svg viewBox="0 0 100 100" class="qr-svg large">
                        <rect width="100" height="100" fill="#fff" />
                        <rect x="8" y="8" width="24" height="24" fill="none" stroke="#1f2329" stroke-width="5" />
                        <rect x="15" y="15" width="10" height="10" fill="#1f2329" />
                        <rect x="68" y="8" width="24" height="24" fill="none" stroke="#1f2329" stroke-width="5" />
                        <rect x="75" y="15" width="10" height="10" fill="#1f2329" />
                        <rect x="8" y="68" width="24" height="24" fill="none" stroke="#1f2329" stroke-width="5" />
                        <rect x="15" y="75" width="10" height="10" fill="#1f2329" />
                        <rect x="40" y="40" width="20" height="20" :fill="currentItem.color" rx="3" />
                        <rect x="44" y="72" width="12" height="12" fill="#1f2329" />
                        <rect x="68" y="70" width="18" height="18" :fill="currentItem.color" opacity="0.85" />
                    </svg>
                    <div class="poster-desc">{{ currentItem.desc }}</div>
                </div>
            </div>
            <template #footer>
                <el-button @click="previewVisible = false">关闭</el-button>
                <el-button type="primary" @click="currentItem && downloadQr(currentItem)">保存图片</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

interface QrCard {
    key: string
    title: string
    desc: string
    color: string
}

const qrItems: QrCard[] = [
    { key: 'home_miniprogram', title: '主页小程序', desc: '用户扫码可进入主页', color: '#e02e24' },
    { key: 'subscribe_poster', title: '专属订阅海报', desc: '用户扫码订阅团长', color: '#fa8c16' },
    { key: 'verify_code', title: '活动核销码', desc: '用户扫码完成核销', color: '#27ae60' },
    { key: 'logistics_code', title: '物流查询码', desc: '用户扫码查看物流', color: '#2f54eb' }
]

const previewVisible = ref(false)
const currentItem = ref<QrCard | null>(null)

function openPreview(item: QrCard) {
    currentItem.value = item
    previewVisible.value = true
}

function downloadQr(item: QrCard) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="380" viewBox="0 0 320 380"><rect width="320" height="380" fill="#ffffff"/><text x="160" y="36" font-size="18" font-family="sans-serif" text-anchor="middle" fill="#1f2329">${item.title}</text><rect x="60" y="56" width="200" height="200" fill="#f7f8fa" stroke="${item.color}" stroke-width="4"/><rect x="130" y="126" width="60" height="60" fill="${item.color}" rx="8"/><text x="160" y="300" font-size="14" font-family="sans-serif" text-anchor="middle" fill="#606266">${item.desc}</text></svg>`
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${item.title}.svg`
    a.click()
    URL.revokeObjectURL(url)
    ElMessage.success(`已保存「${item.title}」二维码`)
}
</script>

<style scoped lang="scss">
.page-title {
    margin: 0 0 16px;
    font-size: 16px;
    font-weight: 600;
}
.code-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 16px;
}
.code-card {
    border: 1px solid #ebeef5;
    border-radius: 8px;
    padding: 20px 16px;
    text-align: center;
    background: #fff;
}
.qr-box {
    display: flex;
    justify-content: center;
    margin-bottom: 12px;
}
.qr-svg {
    width: 112px;
    height: 112px;
    border: 1px solid #f0f2f5;
    border-radius: 6px;
    &.large {
        width: 168px;
        height: 168px;
        margin: 14px auto;
        display: block;
    }
}
.code-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2329;
}
.code-desc {
    font-size: 13px;
    color: #909399;
    margin: 6px 0 14px;
}
.code-actions {
    display: flex;
    justify-content: center;
    gap: 8px;
}
.preview-poster {
    border: 2px solid #e02e24;
    border-radius: 10px;
    padding: 18px;
    text-align: center;
}
.poster-brand {
    font-size: 12px;
    color: #909399;
}
.poster-title {
    font-size: 16px;
    font-weight: 600;
    margin-top: 4px;
}
.poster-desc {
    font-size: 13px;
    color: #606266;
}
</style>