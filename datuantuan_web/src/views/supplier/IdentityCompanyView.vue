<template>
  <div class="sup-page-card">
    <IdentityTabsBar />

    <div class="sup-blue-banner">
      <el-icon color="#3a7afe"><InfoFilled /></el-icon>
      <span>完成企业主体实名认证将获得专属企业标识</span>
      <span class="sup-ent-tag">企业</span>
      <a href="javascript:;" class="sup-banner-link" @click.prevent="openCertDialog('enterprise')">立即认证</a>
    </div>

    <div class="sup-status-strip">
      最新审核状态：<span class="sup-status-pass">审核通过</span>
    </div>

    <div class="sup-section-bar">个人实名信息</div>

    <div class="sup-info-list">
      <div class="sup-info-row">
        <span class="sup-info-label">账号所有人姓名</span>
        <span class="sup-info-val">{{ account.idCardName || '--' }}</span>
      </div>
      <div class="sup-info-row">
        <span class="sup-info-label">账号所有人证件号</span>
        <span class="sup-info-val">{{ account.idCardNo || '--' }}</span>
      </div>
    </div>

    <div class="sup-btn-group">
      <el-button type="primary" @click="personalModifyVisible = true">主体信息修改</el-button>
      <el-button @click="openCertDialog('change')">主体变更</el-button>
      <el-button @click="auditVisible = true">审核记录</el-button>
    </div>

    <!-- 原站「如何修改个人实名」小程序码弹窗 -->
    <el-dialog v-model="personalModifyVisible" title="如何修改个人实名" width="400px" align-center>
      <div class="sup-qr-modal-body">
        <svg viewBox="0 0 200 200" width="176" height="176" class="sup-mp-qr" aria-label="小程序码">
          <circle cx="100" cy="100" r="92" fill="#fff" stroke="#e8eaed" stroke-width="2" />
          <g fill="#111">
            <circle cx="100" cy="22" r="5" /><circle cx="118" cy="24" r="4" /><circle cx="82" cy="24" r="4" />
            <circle cx="136" cy="31" r="5" /><circle cx="64" cy="31" r="5" /><circle cx="152" cy="43" r="4" />
            <circle cx="48" cy="43" r="4" /><circle cx="164" cy="58" r="5" /><circle cx="36" cy="58" r="5" />
            <circle cx="173" cy="76" r="4" /><circle cx="27" cy="76" r="4" /><circle cx="176" cy="95" r="5" />
            <circle cx="24" cy="95" r="5" /><circle cx="174" cy="114" r="4" /><circle cx="26" cy="114" r="4" />
            <circle cx="166" cy="133" r="5" /><circle cx="34" cy="133" r="5" /><circle cx="154" cy="149" r="4" />
            <circle cx="46" cy="149" r="4" /><circle cx="138" cy="162" r="5" /><circle cx="62" cy="162" r="5" />
            <circle cx="120" cy="171" r="4" /><circle cx="80" cy="171" r="4" /><circle cx="100" cy="176" r="5" />
            <rect x="48" y="48" width="22" height="22" rx="4" fill="none" stroke="#111" stroke-width="5" />
            <rect x="55" y="55" width="8" height="8" rx="2" />
            <rect x="130" y="48" width="22" height="22" rx="4" fill="none" stroke="#111" stroke-width="5" />
            <rect x="137" y="55" width="8" height="8" rx="2" />
            <rect x="48" y="130" width="22" height="22" rx="4" fill="none" stroke="#111" stroke-width="5" />
            <rect x="55" y="137" width="8" height="8" rx="2" />
            <path d="M84 40h12v6H84zm22 0h10v6h-10zM40 84h6v14h-6zm0 22h6v10h-6zm114-22h6v14h-6zm0 22h6v10h-6zM84 154h14v6H84zm24 0h10v6h-10z" />
          </g>
          <circle cx="100" cy="100" r="36" fill="#2cc85b" />
          <path d="M100 116c-12-9-20-16-20-24a11 11 0 0 1 20-6 11 11 0 0 1 20 6c0 8-8 15-20 24z" fill="#fff37a" />
          <circle cx="152" cy="152" r="16" fill="#07c160" stroke="#fff" stroke-width="3" />
          <path d="M148 156c-2-2-2-5 0-7l6-6c2-2 5-2 7 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" />
        </svg>
        <p class="sup-qr-modal-tip">微信扫码前往小程序「钱包」，修改个人「实名认证」</p>
      </div>
    </el-dialog>

    <!-- 企业主体认证/变更表单弹窗 -->
    <el-dialog v-model="certVisible" :title="certTitle" width="560px">
      <el-form ref="certFormRef" :model="certForm" :rules="certRules" label-width="126px">
        <el-form-item label="企业名称" prop="companyName">
          <el-input v-model="certForm.companyName" placeholder="请输入营业执照上的企业全称" />
        </el-form-item>
        <el-form-item label="统一社会信用代码" prop="creditCode">
          <el-input v-model="certForm.creditCode" placeholder="请输入18位统一社会信用代码" />
        </el-form-item>
        <el-form-item label="法定代表人姓名" prop="legalName">
          <el-input v-model="certForm.legalName" placeholder="请输入法定代表人姓名" />
        </el-form-item>
        <el-form-item label="营业执照照片" prop="licenseFile">
          <el-input v-model="certForm.licenseFile" placeholder="请上传清晰完整的营业执照原件照片" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="certVisible = false">取消</el-button>
        <el-button type="primary" @click="submitCert">提交认证</el-button>
      </template>
    </el-dialog>

    <!-- 审核记录弹窗（含审核类型列） -->
    <el-dialog v-model="auditVisible" title="审核记录" width="720px">
      <el-table :data="[]" border empty-text="暂无数据">
        <el-table-column prop="auditType" label="审核类型" />
        <el-table-column prop="result" label="审核结果" />
        <el-table-column prop="submitTime" label="提交时间" />
        <el-table-column prop="auditTime" label="审核时间" />
        <el-table-column prop="opinion" label="审核意见" />
      </el-table>
      <div class="sup-table-total">共有 0 条</div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import IdentityTabsBar from './IdentityTabsBar.vue'
