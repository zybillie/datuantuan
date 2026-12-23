<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <h3 class="page-title">主页设置</h3>
            <el-form :model="form" label-width="110px" style="max-width: 720px; margin-top: 16px">
                <el-form-item label="头像">
                    <div class="avatar-row">
                        <el-avatar :size="56" style="background: #e02e24; font-size: 22px">
                            {{ (form.leaderName || '团').slice(0, 1) }}
                        </el-avatar>
                        <el-button size="small" @click="previewVisible = true; previewTitle = '头像预览'">预览</el-button>
                    </div>
                </el-form-item>

                <el-form-item label="团长名称" required>
                    <el-input v-model="form.leaderName" maxlength="24" show-word-limit placeholder="请输入团长名称" style="width: 340px" />
                </el-form-item>

                <el-form-item label="联系电话">
                    <div class="inline-row">
                        <el-input v-model="form.phone" disabled style="width: 200px" />
                        <span class="tip-text">请前往小程序主页设置内修改</span>
                    </div>
                </el-form-item>

                <el-form-item label="联系时间">
                    <el-time-picker
                        v-model="form.contactTime"
                        is-range
                        range-separator="~"
                        start-placeholder="请选择时间"
                        end-placeholder="结束时间"
                        value-format="HH:mm"
                        format="HH:mm"
                        style="width: 340px"
                    />
                </el-form-item>

                <el-form-item label="经营地址" required>
                    <div class="addr-col">
                        <el-select v-model="form.region" placeholder="请选择省市区" style="width: 340px">
                            <el-option label="江苏省/南通市/崇川区" value="江苏省/南通市/崇川区" />
                            <el-option label="江苏省/南通市/通州区" value="江苏省/南通市/通州区" />
                            <el-option label="上海市/浦东新区" value="上海市/浦东新区" />
                            <el-option label="浙江省/杭州市/余杭区" value="浙江省/杭州市/余杭区" />
                        </el-select>
                        <el-input v-model="form.detailAddress" placeholder="请输入详细街道门牌号" style="width: 440px" />
                        <div class="tip-text">以上地址将作为经营者相关争议解决的有效送达地址，请认真填写</div>
                    </div>
                </el-form-item>

                <el-form-item label="主页简介">
                    <el-input
                        v-model="form.intro"
                        type="textarea"
                        :rows="4"
                        maxlength="200"
                        show-word-limit
                        placeholder="介绍一下您的社群特色、发货/自提时间等"
                        style="width: 440px"
                    />
                </el-form-item>

                <el-form-item label="主页背景">
                    <div class="bg-row">
                        <div class="bg-preview" :style="{ background: form.bgColor }">
                            <span>{{ form.bgName }}</span>
                        </div>
                        <div class="bg-actions">
                            <el-button size="small" @click="previewVisible = true; previewTitle = '主页背景预览'">预览</el-button>
                            <el-button size="small" @click="handleLocalUpload">本地上传</el-button>
                            <el-button size="small" type="primary" plain @click="bgPickerVisible = true">更多背景图</el-button>
                        </div>
                    </div>
                </el-form-item>

                <el-form-item label="团长标签">
                    <div class="inline-row">
                        <template v-if="form.tags.length">
                            <el-tag v-for="t in form.tags" :key="t" type="danger" effect="light">{{ t }}</el-tag>
                        </template>
                        <span v-else class="tip-text">您尚未设置</span>
                        <el-button link type="primary" @click="tagVisible = true">立即设置</el-button>
                    </div>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" @click="save">保存</el-button>
                    <el-button @click="resetForm">取消</el-button>
                </el-form-item>
            </el-form>
        </div>

        <el-dialog v-model="bgPickerVisible" title="选择主页背景图" width="480px">
            <div class="bg-grid">
                <div
                    v-for="item in bgPresets"
                    :key="item.name"
                    class="bg-option"
                    :class="{ active: form.bgName === item.name }"
                    :style="{ background: item.color }"
                    @click="selectBg(item)"
                >
                    {{ item.name }}
                </div>
            </div>
        </el-dialog>

        <el-dialog v-model="tagVisible" title="设置团长标签" width="440px">
            <el-checkbox-group v-model="tagDraft" :max="3">
                <el-checkbox v-for="t in tagOptions" :key="t" :label="t">{{ t }}</el-checkbox>
            </el-checkbox-group>
            <div class="tip-text" style="margin-top: 10px">最多可选择 3 个团长标签展示在主页</div>
            <template #footer>
                <el-button @click="tagVisible = false">取消</el-button>
                <el-button type="primary" @click="form.tags = [...tagDraft]; tagVisible = false">确定</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="previewVisible" :title="previewTitle" width="380px">
            <div class="phone-mock" :style="{ background: form.bgColor }">
                <el-avatar :size="60" style="background: #e02e24; font-size: 24px">{{ (form.leaderName || '团').slice(0, 1) }}</el-avatar>
                <div class="mock-name">{{ form.leaderName }}</div>
                <div class="mock-intro">{{ form.intro }}</div>
            </div>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

