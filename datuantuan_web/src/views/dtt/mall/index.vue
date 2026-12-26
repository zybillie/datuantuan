<template>
  <!-- 二级页：编辑店铺（对齐 mall__2_53653a.png） -->
  <div v-if="viewMode === 'editShop'" class="subpage-wrap">
    <div class="subpage-breadcrumb">
      <span class="crumb-link" @click="backToList">我的店铺</span>
      <span class="crumb-sep">&gt;</span>
      <span class="crumb-cur">编辑店铺</span>
    </div>

    <div class="ktt-card subpage-card">
      <div class="subpage-section-title">编辑店铺</div>
      <el-form :model="shopForm" label-width="100px" class="subpage-form">
        <el-form-item label="店铺头像">
          <div class="avatar-upload-box">
            <template v-if="shopForm.logoUrl">
              <img :src="shopForm.logoUrl" alt="店铺头像" class="avatar-preview" />
              <button
                type="button"
                class="avatar-delete-btn"
                title="删除头像"
                aria-label="删除头像"
                @click="shopForm.logoUrl = ''"
              >
                ×
              </button>
            </template>
            <label v-else class="upload-tile" style="width: 80px; height: 80px">
              <input type="file" accept=".jpg,.jpeg,.png,.webp" hidden @change="onShopAvatarSelect" />
              +上传
            </label>
          </div>
        </el-form-item>
        <el-form-item label="店铺名称" required>
          <el-input v-model="shopForm.shopName" maxlength="15" show-word-limit placeholder="请输入店铺名称" />
        </el-form-item>
        <el-form-item label="店铺背景">
          <div class="bg-upload-wrap">
            <div class="bg-preview-box">
              <div class="bg-preview-band" />
            </div>
            <div class="bg-links">
              <el-button link type="primary" @click="ElMessage.error('店铺背景上传失败')">本地上传</el-button>
              <el-button link type="primary" @click="ElMessage.error('背景图加载失败')">更多背景图</el-button>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="店铺简介" required>
          <el-input v-model="shopForm.notice" placeholder="请输入店铺简介" />
        </el-form-item>
        <el-form-item label="分享设置">
          <el-input
            v-model="shopForm.shareDesc"
            maxlength="25"
            show-word-limit
            placeholder="请输入店铺简介，跟大家分享一下你的店铺"
          />
        </el-form-item>
        <el-form-item label="配送范围">
          <el-input
            v-model="shopForm.deliveryScope"
            type="textarea"
            :rows="3"
            placeholder="告知团员您可以配送的范围，如仅配送嘉定城区"
          />
        </el-form-item>
        <el-form-item label="店铺物流">
          <div class="logistics-inline">
            <el-tag type="info" effect="plain">{{ shopForm.logistics }}</el-tag>
            <span class="field-hint">已关联{{ mallGoods.length }}件商品</span>
            <el-button link type="primary" @click="toggleLogistics">修改物流方式</el-button>
          </div>
          <el-input
            v-model="shopForm.pickupName"
            placeholder="请输入自提点名称"
            style="margin-top: 8px; max-width: 360px"
          />
        </el-form-item>
        <el-form-item label="下单说明">
          <el-input
            v-model="shopForm.orderTip"
            placeholder="团员下单时可见，如满多少可以送货上门"
          />
        </el-form-item>
      </el-form>
    </div>

    <div class="subpage-footer">
      <el-button type="primary" @click="saveShopInfo">保存</el-button>
      <el-button @click="backToList">取消</el-button>
    </div>
  </div>

  <!-- 二级页：添加/编辑店铺商品（对齐 mall__3_395541.png，顶栏显示「添加商品」，无内容区重复面包屑） -->
  <div v-else-if="viewMode === 'addGoods'" class="subpage-wrap">
    <div class="ktt-card subpage-card">
      <div class="subpage-section-title">基本信息</div>
      <el-form :model="goodsForm" label-width="100px" class="subpage-form">
        <el-form-item label="商品名称" required>
          <el-input
            v-model="goodsForm.title"
            maxlength="120"
            show-word-limit
            placeholder="请输入商品名称（商品标题组成：商品描述+规格）"
          />
        </el-form-item>
        <el-form-item label="商品品类" required>
          <div>
            <div class="inline-row">
              <el-tag v-if="goodsForm.goodsCategoryPath" type="info" style="margin-right: 8px">{{ goodsForm.goodsCategoryPath }}</el-tag>
              <el-button @click="categoryPickerVisible = true">{{ goodsForm.goodsCategoryPath ? '修改商品品类' : '添加商品品类' }}</el-button>
            </div>
            <div class="field-hint" style="margin-top: 6px">请根据添加商品正确选择商品品类，更符合商品规则，降低违规风险</div>
          </div>
        </el-form-item>
        <el-form-item label="商品描述">
          <el-input v-model="goodsForm.description" type="textarea" :rows="4" placeholder="请输入商品简介" />
        </el-form-item>
        <el-form-item label="商品图片" required>
          <div>
            <div class="upload-preview-row">
              <div v-for="(img, idx) in goodsForm.images" :key="img + '-' + idx" class="upload-tile upload-preview">
                <img :src="img" alt="商品图" />
                <button type="button" class="upload-preview-del" @click.stop="removeGoodsImage(idx)">×</button>
                <label class="upload-preview-replace">
                  <input type="file" accept=".jpg,.jpeg,.png,.webp" hidden @change="(e) => onGoodsImageSelect(e, idx)" />
                </label>
              </div>
              <label v-if="goodsForm.images.length < 9" class="upload-tile">
                <input type="file" accept=".jpg,.jpeg,.png,.webp" multiple hidden @change="onGoodsImageSelect" />
                +添加图片
              </label>
            </div>
            <div class="field-hint" style="margin-top: 6px">建议尺寸：750X750像素，开团默认显示第一张图片，最多可添加9张，拖拽可调整顺序</div>
          </div>
        </el-form-item>
        <el-form-item label="商品视频">
          <div class="upload-tile upload-tile-video" @click="ElMessage.error('商品视频上传失败')">添加视频</div>
        </el-form-item>
        <el-form-item label="商品分类" required>
          <el-select
            v-model="goodsForm.category"
            filterable
            allow-create
            placeholder="请选择或输入分类名称"
            style="width: 320px"
          >
            <el-option v-for="c in mallCategories" :key="c.id" :label="c.name" :value="c.name" />
          </el-select>
        </el-form-item>
        <el-form-item label="商品标签">
          <div class="inline-row">
            <el-input
              v-model="goodsForm.tagText"
              placeholder="添加标签会有效提升购买，请选择标签，最多两个"
              style="width: 360px"
            />
            <el-button link type="primary" @click="ElMessage.info('最多可选择两个商品标签')">新增标签</el-button>
          </div>
        </el-form-item>
        <el-form-item label="商品价格" required>
          <el-input v-model="goodsForm.price" placeholder="0.00" style="width: 220px" />
        </el-form-item>
        <el-form-item label="划线价">
          <el-input v-model="goodsForm.originalPrice" placeholder="不填默认为0" style="width: 220px" />
        </el-form-item>
        <el-form-item label="商品库存">
          <el-input v-model="goodsForm.stock" placeholder="库存不填默认不限" style="width: 220px" />
        </el-form-item>
        <el-form-item label="商品编码">
          <el-input v-model="goodsForm.goodsCode" placeholder="分配给每个商品的唯一编码" style="width: 320px" />
        </el-form-item>
        <el-form-item label="运费模板">
          <div class="inline-row">
            <el-input v-model="goodsForm.shippingTemplate" placeholder="全国包邮" style="width: 220px" />
            <el-button link type="primary" @click="ElMessage.info('默认使用全国包邮模板')">添加运费模板</el-button>
          </div>
        </el-form-item>
      </el-form>
    </div>

    <div class="subpage-footer">
      <el-button type="primary" @click="saveMallGoods">确认</el-button>
      <el-button @click="backToList">取消</el-button>
    </div>
  </div>

  <!-- 主列表视图：/mall -->
  <div v-else class="mall-page">
    <el-alert
      v-if="pageError"
      type="error"
      :title="pageError"
      show-icon
      :closable="false"
    />
    <!-- 顶部店铺信息卡 -->
    <div class="ktt-card shop-header-card">
      <div class="shop-left">
        <img :src="shopInfo.logoUrl || SHOP_AVATAR_SVG" :alt="shopInfo.shopName || '店铺头像'" class="shop-avatar-img" />
        <div class="shop-meta">
          <div class="shop-name">{{ shopInfo.shopName }}</div>
          <div class="shop-logistics">店铺物流：{{ shopInfo.logistics }}</div>
        </div>
      </div>
      <div class="shop-right">
        <el-popover placement="bottom" :width="210" trigger="click" popper-class="mall-qr-popover">
          <template #reference>
            <el-button>扫码进店</el-button>
          </template>
          <div class="qr-pop-inner">
            <img :src="MINI_QR_SVG" alt="扫码进店" class="qr-pop-img" />
          </div>
        </el-popover>
        <el-button @click="openShopEdit">编辑店铺信息</el-button>
      </div>
    </div>

    <!-- 店铺商品主卡片 -->
    <div class="ktt-card mall-main-card">
      <div class="card-top-bar">
        <div class="goods-count-title">
          店铺商品共 <span class="count-highlight">{{ mallGoods.length }}</span> 件
        </div>
        <div class="card-top-actions">
          <el-button @click="openAddMallGoods()">手动添加商品</el-button>
          <el-button @click="openImportDialog">从商品库导入</el-button>
        </div>
      </div>

      <!-- 筛选行 1：商品分类 -->
      <div class="category-filter-row">
        <div class="category-left">
          <span class="filter-label">商品分类</span>
          <button
            type="button"
            class="cat-pill"
            :class="{ active: activeCategory === '全部' }"
            @click="activeCategory = '全部'"
          >
            全部
          </button>
          <button
            v-for="cat in mallCategories"
            :key="cat.id"
            type="button"
            class="cat-pill"
            :class="{ active: activeCategory === cat.name }"
            @click="activeCategory = cat.name"
          >
            {{ cat.name }}
          </button>
        </div>
        <button type="button" class="cat-manage-btn" @click="openCategoryManage">
          <el-icon><Setting /></el-icon>
          <span>分类管理</span>
        </button>
      </div>

      <!-- 筛选行 2：商品状态 + 搜索 + 查询 + 重置 -->
      <div class="query-filter-row">
        <div class="filter-item">
          <span class="filter-label">商品状态</span>
          <el-select v-model="statusFilter" style="width: 170px">
            <el-option label="销售中" value="销售中" />
            <el-option label="已下架" value="已下架" />
          </el-select>
        </div>
        <div class="filter-item">
          <span class="filter-label">搜索</span>
          <el-input v-model="keyword" placeholder="请输入商品名称" clearable style="width: 220px" @keyup.enter="applyFilter" />
        </div>
        <div class="filter-btns">
          <el-button type="primary" @click="applyFilter">查询</el-button>
          <el-button @click="resetFilter">重置</el-button>
        </div>
      </div>

      <!-- 表格上方右侧批量操作栏 -->
      <div class="batch-bar-right">
        <el-button @click="handleBatchCategory">批量分类</el-button>
        <el-button @click="handleBatchOffShelf">批量下架</el-button>
        <el-button @click="handleBatchDelete">批量删除</el-button>
      </div>

      <!-- 商品表格（1440px 视口全列无裁切、避开右侧悬浮入口） -->
      <el-table
        ref="tableRef"
        :data="pagedMallGoods"
        border
        class="ktt-table mall-compact-table"
        empty-text="暂无店铺商品"
        @selection-change="(rows: MallGoodsItem[]) => (selectedRows = rows)"
      >
        <el-table-column type="selection" width="38" align="center" />
        <el-table-column label="序号" width="48" align="center">
          <template #default="{ $index }">
            {{ (page - 1) * pageSize + $index + 1 }}
          </template>
        </el-table-column>
        <el-table-column label="商品信息" min-width="210">
          <template #default="{ row }">
            <div class="goods-info-cell">
              <img :src="row.image || getGoodsThumb(row.goodsId, row.title)" :alt="row.title" class="goods-thumb" />
              <div class="goods-info-text">
                <div class="goods-title">{{ row.title }}</div>
                <div class="goods-prices">
                  <span class="price-now">￥{{ Number(row.price).toFixed(2) }}</span>
                  <span class="price-origin">￥{{ Number(row.originalPrice).toFixed(2) }}</span>
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述" min-width="170">
          <template #default="{ row }">
            <div class="desc-clamp">{{ row.description }}</div>
          </template>
        </el-table-column>
        <el-table-column label="商品ID" width="126">
          <template #default="{ row }">
            <div class="id-cell">
              <span>{{ row.goodsId }}</span>
              <button type="button" class="link-btn" @click="copyId(row.goodsId)">复制</button>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="spec" label="规格" width="60" />
        <el-table-column prop="status" label="状态" width="68" align="center" />
        <el-table-column prop="category" label="分类" width="78" align="center" />
        <el-table-column prop="stock" label="库存" width="56" align="center" />
        <el-table-column label="操作" width="118" align="center">
          <template #default="{ row }">
            <div class="row-actions-grid">
              <button type="button" class="link-btn" @click="toggleTop(row)">{{ row.isTop ? '取消置顶' : '置顶' }}</button>
              <span class="action-sep">|</span>
              <button type="button" class="link-btn" @click="openAddMallGoods(row)">编辑</button>
              <button type="button" class="link-btn" @click="openSeckill(row)">设置秒杀</button>
              <span class="action-sep">|</span>
              <button type="button" class="link-btn" @click="toggleShelf(row)">{{ row.status === '销售中' ? '下架' : '上架' }}</button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- 底部分页 -->
      <div class="ktt-pagination">
        <span>共有 {{ filteredMallGoods.length }} 条</span>
        <span class="page-size-wrap">
          每页
          <el-select v-model="pageSize" size="small" style="width: 68px" @change="page = 1">
            <el-option :value="10" label="10" />
            <el-option :value="20" label="20" />
            <el-option :value="50" label="50" />
          </el-select>
          条
        </span>
      </div>
    </div>

    <!-- 从商品库导入弹窗（对齐 mall__4_e09cf3.png：全部 / 肉禽蛋奶 / 时令鲜果 / 休闲零食 / 粮油日用 / 花 / 未分类） -->
    <el-dialog v-model="importDialogVisible" width="960px" :show-close="true">
      <template #header>
        <span class="import-dialog-title">
          您的商品库中已有 <span class="count-highlight">{{ allGoods.length }}</span> 件商品
        </span>
      </template>

      <div class="category-filter-row" style="margin-top: 0">
        <div class="category-left">
          <span class="filter-label">商品分类:</span>
          <button
            type="button"
            class="cat-pill"
            :class="{ active: importCategory === '全部' }"
            @click="importCategory = '全部'"
          >
            全部
          </button>
          <button
            v-for="cat in mallCategories"
            :key="'import-' + cat.id"
            type="button"
            class="cat-pill"
            :class="{ active: importCategory === cat.name }"
            @click="importCategory = cat.name"
          >
            {{ cat.name }}
          </button>
        </div>
        <button type="button" class="cat-manage-btn" @click="openCategoryManage">
          <el-icon><Setting /></el-icon>
          <span>分类管理</span>
        </button>
      </div>

      <div class="query-filter-row">
        <div class="filter-item">
          <span class="filter-label">价格区间:</span>
          <el-select v-model="importPriceRange" style="width: 140px">
            <el-option v-for="opt in priceRangeOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
        </div>
        <div class="filter-item">
          <span class="filter-label">搜索:</span>
          <el-input v-model="importKeyword" placeholder="请输入商品名称" clearable style="width: 190px" />
          <el-select v-model="importGoodsType" style="width: 130px; margin-left: 8px">
            <el-option label="全部商品" value="全部商品" />
            <el-option label="库存同步商品" value="库存同步商品" />
          </el-select>
        </div>
        <div class="filter-btns">
          <el-button type="primary" @click="importAppliedKeyword = importKeyword.trim()">查询</el-button>
          <el-button @click="resetImportFilter">重置</el-button>
        </div>
      </div>

      <el-table
        ref="importTableRef"
        :data="filteredImportGoods"
        border
        max-height="340"
        @selection-change="(rows: MallGoodsItem[]) => (importSelected = rows)"
      >
        <el-table-column type="selection" width="44" align="center" />
        <el-table-column label="商品信息" min-width="250">
          <template #default="{ row }">
            <div class="goods-info-cell">
              <div class="thumb-wrap">
                <img :src="row.image || getGoodsThumb(row.goodsId, row.title)" :alt="row.title" class="goods-thumb" />
                <span v-if="row.status === '销售中'" class="added-mask">已添加</span>
              </div>
              <div class="goods-info-text">
                <div class="goods-title">{{ row.title }}</div>
                <div class="goods-prices">
                  <span class="price-now">¥{{ row.price }}</span>
                  <span class="price-origin">¥{{ row.originalPrice }}</span>
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述" min-width="240">
          <template #default="{ row }">
            <div class="desc-clamp">{{ row.description }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="spec" label="规格" width="90" />
        <el-table-column prop="category" label="分类" width="100" align="center" />
      </el-table>

      <template #footer>
        <div class="import-footer">
          <div class="import-footer-left">
            <el-button type="primary" @click="selectAllImport">全选</el-button>
            <el-button @click="clearImportSelection">取消全选</el-button>
            <el-button @click="ElMessage.warning('请选择商品')">批量分类</el-button>
          </div>
          <div class="import-footer-right">
            <span>已选 <strong class="count-highlight">{{ importSelected.length }}</strong> 件</span>
            <el-button type="primary" @click="confirmImport">确认</el-button>
            <el-button @click="importDialogVisible = false">取消</el-button>
          </div>
        </div>
      </template>
    </el-dialog>

    <!-- 分类管理弹窗 -->
    <el-dialog v-model="categoryDialogVisible" title="分类管理" width="520px">
      <div class="ktt-alert-warn">
        <el-icon><WarningFilled /></el-icon>
        <span>商品分类可以进行拖动排序</span>
      </div>
      <div class="cat-manage-list">
        <div v-for="(cat, idx) in editableMallCats" :key="cat.id" class="cat-manage-row">
          <template v-if="editingCatIndex === idx">
            <el-input v-model="editingCatValue" size="small" style="width: 220px" @keyup.enter="saveCatEdit(idx)" />
            <button type="button" class="link-btn" @click="saveCatEdit(idx)">保存</button>
          </template>
          <template v-else>
            <span>{{ cat.name }}</span>
            <button type="button" class="link-btn" @click="startCatEdit(idx, cat.name)">编辑</button>
          </template>
        </div>
      </div>
      <template #footer>
        <el-button type="primary" @click="confirmCategoryManage">确认</el-button>
        <el-button @click="categoryDialogVisible = false">取消</el-button>
      </template>
    </el-dialog>

    <!-- 设置秒杀时间弹窗（对齐 mall__10_481447.png：单个日期时间选择框） -->
    <el-dialog v-model="seckillDialogVisible" title="设置秒杀时间" width="460px">
      <el-form label-width="84px">
        <el-form-item label="秒杀时间">
          <el-date-picker
            v-model="seckillTime"
            type="datetime"
            placeholder="请选择时间"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 100%"
          />
          <div class="field-hint" style="margin-top: 6px">注：秒杀结束后，商品对用户不可见</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="primary" @click="saveSeckill">确认</el-button>
        <el-button @click="seckillDialogVisible = false">取消</el-button>
      </template>
    </el-dialog>

    <!-- 批量分类弹窗 -->
    <el-dialog v-model="batchCatDialogVisible" title="批量分类" width="400px">
      <el-form label-width="84px">
        <el-form-item label="目标分类">
          <el-select v-model="batchTargetCat" placeholder="请选择分类" style="width: 100%">
            <el-option v-for="c in mallCategories" :key="'batch-' + c.id" :label="c.name" :value="c.name" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="primary" @click="confirmBatchCategory">确认</el-button>
        <el-button @click="batchCatDialogVisible = false">取消</el-button>
      </template>
    </el-dialog>
  </div>
  <GoodsCategoryPickerModal v-model="categoryPickerVisible" @select="onSelectGoodsCategory" />
</template>

<script setup lang="ts">
import GoodsCategoryPickerModal from '@/components/dtt/GoodsCategoryPickerModal.vue'
import type { GoodsCategorySelection } from '@/data/goodsCategories'
import { computed, inject, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Setting, WarningFilled } from '@element-plus/icons-vue'
import { getGoodsThumb, MINI_QR_SVG, SHOP_AVATAR_SVG } from '@/api/dtt/coreData'
import { uploadImageFile } from '@/api/dtt/realApi'
import {
  deleteMallGoods,
  loadMallCategories,
  loadMallGoods,
  loadMallGoodsDetail,
  loadMallShop,
  mallErrorMessage,
  renameMallCategory,
  saveMallGoods as saveMallGoodsApi,
  saveMallShop,
  updateMallGoodsCategory,
  updateMallGoodsStatus,
  type MallCategory,
  type MallGoodsItem,
  type MallShopInfo
} from '@/api/dtt/mall'

const setDttHeaderTitle = inject<((t: string | null) => void) | undefined>('setDttHeaderTitle', undefined)

function emptyShopInfo(): MallShopInfo {
  return {
    shopName: '',
    logistics: '快递',
    notice: '',
    shareDesc: '',
    deliveryScope: '',
    pickupName: '',
    orderTip: '',
    shopNo: '',
    logoUrl: ''
  }
}

const viewMode = ref<'list' | 'editShop' | 'addGoods'>('list')
const pageError = ref('')
const shopInfo = ref<MallShopInfo>(emptyShopInfo())
const allGoods = ref<MallGoodsItem[]>([])
const mallCategories = ref<MallCategory[]>([])

const activeCategory = ref('全部')
const statusFilter = ref('销售中')
const keyword = ref('')
const appliedStatus = ref('销售中')
const appliedKeyword = ref('')
const page = ref(1)
const pageSize = ref(10)
const selectedRows = ref<MallGoodsItem[]>([])
const tableRef = ref<any>(null)

function backToList() {
  viewMode.value = 'list'
  setDttHeaderTitle?.(null)
}

onBeforeUnmount(() => {
  setDttHeaderTitle?.(null)
})

function findCategoryByName(name: string): MallCategory | null {
  return mallCategories.value.find(c => c.name === name) || null
}

async function reloadMallPage() {
  const errors: string[] = []
  try {
    shopInfo.value = await loadMallShop()
    Object.assign(shopForm, shopInfo.value)
  } catch (err) {
    shopInfo.value = emptyShopInfo()
    Object.assign(shopForm, shopInfo.value)
    errors.push(mallErrorMessage(err, '加载店铺资料失败'))
  }
  try {
    mallCategories.value = await loadMallCategories()
  } catch (err) {
    mallCategories.value = []
    errors.push(mallErrorMessage(err, '加载店铺分类失败'))
  }
  try {
    allGoods.value = await loadMallGoods(mallCategories.value)
  } catch (err) {
    allGoods.value = []
    errors.push(mallErrorMessage(err, '加载店铺商品失败'))
  }
  pageError.value = errors.join('；')
  if (pageError.value) ElMessage.error(pageError.value)
}

onMounted(() => {
  reloadMallPage()
})

const mallGoods = computed(() => allGoods.value)

const filteredMallGoods = computed(() => {
  return mallGoods.value.filter(g => {
    if (activeCategory.value !== '全部' && g.category !== activeCategory.value) return false
    if (appliedStatus.value && g.status !== appliedStatus.value) return false
    if (appliedKeyword.value && !g.title.includes(appliedKeyword.value)) return false
    return true
  })
})

const pagedMallGoods = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredMallGoods.value.slice(start, start + pageSize.value)
})

