<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="mall-head">
                <span class="setting-section-title">店铺设置</span>
                <span class="muted-tip">建议把长期售卖的商品加入店铺页，方便团员浏览下单</span>
            </div>

            <div class="mall-switch-row">
                <span class="row-label">团长主页-个人信息底部</span>
                <el-switch v-model="showShopEntry" />
            </div>

            <div class="mall-preview-row">
                <div class="preview-card" :class="{ active: styleMode === 'entry' }" @click="styleMode = 'entry'">
                    <div class="preview-check">
                        <el-checkbox :model-value="styleMode === 'entry'" @change="styleMode = 'entry'" />
                    </div>
                    <div class="phone-box">
                        <div class="phone-header">
                            <div class="p-avatar">团</div>
                            <div class="p-info">
                                <div class="p-name">我是大团团团长</div>
                                <div class="p-sub">上海站</div>
                            </div>
                            <span class="p-sub-btn">+订阅</span>
                        </div>
                        <div class="p-badges">
                            <span>会员权益 最高享9.6折</span>
                            <span>积分商城 跟团赢积分</span>
                        </div>
                        <div class="p-shop-bar">
                            <span>进店</span>
                            <span>&gt;</span>
                        </div>
                        <div class="p-review">团员晒单 “版型确实很棒，两款都入了换...”</div>
                    </div>
                </div>

                <div class="preview-card" :class="{ active: styleMode === 'goods' }" @click="styleMode = 'goods'">
                    <div class="preview-check">
                        <el-checkbox :model-value="styleMode === 'goods'" @change="styleMode = 'goods'" />
                    </div>
                    <div class="phone-box">
                        <div class="phone-header">
                            <div class="p-avatar">团</div>
                            <div class="p-info">
                                <div class="p-name">我是大团团团长</div>
                                <div class="p-sub">上海站</div>
                            </div>
                            <span class="p-sub-btn">+订阅</span>
                        </div>
                        <div class="p-badges">
                            <span>会员权益 最高享9.6折</span>
                            <span>积分商城 跟团赢积分</span>
                        </div>
                        <div class="p-review">团员晒单 “我的商品就是超级好好无2...”</div>
                        <div class="p-goods-box">
                            <div class="p-goods-head">
                                <span>店铺好物</span>
                                <span class="muted">进店 &gt;</span>
                            </div>
                            <div class="p-goods-grid">
                                <div v-for="g in sampleGoods" :key="g.name" class="p-goods-item">
                                    <div class="p-goods-thumb">{{ g.name.slice(0, 2) }}</div>
                                    <div class="p-goods-name">{{ g.name }}</div>
                                    <div class="p-goods-price">{{ g.price }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="bottom-right-bar">
            <el-button type="primary" @click="ElMessage.error('店铺设置接口尚未接通，未保存')">保存设置</el-button>
            <el-button @click="ElMessage.info('已取消修改')">取消</el-button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const showShopEntry = ref(true)
const styleMode = ref<'entry' | 'goods'>('entry')

const sampleGoods = [
    { name: '进口香蕉好...', price: '¥19.9' },
    { name: '佳沛新西兰...', price: '¥199.9' },
    { name: '广西百香果...', price: '¥9.9' },
    { name: '应季香梨甜...', price: '¥9.9' }
]
</script>

<style scoped lang="scss">
.mall-head {
    display: flex;
    align-items: baseline;
    gap: 12px;
    margin-bottom: 16px;
}
.setting-section-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2329;
}
.muted-tip {
    font-size: 12px;
    color: #909399;
}
.mall-switch-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
}
.row-label {
    font-size: 13px;
    color: #303133;
}
.mall-preview-row {
    display: flex;
    gap: 18px;
}
.preview-card {
    width: 310px;
    border: 1px solid #e4e7ed;
    border-radius: 4px;
    padding: 12px;
    cursor: pointer;
    &.active {
        border-color: var(--el-color-primary);
    }
}
.preview-check {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 8px;
}
.phone-box {
    background: #f5f6f8;
    border-radius: 8px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.phone-header {
    display: flex;
    align-items: center;
    gap: 8px;
}
.p-avatar {
    width: 36px;
    height: 36px;
    border-radius: 6px;
    background: #e4e7ed;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
}
.p-info {
    flex: 1;
}
.p-name {
    font-size: 13px;
    font-weight: 600;
    color: #1f2329;
}
.p-sub {
    font-size: 11px;
    color: #909399;
}
.p-sub-btn {
    padding: 3px 10px;
    border-radius: 3px;
    background: var(--el-color-primary);
    color: #fff;
    font-size: 11px;
}
.p-badges {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    span {
        background: #f3eadb;
        color: #7c5c2b;
        padding: 6px 8px;
        border-radius: 4px;
        font-size: 11px;
    }
}
.p-shop-bar {
    background: #fff;
    padding: 10px 12px;
    border-radius: 6px;
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    font-weight: 500;
}
.p-review {
    background: #fff;
    padding: 8px 10px;
    border-radius: 6px;
    font-size: 11px;
    color: #606266;
}
.p-goods-box {
    background: #fff;
    padding: 10px;
    border-radius: 6px;
}
.p-goods-head {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 8px;
    .muted {
        font-weight: 400;
        color: #909399;
    }
}
.p-goods-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
}
.p-goods-thumb {
    height: 44px;
    border-radius: 4px;
    background: #f5f7fa;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    color: #606266;
}
.p-goods-name {
    font-size: 10px;
    color: #606266;
    margin-top: 4px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.p-goods-price {
    font-size: 11px;
    color: #f56c6c;
    font-weight: 600;
}
.bottom-right-bar {
    background: #fff;
    border-radius: 8px;
    padding: 12px 20px;
    display: flex;
    justify-content: flex-end;
    gap: 12px;
}
</style>
