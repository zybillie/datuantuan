<template>
  <div class="dtt-page">
    <h2 class="page-title">数据报表</h2>

    <div class="report-grid">
      <el-card shadow="hover" class="report-card" @click="drawerVisible = true">
        <div class="report-card-title">团经营数据报表</div>
        <p class="report-card-desc">
          团长可下载查看每个团的卖货总数据和新客数据，还可按照团长、自提点、物流方式等维度进行汇总
        </p>
      </el-card>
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
.report-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 420px));
  gap: 16px;
}
.report-card {
  cursor: pointer;
}
.report-card-title {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 10px;
}
.report-card-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: #6b7280;
}
.drawer-actions {
  display: flex;
  justify-content: flex-end;
}
</style>
