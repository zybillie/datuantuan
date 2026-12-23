<template>
  <div class="sup-fl-card">
    <div class="sup-fl-head">
      <span class="sup-fl-title">团长审核</span>
      <div class="sup-fl-switch">
        <span>团长申请采购需要审核</span>
        <el-switch v-model="auditSwitch" @change="onSwitchChange" />
      </div>
    </div>

    <div class="sup-fl-search">
      <el-input
        v-model="keyword"
        placeholder="请输入团长昵称或备注"
        style="width: 220px"
        clearable
      />
      <el-button type="primary" @click="handleSearch">查询</el-button>
    </div>

    <div class="sup-fl-toolbar">
      <div class="sup-fl-left">
        <div class="sup-seg">
          <button
            type="button"
            class="sup-seg-btn"
            :class="{ active: statusFilter === 'approved' }"
            @click="statusFilter = 'approved'"
          >
            已通过
          </button>
          <button
            type="button"
            class="sup-seg-btn"
            :class="{ active: statusFilter === 'pending' }"
            @click="statusFilter = 'pending'"
          >
            待审核
          </button>
        </div>
        <el-button type="primary" @click="inviteVisible = true">邀请团长采购</el-button>
      </div>
      <el-button @click="router.push({ path: '/supplier/data_center', query: { tab: 'follower' } })">查看更多团长数据</el-button>
    </div>

    <div class="sup-fl-warn">
      <el-icon color="#fa8c16"><WarningFilled /></el-icon>
      <span>每日最多可查询20名团长的联系方式，超出查询次数后当日无法继续查询</span>
    </div>

    <div class="sup-fl-table-wrap">
      <el-table :data="[]" border empty-text="暂无数据" style="width: 100%" header-cell-class-name="sup-fl-th">
        <el-table-column prop="index" label="序号" width="54" />
        <el-table-column prop="name" label="团长名称" min-width="92" />
        <el-table-column prop="contact" label="联系方式" width="84" />
        <el-table-column prop="members" label="成员数" width="68" />
        <el-table-column prop="groupCount" label="跟团次数" width="78" />
        <el-table-column prop="lastSettleTime" label="最近一次结算时间" sortable width="136" />
        <el-table-column prop="waitShipOrders" width="128">
          <template #header>
            <span>待发货采购订单数</span>
            <el-tooltip content="该团长当前待供货商发货的采购订单数" placement="top">
              <el-icon class="sup-th-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="waitPayOrders" width="128">
          <template #header>
            <span>待支付采购订单数</span>
            <el-tooltip content="该团长当前待支付货款的采购订单数" placement="top">
              <el-icon class="sup-th-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="settleMethod" width="88">
          <template #header>
            <span>结算方式</span>
            <el-tooltip content="与该团长约定的结算方式" placement="top">
              <el-icon class="sup-th-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="settleCycle" width="88">
          <template #header>
            <span>结算周期</span>
            <el-tooltip content="与该团长约定的结算周期" placement="top">
              <el-icon class="sup-th-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="homepage" label="团长主页" width="80" />
        <el-table-column prop="actions" label="操作" width="72" fixed="right" />
      </el-table>
    </div>

    <div class="sup-fl-footer">共有 0 条</div>

    <el-dialog v-model="inviteVisible" title="邀请团长采购" width="440px">
      <div class="sup-invite-body">
        <p>分享您的供货商账号ID给团长，团长可在快团团内申请成为您的合作采购团长：</p>
        <div class="sup-invite-box">
          <div>供货商名称：<strong>{{ account.nickName }}</strong></div>
          <div>供货商账号ID：<strong>{{ account.supplierAuthId }}</strong></div>
        </div>
      </div>
      <template #footer>
        <el-button type="primary" @click="inviteVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { FOLLOWER_INITIAL_STATE, SUPPLIER_ACCOUNT } from '@/api/supplier/trackAData'

const router = useRouter()
const account = SUPPLIER_ACCOUNT

const auditSwitch = ref(FOLLOWER_INITIAL_STATE.auditSwitch)
const keyword = ref('')
const statusFilter = ref<'approved' | 'pending'>('approved')
const inviteVisible = ref(false)

function onSwitchChange(val: string | number | boolean) {
  ElMessage.info(val ? '已开启：团长申请采购需要审核（演示态）' : '已关闭：团长申请采购无需审核（演示态）')
}

function handleSearch() {
  ElMessage.info('已查询：当前合作团长共有 0 条数据')
}
</script>

<style scoped>
.sup-fl-card {
  background: #fff;
  border-radius: 4px;
  padding: 16px 20px 20px;
}

.sup-fl-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 14px;
  border-bottom: 1px solid #f0f1f4;
  margin-bottom: 14px;
}

.sup-fl-title {
  font-size: 14px;
  font-weight: 600;
  color: #222;
}

.sup-fl-switch {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #555;
}

.sup-fl-search {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.sup-fl-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.sup-fl-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sup-seg {
  display: inline-flex;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
}

.sup-seg-btn {
  border: none;
  background: #fff;
  color: #555;
  padding: 6px 14px;
  font-size: 12px;
  cursor: pointer;
}

.sup-seg-btn + .sup-seg-btn {
  border-left: 1px solid #dcdfe6;
}

.sup-seg-btn.active {
  background: #eef4ff;
  color: #3a7afe;
  font-weight: 600;
}

.sup-fl-warn {
  background: #fff8eb;
  border: 1px solid #ffe4b5;
  border-radius: 4px;
  padding: 9px 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #666;
  margin-bottom: 14px;
}

.sup-fl-table-wrap {
  width: 100%;
  overflow-x: auto;
}

:deep(.sup-fl-th .cell) {
  padding: 0 6px;
  font-size: 12px;
  white-space: nowrap;
}

.sup-th-q {
  margin-left: 2px;
  color: #aaa;
  vertical-align: middle;
}

.sup-fl-footer {
  text-align: right;
  font-size: 12px;
  color: #666;
  margin-top: 12px;
}

.sup-invite-body p {
  margin: 0 0 12px;
  color: #555;
  font-size: 13px;
}

.sup-invite-box {
  background: #f6f8fb;
  border-radius: 4px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
}
</style>
