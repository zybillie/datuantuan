<template>
  <div class="sup-brand-page">
    <div class="sup-page-card">
      <IdentityTabsBar />

      <div class="sup-hero">
        <h2 class="sup-hero-title">
          认证品牌资质立享<span class="sup-hero-blue">两大权益</span>
        </h2>
        <div class="sup-hero-pills">
          <span class="sup-pill"><el-icon><Select /></el-icon> 免费入驻供货商平台</span>
          <span class="sup-pill"><el-icon><Select /></el-icon> 立即解锁找品广场</span>
        </div>
      </div>

      <div class="sup-warn-bar">
        <el-icon color="#fa8c16"><WarningFilled /></el-icon>
        <span>个人主体供货商可按照下方图示提交对应信息认证品牌资质</span>
      </div>

      <div class="sup-guide-grid">
        <!-- 左：认证授权商标 -->
        <div class="sup-guide-col">
          <div class="sup-guide-head">
            <span class="sup-guide-name">认证授权商标</span>
            <span class="sup-tag-gold">xx品牌</span>
            <span class="sup-guide-sub">即商标权利人非当前账号所有人</span>
          </div>
          <div class="sup-guide-box">
            <div class="sup-step-title">第一步：上传商标注册证明等信息</div>
            <div class="sup-step-desc">上传商标基本信息、商标注册证明，并填写准确的商标注册证明有效期</div>
            <div class="sup-mock-form">
              <div class="sup-mock-row"><span class="req">*</span>商标注册号 <span class="sup-mock-input">请输入商标注册号</span></div>
              <div class="sup-mock-row"><span class="req">*</span>商标名 <span class="sup-mock-input">请输入商标名</span></div>
              <div class="sup-mock-row"><span class="req">*</span>品牌LOGO <span class="sup-mock-btn">+ 点击上传</span></div>
              <div class="sup-mock-row"><span class="req">*</span>商标注册证明 <span class="sup-mock-btn">+ 点击上传</span></div>
              <div class="sup-mock-row"><span class="req">*</span>商标注册证明有效期 <span class="sup-mock-input">选择日期</span></div>
            </div>

            <div class="sup-step-title" style="margin-top: 20px">第二步：上传品牌授权证明等信息</div>
            <div class="sup-step-desc">上传品牌授权证明，并填写准确的品牌授权有效期</div>
            <div class="sup-step-warn">
              以三级授权链路举例：需提供商标权利人——&gt;A公司——&gt;B公司——&gt;当前账号所有人姓名+供货商账号ID的完整授权
            </div>
            <div class="sup-mock-form">
              <div class="sup-mock-row"><span class="req">*</span>品牌授权证明 <span class="sup-mock-btn">+ 点击上传</span></div>
              <div class="sup-mock-row"><span class="req">*</span>品牌授权有效期 <span class="sup-mock-input">选择日期</span></div>
            </div>
          </div>
        </div>

        <!-- 右：认证自有商标 -->
        <div class="sup-guide-col">
          <div class="sup-guide-head">
            <span class="sup-guide-name">认证自有商标</span>
            <span class="sup-tag-red">品牌直售</span>
            <span class="sup-guide-sub">即商标权利人是当前账号所有人</span>
          </div>
          <div class="sup-guide-box">
            <div class="sup-step-title">第一步：上传商标注册证明等信息</div>
            <div class="sup-step-desc">上传商标基本信息、商标注册证明，并填写准确的商标注册证明有效期</div>
            <div class="sup-mock-form">
              <div class="sup-mock-row"><span class="req">*</span>商标注册号 <span class="sup-mock-input">请输入商标注册号</span></div>
              <div class="sup-mock-row"><span class="req">*</span>商标名 <span class="sup-mock-input">请输入商标名</span></div>
              <div class="sup-mock-row"><span class="req">*</span>品牌LOGO <span class="sup-mock-btn">+ 点击上传</span></div>
              <div class="sup-mock-row"><span class="req">*</span>商标注册证明 <span class="sup-mock-btn">+ 点击上传</span></div>
              <div class="sup-mock-row"><span class="req">*</span>商标注册证明有效期 <span class="sup-mock-input">选择日期</span></div>
            </div>

            <div class="sup-step-title" style="margin-top: 20px">第二步：等待审核</div>
            <div class="sup-step-desc">
              预计3个工作日内完成审核，如被驳回可在审核记录中查看驳回原因，修改信息后可重新提交
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="sup-sticky-footer">
      <el-button type="primary" size="large" @click="applyVisible = true">立即认证品牌资质</el-button>
    </div>

    <!-- 品牌资质认证申请弹窗 -->
    <el-dialog v-model="applyVisible" title="认证品牌资质" width="600px">
      <el-tabs v-model="brandType">
        <el-tab-pane label="认证授权商标" name="authorized" />
        <el-tab-pane label="认证自有商标" name="owned" />
      </el-tabs>
      <el-form ref="brandFormRef" :model="brandForm" :rules="brandRules" label-width="140px">
        <el-form-item label="商标注册号" prop="regNo">
          <el-input v-model="brandForm.regNo" placeholder="请输入商标注册号" />
        </el-form-item>
        <el-form-item label="商标名" prop="brandName">
          <el-input v-model="brandForm.brandName" placeholder="请输入商标名" />
        </el-form-item>
        <el-form-item label="品牌LOGO" prop="logo">
          <el-input v-model="brandForm.logo" placeholder="请上传品牌LOGO图片" />
        </el-form-item>
        <el-form-item label="商标注册证明" prop="regCert">
          <el-input v-model="brandForm.regCert" placeholder="请上传商标注册证明" />
        </el-form-item>
        <el-form-item label="商标注册证明有效期" prop="regExpire">
          <el-date-picker
            v-model="brandForm.regExpire"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
            style="width: 100%"
          />
        </el-form-item>
        <template v-if="brandType === 'authorized'">
          <el-form-item label="品牌授权证明" prop="authCert">
            <el-input v-model="brandForm.authCert" placeholder="请上传完整链路品牌授权证明" />
          </el-form-item>
          <el-form-item label="品牌授权有效期" prop="authExpire">
            <el-date-picker
              v-model="brandForm.authExpire"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="选择日期"
              style="width: 100%"
            />
          </el-form-item>
        </template>
      </el-form>
      <template #footer>
        <el-button @click="applyVisible = false">取消</el-button>
        <el-button type="primary" @click="submitBrand">提交审核</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import IdentityTabsBar from './IdentityTabsBar.vue'

