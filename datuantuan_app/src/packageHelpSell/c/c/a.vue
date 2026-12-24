<template>
    <view>
        <v class="eks">
            <v class="ekt" v-if="!noHeader">
                <j externalClass="h" :src="feedsItem.avatar"></j>
                <v class="g4">{{ feedsItem.nickName }}</v>
                <v @tap.native="setDataBooleanChange($event, { path: 'isAnonymous' })" class="dx" data-path="isAnonymous">
                    <m :select="isAnonymous"></m>
                    <v class="lj">匿名评价</v>
                </v>
            </v>
            <v class="dd">
                <v @tap.native="handleActivityClick" class="dzy">
                    <j externalClass="left" :src="feedsItem.activity.goodsPicList[0].picUrl"></j>
                    <v class="right">
                        <v class="ek">{{ feedsItem.activity.activityTitle }}</v>
                        <v class="em">
                            跟团{{ feedsItem.activity.participateCount }}人
                            <v class="_w"></v>
                            帮卖金额¥{{ feedsItem.activity.actualIncome }}
                        </v>
                        <v class="g5">¥{{ feedsItem.activity.fmtPrice }}</v>
                    </v>
                </v>
                <v class="eku">
                    <v class="ekw">
                        <v class="ekv">服务评价</v>
                        <ef @onValueChange="handleTapTotalStar($event, { key: 'total' })" data-key="total" :value="levelMap.total"></ef>
                    </v>
                </v>
                <v class="br1" v-if="levelMap.total > 0">
                    <ns
                        fromCard
                        @onAddImage="handleAddImage"
                        @onDeleteImage="handleDeleteImage"
                        @onFocusContent="handleFocus"
                        @onImageChange="handleImageChange"
                        @onLevelChange="handleDetailLevelChange"
                        @onTextChange="handleTextChange"
                        :imageList="imageList"
                        :inputText="inputText"
                        :levelMap="levelMap"
                        :trackingData="trackingData"
                        :useListStyle="false"
                    ></ns>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import ef from '../../../mainAsy/a/f';
import ns from '../p/a';
import m from '../../../e/b4/c/a';
import j from '../../../e/b6/b';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/a');
var t = require('../../../c');
var a = require('..');
(0, t.p)({
    b: [a.b],
    p: {
        feedsItem: [3, {}],
        noHeader: [2, false],
        nvSupplyActivity: [2, false]
    },
    d: {
        MIN_GOOD_LEVEL: a.M,
        trackingData: {}
    },
    lifetimes: {
        attached() {
            var t = this.$currentPage;
            if (t) {
                var i = t.pageProperties.page_sn;
                this.s({
                    trackingData:
                        e(
                            e({}, a.I.page_sn, {
                                totalStarEle: 5070249,
                                detailStarEle: 5070250,
                                inputEle: 5070251,
                                uploadMediaEle: 5070252
                            }),
                            a.E.page_sn,
                            {
                                totalStarEle: 6712022,
                                phraseEle: 6712023
                            }
                        )[i] || {}
                });
            }
        }
    },
    m: {
        handleActivityClick() {
            var {
                nvSupplyActivity: e,
                feedsItem: { supplyActivityNo: a }
            } = this;
            if (e && a) {
                (0, t.bK)(a);
            }
        },
        handleTapTotalStar(e) {
            var { trackingData: t } = this;
            if (t.totalStarEle) {
                this.$click({
                    page_el_sn: t.totalStarEle
                });
            }
            this.handleTotalLevelChange(e);
        },
        getSubmitDetail() {
            var { levelMap: e, imageList: t, inputText: a, feedsItem: i, isAnonymous: l } = this;
            var r = Object.values(e).reduce((e, t) => e && 0 === t, true);
            if (0 !== t.length || '' !== a || !r) {
                return {
                    levelMap: e,
                    urlList: t.map((e) => e.url),
                    inputText: a,
                    feedsItem: i,
                    isAnonymous: l
                };
            }
        },
        handleFocus() {
            this.t('onFocusComment');
        }
    }
});
</script>
<style>
.eks {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 24rpx auto;
    width: 702rpx;
}
.eks .ekt {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    padding: 24rpx;
}
.eks .ekt .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 64rpx;
    margin-right: 16rpx;
    width: 64rpx;
}
.eks .ekt .g4 {
    flex-grow: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eks .ekt .dx {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    font-weight: 400;
    margin-left: 32rpx;
}
.eks .ekt .dx .lj {
    margin-left: 12rpx;
}
.eks .dd .dzy {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx;
}
.eks .dd .dzy .left {
    border-radius: 8rpx;
    height: 160rpx;
    width: 160rpx;
}
.eks .dd .dzy .right {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-left: 16rpx;
}
.eks .dd .dzy .right .ek {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 38rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.eks .dd .dzy .right .em {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
}
.eks .dd .dzy .right .em ._w {
    background-color: rgba(0, 0, 0, 0.08);
    height: 16rpx;
    margin: 0 16rpx;
    width: 1px;
}
.eks .dd .dzy .right .g5 {
    color: #151516;
    font-size: 28rpx;
    line-height: 30rpx;
}
.eks .dd .eku {
    padding: 32rpx 24rpx;
}
.eks .dd .eku .ekv {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 36rpx;
    margin-right: 32rpx;
}
.eks .dd .eku .ekw {
    align-items: center;
    display: flex;
}
.eks .dd .br1 {
    margin-top: -24rpx;
    padding: 0 24rpx 24rpx;
}
</style>
