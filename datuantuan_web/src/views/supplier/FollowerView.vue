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
            @click="changeStatus('approved')"
          >
            已通过
          </button>
          <button
            type="button"
            class="sup-seg-btn"
            :class="{ active: statusFilter === 'pending' }"
            @click="changeStatus('pending')"
          >
            待审核
          </button>
        </div>
        <el-button type="primary" @click="inviteVisible = true">邀请团长采购</el-button>
      </div>
      <el-button @click="router.push('/supplier/data_center')">查看更多团长数据</el-button>
    </div>

    <div v-if="unavailable" class="sup-fl-unavailable">团长列表暂不可用</div>

    <div class="sup-fl-warn">
      <el-icon color="#fa8c16"><WarningFilled /></el-icon>
      <span>每日最多可查询20名团长的联系方式，超出查询次数后当日无法继续查询</span>
    </div>

    <div class="sup-fl-table-wrap">
      <el-table
        v-loading="loading"
        :data="rows"
        border
        :empty-text="unavailable ? '团长列表暂不可用' : '暂无数据'"
        style="width: 100%"
        header-cell-class-name="sup-fl-th"
      >
        <el-table-column prop="index" label="序号" width="54" />
        <el-table-column prop="name" label="团长名称" min-width="92" />
        <el-table-column label="联系方式" width="84">
          <template #default="{ row }">
            <el-button link type="primary" @click="queryContact(row)">查询</el-button>
          </template>
        </el-table-column>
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

    <div class="sup-fl-footer">共有 {{ unavailable ? '-' : total }} 条</div>

    <el-dialog v-model="inviteVisible" title="邀请团长采购" width="440px">
      <div class="sup-invite-body">
        <p>分享您的供货商账号ID给团长，团长可在大团团内申请成为您的合作采购团长：</p>
        <div class="sup-invite-box">
          <div>供货商名称：<strong>{{ account.nickName || '当前供货商' }}</strong></div>
          <div>供货商账号ID：<strong>{{ account.supplierAuthId || '--' }}</strong></div>
        </div>
      </div>
      <template #footer>
        <el-button type="primary" @click="inviteVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { FOLLOWER_INITIAL_STATE } from '@/api/supplier/trackAData'
import { loadSupplierAccount, useSupplierAccount } from '@/api/supplier/session'
import { apiRequest } from '@/api/dtt/request'

const router = useRouter()
const account = useSupplierAccount()

const auditSwitch = ref(FOLLOWER_INITIAL_STATE.auditSwitch)
const keyword = ref('')
const statusFilter = ref<'approved' | 'pending'>('approved')
const inviteVisible = ref(false)
const loading = ref(false)
const unavailable = ref(false)
const rows = ref<any[]>([])
const total = ref(0)

function followerUnavailable(err: any): never {
  const status = Number(err?.status || err?.response?.status || 0)
  if (status === 404 || status === 501) {
    throw new Error('团长列表暂不可用')
  }
  throw new Error(err?.message || '团长列表暂不可用')
}

async function loadFollowers() {
  loading.value = true
  unavailable.value = false
  try {
    const result = await apiRequest<Record<string, any>>({
      url: '/api/supplier/followers',
      method: 'GET',
      params: {
        status: statusFilter.value,
        keyword: keyword.value.trim() || undefined,
      },
    })
    const list = Array.isArray(result?.list) ? result.list : Array.isArray(result) ? result : []
    rows.value = list.map((row: Record<string, any>, idx: number) => ({
      index: idx + 1,
      id: row.id || row.captainId || row.captain_id,
      name: String(row.name || row.captainName || row.nickname || row.shopName || '--'),
      members: row.members ?? row.memberCount ?? '--',
      groupCount: row.groupCount ?? row.followCount ?? '--',
      lastSettleTime: row.lastSettleTime || row.last_settle_time || '--',
      waitShipOrders: row.waitShipOrders ?? '--',
      waitPayOrders: row.waitPayOrders ?? '--',
      settleMethod: row.settleMethod || row.settlement_mode || '--',
      settleCycle: row.settleCycle || '--',
      homepage: row.homepage || '--',
      actions: '',
    }))
    total.value = Number(result?.total ?? rows.value.length)
  } catch (err: any) {
    rows.value = []
    total.value = 0
    unavailable.value = true
    try {
      followerUnavailable(err)
    } catch (wrapped: any) {
      ElMessage.error(wrapped?.message || '团长列表暂不可用')
    }
  } finally {
    loading.value = false
  }
}

function onSwitchChange(val: string | number | boolean) {
  auditSwitch.value = !val
  ElMessage.error('团长审核设置暂不可用')
}

function handleSearch() {
  void loadFollowers()
}

function changeStatus(status: 'approved' | 'pending') {
  statusFilter.value = status
  void loadFollowers()
}

async function queryContact(row: { id?: string | number; name?: string }) {
  try {
    await apiRequest({
      url: `/api/supplier/followers/${row.id || ''}/contact`,
      method: 'GET',
    })
  } catch (err: any) {
    ElMessage.error(err?.message || '联系方式暂不可用')
  }
}

onMounted(() => {
  void loadSupplierAccount()
  void loadFollowers()
})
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

.sup-fl-unavailable {
  color: #e64a3b;
  font-size: 13px;
  margin-bottom: 12px;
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
