<template>
    <view>
        <block v-if="immediateEntrance">
            <v @tap.native="scrollToCaptainArea" class="h9x" v-if="promiseLabelText && !servicePromiseText">
                <e useNew :log="SIMPL_CLICK_TRACKING">
                    <v @tap.native.stop.prevent="toggleStarCaptainPromise" class="h9y">
                        <v class="h9z"></v>
                        <v>团购服务承诺</v>
                    </v>
                </e>
                <v class="h90">
                    <v class="h91">{{ promiseLabelText }}</v>
                    <v class="ev"></v>
                </v>
            </v>
            <v @tap.native="scrollToCaptainArea" class="h9x" v-else-if="servicePromiseText">
                <e useNew :log="SIMPL_CLICK_TRACKING">
                    <v @tap.native.stop.prevent="toggleStarCaptainPromise" class="h9y">
                        <v class="h9z"></v>
                        <v>首单无忧</v>
                    </v>
                </e>
                <v class="h90">
                    <v class="h91">{{ servicePromiseText }}</v>
                    <v class="ev"></v>
                </v>
            </v>
            <v
                @tap.native="scrollToCaptainArea"
                class="h9w"
                v-else-if="groupServicePromiseInfo && isInServicePromiseGray && groupServicePromiseInfo.showLocationType === ShopLocationTypeEnum.Bottom && !starServicePromiseShow"
            >
                <e useNew :log="SIMPL_CLICK_TRACKING">
                    <v @tap.native.stop.prevent="toggleStarCaptainPromise" class="h9k">
                        <v class="h9l"></v>
                        <v>团购服务承诺</v>
                    </v>
                </e>
                <v class="h9n">
                    <v
                        class="h9u"
                        v-if="
                            groupServicePromiseInfo.deliveryAddress.provinceName ||
                            groupServicePromiseInfo.deliveryExpress ||
                            (groupServicePromiseInfo.deliveryTimeType && groupServicePromiseInfo.deliveryTimeType !== ExpressTypeEnum.None)
                        "
                    >
                        物流配送
                    </v>
                    <v
                        class="ll"
                        v-if="
                            (groupServicePromiseInfo.deliveryAddress.provinceName ||
                                groupServicePromiseInfo.deliveryExpress ||
                                (groupServicePromiseInfo.deliveryTimeType && groupServicePromiseInfo.deliveryTimeType !== ExpressTypeEnum.None)) &&
                            groupServicePromiseInfo.afterSaleService
                        "
                    ></v>
                    <v class="h9u" v-if="groupServicePromiseInfo.afterSaleService">售后标准</v>
                    <v
                        class="ll"
                        v-if="
                            (groupServicePromiseInfo.deliveryAddress.provinceName ||
                                groupServicePromiseInfo.deliveryExpress ||
                                (groupServicePromiseInfo.deliveryTimeType && groupServicePromiseInfo.deliveryTimeType !== ExpressTypeEnum.None) ||
                                groupServicePromiseInfo.afterSaleService) &&
                            groupServicePromiseInfo.otherInfo
                        "
                    ></v>
                    <v class="h9u" v-if="groupServicePromiseInfo.otherInfo">服务详情</v>
                    <v class="ev"></v>
                </v>
            </v>
        </block>
        <block v-else>
            <v
                :class="'h9j ' + (groupServicePromiseBottomShow ? 'h9v' : '')"
                v-if="
                    groupServicePromiseInfo &&
                    isInServicePromiseGray &&
                    groupServicePromiseInfo.showLocationType === (groupServicePromiseBottomShow ? ShopLocationTypeEnum.Bottom : ShopLocationTypeEnum.Top)
                "
            >
                <e useNew :log="WHOLE_CONTENT_TRACKING">
                    <v @tap.native="toggleStarCaptainPromise" class="h9k">
                        <v class="h9l"></v>
                        <v>团购服务承诺</v>
                    </v>
                </e>
                <v
                    class="h9p"
                    v-if="
                        groupServicePromiseInfo.deliveryAddress.provinceName ||
                        groupServicePromiseInfo.deliveryExpress ||
                        (groupServicePromiseInfo.deliveryTimeType && groupServicePromiseInfo.deliveryTimeType !== ExpressTypeEnum.None)
                    "
                >
                    <v class="blb">物流配送</v>
                    <v class="h9q h9r" v-if="groupServicePromiseInfo.deliveryTimeType && groupServicePromiseInfo.deliveryTimeType !== ExpressTypeEnum.None">
                        下单后{{ ExpressTypeMap[groupServicePromiseInfo.deliveryTimeType] }}内发货
                    </v>
                    <v
                        class="h9s"
                        v-if="
                            groupServicePromiseInfo.deliveryTimeType &&
                            groupServicePromiseInfo.deliveryTimeType !== ExpressTypeEnum.None &&
                            (groupServicePromiseInfo.deliveryAddress.provinceName || groupServicePromiseInfo.deliveryExpress)
                        "
                    ></v>
                    <v class="h9q" v-if="groupServicePromiseInfo.deliveryAddress.provinceName">
                        {{
                            groupServicePromiseInfo.deliveryAddress.provinceName +
                            groupServicePromiseInfo.deliveryAddress.cityName +
                            groupServicePromiseInfo.deliveryAddress.districtName
                        }}
                    </v>
                    <v class="h9q" v-if="groupServicePromiseInfo.deliveryExpress">发货快递：{{ groupServicePromiseInfo.deliveryExpress }}</v>
                </v>
                <v class="h9p" v-if="groupServicePromiseInfo.afterSaleService">
                    <v class="blb">售后标准</v>
                    <text class="h9q">{{ groupServicePromiseInfo.afterSaleService }}</text>
                </v>
                <v class="h9p" style="word-break: break-word" v-if="groupServicePromiseInfo.otherInfo">
                    <v class="blb">服务详情</v>
                    <rich-text class="h9q" :nodes="previewContent"></rich-text>
                </v>
            </v>
        </block>
    </view>
