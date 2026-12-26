<template>
  <div class="cs-page">
    <div class="ktt-card">
      <!-- 区块 1：数据总览 -->
      <div class="section-block">
        <div class="section-title">数据总览</div>
        <div class="controls-row">
          <div class="gran-group">
            <button
              v-for="g in granularities"
              :key="g"
              type="button"
              class="gran-btn"
              :class="{ active: overviewGranularity === g }"
              @click="overviewGranularity = g"
            >
              {{ g }}
            </button>
          </div>
          <el-date-picker
            v-model="overviewDate"
            :type="overviewGranularity === '月' ? 'month' : 'date'"
            size="small"
            value-format="YYYY-MM-DD"
            style="width: 170px"
          />
        </div>
        <div class="stat-time">统计时间：{{ overviewDate }} ~ {{ overviewDate }}</div>

        <!-- 原站 3×2 居中表格化指标卡 -->
        <div class="kpi-matrix">
          <div v-for="item in kpis" :key="item.label" class="kpi-cell">
            <div class="kpi-label">{{ item.label }}</div>
            <div class="kpi-value">{{ item.value }}</div>
          </div>
        </div>
      </div>

      <!-- 区块 2：客服明细 -->
      <div class="section-block" style="margin-top: 28px">
        <div class="section-title">客服明细</div>
        <div class="controls-row">
          <div class="gran-group">
            <button
              v-for="g in granularities"
              :key="g"
              type="button"
              class="gran-btn"
              :class="{ active: detailGranularity === g }"
              @click="detailGranularity = g"
            >
              {{ g }}
            </button>
          </div>
          <el-date-picker
            v-model="detailDate"
            :type="detailGranularity === '月' ? 'month' : 'date'"
            size="small"
            value-format="YYYY-MM-DD"
            style="width: 170px"
          />
          <span class="staff-label">客服人员</span>
          <el-select v-model="selectedStaff" size="small" style="width: 160px">
            <el-option v-for="s in staffOptions" :key="s" :label="s" :value="s" />
          </el-select>
        </div>
        <div class="stat-time">统计时间：{{ detailDate }} ~ {{ detailDate }}</div>

        <el-table :data="detailRows" border empty-text="暂无数据">
          <el-table-column prop="staffName" label="客服人员" min-width="120" />
          <el-table-column prop="consultCount" label="咨询客户数" sortable min-width="130" />
          <el-table-column prop="replyCount" label="回复客户数" sortable min-width="130" />
          <el-table-column prop="avgFirstResponse" label="客户平均首次响应时长" sortable min-width="190" />
          <el-table-column prop="replyRate" label="客户回复率" sortable min-width="130" />
          <el-table-column prop="replyRate3m" label="3分钟客服回复率" sortable min-width="160" />
          <el-table-column prop="replyRate5m" label="5分钟客服回复率" sortable min-width="160" />
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { formatChinaDate } from '@/utils/dttFormat'

const granularities = ['日', '月', '自定义']
const overviewGranularity = ref('日')
const overviewDate = ref(formatChinaDate())
const detailGranularity = ref('日')
const detailDate = ref(formatChinaDate())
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
.cs-page {
  display: flex;
  flex-direction: column;
}

.ktt-card {
  background: #fff;
  border-radius: 4px;
  padding: 22px 24px 32px;
  border: 1px solid #f0f2f5;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 14px;
}

.controls-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.gran-group {
  display: inline-flex;
  gap: 8px;
}

.gran-btn {
  height: 26px;
  min-width: 34px;
  padding: 0 10px;
  border: 1px solid #dcdfe6;
  border-radius: 3px;
  background: #fff;
  color: #333;
  font-size: 12px;
  cursor: pointer;

  &.active {
    border-color: var(--el-color-primary);
    color: var(--el-color-primary);
  }
}

.staff-label {
  font-size: 13px;
  color: #333;
  margin-left: 8px;
}

.stat-time {
  font-size: 12px;
  color: #8c8c8c;
  margin: 10px 0 14px;
}

.kpi-matrix {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid #ebeef5;
  border-left: 1px solid #ebeef5;
}

.kpi-cell {
  border-right: 1px solid #ebeef5;
  border-bottom: 1px solid #ebeef5;
  padding: 22px 16px;
  text-align: center;
  background: #fff;
}

.kpi-label {
  font-size: 12px;
  color: #595959;
}

.kpi-value {
  margin-top: 10px;
  font-size: 22px;
  font-weight: 600;
  color: #1f2329;
}
</style>
