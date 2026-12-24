<template>
    <view>
        <v class="ar1">
            <eg
                isPlaceHolderAlignLeft
                noBtn
                @onSearch="handleSearch($event, { log: logs.searchInputClick })"
                class="zv"
                :data-log="logs.searchInputClick"
                exClsSearchAreaClass="eev"
                exClsSearchClass="aea"
                :placeholder="'开始日期'"
                placeholderStyle="color: #9C9C9C"
                :searchValue="keyWords"
            ></eg>
            <v @tap.native="Kt($event, { log: logs.btnFilterClick })" :class="'dlu ' + (isFilter ? 'lz' : '')" :data-log="logs.btnFilterClick">筛选</v>
        </v>
        <m_ @onFilter="handleFilter" :show="showFilterPanel" :userNo="userNo" v-if="userNo"></m_>
        <na @onFilter="handleFilter" :show="showFilterPanel" v-else></na>
    </view>
</template>

<script>
import eg from '../../../e/b4/k/b';
import m_ from '../g/a';
import na from '../f/a';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    b: [e.cd],
    p: {
        logs: [3, {}],
        placeholder: [0, '搜索素材库内容'],
        userNo: [0, '']
    },
    d: {
        keyWords: '',
        isFilter: false,
        showFilterPanel: false
    },
    m: {
        handleSearch(r) {
            var { value: s } = (0, e.g)(r);
            this.s({
                keyWords: s
            });
            this.t('onSearch', {
                keyWords: s
            });
        },
        Kt(e) {
            this.standardLogClick(e);
            this.s({
                showFilterPanel: true
            });
        },
        handleFilter(r) {
            var { isFilter: s, filterParams: i } = (0, e.g)(r);
            this.s({
                isFilter: s
            });
            this.t('onFilter', {
                filterParams: i
            });
        }
    }
});
</script>
<style>
.zv {
    flex: 1;
}
.ar1 {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.ar1 .eev {
    justify-content: flex-start !important;
}
.ar1 .aea {
    padding: 16rpx 0 16rpx 32rpx;
}
.ar1 .dlu {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    padding: 24rpx 24rpx 24rpx 32rpx;
}
.ar1 .dlu::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bb48.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 26rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.ar1 .dlu.lz {
    color: var(--theme-color-green, #07c160);
}
.ar1 .dlu.lz::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9041.png.slim.png');
}
</style>
