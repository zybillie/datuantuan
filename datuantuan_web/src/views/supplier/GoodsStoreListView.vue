<template>
  <div class="sup-gs-wrap">
    <!-- 渠道商品使用攻略 Banner -->
    <div class="sup-gs-banner" @click="guideVisible = true">
      <div class="sup-gs-banner-title">渠道商品使用攻略 &gt;</div>
      <div class="sup-gs-banner-sub">
        使用场景举例：为已开团商品同步编码和供货价、为不同团长设置多个专属供货价、大促期间设置活动供货价
      </div>
      <div class="sup-gs-banner-points">
        <span><i class="sup-dot" /> 团长推送采购单后生成渠道商品</span>
        <span><i class="sup-dot" /> 一个渠道商品对应一个团长</span>
        <span><i class="sup-dot" /> 按照渠道商品编码和供货价生成结算单</span>
      </div>
    </div>

    <div v-if="unavailable" class="sup-gs-card">
      <div class="sup-gs-unavailable">渠道商品暂不可用</div>
    </div>

    <!-- 筛选区 -->
    <div class="sup-gs-card">
      <div class="sup-gs-filters">
        <div class="sup-gs-fi">
          <label>团长</label>
          <el-select v-model="filters.leader" placeholder="全部" style="width: 170px">
            <el-option label="全部" value="all" />
            <el-option v-for="item in leaderOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </div>
        <div class="sup-gs-fi">
          <label>渠道商品名称</label>
          <el-input v-model="filters.channelName" placeholder="搜索商品名称" style="width: 180px" clearable />
        </div>
        <div class="sup-gs-fi">
          <label>渠道商品编码</label>
          <el-input v-model="filters.channelCode" placeholder="搜索渠道商品编码" style="width: 180px" clearable />
        </div>
        <div class="sup-gs-fi">
          <label>商品库商品</label>
          <el-select v-model="filters.libraryGoods" placeholder="搜索商品库商品" style="width: 190px">
            <el-option label="全部" value="all" />
            <el-option v-for="item in libraryOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </div>
        <div class="sup-gs-actions">
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </div>
      </div>
    </div>

    <!-- 列表区 -->
    <div class="sup-gs-card">
      <el-table
        v-loading="loading"
        :data="rows"
        border
        :empty-text="unavailable ? '渠道商品暂不可用' : '暂无数据'"
        style="width: 100%"
      >
        <el-table-column prop="leader" label="开团团长" min-width="140" />
        <el-table-column prop="channelGoods" label="渠道商品" min-width="150" />
        <el-table-column prop="libraryGoods" label="商品库商品" min-width="150" />
        <el-table-column prop="libraryStatus" label="商品库状态" width="110" />
        <el-table-column prop="channelSpec" label="渠道商品规格" min-width="160" />
        <el-table-column prop="channelPrice" label="渠道供货价(元)" width="130" />
        <el-table-column prop="actions" label="操作" width="100" />
      </el-table>

      <div class="sup-gs-pager">
        <span>共有 {{ unavailable ? '-' : total }} 条</span>
        <span>每页</span>
        <el-select v-model="pageSize" size="small" style="width: 68px" @change="loadList">
          <el-option label="10" :value="10" />
          <el-option label="20" :value="20" />
        </el-select>
        <span>条</span>
      </div>
    </div>

    <el-dialog v-model="guideVisible" title="渠道商品使用攻略" width="520px">
      <ul class="sup-guide-ul">
        <li>团长推送采购单后自动生成对应的渠道商品记录。</li>
        <li>一个渠道商品对应一个开团团长，可为不同团长设置专属供货价与商品编码。</li>
        <li>生成结算单时将严格按照渠道商品编码与渠道供货价核算。</li>
      </ul>
      <template #footer>
        <el-button type="primary" @click="guideVisible = false">我知道了</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { apiRequest } from '@/api/dtt/request'
import { fenToYuanText } from '@/api/dtt/money'

const guideVisible = ref(false)
const pageSize = ref(20)
const loading = ref(false)
const unavailable = ref(false)
const rows = ref<any[]>([])
const total = ref(0)
const leaderOptions = ref<string[]>([])
const libraryOptions = ref<string[]>([])

