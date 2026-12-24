<template>
  <div class="report-page">
    <div class="ktt-card report-container">
      <div class="report-row-card" @click="router.push('/data/report_form/report_group')">
        <div class="report-row-left">
          <svg viewBox="0 0 36 36" class="report-icon">
            <circle cx="15" cy="12" r="5" fill="none" stroke="#F59E0B" stroke-width="1.8" />
            <path d="M6 28 C6 22 10 19 15 19 C20 19 24 22 24 28" fill="none" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round" />
            <line x1="25" y1="12" x2="31" y2="12" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round" />
            <line x1="25" y1="17" x2="31" y2="17" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round" />
            <line x1="25" y1="22" x2="30" y2="22" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          <div class="report-text">
            <div class="report-title">团经营数据报表</div>
            <div class="report-desc">
              团长可下载查看每个团的卖货总数据和新客数据，还可按照团长、自提点、物流方式等维度进行汇总
            </div>
          </div>
        </div>
        <el-icon class="report-arrow"><ArrowRight /></el-icon>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ArrowRight } from '@element-plus/icons-vue'

const router = useRouter()
</script>

<style scoped lang="scss">
.report-page {
  display: flex;
  flex-direction: column;
}

.ktt-card {
  background: #fff;
  border-radius: 4px;
  padding: 20px 24px;
  border: 1px solid #f0f2f5;
  min-height: calc(100vh - 104px);
}

.report-row-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px;
  border: 1px solid #f0f2f5;
  border-radius: 4px;
  cursor: pointer;
  transition: border-color 0.15s;

  &:hover {
    border-color: var(--el-color-primary);
  }
}

.report-row-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.report-icon {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
}

.report-title {
  font-size: 14px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 4px;
}

.report-desc {
  font-size: 12px;
  color: #8c8c8c;
  line-height: 1.5;
}

.report-arrow {
  color: #8c8c8c;
  font-size: 14px;
}
</style>
