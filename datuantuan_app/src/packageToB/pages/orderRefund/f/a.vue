<template>
    <view>
        <c @close="close" :showClose="false">
            <v class="h7m">
                <v class="cj">
                    <v class="t">以下商品已全额退款</v>
                    <v class="gr">是否归还库存</v>
                </v>
                <scroll-view scrollY class="arz">
                    <v class="abd">
                        <v class="h7n" v-for="(item, index) in showList" :key="index">
                            <v class="d0">{{ item.showGoodsName }}</v>

                            <v class="adg">
                                <text>
                                    已退
                                    <text class="aqw">￥{{ item.realGoodsAmountStr }}</text>
                                </text>
                            </v>
                        </v>
                    </v>
                </scroll-view>
                <v class="z">
                    <v @tap.native="close" class="u6 btn">取消</v>
                    <v @tap.native="confirm" class="lm btn">确定</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
var s = require('../../../../c');
var t = require('../../../c');
(0, s.p)({
    p: {
        fullRefundList: [4, []],
        refundList: [4, []]
    },
    d: {
        showList: []
    },
    lifetimes: {
        attached() {
            var { fullRefundList: s, refundList: i } = this;
            var e = (0, t.dk)(s, i);
            this.s({
                showList: e
            });
        }
    },
    m: {
        close() {
            this.t('close');
        },
        confirm() {
            this.t('confirm');
        }
    }
});
</script>
<style>
.h7m {
    background: #fff;
    border-radius: 20rpx;
    line-height: 1;
    overflow: hidden;
    width: 622rpx;
}
.h7m .aqw {
    color: #ff6722;
}
.h7m .cj {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 56rpx 32rpx 28rpx;
    text-align: center;
}
.h7m .cj .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
}
.h7m .cj .gr {
    color: #58595b;
    font-size: 28rpx;
    margin-top: 18rpx;
}
.h7m .arz {
    max-height: 400rpx;
    min-height: 200rpx;
}
.h7m .abd {
    color: #58595b;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 0 32rpx;
}
.h7m .h7n {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 20rpx 0;
}
.h7m .h7n .d0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    flex-shrink: 0;
    margin-right: 32rpx;
    max-width: 300rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.h7m .h7n .adg {
    text-align: right;
}
.h7m .h7n:first-child {
    border-top: none;
}
.h7m .z {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    display: flex;
    font-size: 34rpx;
}
.h7m .z .btn {
    align-items: center;
    display: flex;
    flex: 1;
    height: 112rpx;
    justify-content: center;
}
.h7m .z .lm {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
</style>
