<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="dtt-toolbar">
                <div class="dtt-toolbar-left">
                    <span class="page-heading">积分商城商品</span>
                    <span class="summary-text">管理兑换商品、库存、上下架与履约方式</span>
                </div>
                <div class="dtt-toolbar-right">
                    <el-button @click="loadGoods">刷新</el-button>
                    <el-button type="primary" @click="openGoodsDialog()">新增商品</el-button>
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
                        placeholder="商品标题 / 描述"
                        clearable
                        style="width: 220px"
                        @keyup.enter="searchGoods"
                    />
                </el-form-item>
                <el-form-item label="状态">
                    <el-select v-model="query.status" placeholder="全部" clearable style="width: 140px">
                        <el-option label="上架" :value="1" />
                        <el-option label="下架" :value="0" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="searchGoods">查询</el-button>
                    <el-button @click="resetQuery">重置</el-button>
                </el-form-item>
            </el-form>

            <el-table v-loading="loading" :data="goodsList" border stripe empty-text="暂无积分商品">
                <el-table-column label="商品" min-width="220">
                    <template #default="{ row }">
                        <div class="goods-cell">
                            <el-image
                                v-if="row.coverUrl"
                                :src="row.coverUrl"
                                fit="cover"
                                class="goods-cover"
                            />
                            <div v-else class="goods-cover placeholder">无图</div>
                            <div>
                                <div>{{ row.title }}</div>
                                <div class="sub-text">{{ row.description || '暂无描述' }}</div>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="pointsPrice" label="兑换积分" width="100" />
                <el-table-column label="参考价值" width="110">
                    <template #default="{ row }">{{ formatFenYuan(row.marketPriceFen) }}</template>
                </el-table-column>
                <el-table-column prop="stock" label="库存" width="80" />
                <el-table-column prop="redeemedCount" label="已兑" width="80" />
                <el-table-column label="限兑" width="80">
                    <template #default="{ row }">{{ row.limitPerUser > 0 ? row.limitPerUser : '不限' }}</template>
                </el-table-column>
                <el-table-column label="履约方式" width="100">
                    <template #default="{ row }">{{ fulfillTypeLabel(row.fulfillType) }}</template>
                </el-table-column>
                <el-table-column prop="sortOrder" label="排序" width="70" />
                <el-table-column label="状态" width="90">
                    <template #default="{ row }">
                        <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
                            {{ row.status === 1 ? '上架' : '下架' }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="更新时间" width="170">
                    <template #default="{ row }">{{ formatApiDateTime(row.updatedAt) }}</template>
                </el-table-column>
                <el-table-column label="操作" width="210" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="openGoodsDialog(row)">编辑</el-button>
                        <el-button link type="primary" @click="toggleStatus(row)">
                            {{ row.status === 1 ? '下架' : '上架' }}
                        </el-button>
                        <el-button link type="danger" @click="confirmDelete(row)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="dtt-pagination">
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :page-sizes="[10, 20, 50, 100]"
                    layout="total, sizes, prev, pager, next"
                    :total="total"
                    @current-change="loadGoods"
                    @size-change="onPageSizeChange"
                />
            </div>
        </div>

        <el-dialog v-model="dialogVisible" :title="editingId ? '编辑积分商品' : '新增积分商品'" width="560px" destroy-on-close>
            <el-form :model="form" label-width="110px">
                <el-form-item label="商品标题" required>
                    <el-input v-model="form.title" maxlength="100" show-word-limit />
                </el-form-item>
                <el-form-item label="封面图">
                    <div class="cover-row">
                        <el-image v-if="form.coverUrl" :src="form.coverUrl" fit="cover" class="goods-cover" />
                        <label class="upload-btn">
                            <input type="file" accept=".jpg,.jpeg,.png,.webp" hidden @change="onCoverSelect" />
                            {{ form.coverUrl ? '更换图片' : '上传图片' }}
                        </label>
                        <el-button v-if="form.coverUrl" link type="danger" @click="form.coverUrl = ''">清除</el-button>
                    </div>
                </el-form-item>
                <el-form-item label="商品描述">
                    <el-input v-model="form.description" type="textarea" :rows="3" maxlength="1000" show-word-limit />
                </el-form-item>
                <el-form-item label="兑换积分" required>
                    <el-input-number v-model="form.pointsPrice" :min="1" :step="1" controls-position="right" />
                </el-form-item>
                <el-form-item label="参考价值">
                    <el-input-number v-model="form.marketPriceYuan" :min="0" :step="0.01" :precision="2" controls-position="right" />
                    <span class="unit-text">元</span>
                </el-form-item>
                <el-form-item label="库存" required>
                    <el-input-number v-model="form.stock" :min="0" :step="1" controls-position="right" />
                </el-form-item>
                <el-form-item label="单人限兑">
                    <el-input-number v-model="form.limitPerUser" :min="0" :step="1" controls-position="right" />
                    <div class="field-hint">0 表示不限兑</div>
                </el-form-item>
                <el-form-item label="履约方式">
                    <el-radio-group v-model="form.fulfillType">
                        <el-radio label="express">快递发货</el-radio>
                        <el-radio label="verify">到店核销</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="排序">
                    <el-input-number v-model="form.sortOrder" :step="1" controls-position="right" />
                </el-form-item>
                <el-form-item label="状态">
                    <el-switch v-model="form.online" active-text="上架" inactive-text="下架" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" :loading="saving" @click="saveGoods">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { yuanToFen, fenToYuan } from '@/api/dtt/money'
import { uploadImageFile } from '@/api/dtt/realApi'
import {
    createPointsGoods,
    deletePointsGoods,
    fetchPointsGoods,
    formatApiDateTime,
    formatFenYuan,
    fulfillTypeLabel,
    updatePointsGoods,
    type PointsGoods,
    type PointsGoodsFulfillType,
} from '@/api/dtt/membershipPoints'

const loading = ref(false)
const saving = ref(false)
const pageError = ref('')
const goodsList = ref<PointsGoods[]>([])
const page = ref(1)
const pageSize = ref(20)
const total = ref(0)
const query = reactive<{ keyword: string; status: number | '' }>({
    keyword: '',
    status: '',
})

const dialogVisible = ref(false)
const editingId = ref(0)
const form = reactive({
    title: '',
    coverUrl: '',
    description: '',
    pointsPrice: 1,
    marketPriceYuan: 0,
    stock: 0,
    limitPerUser: 0,
    fulfillType: 'express' as PointsGoodsFulfillType,
    sortOrder: 0,
    online: true,
})

function errorMessage(err: unknown, fallback: string): string {
    return err instanceof Error && err.message ? err.message : fallback
}

async function loadGoods() {
    loading.value = true
    pageError.value = ''
    try {
        const result = await fetchPointsGoods({
            page: page.value,
            pageSize: pageSize.value,
            keyword: query.keyword.trim(),
            status: query.status,
        })
        goodsList.value = result.list
        total.value = result.total
        page.value = result.page
        pageSize.value = result.pageSize
    } catch (err) {
        goodsList.value = []
        total.value = 0
        pageError.value = errorMessage(err, '积分商品加载失败')
        ElMessage.error(pageError.value)
    } finally {
        loading.value = false
    }
}

function searchGoods() {
    page.value = 1
    void loadGoods()
}

function resetQuery() {
    query.keyword = ''
    query.status = ''
    page.value = 1
    void loadGoods()
}

function onPageSizeChange() {
    page.value = 1
    void loadGoods()
}

function openGoodsDialog(row?: PointsGoods) {
    editingId.value = row?.id || 0
    form.title = row?.title || ''
    form.coverUrl = row?.coverUrl || ''
    form.description = row?.description || ''
    form.pointsPrice = row?.pointsPrice || 1
    form.marketPriceYuan = row ? fenToYuan(row.marketPriceFen) : 0
    form.stock = row?.stock ?? 0
    form.limitPerUser = row?.limitPerUser ?? 0
    form.fulfillType = row?.fulfillType || 'express'
    form.sortOrder = row?.sortOrder ?? 0
    form.online = row ? row.status === 1 : true
    dialogVisible.value = true
}

async function onCoverSelect(e: Event) {
    const input = e.target as HTMLInputElement
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    try {
        form.coverUrl = await uploadImageFile(file)
        ElMessage.success('封面上传成功')
    } catch (err) {
        ElMessage.error(errorMessage(err, '封面上传失败'))
    }
}

async function saveGoods() {
    const title = form.title.trim()
    if (!title) {
        ElMessage.warning('请填写商品标题')
        return
    }
    if (!Number.isInteger(form.pointsPrice) || form.pointsPrice <= 0) {
        ElMessage.warning('兑换积分须为正整数')
        return
    }
    if (!Number.isInteger(form.stock) || form.stock < 0) {
        ElMessage.warning('库存须为非负整数')
        return
    }
    const payload = {
        title,
        coverUrl: form.coverUrl,
        description: form.description.trim(),
        pointsPrice: form.pointsPrice,
        marketPriceFen: yuanToFen(form.marketPriceYuan),
        stock: form.stock,
        limitPerUser: form.limitPerUser,
        fulfillType: form.fulfillType,
        status: form.online ? 1 : 0,
        sortOrder: form.sortOrder,
    }
    saving.value = true
    try {
        if (editingId.value) {
            await updatePointsGoods(editingId.value, payload)
            ElMessage.success('积分商品已更新')
        } else {
            await createPointsGoods(payload)
            ElMessage.success('积分商品已创建')
        }
        dialogVisible.value = false
        await loadGoods()
    } catch (err) {
        ElMessage.error(errorMessage(err, '保存积分商品失败'))
    } finally {
        saving.value = false
    }
}

async function toggleStatus(row: PointsGoods) {
    const next = row.status === 1 ? 0 : 1
    try {
        await updatePointsGoods(row.id, { status: next })
        ElMessage.success(next === 1 ? '商品已上架' : '商品已下架')
        await loadGoods()
    } catch (err) {
        ElMessage.error(errorMessage(err, '更新商品状态失败'))
    }
}

async function confirmDelete(row: PointsGoods) {
    try {
        await ElMessageBox.confirm(`确认删除积分商品「${row.title}」？`, '删除确认', {
            type: 'warning',
            confirmButtonText: '删除',
            cancelButtonText: '取消',
        })
    } catch {
        return
    }
    try {
        await deletePointsGoods(row.id)
        ElMessage.success('积分商品已删除')
        await loadGoods()
    } catch (err) {
        ElMessage.error(errorMessage(err, '删除积分商品失败'))
    }
}

onMounted(() => {
    void loadGoods()
})
</script>

<style scoped lang="scss">
.page-heading {
    font-size: 15px;
    font-weight: 600;
    color: #1f2329;
}
.summary-text {
    font-size: 13px;
    color: #606266;
}
.filter-form {
    margin-bottom: 8px;
}
.goods-cell {
    display: flex;
    align-items: center;
    gap: 10px;
}
.goods-cover {
    width: 44px;
    height: 44px;
    border-radius: 4px;
    flex-shrink: 0;
    background: #f5f7fa;
}
.goods-cover.placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: #909399;
}
.sub-text {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
.cover-row {
    display: flex;
    align-items: center;
    gap: 10px;
}
.upload-btn {
    display: inline-flex;
    align-items: center;
    height: 32px;
    padding: 0 12px;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    cursor: pointer;
    font-size: 13px;
    color: #606266;
}
.unit-text {
    margin-left: 8px;
    color: #606266;
}
.field-hint {
    margin-top: 4px;
    font-size: 12px;
    color: #909399;
}
</style>