import { loadSupplierAccount, useSupplierAccount } from '@/api/supplier/session'

const account = useSupplierAccount()

onMounted(() => {
  void loadSupplierAccount()
})
const personalModifyVisible = ref(false)
const auditVisible = ref(false)
const certVisible = ref(false)
const certTitle = ref('企业主体实名认证')
const certFormRef = ref<FormInstance>()

const certForm = reactive({
  companyName: '',
  creditCode: '',
  legalName: '',
  licenseFile: '',
})

const certRules: FormRules = {
  companyName: [{ required: true, message: '请输入企业名称', trigger: 'blur' }],
  creditCode: [{ required: true, message: '请输入统一社会信用代码', trigger: 'blur' }],
  legalName: [{ required: true, message: '请输入法定代表人姓名', trigger: 'blur' }],
  licenseFile: [{ required: true, message: '请上传营业执照照片', trigger: 'blur' }],
}

function openCertDialog(mode: 'enterprise' | 'change') {
  certTitle.value = mode === 'enterprise' ? '企业主体实名认证' : '主体变更'
  certVisible.value = true
}

async function submitCert() {
  if (!certFormRef.value) return
  await certFormRef.value.validate((valid) => {
    if (!valid) return
    ElMessage.info('表单校验通过：企业主体认证需提交真实营业执照审核，当前为演示环境未写入')
    certVisible.value = false
  })
}
</script>

<style scoped>
.sup-page-card {
  background: #fff;
  border-radius: 4px;
  padding: 12px 24px 32px;
  min-height: 460px;
}

.sup-blue-banner {
  background: #f0f6ff;
  border: 1px solid #d2e4ff;
  border-radius: 4px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #333;
  margin-bottom: 16px;
}

.sup-ent-tag {
  background: #1f2329;
  color: #fff;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 2px;
}

.sup-banner-link {
  color: #3a7afe;
  text-decoration: none;
  margin-left: 4px;
}

.sup-banner-link:hover {
  text-decoration: underline;
}

.sup-status-strip {
  background: #f7f8fa;
  padding: 12px 14px;
  border-radius: 4px;
  font-size: 13px;
  color: #333;
  margin-bottom: 20px;
}

.sup-status-pass {
  color: #27ae60;
  font-weight: 500;
}

.sup-section-bar {
  font-size: 14px;
  font-weight: 600;
  color: #222;
  padding-left: 8px;
  border-left: 3px solid #3a7afe;
  margin-bottom: 16px;
}

.sup-info-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 24px;
  padding-left: 12px;
}

.sup-info-row {
  display: flex;
  align-items: center;
  font-size: 13px;
}

.sup-info-label {
  width: 120px;
  color: #666;
}

.sup-info-val {
  color: #222;
}

.sup-btn-group {
  padding-left: 120px;
  display: flex;
  gap: 10px;
}

.sup-qr-modal-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0 20px;
}

.sup-qr-modal-tip {
  margin: 18px 0 0;
  font-size: 13px;
  color: #555;
  text-align: center;
}

.sup-table-total {
  text-align: right;
  color: #666;
  font-size: 12px;
  margin-top: 10px;
}
</style>
