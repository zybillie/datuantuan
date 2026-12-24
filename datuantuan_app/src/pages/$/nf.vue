<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="timeCount" v-if="false">
            <v :class="'dp ' + (true ? 'bok' : '')" v-if="displayEndTimeInfo.endTime">
                (
                <g externalClass="bol" src="https://promotion.pddpic.com/promo/ktt/wx/11f8.png.slim.png"></g>
                <block v-if="displayEndTimeInfo.endTimeDay">仅剩{{ displayEndTimeInfo.endTimeDay }}天</block>
                <q :endTime="displayEndTimeInfo.endTime" secAccuracy="1" timeWrapStyle="bhf" v-else></q>
                )
            </v>
        </block>
        <v class="hc_" v-if="displayPromotionList.length > 0 || shippingFeeList.length > 0">
            <v class="hc-" v-if="displayPromotionList.length > 0">
                <e useNew @onImpr="onImpr" @tap.native="mF" observerClass="hda">
                    <v class="hdb">优惠</v>
                    <block v-if="displayPromotionList.length > 1">
                        <v class="hcv">已选最佳优惠</v>
                        <v class="hdc">
                            <text>-¥</text>
                            <text class="azy">{{ totalPromotionPriceYuan }}</text>
                        </v>
                    </block>
                    <block v-else>
                        <v class="gzs" :style="'background-image:url(' + displayPromotionList[0].icon + ');'" v-if="displayPromotionList[0].icon"></v>
                        <v class="hcv">{{ displayPromotionList[0].displayName }}</v>
                        <v class="hdc">
                            <text>-¥</text>
                            <text class="azy">{{ displayPromotionList[0].discountYuan }}</text>
                        </v>
                    </block>
                    <!-- parse <template is="timeCount" :data="{item:displayEndTimeInfo}" v-if="(!showPromotionDetail)"></template> -->
                    <block name="timeCount" v-if="!showPromotionDetail">
                        <v :class="'dp ' + (small ? 'bok' : '')" v-if="displayEndTimeInfo.endTime">
                            (
                            <g externalClass="bol" src="https://promotion.pddpic.com/promo/ktt/wx/11f8.png.slim.png"></g>
                            <block v-if="displayEndTimeInfo.endTimeDay">仅剩{{ displayEndTimeInfo.endTimeDay }}天</block>
                            <q :endTime="displayEndTimeInfo.endTime" secAccuracy="1" timeWrapStyle="bhf" v-else></q>
                            )
                        </v>
                    </block>
                    <v :class="showPromotionDetail ? 'x0' : 'hy'"></v>
                </e>
                <v class="fp2" v-if="showPromotionDetail && displayPromotionList.length > 0">
                    <v class="hck" v-for="(item, index) in displayPromotionList" :key="index">
                        <v class="hdd">
                            <v class="gzs" :style="'background-image:url(' + item.icon + ');'" v-if="item.icon"></v>
                            <text class="hde">{{ item.displayName }}</text>
                            <!-- parse <template is="timeCount" :data="{item:item,small:true}"></template> -->
                            <block name="timeCount" v-if="false">
                                <v :class="'dp ' + (true ? 'bok' : '')" v-if="displayEndTimeInfo.endTime">
                                    (
                                    <g externalClass="bol" src="https://promotion.pddpic.com/promo/ktt/wx/11f8.png.slim.png"></g>
                                    <block v-if="displayEndTimeInfo.endTimeDay">仅剩{{ displayEndTimeInfo.endTimeDay }}天</block>
                                    <q :endTime="displayEndTimeInfo.endTime" secAccuracy="1" timeWrapStyle="bhf" v-else></q>
                                    )
                                </v>
                            </block>
                        </v>

                        <v class="ep">
                            -¥
                            <text class="azy">{{ item.discountYuan }}</text>
                        </v>
                    </v>
                </v>
            </v>
            <v class="hdf" v-if="displayPromotionList.length > 0 && shippingFeeList.length > 0"></v>
            <v class="hdg" v-if="shippingFeeList.length">
                <v class="hck" v-for="(item, index) in shippingFeeList" :key="index">
                    <v class="hdd">
                        <text class="hde">{{ item.displayName }}</text>
                        <text class="m2" v-if="item.shipAmountDesc">{{ item.shipAmountDesc }}</text>
                    </v>

                    <v class="ep">
                        ¥
                        <text class="azy">{{ item.priceYuan }}</text>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_e from '../../e/b1/b';
