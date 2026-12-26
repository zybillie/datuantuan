<template>
  <div class="sup-hp-wrap">
    <div class="sup-hp-title-card">供货商主页预览</div>

    <div class="sup-hp-banner">
      <el-icon color="#3a7afe"><InfoFilled /></el-icon>
      <span>上传真实照片、认真填写公司介绍/地址/联系方式，直接展示给团长，更具吸引力</span>
    </div>

    <div class="sup-hp-grid">
      <div class="sup-hp-left">
        <div class="sup-hp-card">
          <div class="sup-hp-photo-empty">
            <svg viewBox="0 0 160 120" width="136" height="102" aria-label="暂无图片">
              <ellipse cx="80" cy="105" rx="46" ry="7" fill="#e6e9ef" />
              <!-- 绿色提示线 -->
              <path d="M68 24l-3-9M80 21V11M92 24l5-8" stroke="#1ec856" stroke-width="2.5" stroke-linecap="round" />
              <!-- 纸箱主体 -->
              <path d="M40 50h68l-4 48H44z" fill="#d9dfe8" />
              <path d="M35 50l10-12h58l10 12z" fill="#eaedf3" />
              <path d="M40 50l-8 8 8 2z" fill="#cfd6e2" />
              <path d="M108 50l8 8-8 2z" fill="#cfd6e2" />
              <!-- 纸箱前表面白色爱心 -->
              <path d="M62 79c-5.5-4.5-9-7.5-9-11.2a4.8 4.8 0 0 1 9-2.4 4.8 4.8 0 0 1 9 2.4c0 3.7-3.5 6.7-9 11.2z" fill="#fff" />
              <!-- 弯腰探入纸箱的绿衣小人 -->
              <path d="M66 44c6-12 28-14 34-2l3 9H72z" fill="#1ec856" />
              <!-- 悬挂在箱外的双腿与鞋 -->
              <path d="M84 44c8 0 15 6 16 18l2 31h-9l-3-26-4 26h-9l2-34c0-9 1-15 5-15z" fill="#8b95a5" />
              <ellipse cx="97" cy="95" rx="6" ry="3.2" fill="#e0a96d" />
              <ellipse cx="83" cy="95" rx="6" ry="3.2" fill="#e0a96d" />
              <!-- 周围装饰小点 -->
              <circle cx="34" cy="40" r="2.2" fill="#cfd6e2" />
              <circle cx="122" cy="70" r="2.5" fill="#d9dfe8" />
            </svg>
            <span>暂无图片</span>
          </div>
          <h3 class="sup-hp-shop-name">{{ account.nickName }}</h3>
          <div class="sup-hp-intro">公司介绍：暂无介绍</div>
          <div class="sup-hp-addr">
            <el-icon><Location /></el-icon>
            <span>暂无地址</span>
          </div>
        </div>

        <div class="sup-hp-card">
          <div class="sup-hp-goods-head">全部商品（0）</div>
          <div class="sup-hp-goods-empty">
            <svg viewBox="0 0 160 135" width="136" height="114" aria-label="暂无商品">
              <ellipse cx="80" cy="124" rx="46" ry="6.5" fill="#eef1f6" />
              <!-- 背景装饰小元素 -->
              <circle cx="38" cy="46" r="2.5" fill="#d8e0ec" />
              <path d="M118 38l5 5m0-5l-5 5" stroke="#d8e0ec" stroke-width="2" stroke-linecap="round" />
              <circle cx="126" cy="76" r="2" fill="#cfd8e6" />
              <!-- 左侧手提大购物袋 -->
              <path d="M36 62h44l3 56H33z" fill="#f1f4f9" stroke="#cfd8e6" stroke-width="2" />
              <path d="M48 62c0-13 20-13 20 0" fill="none" stroke="#b6c3d6" stroke-width="2.6" stroke-linecap="round" />
              <!-- 购物袋白色/浅灰爱心图案 -->
              <path d="M58 97c-7-5.5-11-9.2-11-13.8a6 6 0 0 1 11-3.2 6 6 0 0 1 11 3.2c0 4.6-4 8.3-11 13.8z" fill="#fff" stroke="#cfd8e6" stroke-width="1.5" />
              <!-- 右侧提购物袋的绿裙女生 -->
              <!-- 长发后摆 -->
              <path d="M90 22c-6 2-9 10-7 22l4 4h14l5-6c2-11-3-22-16-20z" fill="#1e293b" />
              <!-- 头部 -->
              <circle cx="96" cy="30" r="8.5" fill="#ffd9bc" />
              <path d="M88 28c2-8 14-9 17-1-4-3-11-2-17 1z" fill="#1e293b" />
              <!-- 伸向左方提购物袋的手臂 -->
              <path d="M91 45l-20 12" stroke="#ffd9bc" stroke-width="4.5" stroke-linecap="round" />
              <!-- 叉腰右臂 -->
              <path d="M103 45l8 12-6 9" fill="none" stroke="#ffd9bc" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
              <!-- 绿色无袖连衣裙 -->
              <path d="M89 42h15l5 39H83z" fill="#1ec856" />
              <path d="M91 42l5 6 5-6" fill="#ffd9bc" />
              <!-- 细长双腿与鞋子 -->
              <line x1="92" y1="81" x2="90" y2="119" stroke="#ffd9bc" stroke-width="4.2" stroke-linecap="round" />
              <line x1="101" y1="81" x2="104" y2="119" stroke="#ffd9bc" stroke-width="4.2" stroke-linecap="round" />
              <ellipse cx="89" cy="121" rx="5" ry="2.5" fill="#334155" />
              <ellipse cx="105" cy="121" rx="5" ry="2.5" fill="#334155" />
            </svg>
            <span>暂无商品</span>
          </div>
        </div>
      </div>

      <div class="sup-hp-right">
        <div class="sup-hp-card">
          <div class="sup-hp-rate-row">
            <div class="sup-hp-rate-item">
              <div class="sup-hp-rate-label">
                48小时发货率
                <el-tooltip content="近30天48小时内完成揽收发货的采购单占比" placement="top">
                  <el-icon class="sup-q-icon"><QuestionFilled /></el-icon>
                </el-tooltip>
              </div>
              <div class="sup-hp-rate-val">--</div>
            </div>
            <div class="sup-hp-rate-item">
              <div class="sup-hp-rate-label">
                订单售后率
                <el-tooltip content="近30天产生售后的采购单占比" placement="top">
                  <el-icon class="sup-q-icon"><QuestionFilled /></el-icon>
                </el-tooltip>
              </div>
              <div class="sup-hp-rate-val">--</div>
            </div>
          </div>

          <div class="sup-hp-cert-row">
            <div class="sup-hp-cert-box">
              <div class="sup-hp-cert-name">品牌资质</div>
              <div class="sup-hp-cert-thumb">
                <el-icon :size="26" color="#c8b89a"><Medal /></el-icon>
              </div>
              <a href="javascript:;" class="sup-cert-link" @click.prevent="openCert('品牌资质')">查看</a>
            </div>
            <div class="sup-hp-cert-box">
              <div class="sup-hp-cert-name">营业执照</div>
              <div class="sup-hp-cert-thumb sup-hp-cert-wide">
                <span>营业执照</span>
              </div>
              <a href="javascript:;" class="sup-cert-link" @click.prevent="openCert('营业执照')">查看</a>
            </div>
          </div>
        </div>

        <div class="sup-hp-card">
          <div class="sup-hp-contact-title">联系工厂</div>
          <div class="sup-hp-contact-sub">有任何问题欢迎在线联系、或微信咨询</div>
          <div class="sup-hp-contact-btns">
            <el-button @click="contactVisible = true">
              <el-icon style="margin-right: 4px"><ChatDotRound /></el-icon>在线联系
            </el-button>
            <el-button @click="contactVisible = true">
              <el-icon style="margin-right: 4px"><ChatLineRound /></el-icon>微信咨询
            </el-button>
          </div>
        </div>
      </div>
    </div>

    <el-dialog v-model="certDialogVisible" :title="certDialogTitle" width="420px">
      <el-empty :description="'当前账号暂未上传' + certDialogTitle" :image-size="64" />
      <template #footer>
        <el-button type="primary" @click="certDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="contactVisible" title="联系工厂" width="400px">
      <div class="sup-contact-info">
        <div><strong>供货商：</strong>{{ account.nickName }}</div>
        <div><strong>联系电话：</strong>{{ account.phoneNumber }}</div>
        <div><strong>微信账号：</strong>{{ account.wechatNumber }}</div>
      </div>
      <template #footer>
        <el-button type="primary" @click="contactVisible = false">知道了</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { loadSupplierAccount, useSupplierAccount } from '@/api/supplier/session'

