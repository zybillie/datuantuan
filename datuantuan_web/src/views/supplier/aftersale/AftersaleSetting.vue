<template>
  <div class="sup-page">
    <div class="sup-card">
      <h2 class="section-heading">设置商品退货地址</h2>

      <!-- 默认退货地址 -->
      <div class="sub-block">
        <div class="sub-title">默认退货地址</div>
        <el-table :data="defaultAddresses" border empty-text="暂无数据" header-cell-class-name="sup-th">
          <el-table-column prop="receiver" label="收件人" width="180" />
          <el-table-column prop="phone" label="联系电话" width="210" />
          <el-table-column prop="fullAddress" label="收件地址" min-width="320" />
          <el-table-column label="地址操作" width="210">
            <template #default="{ row }">
              <el-button link type="primary" @click="openEditModal(row)">编辑</el-button>
              <el-button link type="primary" @click="handleDelete(row)">删除</el-button>
            </template>
          </el-table-column>
          <el-table-column label="商品操作" width="210">
            <template #default="{ row }">
              <el-button link type="primary" @click="openGoodsDrawer(row)">商品详情</el-button>
              <el-button link type="primary" @click="openAddGoodsModal(row)">添加商品</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 其他退货地址 -->
      <div class="sub-block">
        <div class="sub-title">其他退货地址</div>
        <div class="sub-actions">
          <el-button @click="openAddModal">+添加地址</el-button>
        </div>
        <el-table :data="otherAddresses" border empty-text="暂无数据" header-cell-class-name="sup-th">
          <el-table-column prop="receiver" label="收件人" width="180" />
          <el-table-column prop="phone" label="联系电话" width="210" />
          <el-table-column prop="fullAddress" label="收件地址" min-width="320" />
          <el-table-column label="地址操作" width="210">
            <template #default="{ row }">
              <el-button link type="primary" @click="openEditModal(row)">编辑</el-button>
              <el-button link type="primary" @click="handleDelete(row)">删除</el-button>
              <el-button link type="primary" @click="handleSetDefault(row)">设为默认</el-button>
            </template>
          </el-table-column>
          <el-table-column label="商品操作" width="210">
            <template #default="{ row }">
              <el-button link type="primary" @click="openGoodsDrawer(row)">商品详情</el-button>
              <el-button link type="primary" @click="openAddGoodsModal(row)">添加商品</el-button>
            </template>
          </el-table-column>
        </el-table>
        <div class="sub-footer">共有 {{ otherAddresses.length }} 条</div>
      </div>
    </div>

    <!-- 弹窗1：添加地址 / 编辑地址 -->
    <el-dialog v-model="addrModalVisible" :title="editingId ? '编辑地址' : '添加地址'" width="520px" destroy-on-close>
      <el-form ref="addrFormRef" :model="addrForm" :rules="addrRules" label-width="88px">
        <el-form-item label="收件人" prop="receiver">
          <el-input v-model="addrForm.receiver" placeholder="请输入收件人姓名" />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="addrForm.phone" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="所在地区" prop="region">
          <el-cascader
            v-model="addrForm.region"
            :options="REGION_OPTIONS"
            placeholder="请选择省/市/区"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="详细地址" prop="detailAddress">
          <el-input
            v-model="addrForm.detailAddress"
            type="textarea"
            :rows="3"
            placeholder="请输入详细街道地址"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="primary" color="#2d68f2" @click="handleSaveAddress">保存</el-button>
        <el-button @click="addrModalVisible = false">取消</el-button>
      </template>
    </el-dialog>

    <!-- 抽屉2：商品详情（已绑定：默认退货地址 / 其他退货地址） -->
    <el-drawer v-model="goodsDrawerVisible" title="商品详情" size="760px">
      <div v-if="currentAddress" class="drawer-body">
        <div class="drawer-sub">已绑定：{{ currentAddress.isDefault ? '默认退货地址' : '其他退货地址' }}</div>
        <el-table :data="[currentAddress]" border size="small" header-cell-class-name="sup-th">
          <el-table-column prop="receiver" label="收件人" width="120" />
          <el-table-column prop="phone" label="联系电话" width="140" />
          <el-table-column prop="fullAddress" label="收件地址" />
        </el-table>

        <div class="bound-count">已绑定{{ currentAddress.boundGoodsCount }}个商品</div>

        <div class="drawer-filters">
          <div class="df-item">
            <label>所属品牌</label>
            <el-select v-model="drawerFilter.brand" placeholder="请选择所属品牌" style="width: 150px" no-data-text="无结果">
              <el-option v-for="o in []" :key="o" :label="o" :value="o" />
            </el-select>
          </div>
          <div class="df-item">
            <label>商品名称</label>
            <el-input v-model="drawerFilter.goodsName" placeholder="请输入商品名称" style="width: 150px" clearable />
          </div>
          <div class="df-item">
            <label>商品ID</label>
            <el-input v-model="drawerFilter.goodsId" placeholder="请输入商品ID" style="width: 140px" clearable />
          </div>
          <el-button type="primary" color="#2d68f2" @click="queryDrawerGoods">查询</el-button>
          <el-button @click="resetDrawerFilter">重置</el-button>
        </div>

        <div class="drawer-tabs">
          <button
            v-for="tab in GOODS_TABS"
            :key="tab"
            type="button"
            class="d-tab"
            :class="{ active: drawerTab === tab }"
            @click="changeDrawerTab(tab)"
          >
            {{ tab }}
          </button>
        </div>

        <div class="drawer-toolbar">
          <el-button @click="ElMessage.warning('请先选择商品')">批量移动</el-button>
          <el-button type="primary" color="#2d68f2" @click="openAddGoodsModal(currentAddress)">添加商品</el-button>
        </div>

        <el-table :data="drawerGoods" border :empty-text="goodsLoadError ? '加载失败' : '暂无数据'" header-cell-class-name="sup-th">
          <el-table-column type="selection" width="42" />
          <el-table-column label="商品信息" min-width="200">
            <template #default="{ row }">{{ row.title }}（ID {{ row.id }}）</template>
          </el-table-column>
          <el-table-column prop="statusText" label="商品状态" width="100" />
          <el-table-column label="所属品牌" width="120">
            <template #default>-</template>
          </el-table-column>
          <el-table-column label="操作" width="90" />
        </el-table>

        <div class="sup-pagination">
          <span>共有 {{ drawerGoods.length }} 条</span>
          <span class="page-size-label">每页</span>
          <el-select v-model="drawerPageSize" size="small" style="width: 66px">
            <el-option :value="10" label="10" />
            <el-option :value="20" label="20" />
            <el-option :value="50" label="50" />
          </el-select>
          <span>条</span>
        </div>
      </div>
    </el-drawer>

    <!-- 弹窗3：添加商品 -->
    <el-dialog v-model="addGoodsVisible" title="添加商品" width="760px">
      <div class="add-goods-filters">
        <div class="df-item">
          <label>商品状态</label>
          <el-select v-model="addGoodsFilter.status" style="width: 120px">
            <el-option label="全部" value="全部" />
            <el-option label="在售中" value="在售中" />
            <el-option label="已下架" value="已下架" />
          </el-select>
        </div>
        <div class="df-item">
          <label>所属品牌</label>
          <el-select v-model="addGoodsFilter.brand" style="width: 120px">
            <el-option label="全部" value="全部" />
          </el-select>
        </div>
        <div class="df-item">
          <label>商品ID</label>
          <el-input v-model="addGoodsFilter.goodsId" placeholder="请输入商品ID" style="width: 140px" clearable />
        </div>
        <div class="df-item">
          <label>商品名称</label>
          <el-input v-model="addGoodsFilter.goodsName" placeholder="请输入商品名称" style="width: 140px" clearable />
        </div>
        <div class="df-item">
          <label>退货地址</label>
          <el-select v-model="addGoodsFilter.address" placeholder="请选择" style="width: 150px">
            <el-option v-for="a in allAddresses" :key="a.id" :label="a.fullAddress" :value="a.id" />
          </el-select>
        </div>
        <el-button type="primary" color="#2d68f2" @click="queryAddGoods">查询</el-button>
        <el-button @click="resetAddGoodsFilter">重置</el-button>
      </div>

      <el-table
        :data="addGoodsRows"
        border
        :empty-text="goodsLoadError ? '加载失败' : '暂无数据'"
        header-cell-class-name="sup-th"
        @selection-change="onAddGoodsSelectionChange"
      >
        <el-table-column type="selection" width="42" />
        <el-table-column label="商品信息" min-width="200">
          <template #default="{ row }">{{ row.title }}（ID {{ row.id }}）</template>
        </el-table-column>
        <el-table-column prop="statusText" label="商品状态" width="110" />
        <el-table-column label="所属品牌" width="120">
          <template #default>-</template>
        </el-table-column>
        <el-table-column prop="boundAddressText" label="已绑定的退货地址" min-width="180" />
      </el-table>

      <div class="sup-pagination">共有 {{ addGoodsRows.length }} 条</div>

      <template #footer>
        <el-button type="primary" color="#2d68f2" @click="confirmAddGoods">确定</el-button>
        <el-button @click="addGoodsVisible = false">取消</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import {
  deleteReturnAddress,
  fetchReturnAddresses,
  saveReturnAddress,
  setDefaultReturnAddress
} from '@/api/supplierTrackB'
import {
  fetchSupplierAftersaleSettings,
  updateSupplierAftersaleSettingsApi,
  type SupplierAftersaleSettings
} from '@/api/dtt/remainingOps'
import { fetchSupplierGoodsPage, updateSupplierGoodsApi } from '@/api/dtt/realApi'
import type { SupplierReturnAddress } from '@/mock/supplierTrackB/apiFixtures'