const filters = reactive({
  leader: 'all',
  channelName: '',
  channelCode: '',
  libraryGoods: 'all',
})

function channelUnavailable(err: any): never {
  const status = Number(err?.status || err?.response?.status || 0)
  if (status === 404 || status === 501) {
    throw new Error('渠道商品暂不可用')
  }
  throw new Error(err?.message || '渠道商品暂不可用')
}

function mapRow(row: Record<string, any>) {
  return {
    leader: String(row.leader || row.captainName || row.captain_name || row.captain_nickname || '--'),
    channelGoods: String(row.channelGoods || row.channel_goods_name || row.goodsName || row.title || '--'),
    libraryGoods: String(row.libraryGoods || row.library_goods_name || row.libraryTitle || '--'),
    libraryStatus: String(row.libraryStatus || row.library_status || '--'),
    channelSpec: String(row.channelSpec || row.channel_spec || row.spec || '--'),
    channelPrice: row.channelPriceFen != null || row.channel_price_fen != null || row.supplyPriceFen != null
      ? fenToYuanText(row.channelPriceFen ?? row.channel_price_fen ?? row.supplyPriceFen)
      : String(row.channelPrice || row.channel_price || row.supplyPrice || '--'),
    actions: '',
  }
}

async function loadList() {
  loading.value = true
  unavailable.value = false
  try {
    const result = await apiRequest<Record<string, any>>({
      url: '/api/supplier/channel-goods',
      method: 'GET',
      params: {
        page: 1,
        pageSize: pageSize.value,
        leader: filters.leader === 'all' ? undefined : filters.leader,
        channelName: filters.channelName.trim() || undefined,
        channelCode: filters.channelCode.trim() || undefined,
        libraryGoods: filters.libraryGoods === 'all' ? undefined : filters.libraryGoods,
      },
    })
    const list = Array.isArray(result?.list) ? result.list : Array.isArray(result) ? result : []
    rows.value = list.map((row: Record<string, any>) => mapRow(row))
    total.value = Number(result?.total ?? rows.value.length)
    leaderOptions.value = Array.from(new Set(rows.value.map((row) => row.leader).filter((name) => name && name !== '--')))
    libraryOptions.value = Array.from(new Set(rows.value.map((row) => row.libraryGoods).filter((name) => name && name !== '--')))
  } catch (err: any) {
    rows.value = []
    total.value = 0
    leaderOptions.value = []
    libraryOptions.value = []
    unavailable.value = true
    try {
      channelUnavailable(err)
    } catch (wrapped: any) {
      ElMessage.error(wrapped?.message || '渠道商品暂不可用')
    }
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  void loadList()
}

function handleReset() {
  filters.leader = 'all'
  filters.channelName = ''
  filters.channelCode = ''
  filters.libraryGoods = 'all'
  void loadList()
}

onMounted(() => {
  void loadList()
})
</script>

<style scoped>
.sup-gs-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sup-gs-banner {
  background: linear-gradient(90deg, #e7fbf0 0%, #f1fdf6 60%, #e1f8eb 100%);
  border-radius: 4px;
  padding: 18px 24px;
  cursor: pointer;
}

.sup-gs-banner-title {
  font-size: 16px;
  font-weight: 700;
  color: #164f33;
  margin-bottom: 6px;
}

.sup-gs-banner-sub {
  font-size: 12px;
  color: #4b7a62;
  margin-bottom: 10px;
}

.sup-gs-banner-points {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  font-size: 12px;
  color: #1f5c3e;
  font-weight: 500;
}

.sup-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #22c55e;
  margin-right: 4px;
  vertical-align: middle;
}

.sup-gs-card {
  background: #fff;
  border-radius: 4px;
  padding: 16px 20px;
}

.sup-gs-unavailable {
  color: #e64a3b;
  font-size: 13px;
}

.sup-gs-filters {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px 18px;
}

.sup-gs-fi {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sup-gs-fi label {
  font-size: 12px;
  color: #555;
  white-space: nowrap;
}

.sup-gs-actions {
  display: flex;
  gap: 8px;
}

.sup-gs-pager {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 14px;
  font-size: 12px;
  color: #666;
}

.sup-guide-ul {
  margin: 0;
  padding-left: 18px;
  line-height: 1.9;
  color: #555;
}
</style>
