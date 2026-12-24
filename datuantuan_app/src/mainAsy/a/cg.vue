<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="tip" v-if="false">
            <v class="lq">
                <v class="aio"></v>
                <text>请及时兑换核销，兑换后的权益问题需联系团长处理</text>
            </v>
        </block>
        <c @close="handleClose" closeType="inner">
            <v class="ak3">
                <v class="t">券码</v>
                <block v-if="couponInfo.couponStatus === COUPON_STATUS.TO_BE_USED">
                    <block v-if="couponInfo.hasCoupon">
                        <v class="baj" v-if="couponInfo.isShiJuanBao">
                            <v class="adg">
                                <v class="fj">
                                    <j mode="aspectFill" :src="goodsInfo.img"></j>
                                </v>
                                <v class="d0">{{ goodsInfo.goodsName }}</v>
                                <v class="qb">¥{{ goodsInfo.priceYuan }}</v>
                            </v>
                            <block v-if="couponInfo.shijuanbaoInfo.showCountDown">
                                <v class="bak">
                                    <v class="bal">{{ couponInfo.couponCode }}</v>
                                    <v class="aut">
                                        <v
                                            class="bai"
                                            v-if="
                                                couponInfo.couponStatus === COUPON_STATUS.TO_BE_USED &&
                                                couponInfo.hasCoupon &&
                                                couponInfo.couponCode &&
                                                couponInfo.shijuanbaoInfo.showCountDown
                                            "
                                        >
                                            <cx @end="rk" :endTime="couponInfo.shijuanbaoInfo.expireAt" externalClass="kd"></cx>
                                            <text>后更新</text>
                                        </v>
                                        <v class="fl"></v>
                                        <v>仅自己可见</v>
                                    </v>
                                    <!-- parse <template is="tip" data></template> -->
                                    <block name="tip">
                                        <v class="lq">
                                            <v class="aio"></v>
                                            <text>请及时兑换核销，兑换后的权益问题需联系团长处理</text>
                                        </v>
                                    </block>
                                </v>
                                <v @tap.native="handleCopy" class="ban">复制券码</v>
                            </block>
                            <block v-else>
                                <v class="bam">
                                    <v class="cx"></v>
                                    <v class="dl">券码已过期，请刷新重新获取</v>
                                </v>
                                <v @tap.native="rj" class="ban">刷新券码</v>
                            </block>
                        </v>
                        <v class="bao" v-else>
                            <v class="bap" v-if="couponInfo.qrCode && couponInfo.isKttCode">
                                <v>请提醒商家使用</v>
                                <v class="at3"></v>
                                <v class="a4t">微信扫一扫</v>
                                <v>核销</v>
                            </v>
                            <v class="baq">
                                <v class="adg">
                                    <v class="fj">
                                        <j mode="aspectFill" :src="goodsInfo.img"></j>
                                    </v>
                                    <v class="d0">{{ goodsInfo.goodsName }}</v>
                                    <v class="qb">¥{{ goodsInfo.priceYuan }}</v>
                                </v>
                                <v class="jn">
                                    <block v-if="couponInfo.qrCode">
                                        <a :src="couponInfo.qrCode" vClass="bar" v-if="couponInfo.qrCode"></a>
                                        <v class="bas" style="height: 40rpx" v-if="couponInfo.couponCode || couponInfo.expireTimeStr"></v>
                                        <v class="bas" style="height: 32rpx" v-else></v>
                                    </block>
                                    <v
                                        @tap.native="handleCopy($event, { code: couponInfo.numberVoucher })"
                                        class="bat"
                                        :data-code="couponInfo.numberVoucher"
                                        v-if="couponInfo.numberVoucher"
                                    >
                                        <v class="bau">核销码：</v>
                                        <v class="bal">{{ couponInfo.numberVoucher }}</v>
                                        <v class="ga"></v>
                                    </v>
                                    <v @tap.native="handleCopy" class="bat" v-if="couponInfo.couponCode">
                                        <v class="bau">券号：</v>
                                        <v class="bal">{{ couponInfo.couponCode }}</v>
                                        <v class="ga"></v>
                                    </v>
                                    <v class="aut" v-if="couponInfo.couponCode">
                                        <block v-if="couponInfo.expireTimeStr">
                                            <v>{{ couponInfo.expireTimeStr }}后过期</v>
                                            <v class="fl"></v>
                                        </block>
                                        <v>仅自己可见</v>
                                    </v>
                                    <v class="aut bav" v-else-if="couponInfo.expireTimeStr">
                                        <block v-if="couponInfo.expireTimeStr">
                                            <v>{{ couponInfo.expireTimeStr }}后过期</v>
                                            <v class="fl"></v>
                                        </block>
                                        <v>仅自己可见</v>
                                    </v>
                                    <v class="baw" v-else>
                                        <v class="d4">仅自己可见</v>
                                    </v>
                                </v>
                                <!-- parse <template is="tip" data></template> -->
                                <block name="tip" v-if="false">
                                    <v class="lq">
                                        <v class="aio"></v>
                                        <text>请及时兑换核销，兑换后的权益问题需联系团长处理</text>
                                    </v>
                                </block>
                            </v>
                        </v>
                    </block>
                </block>
                <v class="bao" v-else>
                    <v class="baq">
                        <v class="adg">
                            <v class="fj">
                                <j mode="aspectFill" :src="goodsInfo.img"></j>
                            </v>
                            <v class="d0">{{ goodsInfo.goodsName }}</v>
                            <v class="qb">¥{{ goodsInfo.priceYuan }}</v>
                        </v>
                        <v class="jn">
                            <v class="bat b" v-if="couponInfo.couponCode">
                                <v class="bau">券号：</v>
                                <v class="bal">{{ couponInfo.couponCode }}</v>
                            </v>
                            <v class="aut b">
                                <v>{{ COUPON_STATUS_DESC[couponInfo.couponStatus] }}</v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import cx from '../../e/0/a';