</template>

<script>
import __wtu_imp_e from '../../../../e/b1/b';
import a from '../../../../e/bv/e';
var e = require('../../../$/ht');
var r = require('../../../$/hu');
var i = require('../../../$/hv');
var o = require('../../../$/k7');
(0, require('../../../../c').p)({
    p: {
        servicePromiseInfo: [
            3,
            {},
            function (e) {
                var { groupServicePromiseInfo: r = {} } = e || {};
                this.s({
                    groupServicePromiseInfo: r,
                    previewContent: (0, o.g)((null == r ? void 0 : r.otherInfo) || '')
                });
            }
        ],
        groupServicePromiseBottomShow: [2, false],
        isInServicePromiseGray: [2, false],
        starServicePromiseShow: [2, false],
        immediateEntrance: [2, false],
        promiseLabelList: [
            4,
            [],
            function (e) {
                if (e.length) {
                    this.s({
                        promiseLabelText: e.map((e) => e.text).join(' · ')
                    });
                }
            }
        ],
        firstOrderPromiseEntryInfo: [
            3,
            {},
            function (e) {
                if (e) {
                    var { servicePromiseItemList: r = [] } = e;
                    var i = r.map((e) => e.name).join(' · ');
                    this.s({
                        servicePromiseText: i
                    });
                }
            }
        ]
    },
    d: {
        showCaptainPromiseInfo: false,
        groupServicePromiseInfo: null,
        ExpressTypeEnum: e.E,
        SIMPL_CLICK_TRACKING: '8515300',
        WHOLE_CONTENT_TRACKING: '8515305',
        ExpressTypeMap: r.E,
        previewContent: {},
        ShopLocationTypeEnum: i.S,
        promiseLabelText: '',
        servicePromiseText: ''
    },
    m: {
        scrollToCaptainArea() {
            this.t('scrollToCaptainArea');
            this.$click({
                page_el_sn: this.SIMPL_CLICK_TRACKING
            });
        }
    }
});
</script>
<style>
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7c08.png.slim.png');
    background-repeat: no-repeat;
    background-size: 18rpx 36rpx;
    flex-grow: 0;
    flex-shrink: 0;
    height: 36rpx;
    margin-left: 8rpx;
    margin-right: 8rpx;
    width: 18rpx;
}
.h9j {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    padding: 28rpx 24rpx 24rpx;
}
.h9j .h9k {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: calc(30rpx * var(--ktt-font-scale, 1));
    font-weight: 500;
    line-height: calc(30rpx * var(--ktt-font-scale, 1));
    margin-bottom: 18rpx;
    text-align: center;
}
.h9j .h9k .h9l {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bae0.png.slim.png');
    background-repeat: no-repeat;
    background-size: calc(32rpx * var(--ktt-font-scale, 1)) calc(32rpx * var(--ktt-font-scale, 1));
    height: calc(32rpx * var(--ktt-font-scale, 1));
    margin-right: 8rpx;
    width: calc(32rpx * var(--ktt-font-scale, 1));
}
.h9j .h9p .blb {
    color: #151516;
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    font-weight: 500;
    height: 26rpx;
    line-height: calc(26rpx * var(--ktt-font-scale, 1));
    margin-bottom: 18rpx;
    margin-top: 28rpx;
    width: 680rpx;
}
.h9j .h9p .h9q.h9r {
    color: #07c160;
    display: inline-block;
    height: calc(38rpx * var(--ktt-font-scale, 1));
}
.h9j .h9p .h9q {
    color: #58595b;
    display: inline-block;
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    font-weight: 400;
    line-height: calc(38rpx * var(--ktt-font-scale, 1));
    max-width: 638rpx;
}
.h9j .h9p .h9s {
    background-color: rgba(0, 0, 0, 0.08);
    display: inline-block;
    flex-grow: 0;
    flex-shrink: 0;
    height: 26rpx;
    margin: 0 10rpx;
    position: relative;
    top: 2px;
    width: 2rpx;
}
.h9v {
    margin-bottom: 16rpx;
}
.h9w {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    flex-direction: row;
    height: 60rpx;
    justify-content: space-between;
    margin-bottom: 24rpx;
}
.h9w,
.h9w .h9k {
    align-items: center;
    display: flex;
    font-size: 24rpx;
}
.h9w .h9k {
    color: #151516;
    font-weight: 500;
    line-height: 24rpx;
    padding-left: 24rpx;
    text-align: center;
}
.h9w .h9k .h9l {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6feb.png.slim.png');
    background-repeat: no-repeat;
    background-size: 28rpx 28rpx;
    height: 28rpx;
    margin-right: 8rpx;
    position: relative;
    top: -2rpx;
    width: 28rpx;
}
.h9w .h9n {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 60rpx;
    justify-content: flex-end;
}
.h9w .h9n .ll {
    background-color: #9c9c9c;
    border-radius: 2rpx;
    height: 4rpx;
    margin: 0 12rpx;
    width: 4rpx;
}
.h9x {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2cc5.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 72rpx;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 0 24rpx;
    width: 686rpx;
}
.h9x,
.h9x .h9y {
    align-items: center;
    display: flex;
}
.h9x .h9y {
    color: #151516;
    font-size: 24rpx;
    font-weight: 700;
    line-height: 1;
}
.h9x .h9y .h9z {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/29e9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.h9x .h90 {
    align-items: center;
    display: flex;
}
.h9x .h90 .h91 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