const account = useSupplierAccount()

onMounted(() => {
  void loadSupplierAccount()
})
const certDialogVisible = ref(false)
const certDialogTitle = ref('')
const contactVisible = ref(false)

function openCert(title: string) {
  certDialogTitle.value = title
  certDialogVisible.value = true
}
</script>

<style scoped>
.sup-hp-wrap {
  max-width: 1020px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sup-hp-title-card {
  background: #fff;
  border-radius: 4px;
  padding: 18px;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  color: #222;
}

.sup-hp-banner {
  background: #f0f6ff;
  border: 1px solid #d2e4ff;
  border-radius: 4px;
  padding: 9px 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #444;
}

.sup-hp-grid {
  display: grid;
  grid-template-columns: 1fr 290px;
  gap: 14px;
  align-items: start;
}

.sup-hp-left,
.sup-hp-right {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.sup-hp-card {
  background: #fff;
  border-radius: 4px;
  padding: 18px 20px;
}

.sup-hp-photo-empty {
  height: 280px;
  background: #f3f4f6;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #999;
  font-size: 13px;
  margin-bottom: 16px;
}

.sup-hp-shop-name {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 600;
  color: #222;
}

.sup-hp-intro {
  font-size: 12px;
  color: #666;
  margin-bottom: 6px;
}

.sup-hp-addr {
  font-size: 12px;
  color: #999;
  display: flex;
  align-items: center;
  gap: 4px;
}

.sup-hp-goods-head {
  font-size: 14px;
  font-weight: 600;
  color: #222;
  margin-bottom: 12px;
}

.sup-hp-goods-empty {
  padding: 28px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #999;
  font-size: 13px;
}

.sup-hp-rate-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f1f4;
  margin-bottom: 16px;
  text-align: center;
}

.sup-hp-rate-label {
  font-size: 12px;
  color: #666;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-bottom: 6px;
}

.sup-q-icon {
  color: #bbb;
}

.sup-hp-rate-val {
  font-size: 15px;
  font-weight: 600;
  color: #ff6b2b;
}

.sup-hp-cert-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  text-align: center;
}

.sup-hp-cert-name {
  font-size: 14px;
  font-weight: 600;
  color: #222;
  margin-bottom: 10px;
}

.sup-hp-cert-thumb {
  height: 76px;
  border: 4px solid #e6e8ec;
  border-radius: 3px;
  background: #faf9f5;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 8px;
  width: 64px;
}

.sup-hp-cert-wide {
  width: 96px;
  font-size: 11px;
  color: #999;
}

.sup-cert-link {
  color: #3a7afe;
  font-size: 12px;
  text-decoration: none;
}

.sup-hp-contact-title {
  font-size: 15px;
  font-weight: 600;
  color: #222;
  margin-bottom: 6px;
}

.sup-hp-contact-sub {
  font-size: 12px;
  color: #888;
  margin-bottom: 14px;
}

.sup-hp-contact-btns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.sup-contact-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
  color: #333;
}
</style>
