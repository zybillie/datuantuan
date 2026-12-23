<template>
    <view>
        <v class="hw-">
            <v class="hxa" v-for="(subList, index) in prizeList" :key="index">
                <v class="hi1">
                    设置{{ PRIZE_TYPE_DESC[subList.prizeType] }}
                    <v @tap.native="handleExpressSet" :class="'hxb ' + (selectedExpressValue === '未设置' ? '' : 'h7')" v-if="subList.prizeType === PRIZE_TYPE.GOODS">
                        物流方式：{{ selectedExpressValue }}
                        <v class="zj"></v>
                    </v>
                </v>

                <v class="abd" v-if="subList.prizeType === PRIZE_TYPE.GOODS">
                    <v class="abe" v-for="(prize, pIdx) in subList.prizeList" :key="pIdx">
                        <v class="fs">
                            <j externalClass="fj" mode="aspectFill" :src="prize.goodsInfo.goodsImg"></j>
                            <v class="agr">库存 {{ prize.remainQuantity }}</v>
                        </v>

                        <v class="a3d">
                            <v class="d0">{{ prize.goodsInfo.goodsName }}</v>
                            <v class="ai0" v-if="prize.goodsInfo.goodsDesc">{{ prize.goodsInfo.goodsDesc }}</v>
                            <v class="hnh">
                                <v class="u">
                                    <v class="hw0">{{ prize.costPoints }}积分+{{ prize.goodsInfo.restPriceYuan }}元</v>
                                    <v class="frz">¥{{ prize.goodsInfo.priceInYuan }}</v>
                                </v>
                                <v class="hw1">
                                    <v @tap.native="ahl($event, { prize })" class="rl" :data-prize="prize">{{ prize.isTop ? '取消置顶' : '置顶' }}</v>
                                    <v @tap.native="handlePrizeEdit($event, { prize })" class="rl" :data-prize="prize">修改</v>
                                    <v @tap.native="handlePrizeDelete($event, { prize })" class="dph" :data-prize="prize">删除</v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>

                <v class="a7y" v-else>
                    <v class="hxc" v-for="(prize, pIdx) in subList.prizeList" :key="pIdx">
                        <v class="j0">
                            <v class="akf">
                                <v :class="'g5 ' + (prize.formatCouponAmount.length >= 4 ? 'j5' : '')">
                                    <text class="r0">¥</text>
                                    {{ prize.formatCouponAmount }}
                                </v>
                                <v class="dl" v-if="prize.prizeType === PRIZE_TYPE.CASH">{{ PRIZE_TYPE_DESC[prize.prizeType] }}</v>
                                <v class="dl" v-else>满{{ prize.formatCouponThreshold }}减{{ prize.formatCouponAmount }}</v>
                            </v>
                            <v class="akm">
                                <v class="ah-">
                                    <v class="hxd">
                                        兑换需
                                        <text class="fmy">{{ prize.costPoints }}</text>
                                        积分
                                    </v>
                                    <v class="hxe">共{{ prize.prizeQuantity }}张，剩余{{ prize.remainQuantity }}张</v>
                                    <v class="hxe">兑换后{{ prize.availablePeriod }}天内有效</v>
                                </v>
                                <v class="ak4">
                                    <v @tap.native="ahl($event, { prize })" class="cly" :data-prize="prize">{{ prize.isTop ? '取消置顶' : '置顶' }}</v>
                                    <v @tap.native="handlePrizeEdit($event, { prize })" class="cly" :data-prize="prize">修改</v>
                                    <v @tap.native="handlePrizeDelete($event, { prize })" class="cly" :data-prize="prize">删除</v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>

                <v @tap.native="handlePrizeAdd($event, { prizeType: subList.prizeType })" class="hxf" :data-prize-type="subList.prizeType">
                    <v class="ax3"></v>
                    新增{{ PRIZE_TYPE_DESC[subList.prizeType] }}
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var i = require('../../../c');
(0, e.p)({
    p: {
        prizeList: [4, []],
        selectedExpressValue: [0, '']
    },
    d: {
        PRIZE_TYPE_DESC: i.b1,
        PRIZE_TYPE: i.b0
    },
    lifetimes: {
        attached() {}
    },
    m: {
        handlePrizeAdd(i) {
            var { prizeType: r } = (0, e.g)(i);
            this.t('add', {
                prizeType: r
            });
        },
        handlePrizeEdit(i) {
            var { prize: r } = (0, e.g)(i);
            this.t('edit', {
                prize: r
            });
        },
        handlePrizeDelete(i) {
            var { prize: r } = (0, e.g)(i);
            this.t('delete', {
                prize: r
            });
        },
        handleExpressSet(e) {
            this.t('expressSet');
        },
        ahl(i) {
            var { prize: r } = (0, e.g)(i);
            this.t('setTop', {
                prize: r
            });
        }
    }
});
</script>
<style>
.hw- .hxa {
    background-color: #fff;
    margin-top: 24rpx;
    padding: 32rpx 30rpx;
}
.hw- .hxa .hi1 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: space-between;
}
.hw- .hxa .hi1 .hxb {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    font-weight: 400;
}
.hw- .hxa .hi1 .hxb .zj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ffee.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-left: 8rpx;
    width: 30rpx;
}
.hw- .hxa .hi1 .hxb.h7 {
    color: var(--theme-color-green, #07c160);
}
.hw- .hxa .a7y .hxc {
    border-radius: 8rpx;
    line-height: 1;
    margin-top: 32rpx;
}
.hw- .hxa .a7y .hxc .j0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ff0c.png.slim.png');
    height: 180rpx;
    padding-left: 2rpx;
    position: relative;
    width: 690rpx;
}
.hw- .hxa .a7y .hxc .j0,
.hw- .hxa .a7y .hxc .j0 .akf {
    align-items: center;
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
}
.hw- .hxa .a7y .hxc .j0 .akf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5e37.png.slim.png');
    flex-direction: column;
    font-family: ktt-number;
    height: 176rpx;
    padding: 12rpx;
    width: 176rpx;
}
.hw- .hxa .a7y .hxc .j0 .akf .g5 {
    color: #fff;
    font-size: 56rpx;
    font-weight: 700;
    height: 104rpx;
    line-height: 104rpx;
}
.hw- .hxa .a7y .hxc .j0 .akf .g5 .r0 {
    font-size: 34rpx;
    margin-right: 4rpx;
}
.hw- .hxa .a7y .hxc .j0 .akf .g5.j5 {
    font-size: 36rpx;
}
.hw- .hxa .a7y .hxc .j0 .akf .g5.j5 .r0 {
    font-size: 24rpx;
}
.hw- .hxa .a7y .hxc .j0 .akf .dl {
    color: #fff;
    font-size: 22rpx;
    line-height: 1;
    margin-top: 16rpx;
    white-space: nowrap;
}
.hw- .hxa .a7y .hxc .j0 .akm {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    justify-content: space-between;
    padding-left: 8rpx;
    width: 510rpx;
}
.hw- .hxa .a7y .hxc .j0 .akm .ah- {
    flex-grow: 1;
}
.hw- .hxa .a7y .hxc .j0 .akm .ah- .hxd {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
}
.hw- .hxa .a7y .hxc .j0 .akm .ah- .hxd .fmy {
    color: #ff6722;
}
.hw- .hxa .a7y .hxc .j0 .akm .ah- .hxe {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.hw- .hxa .a7y .hxc .j0 .akm .ak4 {
    flex-shrink: 0;
    width: 164rpx;
}
.hw- .hxa .a7y .hxc .j0 .akm .ak4 .cly {
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 24rpx;
    height: 36rpx;
    line-height: 36rpx;
    margin: 0 auto;
    text-align: center;
    width: 112rpx;
}
.hw- .hxa .a7y .hxc .j0 .akm .ak4 .cly:not(:first-child) {
    margin-top: 12rpx;
}
.hw- .hxa .abd .abe {
    display: flex;
    padding: 32rpx 0;
    position: relative;
    width: 100%;
}
.hw- .hxa .abd .abe:after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 1px;
    left: 0;
    position: absolute;
    right: -32rpx;
}
.hw- .hxa .abd .abe:last-child:after {
    content: none;
}
.hw- .hxa .abd .abe:last-child {
    padding: 32rpx 0 0;
}
.hw- .hxa .abd .abe .fs {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 180rpx;
    margin-right: 24rpx;
    overflow: hidden;
    position: relative;
    width: 180rpx;
}
.hw- .hxa .abd .abe .fs .fj {
    display: block;
    height: 100%;
    width: 100%;
}
.hw- .hxa .abd .abe .fs .agr {
    background-color: rgba(0, 0, 0, 0.4);
    bottom: 0;
    color: #fff;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 40rpx;
    position: absolute;
    text-align: center;
    width: 100%;
}
.hw- .hxa .abd .abe .a3d {
    flex-grow: 1;
    overflow: hidden;
}
.hw- .hxa .abd .abe .a3d .d0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 38rpx;
    margin-bottom: 14rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.hw- .hxa .abd .abe .a3d .ai0 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-bottom: 12rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hw- .hxa .abd .abe .a3d .hnh {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    width: 100%;
}
.hw- .hxa .abd .abe .a3d .hnh .u {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    line-height: 44rpx;
}
.hw- .hxa .abd .abe .a3d .hnh .u .hw0 {
    color: #ff6722;
    font-weight: 700;
    margin-right: 12rpx;
}
.hw- .hxa .abd .abe .a3d .hnh .u .frz {
    color: #9c9c9c;
    text-decoration: line-through;
}
.hw- .hxa .abd .abe .a3d .hnh .hw1 {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: flex-end;
}
.hw- .hxa .abd .abe .a3d .hnh .hw1 .dph,
.hw- .hxa .abd .abe .a3d .hnh .hw1 .rl {
    align-items: center;
    border: 1px solid #9c9c9c;
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 44rpx;
    justify-content: center;
    margin-left: 16rpx;
    padding: 0 8rpx;
}
.hw- .hxa .hxf {
    align-items: center;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 32rpx;
    width: 686rpx;
}
.hw- .hxa .hxf .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8cb8.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-right: 16rpx;
    width: 26rpx;
}
</style>
