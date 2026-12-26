<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="setting-section-title">主页设置</div>
            <el-alert v-if="loadError" :title="loadError" type="error" show-icon :closable="false" style="margin-bottom: 16px" />

            <el-form :model="form" label-width="100px" style="max-width: 640px">
                <el-form-item label="头像">
                    <div class="avatar-upload">
                        <span class="avatar-placeholder">团</span>
                        <span class="avatar-remove" @click="ElMessage.info('可重新上传头像')">×</span>
                    </div>
                </el-form-item>

                <el-form-item label="团长名称" required>
                    <el-input v-model="form.name" />
                </el-form-item>

                <el-form-item label="联系电话">
                    <span class="plain-text">请前往小程序主页设置内修改</span>
                </el-form-item>

                <el-form-item label="联系时间">
                    <el-input v-model="form.contactTime" placeholder="00:00 ~ 00:00" />
                </el-form-item>

                <el-form-item label="经营地址">
                    <div class="addr-col">
                        <el-input v-model="form.region" placeholder="省 / 市 / 区" />
                        <el-input v-model="form.detailAddress" placeholder="详细地址" />
                        <div class="field-tip">店铺资料接口当前不保存经营地址。填写后保存不会写入后台。</div>
                    </div>
                </el-form-item>

                <el-form-item label="主页简介">
                    <el-input v-model="form.intro" type="textarea" :rows="4" />
                </el-form-item>

                <el-form-item label="主页背景">
                    <div class="bg-wrap">
                        <div class="bg-preview" />
                        <div class="bg-links">
                            <el-button link type="primary" @click="ElMessage.info('支持本地上传主页背景')">本地上传</el-button>
                            <el-button link type="primary" @click="ElMessage.info('更多背景图模板')">更多背景图</el-button>
                        </div>
                    </div>
                </el-form-item>

                <el-form-item label="团长标签">
                    <span class="tag-empty">{{ form.tagText || '您尚未设置' }}</span>
                    <el-button link type="primary" style="margin-left: 10px" @click="tagDialogVisible = true">立即设置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <div class="bottom-save-bar">
            <el-button type="primary" @click="handleSave">保存</el-button>
            <el-button @click="ElMessage.info('已取消修改')">取消</el-button>
        </div>

        <el-dialog v-model="tagDialogVisible" width="520px">
            <template #header>
                <span class="tag-dialog-title">区域排名标签</span>
                <span class="tag-dialog-sub">选择后对外显示，彰显实力</span>
            </template>
            <el-form label-width="76px">
                <el-form-item label="位置">
                    <el-input v-model="tagForm.location" />
                </el-form-item>
                <el-form-item label="区域排名">
                    <span class="plain-muted">暂无符合条件的区域排名标签</span>
                </el-form-item>
                <el-form-item label="其他标签">
                    <span class="plain-muted">暂无其他可选标签</span>
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer-center">
                    <el-button type="primary" @click="confirmTag">确认</el-button>
                    <el-button @click="tagDialogVisible = false">取消</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchCurrentUser } from '@/api/dtt/request'
import { fetchShopProfile, updateShopProfileApi } from '@/api/dtt/remainingOps'

const form = reactive({
    name: '',
    contactTime: '',
    region: '',
    detailAddress: '',
    intro: '',
    tagText: ''
})

const tagDialogVisible = ref(false)
const tagForm = reactive({
    location: ''
})
const loadError = ref('')

function clearHomeForm() {
    form.name = ''
    form.contactTime = ''
    form.region = ''
    form.detailAddress = ''
    form.intro = ''
    form.tagText = ''
}

async function handleSave() {
    if (!form.name.trim()) {
        ElMessage.warning('请填写团长名称')
        return
    }
    try {
        const profile = await updateShopProfileApi({
            shopName: form.name.trim(),
            intro: form.intro.trim(),
        })
        form.name = String(profile.shopName || form.name)
        form.intro = String(profile.intro || form.intro)
        if (form.region.trim() || form.detailAddress.trim() || form.contactTime.trim()) {
            ElMessage.warning('主页名称和简介已保存。经营地址、联系时间接口尚未接通，未保存')
        } else {
            ElMessage.success('主页名称和简介已保存')
        }
    } catch (err: any) {
        ElMessage.error(err?.message || '保存店铺资料失败')
    }
}

onMounted(async () => {
    try {
        const [profile, me] = await Promise.all([
            fetchShopProfile(),
            fetchCurrentUser().catch(() => null),
        ])
        form.name = String(profile.shopName || me?.shopName || me?.nickname || '')
        form.intro = String(profile.intro || '')
        form.region = ''
        form.detailAddress = ''
        form.contactTime = ''
        loadError.value = ''
    } catch (err: any) {
        clearHomeForm()
        loadError.value = err?.message || '加载主页资料失败'
        ElMessage.error(loadError.value)
    }
})

function confirmTag() {
    ElMessage.error('区域排名标签保存接口尚未接通，未保存')
}
</script>

<style scoped lang="scss">
.setting-section-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2329;
    margin-bottom: 18px;
}
.avatar-upload {
    position: relative;
    width: 84px;
    height: 84px;
    border-radius: 4px;
    background: #f0f2f5;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    color: #909399;
}
.avatar-remove {
    position: absolute;
    top: -6px;
    right: -6px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #606266;
    color: #fff;
    font-size: 12px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
}
.plain-text {
    font-size: 13px;
    color: #303133;
}
.plain-muted {
    font-size: 12px;
    color: #909399;
}
.addr-col {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.field-tip {
    font-size: 12px;
    color: #909399;
    line-height: 1.4;
}
.bg-wrap {
    display: flex;
    flex-direction: column;
    gap: 6px;
}
.bg-preview {
    width: 78px;
    height: 92px;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    background: linear-gradient(180deg, #fff 0 18%, var(--el-color-primary) 18% 72%, #fff 72% 100%);
}
.bg-links {
    display: flex;
    gap: 10px;
    :deep(.el-button) {
        padding: 0;
        height: auto;
        font-size: 12px;
    }
}
.tag-empty {
    font-size: 13px;
    color: #909399;
}
.bottom-save-bar {
    display: flex;
    justify-content: center;
    gap: 14px;
    padding: 8px 0 16px;
}
.tag-dialog-title {
    font-size: 15px;
    font-weight: 600;
    color: #303133;
}
.tag-dialog-sub {
    font-size: 12px;
    color: #909399;
    margin-left: 8px;
}
.dialog-footer-center {
    display: flex;
    justify-content: center;
    gap: 12px;
}
</style>