import q from '../../e/eg/b';
import g from '../../e/bz/d';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        totalPromotionPriceYuan: [0, ''],
        displayPromotionList: [
            4,
            [],
            function (i) {
                if (null == i ? void 0 : i.length) {
                    var e = 0;
                    var o = {
                        endTime: 0,
                        endTimeDay: 0
                    };
                    i.forEach((i) => {
                        var { endTimeDay: n, endTime: t } = i;
                        if (t && (!e || t < e)) {
                            e = t;
                            o = {
                                endTime: t,
                                endTimeDay: n
                            };
                        }
                    });
                    this.s({
                        displayEndTimeInfo: o
                    });
                }
            }
        ],
        shippingFeeList: [4, []]
    },
    d: {
        showPromotionDetail: false,
        displayEndTimeInfo: {
            endTime: 0,
            endTimeDay: 0
        }
    },
    m: {
        onImpr() {
            this.t('impr');
        },
        mF() {
            this.t('click');
            this.s({
                showPromotionDetail: !this.showPromotionDetail
            });
        }
    }
});
</script>
<style>
.gzs {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 28rpx;
}
.hc_ {
    margin-top: 32rpx;
    padding: 0 32rpx;
}
.hc_ .hc- .hda {
    align-items: center;
    display: flex;
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    line-height: calc(1 * var(--ktt-font-scale, 1));
    width: 100%;
}
.hc_ .hc- .hda .hdb {
    color: #151516;
    flex-grow: 1;
}
.hc_ .hc- .hda .gzs {
    margin-right: 4rpx;
}
.hc_ .hc- .hda .hcv,
.hc_ .hc- .hda .hdc {
    color: #ff6722;
    font-weight: 700;
}
.hc_ .hc- .hda .hdc {
    margin-left: 8rpx;
}
.hc_ .hc- .hda .hdc .azy {
    font-family: ktt-number;
    font-weight: 400;
}
.hc_ .hc- .hda .hy,
.hc_ .hc- .hda .x0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9894.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 6rpx;
    width: 28rpx;
}
.hc_ .hc- .hda .x0 {
    transform: rotate(180deg);
}
.hc_ .hc- .fp2 {
    width: 100%;
}
.hc_ .hc- .fp2 .hck {
    justify-content: space-between;
    margin-top: 24rpx;
    width: 100%;
}
.hc_ .hc- .fp2 .hck,
.hc_ .hc- .fp2 .hck .hdd {
    align-items: center;
    display: flex;
}
.hc_ .hc- .fp2 .hck .hdd .gzs {
    margin-right: 8rpx;
}
.hc_ .hc- .fp2 .hck .hdd .hde {
    color: #151516;
}
.hc_ .hc- .fp2 .hck .hdd .hde,
.hc_ .hc- .fp2 .hck .hdd .m2 {
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
    line-height: calc(1 * var(--ktt-font-scale, 1));
}
.hc_ .hc- .fp2 .hck .hdd .m2 {
    color: #9c9c9c;
    padding-left: 8rpx;
    word-break: break-all;
}
.hc_ .hc- .fp2 .hck .ep {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
    font-weight: 700;
    line-height: calc(1 * var(--ktt-font-scale, 1));
}
.hc_ .hc- .fp2 .hck .ep .azy {
    font-family: ktt-number;
    font-weight: 400;
}
.hc_ .hdf {
    height: 24rpx;
    width: 100%;
}
.hc_ .hdg .hck {
    align-items: center;
    display: flex;
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    justify-content: space-between;
    line-height: 1;
    width: 100%;
}
.hc_ .hdg .hck:not(:last-child) {
    margin-bottom: 24rpx;
}
.hc_ .hdg .hck .hdd {
    align-items: center;
    display: flex;
}
.hc_ .hdg .hck .hdd text {
    color: #151516;
}
.hc_ .hdg .hck .hdd .m2 {
    color: #9c9c9c;
    padding-left: 8rpx;
    word-break: break-all;
}
.hc_ .hdg .hck .ep {
    color: #151516;
    font-weight: 700;
}
.hc_ .hdg .hck .ep .azy {
    font-family: ktt-number;
    font-weight: 400;
}
.dp {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    margin-left: 8rpx;
}
.dp.bok {
    font-size: 24rpx;
}
.dp.bok .bol {
    height: 28rpx;
    width: 28rpx;
}
.dp.bok .bhf {
    font-size: 24rpx;
    min-width: 136rpx;
}
.dp .bol {
    height: 32rpx;
    width: 32rpx;
}
.dp .bhf {
    font-size: 28rpx;
    min-width: 156rpx;
}
@import '@/pages/$/nf.css';
</style>
