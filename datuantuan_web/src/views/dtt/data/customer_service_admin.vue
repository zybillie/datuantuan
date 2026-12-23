<template>
  <div class="dtt-page">
    <h2 class="page-title">客服数据</h2>

    <el-card shadow="never">
      <div class="block-head">
        <span class="block-title">数据总览</span>
        <div class="block-controls">
          <el-radio-group v-model="overviewGranularity" size="small">
            <el-radio-button label="日" />
            <el-radio-button label="月" />
            <el-radio-button label="自定义" />
          </el-radio-group>
          <el-date-picker
            v-model="overviewDate"
            :type="overviewGranularity === '月' ? 'month' : 'date'"
            size="small"
            placeholder="选择日期"
            value-format="YYYY-MM-DD"
            style="width: 150px"
          />
          <span class="stat-range">统计时间：{{ overviewDate }} ~ {{ overviewDate }}</span>
        </div>
      </div>

      <div class="kpi-grid">
        <div v-for="item in kpis" :key="item.label" class="kpi-card">
          <div class="kpi-label">{{ item.label }}</div>
          <div class="kpi-value">{{ item.value }}</div>
        </div>
      </div>
    </el-card>

    <el-card shadow="never">
      <div class="block-head">
        <span class="block-title">客服明细</span>
        <div class="block-controls">
          <el-radio-group v-model="detailGranularity" size="small">
            <el-radio-button label="日" />
            <el-radio-button label="月" />
            <el-radio-button label="自定义" />
          </el-radio-group>
          <el-date-picker
            v-model="detailDate"
            :type="detailGranularity === '月' ? 'month' : 'date'"
            size="small"
            placeholder="选择日期"
            value-format="YYYY-MM-DD"
            style="width: 150px"
          />
          <span class="control-label">客服人员</span>
          <el-select v-model="selectedStaff" size="small" style="width: 150px">
            <el-option v-for="s in staffOptions" :key="s" :label="s" :value="s" />
          </el-select>
          <span class="stat-range">统计时间：{{ detailDate }} ~ {{ detailDate }}</span>
        </div>
      </div>

      <el-table :data="detailRows" border empty-text="暂无数据">
        <el-table-column prop="staffName" label="客服人员" min-width="140" />
        <el-table-column prop="consultCount" label="咨询客户数" min-width="110" align="right" />
        <el-table-column prop="replyCount" label="回复客户数" min-width="110" align="right" />
        <el-table-column prop="avgFirstResponse" label="客户平均首次响应时长" min-width="170" align="right" />
        <el-table-column prop="replyRate" label="客户回复率" min-width="110" align="right" />
        <el-table-column prop="replyRate3m" label="3分钟客服回复率" min-width="140" align="right" />
        <el-table-column prop="replyRate5m" label="5分钟客服回复率" min-width="140" align="right" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const overviewGranularity = ref('日')
const overviewDate = ref('2026-12-21')
const detailGranularity = ref('日')
const detailDate = ref('2026-12-21')
const staffOptions = ['全部', '鲜果邻里严选']
const selectedStaff = ref('全部')

const kpis = [
  { label: '咨询客户数', value: '0' },
  { label: '回复客户数', value: '0' },
  { label: '客户平均首次响应时长', value: '0秒' },
  { label: '客户回复率', value: '0%' },
  { label: '3分钟客服回复率', value: '0%' },
  { label: '5分钟客服回复率', value: '0%' }
]

const detailRows = ref<any[]>([])
</script>

<style scoped lang="scss">
.dtt-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.page-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #111827;
}
.block-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}
.block-title {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
}
.block-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.control-label {
  font-size: 13px;
  color: #4b5563;
}
.stat-range {
  font-size: 12px;
  color: #9ca3af;
}
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px;
}
.kpi-card {
  border: 1px solid #f0f2f5;
  border-radius: 6px;
  padding: 14px;
  background: #fafafa;
}
.kpi-label {
  font-size: 12px;
  color: #6b7280;
}
.kpi-value {
  margin-top: 8px;
  font-size: 22px;
  font-weight: 700;
  color: #111827;
}
</style>
