<template>
    <div class="purchase-page">
        <div class="purchase-card">
            <!-- 顶部页签：待下单 | 已下单，右侧提示文案 -->
            <div class="tab-row">
                <div class="tab-list">
                    <button
                        type="button"
                        class="tab-item"
                        :class="{ active: activeTab === 'pending' }"
                        @click="activeTab = 'pending'"
                    >待下单</button>
                    <button
                        type="button"
                        class="tab-item"
                        :class="{ active: activeTab === 'ordered' }"
                        @click="activeTab = 'ordered'"
                    >已下单</button>
                </div>
                <span class="tab-hint">目前快递团订单，一次最多帮100位团员代下单</span>
            </div>

            <!-- 次级切换：快递团 | 自提团，右侧计数与「去下单」 -->
            <div class="toolbar-row">
                <div class="express-toggle">
                    <button
                        type="button"
                        class="toggle-btn"
                        :class="{ active: expressType === 'express' }"
                        @click="expressType = 'express'"
                    >快递团</button>
                    <button
                        type="button"
                        class="toggle-btn"
                        :class="{ active: expressType === 'pickup' }"
                        @click="expressType = 'pickup'"
                    >自提团</button>
                </div>
                <div class="toolbar-right">
                    <span class="counter-text">最多一次性帮100位团员下单哦（{{ selectedCount }}/100）</span>
                    <button type="button" class="order-btn" @click="goOrder">去下单</button>
                </div>
            </div>

            <!-- 5 列表格：勾选框 + 商品介绍 | 下单规格 | 当前优惠区间 | 购买团员信息 | 备注 -->
            <div class="table-wrap">
                <table class="purchase-table">
                    <colgroup>
                        <col style="width: 19.95%" />
                        <col style="width: 19.10%" />
                        <col style="width: 22.82%" />
                        <col style="width: 22.88%" />
                        <col style="width: 15.25%" />
                    </colgroup>
                    <thead>
                        <tr>
                            <th class="col-goods">
                                <span class="th-checkbox">
                                    <el-checkbox v-model="allChecked" :disabled="rows.length === 0" />
                                </span>
                                <span class="th-label">商品介绍</span>
                            </th>
                            <th>下单规格</th>
                            <th>当前优惠区间</th>
                            <th>购买团员信息</th>
                            <th>备注</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-if="rows.length === 0" class="empty-row">
                            <td colspan="5">暂无数据</td>
                        </tr>
                        <tr v-for="row in rows" :key="row.id">
                            <td class="col-goods">
                                <span class="th-checkbox">
                                    <el-checkbox v-model="row.checked" />
                                </span>
                            </td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- 分页：共有 0 条  每页 [10] -->
            <div class="pager-row">
                <span class="pager-total">共有 {{ total }} 条</span>
                <span class="pager-size-label">每页</span>
                <el-dropdown trigger="click" placement="bottom-end" @command="(v: number) => (pageSize = v)">
                    <span class="pager-size">
                        <span class="pager-size-value">{{ pageSize }}</span>
                        <svg class="pager-size-arrow" viewBox="0 0 12 12" width="12" height="12"><path d="M2.5 4.5 L6 8 L9.5 4.5" fill="none" stroke="#c0c4cc" stroke-width="1.2" /></svg>
                    </span>
                    <template #dropdown>
                        <el-dropdown-menu>
                            <el-dropdown-item :command="10">10</el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'

interface PurchaseRow {
    id: string
    checked: boolean
}

const activeTab = ref<'pending' | 'ordered'>('pending')
const expressType = ref<'express' | 'pickup'>('express')
// 原站接口 /api/supply_chain/v3/wait_replenish 当前账号返回 total=0、goods_list=[]，保持空态
const rows = ref<PurchaseRow[]>([])
const pageSize = ref(10)

const total = computed(() => rows.value.length)
const selectedCount = computed(() => rows.value.filter(r => r.checked).length)
const allChecked = computed({
    get: () => rows.value.length > 0 && rows.value.every(r => r.checked),
    set: (val: boolean) => rows.value.forEach(r => { r.checked = val })
})

function goOrder() {
    if (selectedCount.value === 0) {
        ElMessage.warning('请选择商品')
    }
}
</script>

<style scoped lang="scss">
.purchase-page {
    min-height: 100%;
}

.purchase-card {
    background: #fff;
    padding: 0 0 20px;
}

.tab-row {
    height: 64px;
    padding: 0 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #ebebeb;
}

.tab-list {
    display: flex;
    align-items: stretch;
    height: 100%;
}

.tab-item {
    position: relative;
    border: none;
    background: transparent;
    padding: 0;
    margin-right: 34px;
    font-size: 16px;
    color: #333;
    cursor: pointer;
    line-height: 64px;

    &.active {
        color: var(--el-color-primary);

        &::after {
            content: '';
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            height: 2px;
            background: var(--el-color-primary);
        }
    }
}

.tab-hint {
    font-size: 13px;
    color: #b3b3b3;
}

.toolbar-row {
    padding: 30px 30px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.express-toggle {
    display: flex;
    gap: 14px;
}

.toggle-btn {
    min-width: 76px;
    height: 35px;
    padding: 0 16px;
    border-radius: 4px;
    border: 1px solid var(--el-color-primary);
    background: #fff;
    color: var(--el-color-primary);
    font-size: 14px;
    cursor: pointer;

    &.active {
        background: var(--el-color-primary);
        color: #fff;
    }
}

.toolbar-right {
    display: flex;
    align-items: center;
    gap: 16px;
}

.counter-text {
    font-size: 14px;
    color: #b3b3b3;
}

.order-btn {
    min-width: 84px;
    height: 35px;
    padding: 0 16px;
    border: none;
    border-radius: 4px;
    background: var(--el-color-primary);
    color: #fff;
    font-size: 16px;
    cursor: pointer;
}

.table-wrap {
    padding: 0 30px;
}

.purchase-table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    border: 1px solid #ebebeb;

    th,
    td {
        border: 1px solid #ebebeb;
        text-align: center;
        font-weight: 400;
        color: #636363;
        font-size: 14px;
    }

    th {
        height: 50px;
        background: #f7f7f7;
        position: relative;
    }

    .empty-row td {
        height: 118px;
        background: #fafafa;
        color: #b3b3b3;
        font-size: 13px;
    }
}

.col-goods .th-checkbox {
    position: absolute;
    left: 16px;
    top: 50%;
    transform: translateY(-50%);
    display: inline-flex;
}

.pager-row {
    padding: 22px 30px 0;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    font-size: 14px;
    color: #666;
}

.pager-total {
    margin-right: 12px;
}

.pager-size-label {
    margin-right: 8px;
}

.pager-size {
    box-sizing: border-box;
    width: 78px;
    height: 32px;
    padding: 0 10px 0 12px;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    background: #fff;
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    outline: none;
    color: #606266;
}

.pager-size-arrow {
    /* 原站截图中右侧悬浮入口遮住下拉框右端，箭头位于 x≈1850，故箭头靠左放置保持可见 */
    margin-right: 12px;
}
</style>
