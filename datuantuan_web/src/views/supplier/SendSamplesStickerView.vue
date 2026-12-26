<template>
  <div class="sup-st-page">
    <!-- 介绍态（默认） -->
    <template v-if="!making">
      <div class="sup-st-intro">
        <!-- 顶部蓝色渐变 Banner（对齐原站：左侧标题 + 右侧平板界面/弹出贴纸/纸箱/点赞商务人物） -->
        <div class="sup-st-hero">
          <div class="sup-st-hero-left">
            <div class="sup-st-hero-title">产品寄样贴纸</div>
            <div class="sup-st-hero-sub">你的寄样好帮手</div>
          </div>
          <svg viewBox="0 0 420 176" width="410" height="172" class="sup-hero-svg" aria-label="产品寄样贴纸示意图">
            <defs>
              <linearGradient id="heroCardGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#e5fbec" />
                <stop offset="55%" stop-color="#ffffff" />
                <stop offset="100%" stop-color="#e7f9ee" />
              </linearGradient>
              <linearGradient id="heroScreenBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#2b3340" />
                <stop offset="100%" stop-color="#191f28" />
              </linearGradient>
            </defs>
            <!-- 平板外框 -->
            <rect x="66" y="10" width="222" height="166" rx="12" fill="#111827" stroke="#60a5fa" stroke-width="1.5" />
            <rect x="76" y="20" width="202" height="156" rx="5" fill="#4b5563" />
            <!-- 左侧后台灰栏 -->
            <rect x="76" y="20" width="22" height="156" fill="#2c333f" />
            <rect x="81" y="32" width="12" height="4" rx="2" fill="#64748b" />
            <rect x="81" y="44" width="12" height="4" rx="2" fill="#64748b" />
            <rect x="81" y="56" width="12" height="4" rx="2" fill="#3a7afe" />
            <rect x="81" y="68" width="12" height="4" rx="2" fill="#64748b" />
            <!-- 后台表单底纹 -->
            <rect x="104" y="28" width="168" height="148" rx="3" fill="#6b7280" opacity="0.55" />
            <rect x="112" y="38" width="44" height="6" rx="2" fill="#9ca3af" />
            <rect x="112" y="52" width="32" height="5" rx="2" fill="#9ca3af" />
            <rect x="112" y="66" width="36" height="20" rx="2" fill="#9ca3af" opacity="0.6" />
            <!-- 居中的绿色寄样贴纸弹出卡片 -->
            <rect x="148" y="38" width="76" height="106" rx="5" fill="url(#heroCardGrad)" stroke="#d1fae5" stroke-width="1.5" />
            <rect x="172" y="46" width="28" height="5" rx="2" fill="#15803d" />
            <rect x="164" y="55" width="44" height="3" rx="1.5" fill="#6ee7b7" />
            <!-- 左码（绿色团购小程序码） -->
            <rect x="155" y="68" width="28" height="28" rx="3" fill="#fff" stroke="#86efac" />
            <circle cx="169" cy="82" r="10" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="3 1.5" />
            <circle cx="169" cy="82" r="5" fill="#22c55e" />
            <!-- 右码（微信二维码） -->
            <rect x="189" y="68" width="28" height="28" rx="3" fill="#fff" stroke="#86efac" />
            <rect x="193" y="72" width="7" height="7" fill="#1f2937" />
            <rect x="206" y="72" width="7" height="7" fill="#1f2937" />
            <rect x="193" y="85" width="7" height="7" fill="#1f2937" />
            <rect x="202" y="81" width="5" height="5" fill="#22c55e" />
            <rect x="208" y="87" width="5" height="5" fill="#1f2937" />
            <!-- 底部蓝色按钮 -->
            <rect x="160" y="150" width="52" height="14" rx="3" fill="#3a7afe" />
            <rect x="172" y="155" width="28" height="4" rx="2" fill="#dbeafe" />
            <!-- 左下角3D快递纸箱 -->
            <polygon points="34,132 76,120 112,132 70,144" fill="#f3c485" />
            <polygon points="34,132 70,144 70,176 34,176" fill="#d99a4e" />
            <polygon points="112,132 70,144 70,176 112,176" fill="#e8ae66" />
            <polygon points="52,126 62,123 94,135 84,138" fill="#c68336" />
            <!-- 右侧点赞商务人物 -->
            <circle cx="316" cy="70" r="16" fill="#f9cba7" />
            <path d="M300 66c3-14 29-15 32-1-4-4-11-5-17-4-6 0-11 2-15 5z" fill="#4a3423" />
            <!-- 眼镜 -->
            <rect x="305" y="67" width="9" height="6" rx="2" fill="none" stroke="#334155" stroke-width="1.4" />
            <rect x="318" y="67" width="9" height="6" rx="2" fill="none" stroke="#334155" stroke-width="1.4" />
            <line x1="314" y1="70" x2="318" y2="70" stroke="#334155" stroke-width="1.4" />
            <!-- 微笑 -->
            <path d="M312 78c3 2.5 6 2.5 9 0" fill="none" stroke="#9a5b3b" stroke-width="1.5" stroke-linecap="round" />
            <!-- 西装与领带 -->
            <path d="M294 92c2-7 10-10 22-10s20 3 22 10l8 84h-60z" fill="#4b5563" />
            <polygon points="309,86 316,118 323,86" fill="#fff" />
            <polygon points="314,90 318,90 319,112 316,117 313,112" fill="#1e293b" />
            <!-- 点赞左手 -->
            <circle cx="288" cy="112" r="9" fill="#f9cba7" />
            <rect x="285" y="99" width="5" height="10" rx="2.5" fill="#f9cba7" />
            <!-- 装饰星光 -->
            <path d="M352 68l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fde68a" />
            <circle cx="342" cy="54" r="2.5" fill="#bae6fd" />
          </svg>
        </div>

        <!-- 中部白色痛点区（对齐原站：左侧两行痛点文案 + 右侧三问号与纸箱堆里的焦虑人物） -->
        <div class="sup-st-pain">
          <div class="sup-st-pain-text">
            <div>还在为寄样后石沉大海<span class="sup-blue">没有反馈而困扰么？</span></div>
            <div>还在辛苦准备小纸条写寄样产品的信息么？</div>
          </div>
          <svg viewBox="0 0 300 205" width="290" height="198" aria-label="寄样痛点插画">
            <ellipse cx="150" cy="190" rx="115" ry="9" fill="#eef1f5" />
            <!-- 三个灰黑色问号 -->
            <text x="108" y="48" font-size="30" font-weight="800" fill="#6b7280" transform="rotate(-18 108 48)">?</text>
            <text x="142" y="34" font-size="34" font-weight="800" fill="#4b5563">?</text>
            <text x="176" y="46" font-size="30" font-weight="800" fill="#6b7280" transform="rotate(16 176 46)">?</text>

            <!-- 左侧纸箱堆（多箱立体叠放） -->
            <rect x="34" y="138" width="56" height="48" rx="2" fill="#d9a166" stroke="#b97f43" stroke-width="1" />
            <rect x="88" y="138" width="20" height="48" fill="#c78d52" />
            <rect x="48" y="96" width="54" height="42" rx="2" fill="#e5b47c" stroke="#c38a4e" stroke-width="1" />
            <rect x="102" y="96" width="16" height="42" fill="#d19a60" />
            <rect x="64" y="64" width="44" height="32" rx="2" fill="#ecc08e" stroke="#c89258" stroke-width="1" />
            <rect x="82" y="64" width="8" height="10" fill="#b97f43" opacity="0.6" />

            <!-- 右侧纸箱堆（多箱立体叠放） -->
            <rect x="186" y="138" width="58" height="48" rx="2" fill="#d9a166" stroke="#b97f43" stroke-width="1" />
            <rect x="244" y="138" width="22" height="48" fill="#c78d52" />
            <rect x="196" y="96" width="54" height="42" rx="2" fill="#e5b47c" stroke="#c38a4e" stroke-width="1" />
            <rect x="250" y="96" width="14" height="42" fill="#d19a60" />
            <rect x="206" y="62" width="40" height="34" rx="2" fill="#ecc08e" stroke="#c89258" stroke-width="1" />
            <rect x="222" y="62" width="8" height="10" fill="#b97f43" opacity="0.6" />

            <!-- 中间双臂抱胸的焦虑人物 -->
            <circle cx="150" cy="64" r="14" fill="#f9cba7" />
            <path d="M135 61c3-13 27-14 30 0-4-4-9-5-15-5-6 0-11 1-15 5z" fill="#4a3423" />
            <!-- 皱眉表情 -->
            <path d="M143 63l4 1.5M157 63l-4 1.5" stroke="#4a3423" stroke-width="1.4" stroke-linecap="round" />
            <circle cx="145" cy="67" r="1.3" fill="#1e293b" />
            <circle cx="155" cy="67" r="1.3" fill="#1e293b" />
            <path d="M147 73c2-1.5 4-1.5 6 0" fill="none" stroke="#9a5b3b" stroke-width="1.3" stroke-linecap="round" />
            <!-- 深灰马甲 + 抱胸双臂 -->
            <path d="M133 82c2-4 8-6 17-6s15 2 17 6l3 42h-40z" fill="#4b5563" />
            <path d="M144 80l6 10 6-10z" fill="#e2e8f0" />
            <rect x="134" y="96" width="32" height="11" rx="5" fill="#6b7280" stroke="#374151" stroke-width="1" />
            <!-- 深蓝长裤与双鞋 -->
            <path d="M136 124h13l-2 60h-10z" fill="#2b3d59" />
            <path d="M151 124h13l1 60h-10z" fill="#25354e" />
            <ellipse cx="141" cy="186" rx="7" ry="3.5" fill="#1e293b" />
            <ellipse cx="159" cy="186" rx="7" ry="3.5" fill="#1e293b" />
          </svg>
        </div>

        <!-- 底部浅灰功能展示区（对齐原站：左侧后台卡片 + 叠加双码贴纸预览，右侧文案） -->
        <div class="sup-st-feature">
          <div class="sup-st-feature-art">
            <svg viewBox="0 0 390 220" width="380" height="214" aria-label="寄样贴纸功能预览">
              <defs>
                <linearGradient id="stickerPreviewBg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#c9f4da" />
                  <stop offset="35%" stop-color="#ffffff" />
                  <stop offset="70%" stop-color="#ffffff" />
                  <stop offset="100%" stop-color="#d2f7e1" />
                </linearGradient>
                <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#1e293b" flood-opacity="0.12" />
                </filter>
              </defs>
              <!-- 底层白色后台界面卡 -->
              <rect x="10" y="14" width="268" height="176" rx="4" fill="#fff" stroke="#e5e7eb" stroke-width="1" />
              <text x="24" y="34" font-size="10" font-weight="600" fill="#334155">制作寄样贴纸</text>
              <line x1="20" y1="42" x2="268" y2="42" stroke="#f1f5f9" stroke-width="1" />
              <!-- 选择素材团行 -->
              <text x="28" y="60" font-size="8" fill="#64748b">选择素材团</text>
              <rect x="82" y="50" width="54" height="15" rx="2" fill="#fff" stroke="#d1d5db" />
              <text x="89" y="60" font-size="7.5" fill="#475569">+ 添加团购</text>
              <text x="82" y="74" font-size="6.5" fill="#94a3b8">请选择寄样产品对应的素材团（可选）</text>
              <!-- 上传微信二维码行 -->
              <text x="24" y="96" font-size="8" fill="#64748b">上传微信二维码</text>
              <rect x="82" y="84" width="42" height="42" rx="3" fill="#fafafa" stroke="#d1d5db" stroke-dasharray="2.5 2" />
              <text x="103" y="106" text-anchor="middle" font-size="11" fill="#9ca3af">↑</text>
              <text x="103" y="118" text-anchor="middle" font-size="6.5" fill="#9ca3af">上传图片</text>
              <text x="82" y="135" font-size="6.5" fill="#94a3b8">仅支持上传微信个人二维码或企业微信二维码</text>
              <!-- 使用说明块 -->
              <rect x="22" y="144" width="242" height="38" rx="3" fill="#f8fafc" />
              <text x="28" y="155" font-size="7.5" font-weight="600" fill="#475569">使用说明</text>
              <text x="28" y="165" font-size="6" fill="#94a3b8">1. 素材团不是必选项，也可只上传微信二维码直接生成寄样贴纸。</text>
              <text x="28" y="174" font-size="6" fill="#94a3b8">2. 下载后可制作成贴纸或卡片，推荐打印尺寸 70*107mm。</text>

              <!-- 叠加在右下方的竖版薄荷绿寄样贴纸卡 -->
              <g filter="url(#cardShadow)">
                <rect x="234" y="28" width="124" height="176" rx="10" fill="url(#stickerPreviewBg)" stroke="#93c5fd" stroke-width="2" />
                <text x="296" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">寄样贴纸</text>
                <text x="296" y="70" text-anchor="middle" font-size="7" fill="#64748b">长按识别或微信扫码联系供货商</text>
                <!-- 左码：小程序圆码 + 绿色四角框 -->
                <path d="M248 86v-5h5M287 81h5v5M248 122v5h5M287 127h5v-5" fill="none" stroke="#22c55e" stroke-width="1.5" />
                <circle cx="270" cy="104" r="16" fill="#fff" stroke="#22c55e" stroke-width="1.5" stroke-dasharray="3 1.5" />
                <circle cx="270" cy="104" r="9" fill="#22c55e" />
                <path d="M270 108c-2.5-2-4-3.3-4-5a2.2 2.2 0 0 1 4-1.2 2.2 2.2 0 0 1 4 1.2c0 1.7-1.5 3-4 5z" fill="#fff" />
                <!-- 右码：微信二维码 + 绿色四角框 -->
                <path d="M300 86v-5h5M339 81h5v5M300 122v5h5M339 127h5v-5" fill="none" stroke="#22c55e" stroke-width="1.5" />
                <rect x="304" y="86" width="36" height="36" rx="2" fill="#fff" stroke="#e2e8f0" />
                <rect x="308" y="90" width="9" height="9" fill="#1e293b" />
                <rect x="327" y="90" width="9" height="9" fill="#1e293b" />
                <rect x="308" y="109" width="9" height="9" fill="#1e293b" />
                <rect x="319" y="101" width="6" height="6" fill="#22c55e" rx="1" />
                <rect x="327" y="109" width="4" height="4" fill="#1e293b" />
                <rect x="332" y="114" width="4" height="4" fill="#1e293b" />
                <!-- 下方小字说明 -->
                <text x="270" y="140" text-anchor="middle" font-size="6.5" fill="#64748b">微信扫码看货开团</text>
                <text x="322" y="140" text-anchor="middle" font-size="6.5" fill="#64748b">扫码添加供货商微信</text>
                <rect x="256" y="160" width="80" height="22" rx="4" fill="#ecfdf5" />
                <text x="296" y="174" text-anchor="middle" font-size="7" fill="#15803d">大团团供货商寄样专用</text>
              </g>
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

      <div class="sup-st-bottom-bar">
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
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { SAMPLE_STICKER_INFO } from '@/api/supplier/trackAData'
import { loadSupplierAccount, useSupplierAccount } from '@/api/supplier/session'

const route = useRoute()
const router = useRouter()
const account = useSupplierAccount()

onMounted(() => {
  void loadSupplierAccount()
})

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

.sup-st-bottom-bar {
  margin-top: 16px;
  background: #fff;
  border-top: 1px solid #eceef2;
  padding: 14px 0;
  display: flex;
  justify-content: center;
}
</style>
