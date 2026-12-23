<template>
  <div class="sup-st-page">
    <!-- 介绍态（默认） -->
    <template v-if="!making">
      <div class="sup-st-intro">
        <div class="sup-st-hero">
          <div class="sup-st-hero-left">
            <div class="sup-st-hero-title">产品寄样贴纸</div>
            <div class="sup-st-hero-sub">你的寄样好帮手</div>
          </div>
          <!-- 精绘 SVG：电脑贴纸界面 + 寄样纸箱 + 供货商人物 -->
          <svg viewBox="0 0 320 150" width="300" height="140" class="sup-hero-svg" aria-label="产品寄样贴纸示意图">
            <rect x="44" y="14" width="186" height="114" rx="10" fill="#1e293b" stroke="#93c5fd" stroke-width="2" />
            <rect x="54" y="24" width="166" height="94" rx="5" fill="#f8fafc" />
            <rect x="64" y="34" width="54" height="8" rx="3" fill="#cbd5e1" />
            <rect x="64" y="48" width="44" height="6" rx="2" fill="#e2e8f0" />
            <rect x="64" y="60" width="48" height="22" rx="4" fill="#eff6ff" stroke="#93c5fd" />
            <!-- 屏幕上绿色寄样贴纸卡片 -->
            <rect x="124" y="28" width="76" height="84" rx="6" fill="#ecfdf5" stroke="#34d399" stroke-width="1.5" />
            <rect x="142" y="36" width="40" height="6" rx="3" fill="#10b981" />
            <rect x="132" y="50" width="26" height="26" rx="3" fill="#fff" stroke="#10b981" />
            <circle cx="145" cy="63" r="6" fill="#22c55e" />
            <rect x="164" y="50" width="26" height="26" rx="3" fill="#fff" stroke="#10b981" />
            <rect x="171" y="57" width="12" height="12" fill="#1e293b" rx="2" />
            <rect x="142" y="88" width="40" height="12" rx="3" fill="#3a7afe" />
            <!-- 左下角快递纸箱 -->
            <polygon points="18,104 54,90 88,104 54,118" fill="#f5c07a" />
            <polygon points="18,104 54,118 54,146 18,132" fill="#d99748" />
            <polygon points="88,104 54,118 54,146 88,132" fill="#e8ac61" />
            <line x1="36" y1="97" x2="70" y2="111" stroke="#b9772a" stroke-width="3" />
            <!-- 右侧点赞人物 -->
            <circle cx="264" cy="48" r="16" fill="#fcd5b5" />
            <path d="M249 44c3-14 27-14 30 0z" fill="#4b3621" />
            <rect x="242" y="68" width="44" height="58" rx="12" fill="#475569" />
            <path d="M258 68l6 18 6-18z" fill="#fff" />
            <circle cx="236" cy="84" r="7" fill="#fcd5b5" />
          </svg>
        </div>

        <div class="sup-st-pain">
          <div class="sup-st-pain-text">
            <div>还在为寄样后石沉大海<span class="sup-blue">没有反馈而困扰么？</span></div>
            <div>还在辛苦准备小纸条写寄样产品的信息么？</div>
          </div>
          <!-- 精绘 SVG：疑问人物 + 堆叠纸箱 + 问号 -->
          <svg viewBox="0 0 260 175" width="240" height="160" aria-label="寄样痛点插画">
            <text x="96" y="34" font-size="24" font-weight="700" fill="#6b7280">?</text>
            <text x="122" y="26" font-size="28" font-weight="700" fill="#4b5563">?</text>
            <text x="148" y="36" font-size="24" font-weight="700" fill="#6b7280">?</text>
            <!-- 左侧纸箱堆 -->
            <rect x="24" y="106" width="52" height="44" rx="3" fill="#e6b072" stroke="#c88e4e" />
            <rect x="40" y="76" width="44" height="34" rx="3" fill="#f0c38e" stroke="#c88e4e" />
            <!-- 右侧纸箱堆 -->
            <rect x="174" y="104" width="56" height="46" rx="3" fill="#e6b072" stroke="#c88e4e" />
            <rect x="182" y="74" width="44" height="34" rx="3" fill="#f0c38e" stroke="#c88e4e" />
            <!-- 中间人物 -->
            <circle cx="130" cy="56" r="14" fill="#fcd5b5" />
            <path d="M116 52c4-12 24-12 28 0z" fill="#3f2e21" />
            <rect x="114" y="74" width="32" height="40" rx="8" fill="#64748b" />
            <line x1="122" y1="114" x2="120" y2="152" stroke="#334155" stroke-width="8" stroke-linecap="round" />
            <line x1="138" y1="114" x2="140" y2="152" stroke="#334155" stroke-width="8" stroke-linecap="round" />
          </svg>
        </div>

        <div class="sup-st-feature">
          <div class="sup-st-feature-art">
            <!-- 精绘 SVG：后台配置卡片 + 70×107mm 贴纸样例 -->
            <svg viewBox="0 0 340 190" width="320" height="178" aria-label="寄样贴纸功能预览">
              <!-- 底层配置卡片 -->
              <rect x="8" y="12" width="224" height="156" rx="6" fill="#fff" stroke="#e2e8f0" stroke-width="1.5" />
              <text x="22" y="32" font-size="11" font-weight="600" fill="#334155">制作寄样贴纸</text>
              <rect x="22" y="44" width="48" height="16" rx="3" fill="#f1f5f9" />
              <rect x="78" y="44" width="60" height="16" rx="3" fill="#fff" stroke="#cbd5e1" />
              <text x="86" y="55" font-size="9" fill="#475569">+ 添加素材团</text>
              <rect x="78" y="72" width="44" height="44" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="3 2" />
              <text x="86" y="98" font-size="8" fill="#94a3b8">上传图片</text>
              <rect x="22" y="126" width="196" height="30" rx="4" fill="#f8fafc" />
              <rect x="30" y="134" width="140" height="5" rx="2" fill="#cbd5e1" />
              <rect x="30" y="144" width="110" height="5" rx="2" fill="#e2e8f0" />

              <!-- 前景 70*107mm 寄样贴纸样例 -->
              <rect x="206" y="24" width="118" height="158" rx="10" fill="url(#stickerGrad)" stroke="#93c5fd" stroke-width="2" />
              <defs>
                <linearGradient id="stickerGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#e8f9ee" />
                  <stop offset="100%" stop-color="#ffffff" />
                </linearGradient>
              </defs>
              <text x="265" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">寄样贴纸</text>
              <text x="265" y="67" text-anchor="middle" font-size="8" fill="#4b5563">长按识别或扫码联系供货商</text>
              <rect x="218" y="80" width="42" height="42" rx="4" fill="#fff" stroke="#22c55e" />
              <circle cx="239" cy="101" r="12" fill="#22c55e" />
              <rect x="270" y="80" width="42" height="42" rx="4" fill="#fff" stroke="#22c55e" />
              <rect x="280" y="90" width="22" height="22" rx="3" fill="#1f2937" />
              <text x="239" y="136" text-anchor="middle" font-size="8" fill="#64748b">素材团码</text>
              <text x="291" y="136" text-anchor="middle" font-size="8" fill="#64748b">微信二维码</text>
              <text x="265" y="164" text-anchor="middle" font-size="8" fill="#94a3b8">推荐打印尺寸 70×107mm</text>
            </svg>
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
        <el-button type="primary" size="large" @click="enterMakeMode">制作寄样贴纸</el-button>
      </div>
    </template>

    <!-- 制作寄样贴纸子视图（无多余返回按钮，头部面包屑为「寄样贴纸 > 制作寄样贴纸」） -->
    <template v-else>
      <div class="sup-st-make-card">
        <div class="sup-st-make-head">
          <span class="sup-st-make-title">
            制作寄样贴纸
            <el-tooltip content="上传微信二维码即可一键生成70*107mm寄样贴纸" placement="top">
              <el-icon class="sup-q-icon"><QuestionFilled /></el-icon>
            </el-tooltip>
          </span>
        </div>

        <div class="sup-st-row">
          <label class="sup-st-label">选择素材团</label>
          <div class="sup-st-field">
            <el-button @click="qaPickerVisible = true">+ 添加素材团</el-button>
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
              <el-icon :size="24" color="#bbb"><Upload /></el-icon>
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
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { SAMPLE_STICKER_INFO, SUPPLIER_ACCOUNT } from '@/api/supplier/trackAData'

