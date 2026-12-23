<template>
    <view>
        <v class="hq9">
            <scroll-view scrollWithAnimation scrollX class="hq_" id="scrollView" :scrollLeft="scrollLeft">
                <v class="hra">
                    <v
                        @tap.native="handleTabChange($event, { index })"
                        :class="'category-item ' + (selectCategoryId === item.categoryId + '' ? 'b8a' : '')"
                        :data-index="index"
                        v-for="(item, index) in tabs"
                        :key="index"
                    >
                        {{ item.categoryName }}
                    </v>
                    <v class="h2w"></v>
                </v>
            </scroll-view>
            <v @tap.native="forward" class="h2v">
                <v class="d7e"></v>
                <v class="equ">管理</v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        selectCategoryId: [0, ''],
        tabs: [4, []]
    },
    d: {
        scrollLeft: 0
    },
    m: {
        Ve(e) {
            if (void 0 === e) {
                e = 0;
            }
            var t = uni.createSelectorQuery().in(this);
            t.select('#scrollView').boundingClientRect();
            t.selectAll('.category-item').boundingClientRect();
            t.exec((t) => {
                var l = null == t ? void 0 : t[0].width;
                var i = null == t ? void 0 : t[1];
                var r = i[0].left;
                var s = i[e].left;
                var a = i[e].width;
                this.s({
                    scrollLeft: s - r + a / 2 - l / 2
                });
            });
        },
        handleTabChange(t) {
            var { index: l } = (0, e.g)(t);
            var { tabs: i } = this;
            if (i[l]) {
                this.t('select', {
                    category: i[l]
                });
            }
            this.Ve(l);
        },
        forward() {
            this.t('forward');
        }
    }
});
</script>
<style>
.hq9 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
    padding-right: 148rpx;
    position: relative;
    width: 100%;
}
.hq9 .hq_ {
    height: 100%;
    white-space: nowrap;
}
.hq9 .h2v {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: flex-end;
    right: 0;
    width: 148rpx;
    z-index: 1;
}
.hq9 .h2v,
.hq9 .h2v:after {
    height: 100%;
    position: absolute;
    top: 0;
}
.hq9 .h2v:after {
    background: linear-gradient(90deg, hsla(0, 0%, 100%, 0), #fff);
    content: '';
    left: 0;
    pointer-events: none;
    transform: translateX(-100%);
    width: 24rpx;
}
.hq9 .h2v .d7e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2a49.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.hq9 .h2v .equ {
    margin-right: 32rpx;
}
.hra {
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 100%;
    padding-left: 32rpx;
    white-space: nowrap;
}
.hra .category-item {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-shrink: 0;
    height: 100%;
    position: relative;
}
.hra .category-item:not(:first-child) {
    margin-left: 48rpx;
}
.hra .b8a {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.hra .b8a::after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    right: 0;
}
.hra .h2w {
    flex-shrink: 0;
    height: 100%;
    width: 32rpx;
}
::-webkit-scrollbar {
    color: transparent;
    height: 0;
    width: 0;
}
</style>
