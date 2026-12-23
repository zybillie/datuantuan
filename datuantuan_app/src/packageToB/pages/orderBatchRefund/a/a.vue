<template>
    <view>
        <v @tap.native.stop.prevent="V9" class="a6h">
            <v class="cg8">
                <v class="h3s">
                    <v class="a5_">
                        <m :disabled="!item.supportGoodsBatchRefund" :select="select"></m>
                    </v>
                    <v class="f4c">
                        跟团号：
                        <v class="gcw">{{ item.participateNo }}</v>
                    </v>
                </v>
                <v class="order-header-right">
                    <c0 :status="item.aggregateStatus"></c0>
                </v>
            </v>
            <v class="a6i">
                <v class="dy">
                    <bv :avatarUrl="item.avatar || ''" externalClass="h" :userNo="item.userNo || ''"></bv>
                    <v class="ahj">
                        <v class="g4">{{ item.nickName }}</v>
                    </v>
                    <v class="dtq">{{ item.selfPickUpSiteName }}</v>
                </v>
                <v class="sl" v-if="statusText">
                    <v @tap.native.stop.prevent="Wa" class="h3t">
                        <v :class="'ly __' + statusClass"></v>
                        <v :class="'am6 __' + statusClass">{{ statusText }}</v>
                        <v :class="'h3u __' + (errorExpended ? 'expended' : '')" v-if="refundErrorMessage"></v>
                    </v>
                    <v class="h3v" v-if="errorExpended">{{ refundErrorMessage }}</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import m from '../../../../e/b4/c/a';
import c0 from '../../../../e/c0/a';
import bv from '../../../../e/n/a';
import __wtu_imp_a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        item: [
            3,
            {},
            function () {
                this.V_();
            }
        ],
        select: Boolean
    },
    d: {
        errorExpended: false,
        refundErrorMessage: ''
    },
    lifetimes: {},
    m: {
        V9() {
            var { item: e } = this;
            if (e.supportGoodsBatchRefund) {
                this.t('click', {
                    item: this.item
                });
            }
        },
        V_() {
            var { item: e } = this;
            var r = e.refundStatusForBatch;
            var t = e.latestBatchRefundErrorMessage;
            var s = '';
            var a = '';
            if (1 === r) {
                s = '退款中';
                a = 'green';
            } else {
                if (3 === r) {
                    (s = '退款完成'), (a = 'gray');
                } else {
                    if (2 === r) {
                        (s = '退款失败'), (a = 'orange');
                    }
                }
            }
            this.s({
                statusClass: a,
                statusText: s,
                refundErrorMessage: t
            });
        },
        Wa() {
            var { refundErrorMessage: e, errorExpended: r } = this;
            if (e) {
                this.s({
                    errorExpended: !r
                });
            }
        }
    }
});
</script>
<style>
.a6h {
    background-color: #fff;
    border-radius: 16rpx;
    line-height: 1;
}
.a6h,
.a6h .cg8 {
    overflow: hidden;
}
.a6h .cg8 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 104rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.a6h .cg8 .h3s {
    align-content: center;
    display: flex;
}
.a6h .cg8 .h3s .a5_ {
    margin-right: 12rpx;
}
.a6h .cg8 .h3s .f4c {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
}
.a6h .cg8 .h3s .f4c .gcw {
    color: #ff6722;
    font-family: ktt-number;
    font-weight: 400;
}
.a6h .a6i {
    padding: 24rpx;
}
.a6h .dy {
    align-items: center;
    display: flex;
    overflow: hidden;
}
.a6h .dy .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 68rpx;
    overflow: hidden;
    width: 68rpx;
}
.a6h .dy .ahj {
    align-items: center;
    display: flex;
    flex: 1;
}
.a6h .dy .ahj,
.a6h .dy .ahj .g4 {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.a6h .dy .ahj .g4 {
    color: #151516;
    font-size: 32rpx;
    margin-left: 12rpx;
}
.a6h .dy .dtq {
    color: #58595b;
    font-size: 32rpx;
}
.a6h .sl {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 4rpx;
    margin-top: 16rpx;
    padding: 24rpx;
}
.a6h .sl .h3t {
    align-items: center;
    display: flex;
}
.a6h .sl .h3t .ly {
    border-radius: 100%;
    height: 12rpx;
    margin-right: 10rpx;
    width: 12rpx;
}
.a6h .sl .h3t .ly.__gray {
    background: hsla(0, 0%, 85%, 0.6);
}
.a6h .sl .h3t .ly.__green {
    background: rgba(7, 193, 96, 0.6);
}
.a6h .sl .h3t .ly.__orange {
    background: rgba(255, 103, 34, 0.6);
}
.a6h .sl .h3t .am6 {
    flex: 1;
    font-size: 28rpx;
}
.a6h .sl .h3t .am6.__gray {
    color: #9c9c9c;
}
.a6h .sl .h3t .am6.__green {
    color: var(--theme-color-green, #07c160);
}
.a6h .sl .h3t .am6.__orange {
    color: #ff6722;
}
.a6h .sl .h3t .h3u {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 28rpx;
    transform: rotate(90deg);
    width: 24rpx;
}
.a6h .sl .h3t .h3u.__expended {
    transform: rotate(-90deg);
}
.a6h .sl .h3v {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 24rpx;
}
</style>
