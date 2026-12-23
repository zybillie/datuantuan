<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="setting-section-title">团购设置</div>

            <div class="setting-row">
                <span class="row-label">团购分类展示</span>
                <div class="row-content inline-flex-center">
                    <el-switch v-model="showCategory" />
                    <span class="muted-tip">开启后，小程序的团长主页按以下分类展示给团员</span>
                </div>
            </div>

            <div class="setting-row">
                <span class="row-label">已有团购分类</span>
                <div class="row-content">
                    <div class="cat-text">{{ categories.map(c => c.name).join('、') }}</div>
                    <el-button link type="primary" style="padding: 0; margin-top: 6px" @click="catModalVisible = true">分类管理</el-button>
                </div>
            </div>

            <div class="setting-row">
                <span class="row-label">团购分类样式</span>
                <div class="row-content style-cards">
                    <div class="style-card" :class="{ active: layoutStyle === 'top' }" @click="layoutStyle = 'top'">
                        <div class="style-card-head">
                            <span>顶部栏</span>
                            <el-checkbox :model-value="layoutStyle === 'top'" @change="layoutStyle = 'top'" />
                        </div>
                        <div class="mock-phone">
                            <div class="mock-top-tabs">
                                <span class="active">今日新品(7)</span>
                                <span>蔬菜(2)</span>
                                <span>生鲜(7)</span>
                            </div>
                            <div class="mock-body">左右滑动 &gt;&gt;&gt;</div>
                        </div>
                    </div>

                    <div class="style-card" :class="{ active: layoutStyle === 'side' }" @click="layoutStyle = 'side'">
                        <div class="style-card-head">
                            <span>侧边栏</span>
                            <el-checkbox :model-value="layoutStyle === 'side'" @change="layoutStyle = 'side'" />
                        </div>
                        <div class="mock-phone side">
                            <div class="mock-side-nav">
                                <span class="active">今日新品</span>
                                <span>水果</span>
                                <span>蔬菜</span>
                                <span>干菜</span>
                            </div>
                            <div class="mock-body">上下滑动 &gt;&gt;&gt;</div>
                        </div>
                        <div class="card-foot-tip">*当团购内分类数量超过5个，团购分类设置生效</div>
                    </div>
                </div>
            </div>

            <div class="setting-row">
                <span class="row-label">皮肤设置</span>
                <div class="row-content skin-cards">
                    <div
                        v-for="sk in skins"
                        :key="sk.key"
                        class="skin-card"
                        :class="{ active: activeSkin === sk.key }"
                        @click="activeSkin = sk.key"
                    >
                        <div class="style-card-head">
                            <span>{{ sk.name }}</span>
                            <el-checkbox :model-value="activeSkin === sk.key" @change="activeSkin = sk.key" />
                        </div>
                        <div class="skin-swatch" :style="{ background: sk.bg }" />
                        <div class="skin-preview-row">
                            <el-button link type="primary" size="small" @click.stop="openSkinPreview(sk)">预览</el-button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="setting-row">
                <span class="row-label">批量水印设置</span>
                <div class="row-content watermark-box">
                    <div class="muted-tip watermark-tip">设置后对所有团购图片生效</div>
                    <el-radio-group v-model="watermarkMode">
                        <el-radio value="none">无水印原图</el-radio>
                        <el-radio value="center">中央水印</el-radio>
                        <el-radio value="full">全图水印</el-radio>
                    </el-radio-group>
                    <div class="watermark-line">
                        <span class="watermark-label">水印文字</span>
                        <el-input
                            v-model="watermarkText"
                            :disabled="watermarkMode === 'none'"
                            maxlength="20"
                            style="width: 300px"
                        />
                    </div>
                    <div class="watermark-line watermark-notice">
                        <span class="watermark-label">注意事项</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="bottom-right-bar">
            <el-button type="primary" @click="ElMessage.success('团购设置已保存')">保存设置</el-button>
            <el-button @click="ElMessage.info('已取消修改')">取消</el-button>
        </div>

        <el-dialog v-model="skinPreviewVisible" :title="'皮肤预览 - ' + (previewSkin?.name || '')" width="360px">
            <div class="skin-preview-mock" :style="{ background: previewSkin?.bg }">
                <div class="skin-preview-name">{{ previewSkin?.name }}</div>
            </div>
        </el-dialog>

        <el-dialog v-model="catModalVisible" title="团购分类管理" width="520px">
            <el-table :data="categories" border style="width: 100%" max-height="380">
                <el-table-column label="分类名称（拖动名称可调整排序）" min-width="260">
                    <template #default="{ row }">{{ row.name }}（{{ row.count }}）</template>
                </el-table-column>
                <el-table-column label="操作" width="130">
                    <template #default="{ row }">
                        <el-button link type="primary" :disabled="row.name === '未分类'" @click="renameCategory(row)">修改</el-button>
                        <el-button link type="primary" :disabled="row.name === '未分类'" @click="deleteCategory(row.name)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <template #footer>
                <div class="dialog-footer-center">
                    <el-button type="primary" @click="addCategory">+ 添加分类</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const showCategory = ref(true)