function applyFilter() {
  appliedStatus.value = statusFilter.value
  appliedKeyword.value = keyword.value.trim()
  page.value = 1
}

function resetFilter() {
  activeCategory.value = '全部'
  statusFilter.value = '销售中'
  keyword.value = ''
  applyFilter()
}

async function copyId(id: string) {
  try {
    if (!navigator.clipboard?.writeText) throw new Error('复制失败')
    await navigator.clipboard.writeText(id)
    ElMessage.success(`已复制商品ID：${id}`)
  } catch (err) {
    ElMessage.error(mallErrorMessage(err, '复制商品ID失败'))
  }
}

function toggleTop(_row: MallGoodsItem) {
  ElMessage.error('置顶失败')
}

async function toggleShelf(row: MallGoodsItem) {
  const nextStatus = row.status === '销售中' ? '已下架' : '销售中'
  try {
    await updateMallGoodsStatus(row.id, nextStatus)
    await reloadMallPage()
    if (pageError.value) return
    ElMessage.success(nextStatus === '销售中' ? '商品已上架' : '商品已下架')
  } catch (err) {
    ElMessage.error(mallErrorMessage(err, nextStatus === '销售中' ? '商品上架失败' : '商品下架失败'))
  }
}

const batchCatDialogVisible = ref(false)
const batchTargetCat = ref('')