import j from '../../e/b6/b';
import a from '../../e/bv/e';
var o = require('../../c');
(0, o.p)({
    p: {
        couponInfo: [3, {}],
        goodsInfo: [3, {}]
    },
    componentId: o.al.localLifeCouponDialog,
    d: {
        COUPON_STATUS_DESC: o.fz,
        COUPON_STATUS: o.ex
    },
    lifetimes: {
        attached() {
            this.rj = (0, o.t)(this.rj, 1000);
        }
    },
    m: {
        handleClose() {
            this.t('close');
        },
        handleCopy(e) {
            var { code: t } = (0, o.g)(e);
            var { couponCode: a } = this.couponInfo || {};
            var i = t || a;
            if (i) {
                (0, o.P)({
                    data: i
                });
            }
        },
        rj() {
            this.t('shijuanbaoRefresh');
        },
        rk() {
            this.t('shijuanbaoTimeEnd');
        }
    }
});
</script>
<style>
.adg {
    align-items: center;
    display: flex;
}
.adg .fj {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 16rpx;
    overflow: hidden;
    width: 48rpx;
}
.adg .d0 {
    flex-grow: 1;
    line-height: 48rpx;
    overflow: hidden;
    text-overflow: ellipsis;
}
.adg .d0,
.adg .qb {
    color: #151516;
    font-size: 28rpx;
    white-space: nowrap;
}
.adg .qb {
    flex-shrink: 0;
    line-height: 1;
    margin-left: 16rpx;
}
.aut {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.aut,
.aut .bai {
    align-items: center;
    display: flex;
}
.aut .bai {
    font-weight: 400;
}
.aut .bai .kd {
    font-size: 24rpx;
    line-height: 1;
}
.aut .fl {
    background-color: #d8d8d8;
    height: 20rpx;
    margin: 0 12rpx;
    width: 1px;
}
.lq {
    color: #58595b;
    font-size: 24rpx;
    line-height: 32rpx;
}
.lq .aio {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aa8a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 28rpx;
    margin-right: 8rpx;
    transform: translateY(-2rpx);
    vertical-align: middle;
    width: 28rpx;
}
.ak3 {
    background-color: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    padding-top: 40rpx;
    width: 580rpx;
}
.ak3 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.ak3 .baj {
    padding: 40rpx;
}
.ak3 .baj .adg {
    align-items: center;
    display: flex;
}
.ak3 .baj .bak {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b219.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    display: flex;
    flex-direction: column;
    height: 292rpx;
    margin-bottom: 40rpx;
    margin-top: 16rpx;
    padding: 24rpx 32rpx;
    width: 100%;
}
.ak3 .baj .bak .bal {
    color: #151516;
    flex-grow: 1;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 42rpx;
    overflow: hidden;
    word-break: break-all;
}
.ak3 .baj .bak .lq {
    margin-top: 24rpx;
}
.ak3 .baj .bam {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    border-radius: rgba(0, 0, 0, 0.7);
    display: flex;
    height: 206rpx;
    justify-content: center;
    margin-bottom: 40rpx;
    margin-top: 16rpx;
    width: 100%;
}
.ak3 .baj .bam .cx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ee63.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 36rpx;
    margin-right: 12rpx;
    width: 36rpx;
}
.ak3 .baj .bam .dl {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
}
.ak3 .baj .ban {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 100%;
}
.ak3 .bao {
    padding: 40rpx;
}
.ak3 .bao .bap {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ac42.png.slim.png');
    background-size: 100% 100%;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    font-weight: 700;
    height: 98rpx;
    justify-content: center;
    margin-bottom: 24rpx;
    padding-bottom: 14rpx;
    width: 100%;
}
.ak3 .bao .bap,
.ak3 .bao .bap .at3 {
    background-position: 50%;
    background-repeat: no-repeat;
}
.ak3 .bao .bap .at3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b806.png.slim.png');
    background-size: contain;
    height: 34rpx;
    margin: 0 4rpx 0 12rpx;
    width: 32rpx;
}
.ak3 .bao .bap .a4t {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    margin-right: 12rpx;
}
.ak3 .bao .baq {
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    padding: 0 24rpx 32rpx;
}
.ak3 .bao .baq .adg {
    border-bottom: 1px dashed rgba(0, 0, 0, 0.03);
    height: 110rpx;
    width: 100%;
}
.ak3 .bao .baq .jn {
    padding: 40rpx 0 0;
}
.ak3 .bao .baq .bar {
    display: block;
    height: 256rpx;
    margin: 0 auto;
    width: 256rpx;
}
.ak3 .bao .baq .bas {
    width: 100%;
}
.ak3 .bao .baq .bat {
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 32rpx;
    margin-bottom: 12rpx;
    overflow: hidden;
}
.ak3 .bao .baq .bat .bau {
    flex-shrink: 0;
    white-space: nowrap;
}
.ak3 .bao .baq .bat .bal {
    color: #151516;
    flex-grow: 1;
    overflow: hidden;
    word-break: break-all;
}
.ak3 .bao .baq .bat .ga {
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 16rpx;
    position: relative;
    width: 34rpx;
}
.ak3 .bao .baq .bat .ga:after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f7f6.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 34rpx;
    left: 0;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 34rpx;
}
.ak3 .bao .baq .bat.b .bal {
    text-decoration: line-through;
}
.ak3 .bao .baq .aut.bav {
    justify-content: center;
}
.ak3 .bao .baq .aut.b {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.ak3 .bao .baq .baw {
    align-items: center;
    display: flex;
    position: relative;
}
.ak3 .bao .baq .baw .d4 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.ak3 .bao .baq .lq {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 24rpx;
    padding-top: 16rpx;
}
@import '@/mainAsy/a/cg.css';
</style>
