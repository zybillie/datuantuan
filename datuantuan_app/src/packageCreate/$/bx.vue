<template>
    <view>
        <i customWXContentSlot highlightBtn overDialog showClose wxModal id="customBanNotice">
            <v class="nq">
                <block v-for="(item, index) in banNoticeList" :key="index">
                    <text @tap="handleViewBanRule" class="ll" v-if="item.type === 'banLink'">《快团团禁发商品和信息管理规范》</text>

                    <text class="nr" v-else-if="item.type === 'text'">{{ item.text }}</text>
                </block>
            </v>
        </i>
    </view>
</template>

<style></style>