function handleBatchCategory() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择商品')
    return
  }
  batchTargetCat.value = mallCategories.value[0]?.name || ''
  batchCatDialogVisible.value = true
}

async function confirmBatchCategory() {
  const target = findCategoryByName(batchTargetCat.value)
  if (!target) {
    ElMessage.error('批量分类失败')
    return
  }
  try {
    for (const row of selectedRows.value) {
      await updateMallGoodsCategory(row.id, target)
    }
    batchCatDialogVisible.value = false
    await reloadMallPage()
    if (pageError.value) return
    ElMessage.success('批量分类成功')
  } catch (err) {
    await reloadMallPage()
    ElMessage.error(mallErrorMessage(err, '批量分类失败'))
  }
}

async function handleBatchOffShelf() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择商品')
    return
  }
  try {
    for (const row of selectedRows.value) {
      await updateMallGoodsStatus(row.id, '已下架')
    }
    await reloadMallPage()
    if (pageError.value) return
    ElMessage.success('批量下架成功')
  } catch (err) {
    await reloadMallPage()
    ElMessage.error(mallErrorMessage(err, '批量下架失败'))
  }
}

function handleBatchDelete() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择商品')
    return
  }
  ElMessageBox.confirm(`确定将选中的 ${selectedRows.value.length} 件商品从店铺移除吗？`, '提示', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(async () => {
      try {
        await deleteMallGoods(selectedRows.value.map(r => r.id))
        await reloadMallPage()
        if (pageError.value) return
        ElMessage.success('已从店铺删除')
      } catch (err) {
        await reloadMallPage()
        ElMessage.error(mallErrorMessage(err, '删除商品失败'))
      }
    })
    .catch(() => {})
}

