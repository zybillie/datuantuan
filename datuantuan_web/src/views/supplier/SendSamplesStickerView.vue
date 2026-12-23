<template>
  <div class="sup-st-page">
    <!-- 介绍态（默认） -->
    <template v-if="!making">
      <div class="sup-st-intro">
        <div class="sup-st-hero">
          <div class="sup-st-hero-title">产品寄样贴纸</div>
          <div class="sup-st-hero-sub">你的寄样好帮手</div>
        </div>

        <div class="sup-st-pain">
          <div class="sup-st-pain-text">
            <div>还在为寄样后石沉大海<span class="sup-blue">没有反馈而困扰么？</span></div>
            <div>还在辛苦准备小纸条写寄样产品的信息么？</div>
          </div>
          <div class="sup-st-pain-badge">
            <el-icon :size="48" color="#d9822b"><Box /></el-icon>
          </div>
        </div>

        <div class="sup-st-feature">
          <div class="sup-st-preview-card">
            <div class="sup-st-preview-head">寄样贴纸</div>
            <div class="sup-st-preview-sub">扫码联系供货商 · 一键开团</div>
            <div class="sup-st-qr-row">
              <div class="sup-st-qr-box">素材团码</div>
              <div class="sup-st-qr-box">微信二维码</div>
            </div>
          </div>
          <div class="sup-st-feature-text">
            <h3>来试试<span class="sup-blue">寄样贴纸</span>功能吧！</h3>
            <p>
              选择你寄样的产品对应的团购或素材团<br />
              填写好你的微信联系方式<br />
              即可<span class="sup-blue">一键生成</span>寄样贴纸！
            </p>
          </div>
        </div>
      </div>

      <div class="sup-sticky-footer">
        <el-button type="primary" size="large" @click="making = true">制作寄样贴纸</el-button>
      </div>
    </template>

    <!-- 制作寄样贴纸子视图 -->
    <template v-else>
      <div class="sup-st-make-card">
        <div class="sup-st-make-head">
          <span class="sup-st-make-title">制作寄样贴纸</span>
          <a href="javascript:;" class="sup-link" @click.prevent="making = false">返回介绍页</a>
        </div>

        <div class="sup-st-row">
          <label class="sup-st-label">选择素材团</label>
          <div class="sup-st-field">
            <el-button @click="qaPickerVisible = true">添加素材团</el-button>
            <div class="sup-st-hint">请选择寄样产品对应的素材团</div>
          </div>
        </div>

        <div class="sup-st-row">
          <label class="sup-st-label"><span class="req">*</span>上传微信二维码</label>
          <div class="sup-st-field">
            <div v-if="qrPreviewUrl" class="sup-qr-preview">
              <img :src="qrPreviewUrl" alt="微信二维码" />
              <el-button link type="danger" @click="qrPreviewUrl = ''">重新上传</el-button>
            </div>
            <label v-else class="sup-qr-upload">
              <input type="file" accept=".jpg,.jpeg,.png" hidden @change="onQrSelect" />
              <el-icon :size="24" color="#bbb"><Plus /></el-icon>
              <span>上传图片</span>
            </label>
            <div v-if="qrError" class="sup-err">{{ qrError }}</div>
          </div>
        </div>

        <div class="sup-st-rules">
          <div class="sup-st-rules-title">使用说明</div>
          <ol class="sup-st-rules-list">
            <li>素材团不是必选项，如果寄样产品还没有对应的素材团，也可只上传微信二维码直接生成寄样贴纸，但此时无法选择有商品图的贴纸样式。</li>
            <li>点击生成按钮可预览样式，选择心仪的贴纸样式下载。</li>
            <li>下载好贴纸素材后可去打印店制作成贴纸或卡片，推荐打印大小为70*107mm。</li>
            <li>打印完毕后，将贴纸贴在产品包裹上或将卡片放置在产品的包裹内。</li>
          </ol>
        </div>
      </div>

      <div class="sup-sticky-footer">
        <el-button type="primary" size="large" @click="generateSticker">制作寄样贴纸</el-button>
      </div>
    </template>

    <!-- 添加素材团弹窗 -->
    <el-dialog v-model="qaPickerVisible" title="选择素材团" width="520px">
      <el-empty description="当前暂无已配置的素材团" :image-size="68" />
      <template #footer>
        <el-button @click="qaPickerVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 贴纸预览弹窗 -->
    <el-dialog v-model="previewVisible" title="寄样贴纸样式预览（70×107mm）" width="420px">
      <div class="sup-sticker-result">
        <div class="sup-sticker-shop">{{ account.nickName }}</div>
        <div class="sup-sticker-sub">扫码添加供货商微信，咨询寄样合作</div>
        <img v-if="qrPreviewUrl" :src="qrPreviewUrl" alt="微信二维码" class="sup-sticker-qr" />
      </div>
      <template #footer>
        <el-button type="primary" @click="previewVisible = false">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { SAMPLE_STICKER_INFO, SUPPLIER_ACCOUNT } from '@/api/supplier/trackAData'

