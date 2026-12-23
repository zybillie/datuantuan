<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="setting-section-title">二维码设置</div>

            <div class="code-grid">
                <div v-for="item in codes" :key="item.key" class="code-card">
                    <div class="code-title">{{ item.title }}</div>
                    <div class="code-desc">{{ item.desc }}</div>
                    <div class="code-qr-box">
                        <div class="code-qr-inner">{{ item.title }}</div>
                    </div>
                    <div class="code-actions">
                        <el-button link type="primary" @click="openPreview(item)">预览</el-button>
                        <el-button link type="primary" @click="ElMessage.success('已保存：' + item.title)">保存</el-button>
                    </div>
                </div>
            </div>
        </div>

        <el-dialog v-model="previewVisible" :title="previewItem?.title || '预览'" width="360px">
            <div class="preview-body">
                <div class="preview-qr">{{ previewItem?.title }}</div>
                <div class="preview-desc">{{ previewItem?.desc }}</div>
            </div>
            <template #footer>
                <el-button @click="previewVisible = false">关闭</el-button>
                <el-button type="primary" @click="ElMessage.success('已保存：' + (previewItem?.title || ''))">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

interface CodeItem {
    key: string
    title: string
    desc: string
}

const codes: CodeItem[] = [
    { key: 'home', title: '主页小程序', desc: '用户扫码可进入主页' },
    { key: 'poster', title: '专属订阅海报', desc: '用户扫码订阅团长' },
    { key: 'verify', title: '活动核销码', desc: '用户扫码完成核销' },
    { key: 'logistics', title: '物流查询码', desc: '用户扫码查看物流' }
]

const previewVisible = ref(false)
const previewItem = ref<CodeItem | null>(null)

function openPreview(item: CodeItem) {
    previewItem.value = item
    previewVisible.value = true
}
</script>

<style scoped lang="scss">
.setting-section-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2329;
    margin-bottom: 18px;
}
.code-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
}
.code-card {
    border: 1px solid #ebeef5;
    border-radius: 6px;
    padding: 18px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}
.code-title {
    font-size: 14px;
    font-weight: 600;
    color: #1f2329;
}
.code-desc {
    font-size: 12px;
    color: #909399;
    margin: 6px 0 14px;
}
.code-qr-box {
    width: 128px;
    height: 128px;
    border: 1px solid #ebeef5;
    border-radius: 6px;
    background: #fafafa;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 14px;
}
.code-qr-inner {
    width: 96px;
    height: 96px;
    border: 2px solid #303133;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: #303133;
}
.code-actions {
    display: flex;
    gap: 18px;
}
.preview-body {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 12px 0;
}
.preview-qr {
    width: 180px;
    height: 180px;
    border: 2px solid #303133;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    margin-bottom: 12px;
}
.preview-desc {
    font-size: 13px;
    color: #606266;
}
</style>
