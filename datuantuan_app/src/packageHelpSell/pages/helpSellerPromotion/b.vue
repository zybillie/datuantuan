<template>
    <view>
        <s @loadMore="IO" :hasMore="mineHasMore" :loading="mineLoading" noMoreText="" :rootMargin="300">
            <v @tap.native="q4" class="exa" :data-supply-info="item" v-for="(item, index) in supplyRecoList" :key="index">
                <j externalClass="h" :src="item.avatar"></j>

                <v class="ah-">
                    <v class="ahj">
                        <v class="esb">{{ item.nickName }}</v>
                        <a src="wx/f4d9" vClass="ety" :webp="false" v-if="item.isMarkStar"></a>
                    </v>
                    <v class="etz">
                        <v :class="'et0 ' + (sortField === SORT_FIELD.RATE ? 'et1' : '')" v-if="item.recCommissionRate">
                            <a :src="sortField === SORT_FIELD.RATE ? SORT_ICON[SORT_FIELD.RATE].activeIcon : SORT_ICON[SORT_FIELD.RATE].icon" vClass="dk8" :webp="false"></a>
                            {{ item.recCommissionRate }}%
                        </v>
                        <v :class="'et0 ' + (sortField === SORT_FIELD.AMOUNT ? 'et1' : '')">
                            <a :src="sortField === SORT_FIELD.AMOUNT ? SORT_ICON[SORT_FIELD.AMOUNT].activeIcon : SORT_ICON[SORT_FIELD.AMOUNT].icon" vClass="dk8" :webp="false"></a>
                            {{ item.totalCommission || 0 }}元
                        </v>
                        <v :class="'et0 ' + (sortField === SORT_FIELD.CNT ? 'et1' : '')" v-if="item.orderCnt">
                            <a :src="sortField === SORT_FIELD.CNT ? SORT_ICON[SORT_FIELD.CNT].activeIcon : SORT_ICON[SORT_FIELD.CNT].icon" vClass="dk8" :webp="false"></a>
                            {{ item.orderCnt }}次
                        </v>
                    </v>
                </v>

                <v @tap.native.stop.prevent="openRecommendHelpSellSharePanel" class="btn" :data-supply-info="item" data-supply-type="mine">
                    <e useNew :log="tracking.recommendBtn">推荐TA</e>
                </v>
            </v>
        </s>
    </view>
</template>

<style></style>
