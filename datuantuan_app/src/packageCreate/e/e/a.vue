<template>
    <view>
        <s @loadMore="loadMoreGoods" exClsNoMoreClass="dpj" :hasMore="hasMore" noMoreBgColor="#f0f0f0" noMoreText="没有更多了" :rootMargin="400">
            <v v-for="(pageList, idx) in allList" :key="idx">
                <v @tap.native="onGoodsSelected" class="a61" :data-idx="idx" :data-jdx="jdx" v-for="(goodsInfo, jdx) in pageList" :key="jdx">
                    <m class="left" :disabled="!canRemove && selectedList[idx * pageSize + jdx]" :select="addedList[idx * pageSize + jdx]"></m>

                    <dp class="right" :goodsInfo="goodsInfo"></dp>

                    <text class="dpi" v-if="!canRemove && selectedList[idx * pageSize + jdx]">已添加</text>
                </v>
            </v>
        </s>
    </view>
</template>

<style></style>