const account = SUPPLIER_ACCOUNT
const making = ref(false)
const qaPickerVisible = ref(false)
const previewVisible = ref(false)
const qrPreviewUrl = ref(SAMPLE_STICKER_INFO.personal_wx_qr_code || '')
const qrError = ref('')

function onQrSelect(e: Event) {
  const input = e.target as HTMLInputElement
  const f = input.files?.[0]
  if (f) {
    qrPreviewUrl.value = URL.createObjectURL(f)
    qrError.value = ''
  }
  input.value = ''
}

function generateSticker() {
  if (!qrPreviewUrl.value) {
    qrError.value = '请先上传微信二维码'
    ElMessage.error('请上传微信二维码后再生成寄样贴纸')
    return
  }
  previewVisible.value = true
}
</script>

<style scoped>
.sup-st-page {
  padding-bottom: 66px;
}

.sup-st-intro {
  max-width: 900px;
  margin: 0 auto;
  background: #fff;
  border-radius: 4px;
  overflow: hidden;
}

.sup-st-hero {
  background: linear-gradient(110deg, #2b7cff 0%, #5ea0ff 55%, #2365e8 100%);
  color: #fff;
  padding: 40px 60px;
}

.sup-st-hero-title {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 8px;
}

.sup-st-hero-sub {
  font-size: 16px;
  opacity: 0.92;
}

.sup-st-pain {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 48px 64px;
  background: #fff;
}

.sup-st-pain-text {
  font-size: 18px;
  font-weight: 600;
  color: #222;
  line-height: 2;
}

.sup-st-pain-badge {
  width: 96px;
  height: 96px;
  border-radius: 16px;
  background: #fff7eb;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sup-blue {
  color: #3a7afe;
}

.sup-st-feature {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 48px;
  padding: 40px 60px;
  background: #f5f6f8;
}

.sup-st-preview-card {
  width: 210px;
  background: linear-gradient(180deg, #eafaf0 0%, #fff 100%);
  border: 2px solid #d7e7ff;
  border-radius: 10px;
  padding: 18px 14px;
  text-align: center;
}

.sup-st-preview-head {
  font-weight: 700;
  color: #1c5f3a;
  font-size: 15px;
  margin-bottom: 4px;
}

.sup-st-preview-sub {
  font-size: 11px;
  color: #666;
  margin-bottom: 14px;
}

.sup-st-qr-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.sup-st-qr-box {
  height: 76px;
  border: 1px dashed #82c89c;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: #3c7d55;
  background: #fff;
}

.sup-st-feature-text h3 {
  margin: 0 0 10px;
  font-size: 20px;
  color: #222;
}

.sup-st-feature-text p {
  margin: 0;
  font-size: 13px;
  color: #555;
  line-height: 2;
}

.sup-st-make-card {
  max-width: 900px;
  margin: 0 auto;
  background: #fff;
  border-radius: 4px;
  padding: 24px 32px 32px;
}

.sup-st-make-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 14px;
  border-bottom: 1px solid #f0f1f4;
  margin-bottom: 22px;
}

.sup-st-make-title {
  font-size: 16px;
  font-weight: 600;
  color: #222;
}

.sup-link {
  color: #3a7afe;
  text-decoration: none;
  font-size: 13px;
}

.sup-st-row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 22px;
}

.sup-st-label {
  width: 120px;
  text-align: right;
  font-size: 13px;
  color: #555;
  padding-top: 6px;
  flex-shrink: 0;
}

.req {
  color: #e64a3b;
  margin-right: 2px;
}

.sup-st-field {
  flex: 1;
}

.sup-st-hint {
  margin-top: 6px;
  font-size: 12px;
  color: #999;
}

.sup-qr-upload {
  width: 104px;
  height: 104px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  background: #fafafa;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 12px;
  color: #888;
  cursor: pointer;
}

.sup-qr-upload:hover {
  border-color: #3a7afe;
}

.sup-qr-preview {
  display: flex;
  align-items: flex-end;
  gap: 12px;
}

.sup-qr-preview img {
  width: 104px;
  height: 104px;
  object-fit: contain;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}

.sup-err {
  color: #e64a3b;
  font-size: 12px;
  margin-top: 6px;
}

.sup-st-rules {
  background: #f7f8fa;
  border-radius: 4px;
  padding: 16px 20px;
  margin-top: 12px;
}

.sup-st-rules-title {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.sup-st-rules-list {
  margin: 0;
  padding-left: 18px;
  font-size: 12px;
  color: #666;
  line-height: 1.9;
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

.sup-sticker-result {
  text-align: center;
  padding: 16px;
  background: #f3fbf6;
  border-radius: 8px;
}

.sup-sticker-shop {
  font-size: 16px;
  font-weight: 700;
  color: #164f33;
  margin-bottom: 4px;
}

.sup-sticker-sub {
  font-size: 12px;
  color: #666;
  margin-bottom: 14px;
}

.sup-sticker-qr {
  width: 160px;
  height: 160px;
  object-fit: contain;
  background: #fff;
  padding: 8px;
  border-radius: 6px;
}
</style>