const route = useRoute()
const router = useRouter()
const account = SUPPLIER_ACCOUNT

const making = computed(() => route.query.mode === 'make')
const qaPickerVisible = ref(false)
const previewVisible = ref(false)
const qrPreviewUrl = ref(SAMPLE_STICKER_INFO.personal_wx_qr_code || '')
const qrError = ref('')

function enterMakeMode() {
  router.push({ path: '/supplier/send_samples_sticker', query: { mode: 'make' } })
}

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
  padding: 26px 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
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

.sup-hero-svg {
  flex-shrink: 0;
}

.sup-st-pain {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 36px 56px;
  background: #fff;
}

.sup-st-pain-text {
  font-size: 18px;
  font-weight: 600;
  color: #222;
  line-height: 2;
}

.sup-blue {
  color: #3a7afe;
}

.sup-st-feature {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 36px;
  padding: 34px 48px;
  background: #f5f6f8;
}

.sup-st-feature-art {
  flex-shrink: 0;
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
  max-width: 1120px;
  margin: 0 auto;
  background: #fff;
  border-radius: 4px;
  padding: 22px 28px 32px;
}

.sup-st-make-head {
  display: flex;
  align-items: center;
  margin-bottom: 22px;
}

.sup-st-make-title {
  font-size: 15px;
  font-weight: 600;
  color: #222;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.sup-q-icon {
  color: #aaa;
  font-size: 14px;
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
