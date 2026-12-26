<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="dtt-toolbar">
                <div class="dtt-toolbar-left">
                    <span class="page-heading">选品</span>
                    <span class="summary-text">浏览总部货盘与供货商商品，仅在此入口展示</span>
                </div>
                <div class="dtt-toolbar-right">
                    <el-button @click="loadCatalog">刷新</el-button>
                </div>
            </div>

            <el-alert
                v-if="pageError"
                type="error"
                :title="pageError"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />

            <el-form :model="query" inline class="filter-form">
                <el-form-item label="关键词">
                    <el-input
                        v-model="query.keyword"
                        placeholder="商品名称"
                        clearable
                        style="width: 220px"
                        @keyup.enter="searchCatalog"
                    />
                </el-form-item>
                <el-form-item label="来源">
                    <el-select v-model="query.sourceType" placeholder="全部来源" clearable style="width: 150px">
                        <el-option label="总部货盘" value="platform_supply" />
                        <el-option label="供货商" value="supplier" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="searchCatalog">查询</el-button>
                    <el-button @click="resetQuery">重置</el-button>
                </el-form-item>
            </el-form>

            <el-table
                v-loading="loading"
                :data="pageError ? [] : goodsList"
                border
                stripe
                :empty-text="pageError ? '选品列表加载失败' : '暂无可选商品'"
            >
                <el-table-column label="商品" min-width="260">
                    <template #default="{ row }">
                        <div class="goods-cell">
                            <el-image v-if="row.coverUrl" :src="row.coverUrl" fit="cover" class="goods-cover" />
                            <div v-else class="goods-cover placeholder">无图</div>
                            <div>
                                <div>{{ row.title }}</div>
                                <div class="sub-text">{{ row.subtitle || '暂无描述' }}</div>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="sourceLabel" label="来源" width="110" />
                <el-table-column prop="category" label="分类" min-width="140" />
                <el-table-column label="售价" width="110">
                    <template #default="{ row }">¥{{ row.priceYuan.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="原价" width="110">
                    <template #default="{ row }">¥{{ row.originalPriceYuan.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="stock" label="库存" width="90" />
            </el-table>

            <div v-if="!pageError" class="pager-row">
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :page-sizes="[10, 20, 50, 100]"
                    layout="total, sizes, prev, pager, next"
                    :total="total"
                    @current-change="loadCatalog"
                    @size-change="onPageSizeChange"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchGoodsCatalog, type CatalogGoodsItem } from '@/api/dtt/realApi'

const loading = ref(false)
const pageError = ref('')
const goodsList = ref<CatalogGoodsItem[]>([])
const page = ref(1)
const pageSize = ref(20)
const total = ref(0)
const query = reactive({
    keyword: '',
    sourceType: '',
})

function errorMessage(err: unknown, fallback: string): string {
    return err instanceof Error && err.message ? err.message : fallback
}

async function loadCatalog() {
    loading.value = true
    pageError.value = ''
    try {
        const params: Record<string, unknown> = {
            page: page.value,
            pageSize: pageSize.value,
        }
        if (query.keyword.trim()) params.keyword = query.keyword.trim()
        if (query.sourceType) params.sourceType = query.sourceType
        const result = await fetchGoodsCatalog(params)
        goodsList.value = result.list
        total.value = result.total
        page.value = result.page
        pageSize.value = result.pageSize
    } catch (err) {
        goodsList.value = []
        total.value = 0
        pageError.value = errorMessage(err, '选品列表加载失败')
        ElMessage.error(pageError.value)
    } finally {
        loading.value = false
    }
}

function searchCatalog() {
    page.value = 1
    void loadCatalog()
}

function resetQuery() {
    query.keyword = ''
    query.sourceType = ''
    page.value = 1
    void loadCatalog()
}

function onPageSizeChange() {
    page.value = 1
    void loadCatalog()
}

onMounted(() => {
    void loadCatalog()
})
</script>

<style scoped>
.page-heading {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
}
.summary-text {
    font-size: 12px;
    color: #909399;
}
.filter-form {
    background: #fafafa;
    padding: 14px 12px 2px;
    border-radius: 4px;
    margin-bottom: 14px;
}
.goods-cell {
    display: flex;
    align-items: center;
    gap: 10px;
}
.goods-cover {
    width: 48px;
    height: 48px;
    border-radius: 4px;
    flex-shrink: 0;
}
.goods-cover.placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f2f3f5;
    color: #909399;
    font-size: 12px;
}
.sub-text {
    margin-top: 4px;
    font-size: 12px;
    color: #909399;
}
.pager-row {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
}
</style>