const STORAGE_KEY = 'setting_home'
const defaultData = {
    leaderName: '鲜果邻里严选',
    phone: '138****0000',
    contactTime: ['08:30', '21:30'] as [string, string],
    region: '江苏省/南通市/崇川区',
    detailAddress: '中南世纪城28幢105室鲜果邻里仓',
    intro: '专注源头直采时令鲜果与日用百货，每日18点前下单次日达自提点，售后无忧。',
    bgName: '暖红严选',
    bgColor: 'linear-gradient(135deg, #e02e24, #ff7875)',
    tags: [] as string[]
}

const form = reactive(loadMockData(STORAGE_KEY, defaultData))
const bgPickerVisible = ref(false)
const tagVisible = ref(false)
const previewVisible = ref(false)
const previewTitle = ref('预览')
const tagDraft = ref<string[]>([...form.tags])

const bgPresets = [
    { name: '暖红严选', color: 'linear-gradient(135deg, #e02e24, #ff7875)' },
    { name: '清新果蔬', color: 'linear-gradient(135deg, #27ae60, #6fcf97)' },
    { name: '深蓝品质', color: 'linear-gradient(135deg, #2f54eb, #69c0ff)' },
    { name: '暖阳烘焙', color: 'linear-gradient(135deg, #fa8c16, #ffd591)' }
]

const tagOptions = ['产地直发', '当日新鲜', '小区自提', '售后包赔', '宝妈严选', '金牌团长']

function selectBg(item: { name: string; color: string }) {
    form.bgName = item.name
    form.bgColor = item.color
    bgPickerVisible.value = false
}

function handleLocalUpload() {
    ElMessage.info('本地联调模式：已模拟上传自定义背景图')
    form.bgName = '自定义上传图'
    form.bgColor = 'linear-gradient(135deg, #434343, #000000)'
}

async function save() {
    if (!form.leaderName.trim()) {
        ElMessage.warning('请填写团长名称')
        return
    }
    if (!form.region) {
        ElMessage.warning('请选择经营地址省市区')
        return
    }
    await dttRequest({ url: '/setting/home/save', method: 'post', data: { ...form } }, () => {
        saveMockData(STORAGE_KEY, JSON.parse(JSON.stringify(form)))
        return true
    })
    ElMessage.success('主页设置已保存')
}

function resetForm() {
    Object.assign(form, loadMockData(STORAGE_KEY, defaultData))
    ElMessage.info('已取消修改')
}
</script>

<style scoped lang="scss">
.page-title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
}
.avatar-row,
.inline-row {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
}
.addr-col {
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.tip-text {
    font-size: 12px;
    color: #909399;
}
.bg-row {
    display: flex;
    align-items: center;
    gap: 14px;
}
.bg-preview {
    width: 160px;
    height: 84px;
    border-radius: 6px;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 500;
}
.bg-actions {
    display: flex;
    gap: 8px;
}
.bg-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
}
.bg-option {
    height: 80px;
    border-radius: 8px;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    border: 2px solid transparent;
    &.active {
        border-color: #1f2329;
    }
}
.phone-mock {
    border-radius: 12px;
    padding: 28px 20px;
    color: #fff;
    text-align: center;
}
.mock-name {
    font-size: 17px;
    font-weight: 600;
    margin-top: 12px;
}
.mock-intro {
    font-size: 13px;
    margin-top: 8px;
    opacity: 0.92;
    line-height: 1.6;
}
</style>