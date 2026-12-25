<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="section-label"><span class="req-star">*</span> 类型及内容</div>

            <div class="type-row">
                <button
                    v-for="t in feedbackTypes"
                    :key="t"
                    type="button"
                    class="type-btn"
                    :class="{ active: form.type === t }"
                    @click="form.type = t"
                >
                    {{ t }}
                </button>
            </div>

            <div class="content-box">
                <textarea
                    v-model="form.content"
                    class="content-textarea"
                    rows="5"
                    maxlength="500"
                    placeholder="请选择类型并输入10个字以上的问题描述或建议；您的每条建议我们都很重视，足够详细的描述产品经理可能直接联系你哦~"
                />
                <div class="upload-area">
                    <el-upload
                        action="#"
                        :auto-upload="false"
                        :limit="5"
                        :show-file-list="true"
                        v-model:file-list="fileList"
                    >
                        <div class="upload-tile">
                            <el-icon :size="22" color="#909399"><Camera /></el-icon>
                            <span>相关截图</span>
                        </div>
                    </el-upload>
                </div>
            </div>

            <div class="contact-heading">联系方式</div>

            <div class="contact-row">
                <label class="contact-label">联系人</label>
                <el-input v-model="form.contactName" placeholder="请输入我们称呼您的方式" class="contact-input" />
            </div>
            <div class="contact-row">
                <label class="contact-label">联系电话</label>
                <el-input v-model="form.contactPhone" placeholder="请输入您的联系电话" class="contact-input" />
            </div>

            <div class="submit-block">
                <el-button type="primary" class="submit-btn" @click="submitFeedback">提交</el-button>
                <div>
                    <button type="button" class="history-link" @click="historyDrawerVisible = true">查看反馈记录 &gt;</button>
                </div>
            </div>
        </div>

        <el-drawer v-model="historyDrawerVisible" title="反馈记录" size="560px">
            <el-table :data="records" border empty-text="暂无反馈记录">
                <el-table-column prop="createdAt" label="提交时间" width="160" />
                <el-table-column prop="type" label="类型" width="100" />
                <el-table-column prop="content" label="反馈内容" min-width="200" show-overflow-tooltip />
            </el-table>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage, type UploadUserFile } from 'element-plus'
import { Camera } from '@element-plus/icons-vue'
import { formatChinaDateTimeMinute } from '@/utils/dttFormat'

const feedbackTypes = ['功能异常', '优化建议', '新功能建议', '投诉', '其他']
const fileList = ref<UploadUserFile[]>([])
const historyDrawerVisible = ref(false)
const records = ref<Array<{ createdAt: string; type: string; content: string }>>([])

const form = reactive({
    type: '功能异常',
    content: '',
    contactName: '',
    contactPhone: ''
})

function submitFeedback() {
    if (form.content.trim().length < 10) {
        ElMessage.warning('请输入10个字以上的问题描述或建议')
        return
    }
    records.value.unshift({
        createdAt: formatChinaDateTimeMinute(),
        type: form.type,
        content: form.content.trim()
    })
    form.content = ''
    fileList.value = []
    ElMessage.success('反馈已提交，感谢您的建议')
}
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 4px; padding: 24px 28px 36px; }
.section-label { font-size: 14px; font-weight: 600; color: #303133; margin-bottom: 12px; }
.req-star { color: #f56c6c; margin-right: 2px; }
.type-row { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }
.type-btn {
    padding: 6px 14px;
    font-size: 13px;
    color: #303133;
    background: #fff;
    border: 1px solid #dcdfe6;
    border-radius: 3px;
    cursor: pointer;
}
.type-btn.active {
    color: var(--el-color-primary);
    border-color: var(--el-color-primary);
    background: var(--el-color-primary-light-9);
}
.content-box {
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    padding: 12px 14px 16px;
    margin-bottom: 24px;
    background: #fff;
}
.content-textarea {
    width: 100%;
    border: none;
    outline: none;
    resize: none;
    font-size: 13px;
    line-height: 1.6;
    color: #303133;
    font-family: inherit;
    box-sizing: border-box;
}
.content-textarea::placeholder { color: #c0c4cc; }
.upload-area { margin-top: 8px; }
.upload-tile {
    width: 90px;
    height: 90px;
    border: 1px dashed #dcdfe6;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-size: 12px;
    color: #909399;
    cursor: pointer;
}
.contact-heading { font-size: 14px; font-weight: 600; color: #303133; margin-bottom: 14px; }
.contact-row { display: flex; align-items: center; margin-bottom: 12px; }
.contact-label { width: 68px; font-size: 13px; color: #303133; flex-shrink: 0; }
.contact-input { flex: 1; }
.submit-block { margin-top: 22px; }
.submit-btn { min-width: 88px; }
.history-link {
    margin-top: 12px;
    padding: 0;
    border: none;
    background: transparent;
    font-size: 12px;
    color: #909399;
    cursor: pointer;
}
.history-link:hover { color: var(--el-color-primary); }
</style>