const shopForm = reactive<MallShopInfo>(emptyShopInfo())

function openShopEdit() {
  Object.assign(shopForm, shopInfo.value)
  viewMode.value = 'editShop'
  setDttHeaderTitle?.(null)
}

function toggleLogistics() {
  shopForm.logistics = shopForm.logistics === '快递' ? '快递 / 自提' : '快递'
}

async function onShopAvatarSelect(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return
  try {
    shopForm.logoUrl = await uploadImageFile(file)
  } catch (err) {
    ElMessage.error(mallErrorMessage(err, '店铺头像上传失败'))
  }
}

async function saveShopInfo() {
  if (!shopForm.shopName.trim()) {
    ElMessage.warning('请输入店铺名称')
    return
  }
  try {
    shopInfo.value = await saveMallShop({ ...shopForm })
    Object.assign(shopForm, shopInfo.value)
    backToList()
    ElMessage.success('店铺信息已保存')
  } catch (err) {
    ElMessage.error(mallErrorMessage(err, '保存店铺信息失败'))
  }
}

const editingGoodsId = ref<string | null>(null)
const categoryPickerVisible = ref(false)
const goodsForm = reactive({
  title: '',
  goodsCategoryId: null as number | null,
  goodsCategoryPath: '',
  description: '',
  category: '',
  tagText: '',
  price: '',
  originalPrice: '',
  stock: '',
  goodsCode: '',
  shippingTemplate: '全国包邮',
  images: [] as string[]
})