const GOODS_TABS = ['全部', '在售中', '已下架', '已驳回']

const REGION_OPTIONS = [
  {
    value: '江苏省',
    label: '江苏省',
    children: [
      {
        value: '南通市',
        label: '南通市',
        children: [
          { value: '崇川区', label: '崇川区' },
          { value: '通州区', label: '通州区' },
          { value: '海门区', label: '海门区' }
        ]
      },
      {
        value: '南京市',
        label: '南京市',
        children: [
          { value: '玄武区', label: '玄武区' },
          { value: '鼓楼区', label: '鼓楼区' }
        ]
      },
      {
        value: '苏州市',
        label: '苏州市',
        children: [
          { value: '昆山市', label: '昆山市' },
          { value: '工业园区', label: '工业园区' }
        ]
      }
    ]
  },
  {
    value: '上海市',
    label: '上海市',
    children: [
      {
        value: '上海市',
        label: '上海市',
        children: [
          { value: '浦东新区', label: '浦东新区' },
          { value: '长宁区', label: '长宁区' },
          { value: '徐汇区', label: '徐汇区' }
        ]
      }
    ]
  },
  {
    value: '浙江省',
    label: '浙江省',
    children: [
      {
        value: '杭州市',
        label: '杭州市',
        children: [
          { value: '西湖区', label: '西湖区' },
          { value: '滨江区', label: '滨江区' }
        ]
      }
    ]
  },
  {
    value: '广东省',
    label: '广东省',
    children: [
      {
        value: '广州市',
        label: '广州市',
        children: [
          { value: '天河区', label: '天河区' },
          { value: '海珠区', label: '海珠区' }
        ]
      }
    ]
  }
]

