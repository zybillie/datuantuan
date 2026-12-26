<template>
  <div class="sup-page-card" v-loading="loading">
    <IdentityTabsBar />

    <div class="sup-audit-line">
      <span>最新审核状态</span>
      <el-tooltip content="展示企业基本信息的最新审核结果" placement="top">
        <el-icon class="sup-q-icon"><QuestionFilled /></el-icon>
      </el-tooltip>
      <span>：--</span>
      <a href="javascript:;" class="sup-link-btn" @click.prevent="auditVisible = true">审核记录</a>
    </div>

    <div class="sup-account-id">供货商账号ID：{{ accountId }}</div>

    <div class="sup-section-title">企业基本信息</div>

    <div class="sup-info-table">
      <div class="sup-info-row">
        <div class="sup-info-label">公司照片</div>
        <div class="sup-info-val">
          <div class="sup-muted">未添加</div>
          <a href="javascript:;" class="sup-link-btn" @click.prevent="photoRuleVisible = true">公司照片上传规则</a>
        </div>
      </div>
      <div class="sup-info-row">
        <div class="sup-info-label">公司介绍</div>
        <div class="sup-info-val sup-muted">未添加</div>
      </div>
      <div class="sup-info-row">
        <div class="sup-info-label">公司地址</div>
        <div class="sup-info-val sup-muted">未添加</div>
      </div>
      <div class="sup-info-row">
        <div class="sup-info-label">电话号码</div>
        <div class="sup-info-val" :class="{ 'sup-muted': !phoneNumber }">{{ phoneNumber || '未添加' }}</div>
      </div>
      <div class="sup-info-row">
        <div class="sup-info-label">微信账号</div>
        <div class="sup-info-val" :class="{ 'sup-muted': !wechatNumber }">{{ wechatNumber || '未添加' }}</div>
      </div>
      <div class="sup-info-row">
        <div class="sup-info-label">1688主页</div>
        <div class="sup-info-val sup-muted">未添加</div>
      </div>
    </div>

    <div class="sup-action-row">
      <el-button class="sup-blue-outline-btn" @click="openEdit">编辑基本信息</el-button>
      <el-button @click="router.push('/supplier/identity/homepage')">预览供货商主页</el-button>
    </div>

    <!-- 审核记录弹窗 -->
    <el-dialog v-model="auditVisible" title="审核记录" width="660px">
      <el-table :data="[]" border empty-text="暂无数据">
        <el-table-column prop="result" label="审核结果" />
        <el-table-column prop="submitTime" label="提交时间" />
        <el-table-column prop="auditTime" label="审核时间" />
        <el-table-column prop="opinion" label="审核意见" />
      </el-table>
      <div class="sup-table-total">共有 0 条</div>
    </el-dialog>

    <!-- 公司照片上传规则弹窗 -->
    <el-dialog v-model="photoRuleVisible" title="公司照片上传规则" width="560px">
      <p class="sup-rule-intro">
        请务必按下述要求上传照片/视频，不符合展示条件的照片/视频在审核时将被删除
      </p>
      <div class="sup-rule-item">
        <div class="sup-rule-title">1. 企业大门照片</div>
        <div class="sup-rule-desc">拍摄要求：企业大门全貌，避免出现过多遮挡物，需出现企业名称</div>
      </div>
      <div class="sup-rule-item">
        <div class="sup-rule-title">2. 生产车间照片</div>
        <div class="sup-rule-desc">拍摄要求：研发环境整洁光线明亮，避免出现灯光昏暗、杂物过多，设备有序呈现</div>
      </div>
      <div class="sup-rule-item">
        <div class="sup-rule-title">3. 仓储照片</div>
        <div class="sup-rule-desc">拍摄要求：视野开阔，物品堆放整齐，光线明亮</div>
      </div>
      <div class="sup-rule-item">
        <div class="sup-rule-title">4. 团队照片</div>
        <div class="sup-rule-desc">拍摄要求：体现企业员工积极向上的集体合照</div>
      </div>
      <template #footer>
        <el-button type="primary" @click="photoRuleVisible = false">我知道了</el-button>
      </template>
    </el-dialog>

    <!-- 编辑基本信息弹窗 -->
    <el-dialog
      v-model="editVisible"
      width="620px"
      class="sup-edit-base-dialog"
    >
      <template #header>
        <span class="sup-single-line-title">编辑基本信息（非企业主体用户仅支持设置电话号码、微信账号）</span>
      </template>
      <el-form ref="editFormRef" :model="editForm" :rules="editRules" label-width="104px">
        <el-form-item prop="phoneNumber" required>
          <template #label><span class="sup-nowrap-label">电话号码</span></template>
          <el-input v-model="editForm.phoneNumber" placeholder="请输入电话号码，方便团长联系你" />
        </el-form-item>
        <el-form-item prop="wechatNumber" required>
          <template #label><span class="sup-nowrap-label">微信账号</span></template>
          <el-input v-model="editForm.wechatNumber" placeholder="请输入微信账号，方便团长联系你" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="primary" :loading="saving" @click="saveEdit">保存</el-button>
        <el-button @click="editVisible = false">取消</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import IdentityTabsBar from './IdentityTabsBar.vue'
import { fetchAuthMe, type AuthUserInfo } from '@/api/dtt/realApi'
import { apiRequest, setStoredUser } from '@/api/dtt/request'

const router = useRouter()

const accountId = ref('--')
const phoneNumber = ref('')
const wechatNumber = ref('')
const profile = ref<AuthUserInfo | null>(null)
const loading = ref(false)
const saving = ref(false)