async function openAddMallGoods(row?: MallGoodsItem) {
  if (row) {
    editingGoodsId.value = row.id
    try {
      const detail = await loadMallGoodsDetail(row.id, mallCategories.value)
      goodsForm.title = detail.title
      goodsForm.description = detail.description
      goodsForm.category = detail.category
      goodsForm.goodsCategoryPath = detail.category && detail.category !== '未分类' ? detail.category : ''
      goodsForm.tagText = (detail.tags || []).join(' ')
      goodsForm.price = String(detail.price)
      goodsForm.originalPrice = String(detail.originalPrice)
      goodsForm.stock = String(detail.stock)
      goodsForm.goodsCode = detail.goodsCode || ''
      goodsForm.shippingTemplate = detail.shippingTemplate || '全国包邮'
      goodsForm.images = [...(detail.images || (detail.image ? [detail.image] : []))]
      setDttHeaderTitle?.('编辑商品')
    } catch (err) {
      ElMessage.error(mallErrorMessage(err, '加载商品详情失败'))
      return
    }
  } else {
    editingGoodsId.value = null
    goodsForm.title = ''
    goodsForm.description = ''
    goodsForm.category = mallCategories.value[0]?.name || ''
    goodsForm.goodsCategoryId = null
    goodsForm.goodsCategoryPath = ''
    goodsForm.tagText = ''
    goodsForm.price = ''
    goodsForm.originalPrice = ''
    goodsForm.stock = ''
    goodsForm.goodsCode = ''
    goodsForm.shippingTemplate = '全国包邮'
    goodsForm.images = []
    setDttHeaderTitle?.('添加商品')
  }
  viewMode.value = 'addGoods'
}