const allAddresses = ref<SupplierReturnAddress[]>([])
const aftersaleSettings = ref<SupplierAftersaleSettings | null>(null)
const goodsList = ref<Array<{ id: number; title: string; statusText: string; returnAddressId: number; boundAddressText: string }>>([])
const goodsLoadError = ref('')
const defaultAddresses = computed(() => allAddresses.value.filter(a => a.isDefault))
const otherAddresses = computed(() => allAddresses.value.filter(a => !a.isDefault))

const addrModalVisible = ref(false)
const editingId = ref<string | undefined>(undefined)
const addrFormRef = ref<FormInstance>()
const addrForm = reactive({
  receiver: '',
  phone: '',
  region: [] as string[],
  detailAddress: ''
})

const addrRules: FormRules = {
  receiver: [{ required: true, message: '请输入收件人姓名', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
  region: [{ required: true, message: '请选择省/市/区', trigger: 'change' }],
  detailAddress: [{ required: true, message: '请输入详细街道地址', trigger: 'blur' }]
}

const goodsDrawerVisible = ref(false)
const currentAddress = ref<SupplierReturnAddress | null>(null)
const drawerTab = ref('全部')
const drawerPageSize = ref(10)
const drawerFilter = reactive({
  brand: '',
  goodsName: '',
  goodsId: ''
})

const addGoodsVisible = ref(false)
const addGoodsFilter = reactive({
  status: '全部',
  brand: '全部',
  goodsId: '',
  goodsName: '',
  address: ''
})
const appliedDrawerFilter = reactive({ brand: '', goodsName: '', goodsId: '' })
const appliedAddGoodsFilter = reactive({
  status: '全部',
  brand: '全部',
  goodsId: '',
  goodsName: '',
  address: ''
})
const selectedAddGoods = ref<Array<{ id: number }>>([])

const goodsStatusText = (auditStatus: unknown) => {
  const n = Number(auditStatus)
  if (n === 2) return '在售中'
  if (n === 3) return '已驳回'
  return '待审核'
}

const addressTextById = (id: number) => {
  const found = allAddresses.value.find((item) => Number(item.id) === Number(id))
  return found?.fullAddress || (id ? `地址 ${id}` : '未绑定')
}

const refreshBoundCounts = () => {
  allAddresses.value = allAddresses.value.map((addr) => ({
    ...addr,
    boundGoodsCount: goodsList.value.filter((g) => Number(g.returnAddressId) === Number(addr.id)).length
  }))
}

const loadGoods = async () => {
  goodsLoadError.value = ''
  try {
    const page = await fetchSupplierGoodsPage({ page: 1, pageSize: 100 })
    goodsList.value = (page.list || []).map((row: any) => ({
      id: Number(row.id),
      title: String(row.title || ''),
      statusText: goodsStatusText(row.audit_status),
      returnAddressId: Number(row.return_address_id || 0),
      boundAddressText: addressTextById(Number(row.return_address_id || 0))
    }))
    refreshBoundCounts()
  } catch (err: any) {
    goodsList.value = []
    goodsLoadError.value = err?.message || '加载供应商商品失败'
    ElMessage.error(goodsLoadError.value)
  }
}

const matchGoods = (
  row: { id: number; title: string; statusText: string; returnAddressId: number },
  filter: { goodsId: string; goodsName: string; status?: string; address?: string },
  tab?: string
) => {
  if (filter.goodsId && String(row.id) !== String(filter.goodsId).trim()) return false
  if (filter.goodsName && !row.title.includes(filter.goodsName.trim())) return false
  if (filter.status && filter.status !== '全部' && row.statusText !== filter.status) return false
  if (tab && tab !== '全部' && row.statusText !== tab) return false
  if (filter.address && Number(row.returnAddressId) !== Number(filter.address)) return false
  return true
}

const drawerGoods = computed(() => {
  if (!currentAddress.value) return []
  return goodsList.value.filter((row) =>
    Number(row.returnAddressId) === Number(currentAddress.value?.id) &&
    matchGoods(row, appliedDrawerFilter, drawerTab.value)
  )
})

const addGoodsRows = computed(() =>
  goodsList.value.filter((row) => matchGoods(row, appliedAddGoodsFilter))
)

const loadAddresses = async () => {
  try {
    const [addresses, settings] = await Promise.all([
      fetchReturnAddresses(),
      fetchSupplierAftersaleSettings()
    ])
    allAddresses.value = addresses
    aftersaleSettings.value = settings
    await loadGoods()
  } catch (err: any) {
    allAddresses.value = []
    ElMessage.error(err?.message || '加载退货地址失败')
  }
}

const persistAftersaleSettings = async () => {
  if (!aftersaleSettings.value) return
  aftersaleSettings.value = await updateSupplierAftersaleSettingsApi({
    autoApproveRefundOnly: aftersaleSettings.value.autoApproveRefundOnly,
    autoApproveLimitFen: aftersaleSettings.value.autoApproveLimitFen,
    allowBuyerReturnDays: aftersaleSettings.value.allowBuyerReturnDays,
    returnShippingPayer: aftersaleSettings.value.returnShippingPayer,
    autoConfirmReceiveDays: aftersaleSettings.value.autoConfirmReceiveDays,
    contactName: aftersaleSettings.value.contactName,
    contactPhone: aftersaleSettings.value.contactPhone,
    remark: aftersaleSettings.value.remark
  })
}

const openAddModal = () => {
  editingId.value = undefined
  addrForm.receiver = ''
  addrForm.phone = ''
  addrForm.region = []
  addrForm.detailAddress = ''
  addrModalVisible.value = true
}

const openEditModal = (row: SupplierReturnAddress) => {
  editingId.value = row.id
  addrForm.receiver = row.receiver
  addrForm.phone = row.phone
  addrForm.region = [...row.region]
  addrForm.detailAddress = row.detailAddress
  addrModalVisible.value = true
}

const handleSaveAddress = async () => {
  if (!addrFormRef.value) return
  await addrFormRef.value.validate()
  try {
    allAddresses.value = await saveReturnAddress({
      id: editingId.value,
      receiver: addrForm.receiver.trim(),
      phone: addrForm.phone.trim(),
      region: [...addrForm.region],
      detailAddress: addrForm.detailAddress.trim()
    })
    refreshBoundCounts()
  } catch (err: any) {
    ElMessage.error(err?.message || '保存退货地址失败')
    return
  }
  addrModalVisible.value = false
  ElMessage.success(editingId.value ? '地址已更新' : '地址已添加')
  try {
    await persistAftersaleSettings()
  } catch (err: any) {
    ElMessage.error(err?.message || '售后规则保存失败')
  }
}

const handleDelete = async (row: SupplierReturnAddress) => {
  try {
    await ElMessageBox.confirm('确定删除该退货地址吗？', '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
  } catch {
    return
  }
  try {
    allAddresses.value = await deleteReturnAddress(row.id)
    ElMessage.success('已删除退货地址')
  } catch (err: any) {
    ElMessage.error(err?.message || '删除退货地址失败')
  }
}

const handleSetDefault = async (row: SupplierReturnAddress) => {
  try {
    allAddresses.value = await setDefaultReturnAddress(row.id)
    ElMessage.success('已设为默认退货地址')
  } catch (err: any) {
    ElMessage.error(err?.message || '设置默认退货地址失败')
  }
}

const openGoodsDrawer = (row: SupplierReturnAddress) => {
  currentAddress.value = row
  drawerTab.value = '全部'
  goodsDrawerVisible.value = true
}

const openAddGoodsModal = (row: SupplierReturnAddress) => {
  currentAddress.value = row
  addGoodsVisible.value = true
}

const resetDrawerFilter = () => {
  drawerFilter.brand = ''
  drawerFilter.goodsName = ''
  drawerFilter.goodsId = ''
  appliedDrawerFilter.brand = ''
  appliedDrawerFilter.goodsName = ''
  appliedDrawerFilter.goodsId = ''
}

const resetAddGoodsFilter = () => {
  addGoodsFilter.status = '全部'
  addGoodsFilter.brand = '全部'
  addGoodsFilter.goodsId = ''
  addGoodsFilter.goodsName = ''
  addGoodsFilter.address = ''
  Object.assign(appliedAddGoodsFilter, addGoodsFilter)
}

const queryDrawerGoods = async () => {
  Object.assign(appliedDrawerFilter, drawerFilter)
  await loadGoods()
}

const queryAddGoods = async () => {
  Object.assign(appliedAddGoodsFilter, addGoodsFilter)
  await loadGoods()
}

const changeDrawerTab = (tab: string) => {
  drawerTab.value = tab
}

const onAddGoodsSelectionChange = (rows: Array<{ id: number }>) => {
  selectedAddGoods.value = rows
}

const confirmAddGoods = async () => {
  if (!currentAddress.value) {
    ElMessage.error('未选择退货地址')
    return
  }
  if (selectedAddGoods.value.length === 0) {
    ElMessage.warning('请先选择商品')
    return
  }
  try {
    for (const row of selectedAddGoods.value) {
      await updateSupplierGoodsApi(row.id, { returnAddressId: Number(currentAddress.value.id) })
    }
    await loadGoods()
    addGoodsVisible.value = false
    ElMessage.success('商品已绑定退货地址')
  } catch (err: any) {
    ElMessage.error(err?.message || '绑定退货地址失败')
  }
}

onMounted(loadAddresses)
</script>

<style scoped lang="scss">
.sup-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sup-card {
  background: #fff;
  border-radius: 4px;
  padding: 20px 22px;
}

.section-heading {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid #f0f0f0;
}

.sub-block {
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }
}

.sub-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.sub-actions {
  margin-bottom: 12px;
}

.sub-footer {
  margin-top: 10px;
  text-align: right;
  font-size: 12px;
  color: #606266;
}

:deep(.sup-th) {
  background: #fafafa !important;
  color: #333;
  font-weight: 500;
  font-size: 12px;
}

.drawer-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.drawer-sub {
  font-size: 13px;
  font-weight: 500;
  color: #333;
}

.bound-count {
  font-size: 13px;
  color: #606266;
}

.drawer-filters,
.add-goods-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
  margin-bottom: 10px;
}

.df-item {
  display: flex;
  align-items: center;
  gap: 6px;

  label {
    font-size: 12px;
    color: #333;
    white-space: nowrap;
  }
}

.drawer-tabs {
  display: flex;
  gap: 20px;
  border-bottom: 1px solid #ebedf0;
}

.d-tab {
  background: transparent;
  border: none;
  padding: 6px 2px 10px;
  font-size: 13px;
  color: #333;
  cursor: pointer;
  border-bottom: 2px solid transparent;

  &.active {
    color: #2d68f2;
    font-weight: 500;
    border-bottom-color: #2d68f2;
  }
}

.drawer-toolbar {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.sup-pagination {
  margin-top: 10px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #606266;

  .page-size-label {
    margin-left: 8px;
  }
}
</style>
