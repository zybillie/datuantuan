<template>
    <view>
        <v class="fy9">
            <v class="fy_" v-for="(item, index) in listData" :key="index">
                <e useNew log="9964845">
                    <v @tap.native="goToActPage($event, { resourceSn: item.resourceSn })" :class="'frc ' + (noBorder ? 'frd' : '')" :data-resource-sn="item.resourceSn">
                        <v class="fre">
                            <v class="header-line">
                                <g externalClass="frk" mode="aspectFit" :src="item.brandPicture"></g>
                                <g externalClass="frl" src="https://promotion.pddpic.com/promo/ktt/wx/2b5e.png.slim.png" v-if="item.isTodayMustOpen"></g>
                                <v class="frm">
                                    <v class="l_">
                                        <v class="crb">{{ item.resourceName }}</v>
                                    </v>
                                    <v class="h1">{{ item.subTitleStr }}</v>
                                </v>
                                <v class="frp">
                                    <v class="frq">立即开团</v>
                                    <v class="frs" v-if="item.displayTimeStr">{{ item.displayTimeStr }}</v>
                                </v>
                            </v>
                            <v class="frt">
                                <v :class="'fru ' + (tabItem.color === 'red' ? 'dzt' : 'frv')" v-for="(tabItem, index1) in topTagArr" :key="index1">{{ tabItem.text }}</v>
                            </v>
                            <v class="frf">
                                <v class="frg" v-if="item.minEarnPrice">
                                    <v class="frg">赚</v>
                                    <v class="frh">¥</v>
                                    <v class="frg" v-if="item.minEarnPrice === item.maxEarnPrice">{{ item.minEarnPrice }}</v>
                                    <v class="frg" v-else>{{ item.minEarnPrice }}-{{ item.maxEarnPrice }}</v>
                                </v>
                                <v class="bq9">
                                    <v>{{ item.helpSellActivityNumStr }}人帮卖</v>
                                    <v class="fl"></v>
                                    <v>{{ item.kttOrderCntStr }}人跟团</v>
                                </v>
                            </v>
                            <v class="abd">
                                <v @tap.native.stop.prevent="vT($event, { item })" class="frw" :data-item="item" v-if="item.templateActImage.content">
                                    <block v-if="item.templateActImage.type === DETAIL_TYPE.VIDEO">
                                        <g externalClass="frx" mode="aspectFill" :resizeMaxWidth="330" :src="item.templateActImage.cover"></g>
                                        <g externalClass="fry" src="https://promotion.pddpic.com/promo/ktt/wx/74b2.png.slim.png"></g>
                                    </block>
                                    <g
                                        externalClass="frx"
                                        mode="aspectFill"
                                        :resizeMaxWidth="330"
                                        :src="item.templateActImage.type === DETAIL_TYPE.SMALL_IMG ? item.templateActImage.content[0] : item.templateActImage.content"
                                        v-else
                                    ></g>
                                    <v class="axd">
                                        <g src="https://promotion.pddpic.com/promo/ktt/wx/1548.png.slim.png"></g>
                                    </v>
                                </v>
                                <v class="r5" v-for="(goodsItem, index1) in item.goodsList" :key="index1">
                                    <v class="fs">
                                        <g mask externalClass="fr0" :resizeMaxWidth="330" :src="goodsItem.hdThumbUrl"></g>
                                        <v class="frz">¥{{ goodsItem.skuYuan }}</v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                </e>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../../e/bz/d';