function removeGoodsImage(idx: number) {
  goodsForm.images.splice(idx, 1)
}

async function onGoodsImageSelect(e: Event, replaceIndex?: number) {
  const input = e.target as HTMLInputElement
  const files = Array.from(input.files || [])
  input.value = ''
  if (!files.length) return
  try {
    if (typeof replaceIndex === 'number') {
      const url = await uploadImageFile(files[0])
      goodsForm.images.splice(replaceIndex, 1, url)
      return
    }
    for (const file of files) {
      if (goodsForm.images.length >= 9) break
      const url = await uploadImageFile(file)
      goodsForm.images.push(url)
    }
  } catch (err) {
    ElMessage.error(mallErrorMessage(err, '图片上传失败'))
  }
}

function onSelectGoodsCategory(sel: GoodsCategorySelection) {
  goodsForm.goodsCategoryId = sel.id
  goodsForm.goodsCategoryPath = sel.pathLabel
}

async function saveMallGoods() {
  if (!goodsForm.title.trim()) {
    ElMessage.warning('请输入商品名称')
    return
  }
  if (!goodsForm.images.length) {
    ElMessage.warning('请上传商品图片')
    return
  }
  const priceNum = Number(goodsForm.price)
  if (!Number.isFinite(priceNum) || priceNum <= 0) {
    ElMessage.warning('请输入商品价格')
    return
  }
  const originNum = Number(goodsForm.originalPrice)
  const stockNum = goodsForm.stock.trim() === '' ? 0 : Number(goodsForm.stock)
  if (!Number.isFinite(stockNum) || stockNum < 0) {
    ElMessage.warning('请输入正确的商品库存')
    return
  }
  const libraryCategory = findCategoryByName(goodsForm.category)
  try {
    await saveMallGoodsApi({
      title: goodsForm.title.trim(),
      description: goodsForm.description.trim(),
      price: priceNum,
      originalPrice: Number.isFinite(originNum) && originNum > 0 ? originNum : priceNum,
      stock: stockNum,
      category: libraryCategory,
      platformCategoryId: goodsForm.goodsCategoryId,
      platformCategoryPath: goodsForm.goodsCategoryPath || goodsForm.category,
      image: goodsForm.images[0],
      images: [...goodsForm.images],
      status: '销售中'
    }, editingGoodsId.value)
    await reloadMallPage()
    if (pageError.value) return
    backToList()
    ElMessage.success(editingGoodsId.value ? '商品已更新' : '商品已添加')
  } catch (err) {
    ElMessage.error(mallErrorMessage(err, '保存商品失败'))
  }
}

