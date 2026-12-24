<template>
  <div class="violation-detail-page">
    <div class="ktt-card detail-card">
      <!-- 顶部状态与申诉指引（严格对齐 01_violation_appeal_subview.png） -->
      <div class="status-section">
        <div class="status-title-row">
          <span class="status-clock-icon" :class="statusIconClass">
            <el-icon><Clock /></el-icon>
          </span>
          <span class="status-heading">{{ displayStatus }}</span>
        </div>
        <div v-if="isPendingAppeal" class="countdown-text">剩{{ countdownText }}</div>
        <div class="guide-title">申诉指引</div>
        <div class="guide-desc">
          请确保包装标签图中包含【品名|生产厂家|生产地址|保质期|SC编码等】内容，确保信息【完整清晰|有效可查|无信息冲突】后申诉
        </div>
      </div>

      <!-- 中部两栏：左 违规信息 | 右 处罚措施 -->
      <div class="info-section">
        <div class="info-col info-col-left">
          <div class="section-title">违规信息</div>
          <div class="info-list">
            <div class="info-row">
              <span class="info-label">处罚对象</span>
              <span class="info-val">{{ record.targetType }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">团购名称</span>
              <span class="info-val">{{ record.groupName }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">商品名称</span>
              <span class="info-val">{{ record.goodsName }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">商品ID</span>
              <span class="info-val">{{ record.goodsId }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">违规通知时间</span>
              <span class="info-val">{{ record.limitStartTime.replace(/\//g, '-') }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">违规原因</span>
              <span class="info-val">{{ record.violationType }}</span>
            </div>
          </div>
          <div v-if="isPendingAppeal" class="confirm-row">
            <el-button plain type="primary" @click="confirmViolation">确认违规，并接受违规处理</el-button>
          </div>
        </div>

        <div class="info-col info-col-right">
          <div class="section-title">处罚措施</div>
          <div class="measure-text">{{ record.punishContent }}</div>
        </div>
      </div>

      <!-- 底部：填写申诉信息 -->
      <div class="appeal-section">
        <div class="section-title">填写申诉信息</div>
        <div class="form-row">
          <label class="form-label"><span class="req">*</span>申诉原因</label>
          <div class="form-control">
            <el-input
              v-model="appealReason"
              type="textarea"
              :rows="7"
              placeholder="请输入申诉原因"
              resize="none"
              class="reason-textarea"
            />
          </div>
        </div>

        <div class="form-row">
          <label class="form-label"><span class="req">*</span>上传申诉材料</label>
          <div class="form-control">
            <input
              ref="fileInputRef"
              type="file"
              accept="image/*"
              multiple
              style="display: none"
              @change="onFileChange"
            />
            <el-button class="upload-btn" @click="triggerUpload">+ 点击上传</el-button>
            <div class="upload-hint">最多10张，每张10M以内</div>
            <div v-if="uploadedFiles.length > 0" class="file-list">
              <div v-for="(file, idx) in uploadedFiles" :key="idx" class="file-chip">
                <span class="file-name">{{ file.name }}</span>
                <button type="button" class="file-del" @click="removeFile(idx)">×</button>
              </div>
            </div>
            <div class="submit-row">
              <el-button type="primary" @click="submitAppeal">提交申请</el-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Clock } from '@element-plus/icons-vue'
import { getViolationList, type DttViolationItem } from '@/api/dtt/coreData'
import { appealViolationApi } from '@/api/dtt/remainingOps'
import { uploadImageFile } from '@/api/dtt/realApi'

const route = useRoute()
const router = useRouter()

const emptyRecord: DttViolationItem = {
  id: '',
  violationNo: '',
  targetType: '商品',
  groupName: '--',
  goodsName: '--',
  goodsId: '--',
  punishContent: '--',
  violationType: '--',
  suggestion: '--',
  limitStartTime: '--',
  limitEndTime: '--',
  status: '生效中'
}

const list = ref<DttViolationItem[]>([])
const appealId = computed(() => String(route.query.violation_appeal_id || ''))

const record = computed<DttViolationItem>(() => {
  const found = list.value.find(item => item.violationNo === appealId.value || item.id === appealId.value)
  return found || list.value[0] || emptyRecord
})

const displayStatus = computed(() => {
  if (record.value.status === '生效中' || record.value.status === '待申诉') return '待申诉'
  return record.value.status
})

const isPendingAppeal = computed(() => displayStatus.value === '待申诉')

const statusIconClass = computed(() => {
  if (displayStatus.value === '待申诉') return 'is-blue'
  if (displayStatus.value === '申诉成功') return 'is-green'
  return 'is-gray'
})

const remainingSeconds = ref(9 * 3600 + 32 * 60 + 1)
let timer: ReturnType<typeof setInterval> | null = null

const countdownText = computed(() => {
  const s = Math.max(0, remainingSeconds.value)
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  return `${h}小时${m}分${sec}秒`
})

onMounted(async () => {
  try {
    list.value = await getViolationList()
  } catch (err: any) {
    list.value = []
    ElMessage.error(err?.message || '加载违规详情失败')
  }
  appealReason.value = record.value.appealReason || ''
  timer = setInterval(() => {
    if (remainingSeconds.value > 0) remainingSeconds.value -= 1
  }, 1000)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

const appealReason = ref('')
const fileInputRef = ref<HTMLInputElement | null>(null)
const uploadedFiles = ref<Array<{ name: string; size: number; file: File }>>([])

function triggerUpload() {
  if (uploadedFiles.value.length >= 10) {
    ElMessage.warning('最多上传10张申诉材料')
    return
  }
  fileInputRef.value?.click()
}

function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement
  const files = Array.from(input.files || [])
  for (const f of files) {
    if (uploadedFiles.value.length >= 10) break
    if (f.size > 10 * 1024 * 1024) {
      ElMessage.warning(`${f.name} 超过10M限制，已跳过`)
      continue
    }
    uploadedFiles.value.push({ name: f.name, size: f.size, file: f })
  }
  input.value = ''
}

function removeFile(idx: number) {
  uploadedFiles.value.splice(idx, 1)
}

async function confirmViolation() {
  try {
    await ElMessageBox.confirm('确认违规并接受平台处理后，将无法继续申诉，是否确认？', '确认违规', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    })
    ElMessage.success('已确认违规并接受违规处理')
    router.push('/violation/list')
  } catch {
    // cancelled
  }
}

async function submitAppeal() {
  if (!appealReason.value.trim()) {
    ElMessage.warning('请输入申诉原因')
    return
  }
  if (uploadedFiles.value.length === 0) {
    ElMessage.warning('请上传申诉材料')
    return
  }
  if (!record.value.id) {
    ElMessage.error('违规记录不存在')
    return
  }
  try {
    const appealEvidence: string[] = []
    for (const item of uploadedFiles.value) {
      appealEvidence.push(await uploadImageFile(item.file))
    }
    await appealViolationApi(record.value.id, {
      appealReason: appealReason.value.trim(),
      appealEvidence,
    })
    ElMessage.success('申诉申请已提交')
    router.push('/violation/list')
  } catch (err: any) {
    ElMessage.error(err?.message || '提交申诉失败')
  }
}
</script>

<style scoped lang="scss">
.violation-detail-page {
  display: flex;
  flex-direction: column;
}

.ktt-card {
  background: #fff;
  border-radius: 4px;
  border: 1px solid #f0f2f5;
  padding: 24px 28px 36px;
}

.status-section {
  padding-bottom: 22px;
  border-bottom: 1px solid #f0f2f5;
}

.status-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-clock-icon {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 13px;

  &.is-blue {
    background: #3b82f6;
  }
  &.is-green {
    background: var(--el-color-primary);
  }
  &.is-gray {
    background: #9ca3af;
  }
}

.status-heading {
  font-size: 18px;
  font-weight: 600;
  color: #3b82f6;
}

.countdown-text {
  margin-top: 8px;
  padding-left: 30px;
  font-size: 12px;
  color: #ef4444;
}

.guide-title {
  margin-top: 14px;
  padding-left: 30px;
  font-size: 13px;
  font-weight: 600;
  color: #1f2329;
}

.guide-desc {
  margin-top: 6px;
  padding-left: 30px;
  font-size: 12px;
  color: #595959;
  line-height: 1.6;
}

.info-section {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 32px;
  padding: 22px 0;
  border-bottom: 1px solid #f0f2f5;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 16px;
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.info-row {
  display: flex;
  align-items: flex-start;
  font-size: 13px;
  line-height: 1.5;
}

.info-label {
  width: 96px;
  flex-shrink: 0;
  text-align: right;
  padding-right: 16px;
  color: #595959;
}

.info-val {
  color: #1f2329;
}

.confirm-row {
  margin-top: 18px;
  padding-left: 96px;
}

.measure-text {
  font-size: 13px;
  color: #1f2329;
}

.appeal-section {
  padding-top: 22px;
}

.form-row {
  display: flex;
  align-items: flex-start;
  margin-bottom: 18px;
}

.form-label {
  width: 112px;
  flex-shrink: 0;
  text-align: right;
  padding-right: 16px;
  padding-top: 6px;
  font-size: 13px;
  color: #595959;

  .req {
    color: #ef4444;
    margin-right: 3px;
  }
}

.form-control {
  flex: 1;
  max-width: 680px;
}

.upload-btn {
  padding: 6px 14px;
}

.upload-hint {
  margin-top: 8px;
  font-size: 12px;
  color: #8c8c8c;
}

.file-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.file-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 3px;
  background: #f5f7fa;
  border: 1px solid #e5e7eb;
  font-size: 12px;
  color: #333;
}

.file-del {
  border: none;
  background: transparent;
  cursor: pointer;
  color: #8c8c8c;
  font-size: 14px;
  line-height: 1;
  padding: 0;
}

.submit-row {
  margin-top: 18px;
}
</style>