import __wtu_imp_e from '../../../../e/b1/b';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/a');
var t = require('../../../../c');
var o = (e, t) => {
    var o;
    var i = Date.now();
    var n = 0;
    if (e - i > 0) {
        (o = '距售卖开始：'), (n = e - i);
    } else {
        t - i > 0 ? ((o = '距售卖结束：'), (n = t - i)) : i - t >= 0 && (o = '已结束');
    }
    return {
        showTime: void 0 !== n,
        label: o,
        days: Math.floor(n / 86400000),
        hours: Math.floor((n % 86400000) / 3600000),
        minutes: Math.floor((n % 3600000) / 60000)
    };
};
(0, t.p)({
    p: {
        listData: [4, []],
        hasMore: [2, true],
        loadMoreError: [2, false]
    },
    d: {
        DETAIL_TYPE: {
            BIG_IMG: 1,
            SMALL_IMG: 2,
            TEXT: 3,
            VIDEO: 4
        }
    },
    m: {
        vT(i) {
            var { item: n } = (0, t.g)(i) || {};
            var { scResourceInfo: r } = ((i) => {
                var { resourceSn: n = null, timeRestrictionInfo: r = {}, discountRestrictionInfo: s = {}, pieceDiscountList: c, qa: m, minPiece: u } = i || {};
                var a = {};
                if (n) {
                    a.resourceSn = n;
                    a.minPiece = u;
                    if (r.groupStartTime && r.groupEndTime) {
                        (a.startTime = r.groupStartTime), (a.endTime = r.groupEndTime);
                    }
                    if (s.discountInfoList && s.discountInfoList.length) {
                        a.promoInfo = {
                            discountInfoMap: e(
                                {},
                                t.fR.FULL_REDUCTION,
                                (s.discountInfoList || []).map(
                                    (e) => ({
                                        discountType: t.fR.FULL_REDUCTION,
                                        minAmount: e.minAmount || 0,
                                        discountAmount: e.discountAmount || 0
                                    }),
                                    {}
                                )
                            )
                        };
                    }
                    if (c && c.length > 0) {
                        a.quantityDiscountInfo = {
                            ruleList: c
                        };
                    }
                    if (m) {
                        a.qa = m;
                    }
                }
                return {
                    scResourceInfo: a,
                    scResourceDisplayInfo: {
                        timeRangeStr: a.startTime && a.endTime ? t.N.formatTime(a.startTime, 'M月d日hh:mm') + '-' + t.N.formatTime(a.endTime, 'M月d日hh:mm') : '',
                        discountStr: (s.discountInfoList || []).map((e) => '满' + t.N.price(e.minAmount, 100) + '减' + t.N.price(e.discountAmount, 100)).join('  '),
                        discountList: (s.discountInfoList || []).map((e) => '满' + t.N.price(e.minAmount, 100) + '减' + t.N.price(e.discountAmount, 100)),
                        countdownInfo: o(a.startTime, a.endTime)
                    }
                };
            })(n.restrictionInfo);
            var s = {
                scResourceInfo: r,
                templateActivityNo: n.templateActNo,
                previewFrom: 'feeds'
            };
            t.J.trigger(340, s);
            (0, t.O)({
                url: t.L.supplyTemplateActPreview
            });
        },
        goToActPage(e) {
            var { resourceSn: o } = (0, t.g)(e);
            this.$click({
                page_el_sn: 9964845
            });
            (0, t.O)({
                url: t.L.supplyChainRecommend,
                params: {
                    sc_resource_sn: o,
                    _x_rec_chain_src: '200010'
                }
            });
        }
    }
});
</script>
<style>
image {
    display: block;
}
.frc {
    background-color: #fff;
    border: 1rpx solid #f0f0f0;
    border-radius: 16rpx;
}
.frd {
    border: none;
    margin: 0;
}
.fre {
    line-height: 1;
    padding: 24rpx;
}
.fre .frf {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
}
.fre .frf .frg {
    color: #ff6722;
    display: flex;
    font-family: ktt-number;
    font-size: 34rpx;
    font-weight: 400;
}
.fre .frf .frg .frg {
    font-size: 32rpx;
}
.fre .frf .frg .frh {
    font-size: 28rpx;
    margin-left: 4rpx;
    padding-top: 4rpx;
}
.fre .frf .bq9 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    margin-left: 12rpx;
}
.fre .frf .bq9 .fl {
    background-color: rgba(0, 0, 0, 0.2);
    height: 22rpx;
    margin: 0 9rpx;
    width: 1px;
}
.header-line {
    align-items: center;
    display: flex;
    position: relative;
}
.header-line .frk {
    border: 1px solid #f4f4f4;
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 96rpx;
    margin-right: 16rpx;
    width: 96rpx;
}
.header-line .frl {
    bottom: 4rpx;
    height: 28rpx;
    left: 4rpx;
    position: absolute;
    width: 88rpx;
}
.header-line .frm {
    flex-grow: 1;
    overflow: hidden;
}
.header-line .frm .l_ {
    align-items: center;
    display: flex;
}
.header-line .frm .l_ .crb {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.header-line .frm .h1,
.header-line .frm .l_ .crb {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.header-line .frm .h1 {
    color: #58595b;
    font-size: 24rpx;
    margin-top: 24rpx;
}
.header-line .frp {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    margin-left: 16rpx;
}
.header-line .frp .frq {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    position: relative;
    width: 128rpx;
}
.header-line .frp .frs {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.frt {
    display: flex;
    flex-wrap: wrap;
    margin-top: 18rpx;
}
.frt .fru {
    align-items: center;
    border-radius: 4rpx;
    display: flex;
    flex-shrink: 0;
    font-size: 22rpx;
    height: 28rpx;
    line-height: 24rpx;
    margin: 0 6rpx 16rpx 0;
    padding: 0 4rpx;
}
.frt .dzt {
    border: 2rpx solid rgba(255, 103, 34, 0.4);
    color: #ff6722;
}
.frt .frv {
    border: 2rpx solid rgba(7, 193, 96, 0.4);
    color: var(--theme-color-green, #07c160);
}
.abd {
    column-gap: 12rpx;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 14rpx;
}
.abd .frw {
    position: relative;
}
.abd .frw .frx {
    border-radius: 8rpx 8rpx 0 0;
    height: 216rpx;
    width: 216rpx;
}
.abd .frw .fry {
    height: 66rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 66rpx;
}
.abd .frw .axd {
    align-items: center;
    background: hsla(0, 0%, 61%, 0.12);
    border-radius: 0 0 8rpx 8rpx;
    display: flex;
    height: 44rpx;
    justify-content: center;
}
.abd .frw .axd image {
    height: 32rpx;
    width: 108rpx;
}
.abd .r5:last-child {
    margin-right: 0;
}
.abd .r5 .fs {
    border-radius: 8rpx;
    width: 216rpx;
}
.abd .r5 .fs .frz {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 26rpx;
    margin-top: 16rpx;
    text-align: center;
}
.abd .r5 .fs .fr0 {
    border-radius: 8rpx;
    height: 216rpx;
    width: 216rpx;
}
.fy_ {
    margin: 0 16rpx 16rpx;
}
</style>
