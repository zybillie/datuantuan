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
            <el-icon :size="44" color="#c4c9d4"><Picture /></el-icon>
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
            <el-empty description="暂无商品" :image-size="76" />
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
import { ref } from 'vue'
import { SUPPLIER_ACCOUNT } from '@/api/supplier/trackAData'

const account = SUPPLIER_ACCOUNT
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
  padding: 16px 0;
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