const applyVisible = ref(false)
const brandType = ref<'authorized' | 'owned'>('authorized')
const brandFormRef = ref<FormInstance>()

const brandForm = reactive({
  regNo: '',
  brandName: '',
  logo: '',
  regCert: '',
  regExpire: '',
  authCert: '',
  authExpire: '',
})

const brandRules = computed<FormRules>(() => ({
  regNo: [{ required: true, message: '请输入商标注册号', trigger: 'blur' }],
  brandName: [{ required: true, message: '请输入商标名', trigger: 'blur' }],
  logo: [{ required: true, message: '请上传品牌LOGO', trigger: 'blur' }],
  regCert: [{ required: true, message: '请上传商标注册证明', trigger: 'blur' }],
  regExpire: [{ required: true, message: '请选择商标注册证明有效期', trigger: 'change' }],
  ...(brandType.value === 'authorized'
    ? {
        authCert: [{ required: true, message: '请上传品牌授权证明', trigger: 'blur' }],
        authExpire: [{ required: true, message: '请选择品牌授权有效期', trigger: 'change' }],
      }
    : {}),
}))

async function submitBrand() {
  if (!brandFormRef.value) return
  await brandFormRef.value.validate((valid) => {
    if (!valid) return
    ElMessage.info('表单校验通过：品牌资质审核需提交真实商标证书，当前演示态未写入')
    applyVisible.value = false
  })
}
</script>

<style scoped>
.sup-brand-page {
  padding-bottom: 64px;
}

.sup-page-card {
  background: #fff;
  border-radius: 4px;
  padding: 12px 24px 28px;
}

.sup-hero {
  text-align: center;
  padding: 12px 0 20px;
}

.sup-hero-title {
  margin: 0 0 12px;
  font-size: 22px;
  font-weight: 700;
  color: #222;
}

.sup-hero-blue {
  color: #3a7afe;
}

.sup-hero-pills {
  display: inline-flex;
  gap: 20px;
  background: #f2f6ff;
  padding: 6px 20px;
  border-radius: 20px;
}

.sup-pill {
  color: #3a7afe;
  font-size: 13px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.sup-warn-bar {
  background: #fff8eb;
  border: 1px solid #ffe4b5;
  border-radius: 4px;
  padding: 9px 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #666;
  margin-bottom: 18px;
}

.sup-guide-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  background: #f5f7fa;
  padding: 16px;
  border-radius: 6px;
}

.sup-guide-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.sup-guide-name {
  font-size: 14px;
  font-weight: 600;
  color: #222;
}

.sup-tag-gold {
  background: #fff3d9;
  color: #d48806;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 3px;
}

.sup-tag-red {
  background: #e64a3b;
  color: #fff;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 3px;
}

.sup-guide-sub {
  font-size: 12px;
  color: #999;
}

.sup-guide-box {
  background: #fff;
  border-radius: 4px;
  padding: 18px 20px;
  min-height: 360px;
}

.sup-step-title {
  font-size: 13px;
  font-weight: 600;
  color: #222;
  margin-bottom: 4px;
}

.sup-step-desc {
  font-size: 12px;
  color: #888;
  margin-bottom: 12px;
}

.sup-step-warn {
  font-size: 11px;
  color: #e64a3b;
  margin-bottom: 10px;
  line-height: 1.5;
}

.sup-mock-form {
  border: 1px dashed #b9d1ff;
  border-radius: 4px;
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sup-mock-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #555;
}

.req {
  color: #e64a3b;
}

.sup-mock-input {
  flex: 1;
  border: 1px solid #e4e7ed;
  border-radius: 3px;
  padding: 4px 8px;
  color: #bbb;
  background: #fafafa;
}

.sup-mock-btn {
  border: 1px solid #dcdfe6;
  border-radius: 3px;
  padding: 3px 10px;
  color: #555;
  background: #fff;
}

.sup-sticky-footer {
  position: fixed;
  left: 152px;
  right: 0;
  bottom: 0;
  height: 58px;
  background: #fff;
  border-top: 1px solid #e8eaed;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 15;
}
</style>