const auditVisible = ref(false)
const photoRuleVisible = ref(false)
const editVisible = ref(false)
const editFormRef = ref<FormInstance>()

const editForm = reactive({
  phoneNumber: '',
  wechatNumber: '',
})

const editRules: FormRules = {
  phoneNumber: [{ required: true, message: '请输入电话号码', trigger: 'blur' }],
  wechatNumber: [{ required: true, message: '请输入微信账号', trigger: 'blur' }],
}

function wechatStorageKey(userId: number) {
  return `dtt_supplier_identity_wechat_${userId}`
}

function readStoredWechat(userId: number) {
  try {
    return String(localStorage.getItem(wechatStorageKey(userId)) || '').trim()
  } catch {
    return ''
  }
}

function writeStoredWechat(userId: number, wechat: string) {
  try {
    if (wechat) localStorage.setItem(wechatStorageKey(userId), wechat)
    else localStorage.removeItem(wechatStorageKey(userId))
  } catch {
    // ignore quota / private mode
  }
}

function applyProfile(me: AuthUserInfo) {
  profile.value = me
  accountId.value = me.id ? String(me.id) : '--'
  phoneNumber.value = String(me.phone || '').trim()
  wechatNumber.value = me.id ? readStoredWechat(me.id) : ''
}

async function loadAccount() {
  loading.value = true
  try {
    const me = await fetchAuthMe()
    applyProfile(me)
  } catch (err: any) {
    profile.value = null
    accountId.value = '--'
    phoneNumber.value = ''
    wechatNumber.value = ''
    ElMessage.error(err?.message || '加载供货商账号失败')
  } finally {
    loading.value = false
  }
}

function openEdit() {
  editForm.phoneNumber = phoneNumber.value
  editForm.wechatNumber = wechatNumber.value
  editVisible.value = true
}

async function saveEdit() {
  if (!editFormRef.value) return
  const valid = await editFormRef.value.validate().catch(() => false)
  if (!valid) return

  const nextPhone = editForm.phoneNumber.trim()
  const nextWechat = editForm.wechatNumber.trim()
  saving.value = true
  try {
    const current = profile.value || (await fetchAuthMe())
    if (!current?.id || !current.nickname) {
      throw new Error('当前登录账号信息不完整，无法保存')
    }
    const updated = await apiRequest<AuthUserInfo>({
      url: '/api/auth/profile',
      method: 'PUT',
      data: {
        nickname: current.nickname,
        avatarUrl: current.avatarUrl || '',
        phone: nextPhone,
        realName: current.realName || '',
        shopName: current.shopName || '',
      },
    })
    writeStoredWechat(current.id, nextWechat)
    const confirmed = await fetchAuthMe()
    applyProfile({
      ...confirmed,
      phone: String(confirmed.phone || updated.phone || nextPhone),
    })
    wechatNumber.value = nextWechat
    setStoredUser(confirmed)
    if (String(confirmed.phone || '') !== nextPhone) {
      throw new Error('电话号码未写入账号资料，请重试')
    }
    editVisible.value = false
    ElMessage.success('基本信息已更新')
  } catch (err: any) {
    ElMessage.error(err?.message || '保存基本信息失败')
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  void loadAccount()
})
</script>

<style scoped>
.sup-page-card {
  background: #fff;
  border-radius: 4px;
  padding: 12px 24px 32px;
  min-height: 460px;
}

.sup-audit-line {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #333;
  margin-bottom: 14px;
}

.sup-q-icon {
  color: #999;
  font-size: 14px;
}

.sup-link-btn {
  color: #3a7afe;
  text-decoration: none;
  margin-left: 10px;
  font-size: 13px;
}

.sup-link-btn:hover {
  text-decoration: underline;
}

.sup-account-id {
  font-size: 13px;
  font-weight: 600;
  color: #222;
  margin-bottom: 20px;
}

.sup-section-title {
  font-size: 13px;
  font-weight: 600;
  color: #222;
  margin-bottom: 16px;
}

.sup-info-table {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

.sup-info-row {
  display: flex;
  align-items: flex-start;
  font-size: 13px;
}

.sup-info-label {
  width: 84px;
  color: #666;
  flex-shrink: 0;
}

.sup-info-val {
  color: #222;
}

.sup-info-val .sup-link-btn {
  margin-left: 0;
  display: inline-block;
  margin-top: 6px;
  font-size: 12px;
}

.sup-muted {
  color: #999;
}

.sup-action-row {
  padding-left: 84px;
  display: flex;
  gap: 12px;
}

.sup-blue-outline-btn {
  border-color: #3a7afe;
  color: #3a7afe;
  background: #fff;
}

.sup-blue-outline-btn:hover {
  background: #eef4ff;
  border-color: #3a7afe;
  color: #3a7afe;
}

.sup-single-line-title {
  font-size: 15px;
  font-weight: 600;
  color: #222;
  white-space: nowrap;
}

.sup-nowrap-label {
  white-space: nowrap;
}

.sup-table-total {
  text-align: right;
  color: #666;
  font-size: 12px;
  margin-top: 10px;
}

.sup-rule-intro {
  margin: 0 0 14px;
  color: #666;
  font-size: 13px;
}

.sup-rule-item {
  margin-bottom: 12px;
}

.sup-rule-title {
  font-weight: 600;
  color: #222;
  margin-bottom: 4px;
}

.sup-rule-desc {
  color: #666;
  font-size: 12px;
}
</style>
