<template>
  <div class="report-page">
    <div class="ktt-card report-container">
      <div class="report-row-card" @click="drawerVisible = true">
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

    <el-drawer v-model="drawerVisible" title="团经营数据报表" size="560px">
      <el-form :model="reportForm" label-width="96px">
        <el-form-item label="统计周期">
          <el-date-picker
            v-model="reportForm.dateRange"
            type="daterange"
            range-separator="~"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="汇总维度">
          <el-checkbox-group v-model="reportForm.dimensions">
            <el-checkbox label="团长" />
            <el-checkbox label="自提点" />
            <el-checkbox label="物流方式" />
          </el-checkbox-group>
        </el-form-item>
      </el-form>
      <div class="drawer-actions">
        <el-button type="primary" @click="generateReport">生成并下载报表</el-button>
      </div>
      <el-divider />
      <el-table :data="historyList" border empty-text="暂无历史报表记录">
        <el-table-column prop="createdAt" label="生成时间" width="160" />
        <el-table-column prop="summary" label="报表维度" min-width="180" />
        <el-table-column prop="status" label="状态" width="90" align="center" />
      </el-table>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { ArrowRight } from '@element-plus/icons-vue'

const drawerVisible = ref(false)
const reportForm = reactive({
  dateRange: [] as string[],
  dimensions: ['团长', '自提点', '物流方式']
})
const historyList = ref<Array<{ createdAt: string; summary: string; status: string }>>([])

function generateReport() {
  const now = new Date().toISOString().slice(0, 16).replace('T', ' ')
  historyList.value.unshift({
    createdAt: now,
    summary: `团经营数据报表（${reportForm.dimensions.join(' / ') || '默认汇总'}）`,
    status: '已生成'
  })
  ElMessage.success('团经营数据报表已生成')
}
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

.drawer-actions {
  display: flex;
  justify-content: flex-end;
}
</style>