const layoutStyle = ref<'top' | 'side'>('side')
const activeSkin = ref('default')
const catModalVisible = ref(false)
const watermarkMode = ref<'none' | 'center' | 'full'>('none')
const watermarkText = ref('')
const skinPreviewVisible = ref(false)
const previewSkin = ref<(typeof skins)[number] | null>(null)

function openSkinPreview(sk: (typeof skins)[number]) {
    previewSkin.value = sk
    skinPreviewVisible.value = true
}

const categories = ref([
    { name: '未分类', count: 1 },
    { name: '家居生活', count: 0 },
    { name: '数码电器', count: 0 },
    { name: '美妆个护', count: 0 },
    { name: '母婴用品', count: 0 },
    { name: '食品保健', count: 0 },
    { name: '运动户外', count: 0 },
    { name: '水果生鲜', count: 0 },
    { name: '虚拟商品', count: 0 },
    { name: '服饰鞋包', count: 0 },
    { name: '内衣配件', count: 0 }
])

const skins = [
    { key: 'default', name: '默认皮肤', bg: 'var(--el-color-primary)' },
    { key: 'dark', name: '黑色经典', bg: '#262626' },
    { key: 'promo', name: '狂欢促销', bg: 'linear-gradient(135deg, #ff5e3a, #ff9500)' }
]

function addCategory() {
    ElMessageBox.prompt('请输入分类名称', '添加分类', { confirmButtonText: '确定', cancelButtonText: '取消' })
        .then(({ value }) => {
            if (!value.trim()) return
            categories.value.push({ name: value.trim(), count: 0 })
            ElMessage.success('已添加分类')
        })
        .catch(() => {})
}

function renameCategory(row: { name: string; count: number }) {
    ElMessageBox.prompt('请输入新分类名称', '修改分类', { inputValue: row.name, confirmButtonText: '确定', cancelButtonText: '取消' })
        .then(({ value }) => {
            if (!value.trim()) return
            row.name = value.trim()
            ElMessage.success('分类已修改')
        })
        .catch(() => {})
}

function deleteCategory(name: string) {
    categories.value = categories.value.filter(c => c.name !== name)
    ElMessage.success('分类已删除')
}
</script>

<style scoped lang="scss">
.setting-section-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2329;
    margin-bottom: 18px;
}
.setting-row {
    display: flex;
    align-items: flex-start;
    gap: 18px;
    margin-bottom: 22px;
}
.row-label {
    width: 96px;
    font-size: 13px;
    color: #303133;
    line-height: 24px;
    flex-shrink: 0;
}
.row-content {
    flex: 1;
}
.inline-flex-center {
    display: flex;
    align-items: center;
    gap: 10px;
}
.muted-tip {
    font-size: 12px;
    color: #909399;
}
.cat-text {
    font-size: 13px;
    color: #303133;
    line-height: 1.7;
}
.style-cards {
    display: flex;
    gap: 16px;
}
.style-card {
    width: 240px;
    border: 1px solid #e4e7ed;
    border-radius: 4px;
    padding: 12px;
    cursor: pointer;
    &.active {
        border-color: var(--el-color-primary);
    }
}
.style-card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
    color: #303133;
    margin-bottom: 10px;
}
.mock-phone {
    height: 130px;
    border-radius: 6px;
    background: #f5f7fa;
    border: 1px solid #ebeef5;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    &.side {
        flex-direction: row;
    }
}
.mock-top-tabs {
    display: flex;
    gap: 8px;
    padding: 8px;
    background: #fff;
    font-size: 11px;
    color: #606266;
    .active {
        color: var(--el-color-primary);
        font-weight: 600;
    }
}
.mock-side-nav {
    width: 68px;
    background: #fff;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 8px 6px;
    font-size: 11px;
    color: #606266;
    .active {
        color: var(--el-color-primary);
        font-weight: 600;
    }
}
.mock-body {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: #909399;
}
.card-foot-tip {
    margin-top: 8px;
    font-size: 11px;
    color: #909399;
}
.skin-cards {
    display: flex;
    gap: 16px;
}
.skin-card {
    width: 190px;
    border: 1px solid #e4e7ed;
    border-radius: 4px;
    padding: 12px;
    cursor: pointer;
    &.active {
        border-color: var(--el-color-primary);
    }
}
.skin-swatch {
    height: 76px;
    border-radius: 4px;
}
.skin-preview-row {
    display: flex;
    justify-content: flex-end;
    margin-top: 6px;
}
.skin-preview-mock {
    height: 420px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
}
.skin-preview-name {
    color: #fff;
    font-size: 16px;
    font-weight: 600;
}
.watermark-box {
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.watermark-tip {
    line-height: 24px;
}
.watermark-line {
    display: flex;
    align-items: center;
    gap: 12px;
}
.watermark-label {
    font-size: 13px;
    color: #303133;
}
.watermark-notice {
    color: #909399;
}
.bottom-right-bar {
    background: #fff;
    border-radius: 8px;
    padding: 12px 20px;
    display: flex;
    justify-content: flex-end;
    gap: 12px;
}
.dialog-footer-center {
    display: flex;
    justify-content: center;
}
</style>
