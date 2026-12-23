<template>
  <div class="dtt-page">
    <div class="page-header">
      <h2 class="page-title">资金中心</h2>
      <span class="header-tip">暂不支持提现，请前往小程序提现</span>
    </div>

    <div class="funds-cards">
      <el-card shadow="never" class="fund-card">
        <div class="fund-card-head">
          <span class="fund-label">总金额 <small>（元）</small></span>
          <div class="fund-links">
            <el-button link type="primary" @click="billsDrawerVisible = true">资产明细</el-button>
            <el-divider direction="vertical" />
            <el-button link type="primary" @click="invoiceDrawerVisible = true">发票管理</el-button>
          </div>
        </div>
        <div class="fund-amount">0</div>
        <div class="fund-sub">可提现余额：0</div>
        <div class="fund-hint">资金到账时间预计有1分钟延迟，请耐心等待</div>
      </el-card>

      <el-card shadow="never" class="fund-card">
        <div class="fund-card-head">
          <span class="fund-label">资金限制</span>
          <div class="fund-links">
            <el-button link type="primary" @click="limitDrawerVisible = true">资金明细</el-button>
          </div>
        </div>
        <div class="fund-amount">0</div>
        <div class="fund-hint">请前往小程序查看详情</div>
      </el-card>
    </div>

    <el-card shadow="never" class="record-card">
      <el-tabs v-model="withdrawTab">
        <el-tab-pane label="提现至微信零钱" name="wechat" />
        <el-tab-pane label="提现至银行卡" name="bank" />
      </el-tabs>

      <el-table :data="withdrawRows" border empty-text="暂无数据">
        <el-table-column prop="withdrawTime" label="提现时间" min-width="180" />
        <el-table-column prop="amount" label="提现金额（元）" min-width="160" />
        <el-table-column prop="status" label="提现状态" min-width="140" />
      </el-table>

      <div class="table-footer">
        <span class="total-text">共有 {{ withdrawRows.length }} 条</span>
        <div class="footer-right">
          <el-pagination
            v-model:current-page="page"
            v-model:page-size="pageSize"
            :page-sizes="[20, 50, 100]"
            layout="sizes, prev, pager, next"
            :total="withdrawRows.length"
          />
          <el-button link type="primary" @click="qrGuideVisible = true">扫码查看提现说明</el-button>
        </div>
      </div>
    </el-card>

    <!-- 资产明细（对齐 /main/bills） -->
    <el-drawer v-model="billsDrawerVisible" title="对账中心 · 资产明细" size="760px">
      <el-form :inline="true" class="drawer-filter">
        <el-form-item label="入账日期">
          <el-input v-model="billsQuery.dateRange" placeholder="开始日期 - 结束日期" clearable style="width: 240px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="ElMessage.success('已刷新资产明细')">查询</el-button>
          <el-button @click="billsQuery.dateRange = ''">重置</el-button>
          <el-button link type="primary" @click="showAdvancedBills = !showAdvancedBills">
            {{ showAdvancedBills ? '收起高级选项' : '展开高级选项' }}
          </el-button>
        </el-form-item>
      </el-form>
      <el-form v-if="showAdvancedBills" :inline="true" class="drawer-filter">
        <el-form-item label="商户订单号">
          <el-input v-model="billsQuery.orderNo" placeholder="请输入商户订单号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="账务类型">
          <el-select v-model="billsQuery.bizType" placeholder="全部" style="width: 150px">
            <el-option label="全部" value="全部" />
            <el-option label="订单入账" value="订单入账" />
            <el-option label="退款扣回" value="退款扣回" />
            <el-option label="提现" value="提现" />
          </el-select>
        </el-form-item>
      </el-form>
      <el-table :data="[]" border empty-text="暂无数据">
        <el-table-column prop="entryTime" label="入账时间" min-width="150" />
        <el-table-column prop="merchantOrderNo" label="商户订单号" min-width="160" />
        <el-table-column prop="bizType" label="账务类型" width="110" />
        <el-table-column prop="amount" label="收支金额（元）" width="130" />
        <el-table-column prop="remark" label="备注" min-width="140" />
      </el-table>
    </el-drawer>

    <!-- 发票管理（对齐 /main/invoice） -->
    <el-drawer v-model="invoiceDrawerVisible" title="对账中心 · 发票管理" size="560px">
      <div class="invoice-actions">
        <el-button type="primary" @click="ElMessage.info('当前账户暂未配置开票主体信息')">开票信息管理</el-button>
        <el-button @click="ElMessage.info('技术服务费发票支持按月申请电子普票/专票')">发票常见问题</el-button>
      </div>
      <el-empty description="暂无可开票记录" />
    </el-drawer>

    <!-- 资金明细 -->
    <el-drawer v-model="limitDrawerVisible" title="资金明细" size="520px">
      <el-alert
        type="info"
        :closable="false"
        title="当前受限资金为 0 元，如需查看历史冻结/解冻流水请前往小程序资金中心。"
      />
      <el-empty description="暂无资金限制明细" />
    </el-drawer>

    <!-- 扫码查看提现说明 -->
    <el-dialog v-model="qrGuideVisible" title="扫码查看提现说明" width="380px">
      <div class="qr-guide">
        <div class="qr-box">小程序提现码</div>
        <p>请使用微信扫描上方二维码进入大团团小程序端完成绑卡与提现操作。</p>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'

const withdrawTab = ref('wechat')
const withdrawRows = ref<Array<{ withdrawTime: string; amount: string; status: string }>>([])
const page = ref(1)
const pageSize = ref(20)

const billsDrawerVisible = ref(false)
const invoiceDrawerVisible = ref(false)
const limitDrawerVisible = ref(false)
const qrGuideVisible = ref(false)
const showAdvancedBills = ref(false)

const billsQuery = reactive({
  dateRange: '',
  orderNo: '',
  bizType: '全部'
})
</script>

<style scoped lang="scss">
.dtt-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.page-header {
  display: flex;
  align-items: center;
  gap: 12px;
}
.page-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #111827;
}
.header-tip {
  font-size: 13px;
  color: #e02e24;
  background: #fff5f5;
  padding: 4px 10px;
  border-radius: 4px;
}
.funds-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.fund-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.fund-label {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  small {
    font-weight: 400;
    color: #6b7280;
  }
}
.fund-links {
  display: flex;
  align-items: center;
}
.fund-amount {
  margin: 14px 0 8px;
  font-size: 32px;
  font-weight: 700;
  color: #111827;
}
.fund-sub {
  font-size: 14px;
  color: #374151;
  margin-bottom: 6px;
}
.fund-hint {
  font-size: 12px;
  color: #9ca3af;
}
.table-footer {
  margin-top: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.total-text {
  font-size: 13px;
  color: #6b7280;
}
.footer-right {
  display: flex;
  align-items: center;
  gap: 16px;
}
.drawer-filter {
  margin-bottom: 8px;
}
.invoice-actions {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}
.qr-guide {
  text-align: center;
  p {
    font-size: 13px;
    color: #6b7280;
    margin: 12px 0 0;
  }
}
.qr-box {
  width: 160px;
  height: 160px;
  margin: 0 auto;
  border: 2px dashed #e02e24;
  border-radius: 8px;
  background: #fff5f5;
  color: #e02e24;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}
</style>
