<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <h3 class="page-title">团购设置</h3>
            <el-form :model="form" label-width="130px" style="max-width: 780px; margin-top: 18px">
                <el-form-item label="团购分类展示">
                    <div class="col-box">
                        <el-switch v-model="form.categoryEnabled" />
                        <span class="tip-text">开启后，小程序的团长主页按以下分类展示给团员</span>
                    </div>
                </el-form-item>

                <el-form-item label="已有团购分类">
                    <div class="col-box">
                        <div class="cat-tags">
                            <el-tag v-for="c in form.categories" :key="c" effect="plain">{{ c }}</el-tag>
                        </div>
                        <div>
                            <el-button size="small" @click="catVisible = true">分类管理</el-button>
                        </div>
                    </div>
                </el-form-item>

                <el-form-item label="团购分类样式">
                    <div class="col-box">
                        <el-radio-group v-model="form.categoryStyle">
                            <el-radio label="顶部栏">顶部栏</el-radio>
                            <el-radio label="侧边栏">侧边栏</el-radio>
                        </el-radio-group>
                        <span class="tip-text">*当团购内分类数量超过5个，团购分类设置生效</span>
                    </div>
                </el-form-item>

                <el-form-item label="皮肤设置">
                    <div class="skin-grid">
                        <div
                            v-for="skin in skinList"
                            :key="skin.key"
                            class="skin-card"
                            :class="{ active: form.skin === skin.key }"
                            @click="form.skin = skin.key"
                        >
                            <div class="skin-swatch" :style="{ background: skin.bg }"></div>
                            <div class="skin-footer">
                                <span>{{ skin.name }}</span>
                                <el-button link type="primary" size="small" @click.stop="previewSkin = skin; skinPreviewVisible = true">
                                    预览
                                </el-button>
                            </div>
                        </div>
                    </div>
                </el-form-item>

                <el-form-item label="批量水印设置">
                    <div class="col-box">
                        <span class="tip-text">设置后对所有团购图片生效</span>
                        <el-radio-group v-model="form.watermarkMode">
                            <el-radio label="none">无水印原图</el-radio>
                            <el-radio label="center">中央水印</el-radio>
                            <el-radio label="full">全图水印</el-radio>
                        </el-radio-group>
                        <el-input
                            v-if="form.watermarkMode !== 'none'"
                            v-model="form.watermarkText"
                            placeholder="请输入水印文字（如：鲜果邻里严选）"
                            maxlength="20"
                            show-word-limit
                            style="width: 320px; margin-top: 6px"
                        />
                        <div class="tip-text">注意事项：开启水印后仅对新上传及重新生成的团购展示图生效，不影响原图存档。</div>
                    </div>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" @click="save">保存设置</el-button>
                    <el-button @click="cancel">取消</el-button>
                </el-form-item>
            </el-form>
        </div>

        <el-dialog v-model="catVisible" title="团购分类管理" width="480px">
            <div style="display: flex; gap: 8px; margin-bottom: 14px">
                <el-input v-model="newCat" placeholder="输入新分类名称" @keyup.enter="addCategory" />
                <el-button type="primary" @click="addCategory">添加</el-button>
            </div>
            <div class="cat-tags">
                <el-tag
                    v-for="c in form.categories"
                    :key="c"
                    :closable="c !== '未分类'"
                    @close="removeCategory(c)"
                >
                    {{ c }}
                </el-tag>
            </div>
            <template #footer>
                <el-button type="primary" @click="catVisible = false">完成</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="skinPreviewVisible" :title="`皮肤预览 - ${previewSkin?.name || ''}`" width="360px">
            <div class="skin-mock" :style="{ background: previewSkin?.bg }">
                <div class="skin-mock-title">{{ previewSkin?.name }}</div>
                <div class="skin-mock-sub">大团团小程序团购活动页风格示例</div>
            </div>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

const STORAGE_KEY = 'setting_group'
const defaultData = {
    categoryEnabled: true,
    categories: ['未分类', '家居生活', '数码电器', '美妆个护', '母婴用品', '食品保健', '运动户外', '水果生鲜', '虚拟商品', '服饰鞋包', '内衣配件'],
    categoryStyle: '顶部栏',
    skin: 'default',
    watermarkMode: 'none',
    watermarkText: '鲜果邻里严选'
}

const skinList = [
    { key: 'default', name: '默认皮肤', bg: 'linear-gradient(135deg, #e02e24, #ff6b6b)' },
    { key: 'black', name: '黑色经典', bg: 'linear-gradient(135deg, #1f2329, #4e5969)' },
    { key: 'promo', name: '狂欢促销', bg: 'linear-gradient(135deg, #ff4d4f, #faad14)' }
]

const form = reactive(loadMockData(STORAGE_KEY, defaultData))
const catVisible = ref(false)
const newCat = ref('')
const skinPreviewVisible = ref(false)
const previewSkin = ref<(typeof skinList)[number] | null>(null)

function addCategory() {
    const name = newCat.value.trim()
    if (!name) return
    if (form.categories.includes(name)) {
        ElMessage.warning('该分类已存在')
        return
    }
    form.categories.push(name)
    newCat.value = ''
}

function removeCategory(name: string) {
    form.categories = form.categories.filter(c => c !== name)
}

async function save() {
    await dttRequest({ url: '/setting/group/save', method: 'post', data: { ...form } }, () => {
        saveMockData(STORAGE_KEY, JSON.parse(JSON.stringify(form)))
        return true
    })
    ElMessage.success('团购设置已保存')
}

function cancel() {
    Object.assign(form, loadMockData(STORAGE_KEY, defaultData))
    ElMessage.info('已恢复上次保存的设置')
}
</script>

<style scoped lang="scss">
.page-title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
}
.col-box {
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.tip-text {
    font-size: 12px;
    color: #909399;
    line-height: 1.5;
}
.cat-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}
.skin-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
}
.skin-card {
    width: 150px;
    border: 2px solid #ebeef5;
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    &.active {
        border-color: #e02e24;
    }
}
.skin-swatch {
    height: 76px;
}
.skin-footer {
    padding: 8px 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
}
.skin-mock {
    height: 180px;
    border-radius: 10px;
    color: #fff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
}
.skin-mock-title {
    font-size: 18px;
    font-weight: 600;
}
.skin-mock-sub {
    font-size: 13px;
    opacity: 0.9;
}
</style>