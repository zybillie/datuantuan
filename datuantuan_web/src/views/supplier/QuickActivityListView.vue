<template>
  <div class="sup-qa-page">
    <div class="sup-qa-card">
      <h2 class="sup-qa-title">“素材团”介绍</h2>

      <div class="sup-qa-block">
        <div class="sup-qa-h3">一、什么是素材团？</div>
        <p class="sup-qa-p">
          素材团是什么？供货商预先配置“团购素材”和“团购商品”，团长可使用供货商配置的团购内容和商品直接开团。
        </p>
      </div>

      <div class="sup-qa-block">
        <div class="sup-qa-h3">二、如何配置素材团？</div>

        <div class="sup-qa-step">1、添加团购素材</div>
        <div class="sup-qa-dashed">
          <span class="sup-qa-bar-title">添加团购素材</span>
          <span class="sup-qa-blue-chip">选择已有团购</span>
        </div>

        <div class="sup-qa-step">2、选择品牌商品</div>
        <div class="sup-qa-dashed sup-qa-dashed-col">
          <div class="sup-qa-bar-title">选择品牌商品</div>
          <div class="sup-qa-mock-line">
            <span class="sup-qa-mock-lbl"><span class="req">*</span>开团卖点</span>
            <span class="sup-qa-mock-tip">请至少添加一个卖点，预览效果可<span class="sup-blue">查看图示</span></span>
          </div>
          <div class="sup-qa-mock-line">
            <span class="sup-qa-mock-lbl">卖点1</span>
            <div class="sup-qa-mock-box">请简短描述团购卖点</div>
          </div>
          <div class="sup-qa-mock-line">
            <span class="sup-qa-mock-lbl">卖点2</span>
            <div class="sup-qa-mock-box">请简短描述团购卖点</div>
          </div>
          <div class="sup-qa-mock-line">
            <span class="sup-qa-mock-lbl">卖点3</span>
            <div class="sup-qa-mock-box">请简短描述团购卖点</div>
          </div>
          <div class="sup-qa-mock-line">
            <span class="sup-qa-mock-lbl"><span class="req">*</span>认证品牌</span>
            <div class="sup-qa-mock-select">请选择已认证的品牌</div>
          </div>
        </div>

        <div class="sup-qa-step">3、提交完成配置</div>
      </div>
    </div>

    <div class="sup-sticky-footer">
      <el-button type="primary" size="large" @click="router.push('/supplier/quick_activity/edit')">
        配置素材团
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<style scoped>
.sup-qa-page {
  padding-bottom: 66px;
}

.sup-qa-card {
  max-width: 960px;
  margin: 0 auto;
  background: #fff;
  border-radius: 4px;
  padding: 28px 36px 36px;
}

.sup-qa-title {
  margin: 0 0 20px;
  font-size: 18px;
  font-weight: 600;
  color: #222;
}

.sup-qa-block {
  margin-bottom: 20px;
}

.sup-qa-h3 {
  font-size: 14px;
  font-weight: 600;
  color: #222;
  margin-bottom: 8px;
}

.sup-qa-p {
  margin: 0;
  font-size: 13px;
  color: #555;
  line-height: 1.7;
}

.sup-qa-step {
  font-size: 13px;
  color: #333;
  margin: 14px 0 10px;
}

.sup-qa-dashed {
  max-width: 360px;
  border: 1px dashed #b9d1ff;
  border-radius: 4px;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.sup-qa-dashed-col {
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
}

.sup-qa-bar-title {
  font-size: 13px;
  font-weight: 600;
  color: #222;
  padding-left: 8px;
  border-left: 3px solid #3a7afe;
}

.sup-qa-blue-chip {
  background: #3a7afe;
  color: #fff;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 3px;
}

.sup-qa-mock-line {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
}

.sup-qa-mock-lbl {
  width: 64px;
  text-align: right;
  color: #555;
  flex-shrink: 0;
  padding-top: 4px;
}

.req {
  color: #e64a3b;
}

.sup-qa-mock-tip {
  color: #888;
  padding-top: 4px;
}

.sup-blue {
  color: #3a7afe;
}

.sup-qa-mock-box {
  flex: 1;
  height: 44px;
  border: 1px solid #e4e7ed;
  border-radius: 3px;
  padding: 6px 8px;
  color: #bbb;
  background: #fafafa;
}

.sup-qa-mock-select {
  flex: 1;
  height: 30px;
  border: 1px solid #e4e7ed;
  border-radius: 3px;
  padding: 5px 8px;
  color: #bbb;
  background: #fafafa;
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