const importDialogVisible = ref(false)
const importCategory = ref('全部')
const importPriceRange = ref('全部')
const importKeyword = ref('')
const importAppliedKeyword = ref('')
const importGoodsType = ref('全部商品')
const importSelected = ref<MallGoodsItem[]>([])
const importTableRef = ref<any>(null)
const priceRangeOptions = ['全部', '0~5元', '5~20元', '20~100元', '100~500元', '大于500元', '自定义']

const filteredImportGoods = computed(() => {
  return allGoods.value.filter(g => {
    if (importCategory.value !== '全部' && g.category !== importCategory.value) return false
    if (importAppliedKeyword.value && !g.title.includes(importAppliedKeyword.value)) return false
    return true
  })
})

function openImportDialog() {
  importDialogVisible.value = true
}

function resetImportFilter() {
  importCategory.value = '全部'
  importPriceRange.value = '全部'
  importKeyword.value = ''
  importAppliedKeyword.value = ''
  importGoodsType.value = '全部商品'
}

function selectAllImport() {
  filteredImportGoods.value.forEach(row => importTableRef.value?.toggleRowSelection(row, true))
}

function clearImportSelection() {
  importTableRef.value?.clearSelection()
}

async function confirmImport() {
  if (importSelected.value.length === 0) {
    ElMessage.warning('请选择商品')
    return
  }
  try {
    for (const row of importSelected.value) {
      await updateMallGoodsStatus(row.id, '销售中')
    }
    importDialogVisible.value = false
    await reloadMallPage()
    if (pageError.value) return
    ElMessage.success(`已导入 ${importSelected.value.length} 件商品到店铺`)
  } catch (err) {
    await reloadMallPage()
    ElMessage.error(mallErrorMessage(err, '导入商品失败'))
  }
}

const categoryDialogVisible = ref(false)
const editableMallCats = ref<MallCategory[]>([])
const editingCatIndex = ref<number | null>(null)
const editingCatValue = ref('')

function openCategoryManage() {
  editableMallCats.value = mallCategories.value.map(c => ({ ...c }))
  editingCatIndex.value = null
  categoryDialogVisible.value = true
}

function startCatEdit(idx: number, val: string) {
  editingCatIndex.value = idx
  editingCatValue.value = val
}

function saveCatEdit(idx: number) {
  if (editingCatValue.value.trim()) {
    editableMallCats.value[idx] = {
      ...editableMallCats.value[idx],
      name: editingCatValue.value.trim()
    }
  }
  editingCatIndex.value = null
}

async function confirmCategoryManage() {
  const changed = editableMallCats.value.filter(cat => {
    const original = mallCategories.value.find(item => item.id === cat.id)
    return Boolean(original && original.name !== cat.name)
  })
  try {
    for (const cat of changed) {
      await renameMallCategory(cat.id, cat.name)
    }
    await reloadMallPage()
    if (pageError.value) {
      ElMessage.error('分类保存失败')
      return
    }
    categoryDialogVisible.value = false
    if (changed.length) ElMessage.success('分类已保存')
  } catch (err) {
    await reloadMallPage()
    ElMessage.error(mallErrorMessage(err, '分类保存失败'))
  }
}

const seckillDialogVisible = ref(false)
const seckillTarget = ref<MallGoodsItem | null>(null)
const seckillTime = ref('')

function openSeckill(row: MallGoodsItem) {
  seckillTarget.value = row
  seckillTime.value = row.seckillTime || ''
  seckillDialogVisible.value = true
}

function saveSeckill() {
  if (!seckillTime.value) {
    ElMessage.warning('请选择时间')
    return
  }
  ElMessage.error('秒杀时间设置失败')
}
</script>

<style scoped lang="scss">
.mall-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-right: 64px;
}

.mall-page :deep(.el-alert) {
  margin-bottom: 0;
}

.ktt-card {
  background: #fff;
  border-radius: 4px;
  padding: 20px 20px;
  border: 1px solid #f0f2f5;
}

.shop-header-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.shop-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.shop-avatar-img {
  width: 56px;
  height: 56px;
  border-radius: 8px;
  border: 1px solid #f0f2f5;
  object-fit: cover;
}

.shop-name {
  font-size: 16px;
  font-weight: 600;
  color: #1f2329;
  line-height: 1.4;
}

.shop-logistics {
  margin-top: 4px;
  font-size: 12px;
  color: #8c8c8c;
}

.shop-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.qr-pop-inner {
  display: flex;
  justify-content: center;
  padding: 8px;
}

.qr-pop-img {
  width: 168px;
  height: 168px;
}

.card-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f2f5;
}

.goods-count-title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2329;
}

.count-highlight {
  color: var(--el-color-primary);
}

.card-top-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.category-filter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
  gap: 12px;
}

