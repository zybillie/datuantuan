<template>
  <div class="dtt-page">
    <el-card shadow="never">
      <div class="page-head">
        <h2 class="page-title">功能反馈</h2>
        <el-button link type="primary" @click="historyDrawerVisible = true">查看反馈记录 &gt;</el-button>
      </div>

      <el-form ref="formRef" :model="form" :rules="rules" label-width="110px" class="feedback-form">
        <el-form-item label="类型及内容" prop="content" required>
          <div class="type-row">
            <el-radio-group v-model="form.type">
              <el-radio-button v-for="t in feedbackTypes" :key="t" :label="t" />
            </el-radio-group>
          </div>
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="6"
            maxlength="500"
            show-word-limit
            placeholder="请选择类型并输入10个字以上的问题描述或建议；您的每条建议我们都很重视，足够详细的描述产品经理可能直接联系你哦~"
          />
        </el-form-item>

        <el-form-item label="相关截图">
          <el-upload
            action="#"
            list-type="picture-card"
            :auto-upload="false"
            :limit="5"
            v-model:file-list="fileList"
          >
            <span class="upload-plus">+ 上传截图</span>
          </el-upload>
        </el-form-item>

        <el-form-item label="联系方式">
          <div class="contact-grid">
            <el-input v-model="form.contactName" placeholder="联系人" style="width: 220px" />
            <el-input v-model="form.contactPhone" placeholder="联系电话" style="width: 240px" />
          </div>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="submitFeedback">提交</el-button>
        </el-form-item>
      </el-form>
    </el-card>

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
import { ElMessage, type FormInstance, type UploadUserFile } from 'element-plus'

const feedbackTypes = ['功能异常', '优化建议', '新功能建议', '投诉', '其他']
const formRef = ref<FormInstance>()
const fileList = ref<UploadUserFile[]>([])
const historyDrawerVisible = ref(false)
const records = ref<Array<{ createdAt: string; type: string; content: string }>>([])

const form = reactive({
  type: '功能异常',
  content: '',
  contactName: '',
  contactPhone: ''
})

const rules = {
  content: [
    { required: true, message: '请输入10个字以上的问题描述或建议', trigger: 'blur' },
    { min: 10, message: '请输入至少10个字的问题描述或建议', trigger: 'blur' }
  ]
}

async function submitFeedback() {
  const ok = await formRef.value?.validate().catch(() => false)
  if (!ok) return
  records.value.unshift({
    createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    type: form.type,
    content: form.content.trim()
  })
  form.content = ''
  fileList.value = []
  ElMessage.success('反馈已提交，感谢您的建议')
}
</script>

<style scoped lang="scss">
.page-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
.page-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #111827;
}
.feedback-form {
  max-width: 760px;
}
.type-row {
  width: 100%;
  margin-bottom: 12px;
}
.contact-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.upload-plus {
  font-size: 13px;
  color: #6b7280;
}
</style>