.category-left {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.filter-label {
  font-size: 13px;
  color: #333;
  white-space: nowrap;
}

.cat-pill {
  height: 30px;
  padding: 0 14px;
  border-radius: 4px;
  border: 1px solid var(--el-color-primary);
  background: #fff;
  color: var(--el-color-primary);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s;

  &.active {
    background: var(--el-color-primary);
    color: #fff;
  }
}

.cat-manage-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: none;
  background: transparent;
  color: #666;
  font-size: 13px;
  cursor: pointer;
  &:hover {
    color: var(--el-color-primary);
  }
}

.query-filter-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 14px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f2f5;
}

.filter-item {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.filter-btns {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.batch-bar-right {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin: 14px 0 12px;
}

.mall-compact-table {
  :deep(.el-table__cell) {
    padding: 8px 0;
  }
  :deep(.cell) {
    padding: 0 8px;
  }
  :deep(th.el-table__cell .cell) {
    white-space: nowrap;
    font-size: 12px;
  }
}

.goods-info-cell {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.thumb-wrap {
  position: relative;
  flex-shrink: 0;
}

.goods-thumb {
  width: 48px;
  height: 48px;
  border-radius: 4px;
  border: 1px solid #f0f2f5;
  object-fit: cover;
  flex-shrink: 0;
}

.added-mask {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 18px;
  line-height: 18px;
  font-size: 11px;
  text-align: center;
  color: #fff;
  background: rgba(0, 0, 0, 0.55);
  border-radius: 0 0 4px 4px;
}

.goods-info-text {
  min-width: 0;
  flex: 1;
}

.goods-title {
  font-size: 12px;
  color: #1f2329;
  line-height: 1.4;
  margin-bottom: 4px;
}

.goods-prices {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.price-now {
  color: #e02e24;
  font-size: 12px;
  font-weight: 500;
}

.price-origin {
  color: #8c8c8c;
  font-size: 11px;
  text-decoration: line-through;
}

.desc-clamp {
  font-size: 12px;
  color: #595959;
  line-height: 1.45;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.id-cell {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  font-size: 12px;
  color: #333;
}

.row-actions-grid {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  row-gap: 4px;
  column-gap: 4px;
  align-items: center;
}

.action-sep {
  color: #dcdfe6;
  font-size: 12px;
}

.link-btn {
  border: none;
  background: transparent;
  color: #2563eb;
  font-size: 12px;
  cursor: pointer;
  padding: 0;
  white-space: nowrap;
  &:hover {
    text-decoration: underline;
  }
}

.ktt-pagination {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 14px;
  font-size: 13px;
  color: #595959;
}

.page-size-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.import-dialog-title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2329;
}

.import-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.import-footer-left,
.import-footer-right {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
}

.ktt-alert-warn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 4px;
  background: #fffbeb;
  border: 1px solid #fde68a;
  color: #595959;
  font-size: 13px;
  margin-bottom: 14px;
  .el-icon {
    color: #f59e0b;
    font-size: 15px;
  }
}

.cat-manage-list {
  border-top: 1px solid #f0f2f5;
}

.cat-manage-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 4px;
  border-bottom: 1px solid #f0f2f5;
  font-size: 13px;
  color: #1f2329;
}

/* 二级页样式 */
.subpage-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 64px;
  padding-right: 64px;
}

.subpage-breadcrumb {
  font-size: 13px;
  color: #595959;
}

.crumb-link {
  color: #595959;
  cursor: pointer;
  &:hover {
    color: var(--el-color-primary);
  }
}

.crumb-sep {
  margin: 0 6px;
  color: #999;
}

.crumb-cur {
  color: #1f2329;
  font-weight: 500;
}

.subpage-section-title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 20px;
}

.subpage-form {
  max-width: 900px;
}

.avatar-upload-box {
  position: relative;
  display: inline-block;
}

.avatar-preview {
  width: 80px;
  height: 80px;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  display: block;
}

.avatar-delete-btn {
  position: absolute;
  top: -7px;
  right: -7px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: none;
  background: #8c8c8c;
  color: #fff;
  font-size: 13px;
  line-height: 18px;
  text-align: center;
  cursor: pointer;
  padding: 0;
  &:hover {
    background: #595959;
  }
}

.bg-upload-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.bg-preview-box {
  width: 96px;
  height: 112px;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  align-items: center;
  background: #fff;
}

.bg-preview-band {
  width: 100%;
  height: 54px;
  background: var(--el-color-primary);
  opacity: 0.85;
}

.bg-links {
  display: flex;
  gap: 12px;
}

.logistics-inline,
.inline-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.field-hint {
  font-size: 12px;
  color: #8c8c8c;
  line-height: 1.5;
}

.upload-preview-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.upload-tile {
  width: 96px;
  height: 96px;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  color: #595959;
  cursor: pointer;
  &:hover {
    border-color: var(--el-color-primary);
    color: var(--el-color-primary);
  }
}

.upload-preview {
  position: relative;
  overflow: hidden;
  border-style: solid;
  padding: 0;
}

.upload-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.upload-preview-del {
  position: absolute;
  top: 2px;
  right: 2px;
  width: 18px;
  height: 18px;
  border: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  line-height: 18px;
  cursor: pointer;
  z-index: 2;
}

.upload-preview-replace {
  position: absolute;
  inset: 0;
  cursor: pointer;
}

.upload-tile-video {
  width: 136px;
  height: 86px;
  color: #8c8c8c;
}

.subpage-footer {
  position: fixed;
  left: var(--dtt-sidebar-width, 200px);
  right: 0;
  bottom: 0;
  height: 56px;
  background: #fff;
  border-top: 1px solid #eceef2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  z-index: 20;
}
</style>
