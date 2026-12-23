<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="listItem" v-if="false">
            <v :class="'ack ' + (index === 0 ? 'a6a' : '')">
                <v class="d5p">
                    <v class="f1l" v-if="index === 0">
                        <v class="f1m"></v>
                    </v>
                    <v class="f1k" v-else></v>
                    <v :class="'f1n ' + (index === 0 ? 'bt-' : '')" v-if="!(index === operationList.length - 1)"></v>
                </v>
                <v :class="'cml ' + (index === operationList.length - 1 ? 'czb' : '')">
                    <v class="a9s">
                        <v class="left">
                            <v class="a9t">{{ item.operatorNickName }}{{ item.operation }}</v>
                            <v class="a9u" v-if="item.operateTimeStr">{{ item.operateTimeStr }}</v>
                        </v>
                        <v class="right"></v>
                    </v>
                    <v class="a9w" v-if="item.subOperationList.length > 0 || item.imageList.length > 0">
                        <v class="b7" v-if="item.subOperationList.length > 0">
                            <v v-for="(subOperation, index) in item.subOperationList" :key="index">{{ subOperation.operation }}</v>
                        </v>
                        <v class="a9x" v-if="item.imageList.length > 0">
                            <v
                                @tap.native="handleTapImg($event, { url, urlList: item.imageList })"
                                class="e9"
                                :data-url="url"
                                :data-url-list="item.imageList"
                                v-for="(url, index) in item.imageList"
                                :key="index"
                            >
                                <j externalClass="uz" mode="aspectFill" :src="url"></j>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </block>
        <v class="f1i">
            <v :class="'gm wrap-class ' + (operationList.length > 0 ? '' : 'a9p')">
                <v class="a9q" v-for="(item, index) in operationList" :key="index">
                    <!-- parse <template is="listItem" :data="item:item,first:index===0,last:index===operationList.length-1"></template> -->
                    <block name="listItem">
                        <v :class="'ack ' + (index === 0 ? 'a6a' : '')">
                            <v class="d5p">
                                <v class="f1l" v-if="index === 0">
                                    <v class="f1m"></v>
                                </v>
                                <v class="f1k" v-else></v>
                                <v :class="'f1n ' + (index === 0 ? 'bt-' : '')" v-if="!(index === operationList.length - 1)"></v>
                            </v>
                            <v :class="'cml ' + (index === operationList.length - 1 ? 'czb' : '')">
                                <v class="a9s">
                                    <v class="left">
                                        <v class="a9t">{{ item.operatorNickName }}{{ item.operation }}</v>
                                        <v class="a9u" v-if="item.operateTimeStr">{{ item.operateTimeStr }}</v>
                                    </v>
                                    <v class="right"></v>
                                </v>
                                <v class="a9w" v-if="item.subOperationList.length > 0 || item.imageList.length > 0">
                                    <v class="b7" v-if="item.subOperationList.length > 0">
                                        <v v-for="(subOperation, index) in item.subOperationList" :key="index">{{ subOperation.operation }}</v>
                                    </v>
                                    <v class="a9x" v-if="item.imageList.length > 0">
                                        <v
                                            @tap.native="handleTapImg($event, { url, urlList: item.imageList })"
                                            class="e9"
                                            :data-url="url"
                                            :data-url-list="item.imageList"
                                            v-for="(url, index) in item.imageList"
                                            :key="index"
                                        >
                                            <j externalClass="uz" mode="aspectFill" :src="url"></j>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </block>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var r = require('../../../../c');
require('../../../../n/bh/a');
(0, r.p)({
    externalClasses: ['wrap-class'],
    options: {
        addGlobalClass: true
    },
    p: {
        hasDividingLine: [2, false],
        afterSalesInfo: [
            3,
            null,
            function (e) {
                if (e) {
                    this.ud();
                }
            }
        ],
        item: [3, {}]
    },
    d: {
        operationList: []
    },
    m: {
        ud: (0, r._)(function () {
            var that = this;
            var { afterSalesInfo: i } = that;
            var a = that.Yd();
            var o = a ? [a] : [];
            if (i) {
                var n = i;
                var s = [];
                var p = ((0, r.k)(n, 'subExtensions.length') || 0) > 0;
                if (n.refundAmount && !p) {
                    s.push({
                        operation: '退款金额：￥' + n.refundAmount / 100
                    });
                }
                if (p) {
                    (n.subExtensions || []).forEach((e) => {
                        s.push({
                            operation: e.goodsName + (e.spec ? '(' + e.spec + ')' : '') + '，退款' + r.N.price(e.refundGoodsAmount, 100) + '元'
                        });
                    });
                }
                if (n.refundShippingAmount) {
                    var u = n.refundShippingAmount;
                    s.push({
                        operation: '运费，退款' + r.N.price(u, 100) + '元'
                    });
                }
                if (n.reason) {
                    s.push({
                        operation: '退款原因：' + n.reason
                    });
                }
                if (n.description) {
                    s.push({
                        operation: '申请说明：' + n.description
                    });
                }
                var m = [
                    {
                        operateTime: n.operateTime,
                        operation: '申请退款',
                        operatorNickName: n.operatorNickName,
                        imageList: n.imageList,
                        subOperationList: s
                    }
                ];
                o = o.concat(
                    m.map((t) =>
                        e(
                            e({}, t),
                            {},
                            {
                                operateTimeStr: r.N.formatTime(+t.operateTime / 1000, 'YYYY/MM/dd hh:mm:ss')
                            }
                        )
                    )
                );
            }
            that.s({
                operationList: o
            });
            return (0, r.f)();
        }),
        Yd() {
            var { afterSalesInfo: e, item: r } = this;
            if (e.helpSellerSuggestRefundAmountStr) {
                return {
                    operateTime: '',
                    operation: '建议退款' + e.helpSellerSuggestRefundAmountStr + '元',
                    operatorNickName: r.helpSellNickname,
                    imageList: [],
                    subOperationList: []
                };
            }
        },
        handleTapImg(e) {
            var { url: t, urlList: i } = (0, r.g)(e);
            r.w.previewImage({
                current: t,
                urls: i
            });
        }
    }
});
</script>
<style>
.gm {
    background-color: #fff;
}
.gm.a9p {
    background-color: initial;
    display: none;
    height: 0;
    overflow: hidden;
}
.gm .a9q .ack {
    background-color: #fff;
    color: #58595b;
    display: flex;
    overflow: hidden;
}
.gm .a9q .ack.a6a {
    color: #151516;
}
.gm .a9q .ack .d5p {
    display: flex;
    flex: none;
    justify-content: center;
    margin-right: 24rpx;
    position: relative;
    width: 32rpx;
}
.gm .a9q .ack .d5p .f1k {
    background-color: #e6e6e6;
    border-radius: 50%;
    height: 24rpx;
    position: relative;
    top: 4rpx;
    width: 24rpx;
    z-index: 1;
}
.gm .a9q .ack .d5p .f1l {
    align-items: center;
    background: rgba(7, 193, 96, 0.3);
    border-radius: 50%;
    display: flex;
    height: 32rpx;
    justify-content: center;
    position: relative;
    top: 0rpx;
    width: 32rpx;
}
.gm .a9q .ack .d5p .f1l .f1m {
    background: rgba(7, 193, 96, 0.8);
    border-radius: 50%;
    height: 16rpx;
    width: 16rpx;
}
.gm .a9q .ack .d5p .f1n {
    background-color: #e6e6e6;
    bottom: -4rpx;
    left: 50%;
    margin-left: -1rpx;
    position: absolute;
    top: 22rpx;
    width: 2rpx;
}
.gm .a9q .ack .d5p .f1n.bt- {
    top: 32rpx;
}
.gm .a9q .ack .cml {
    overflow: hidden;
    padding-bottom: 68rpx;
}
.gm .a9q .ack .cml.czb {
    padding-bottom: 0rpx;
}
.gm .a9q .ack .a9s {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.gm .a9q .ack .a9s .left {
    flex-grow: 1;
    overflow: hidden;
    padding-right: 40rpx;
}
.gm .a9q .ack .a9s .left .a9t {
    align-items: flex-start;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.gm .a9q .ack .a9s .left .a9u {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.gm .a9q .ack .a9s .right {
    flex-shrink: 0;
}
.gm .a9q .ack .a9w {
    margin-top: 20rpx;
}
.gm .a9q .ack .a9w .b7 {
    font-size: 28rpx;
    line-height: 40rpx;
    word-break: break-all;
}
.gm .a9q .ack .a9w .a9x {
    display: flex;
    flex-wrap: wrap;
    margin-top: 4rpx;
    padding-bottom: 8rpx;
}
.gm .a9q .ack .a9w .a9x .e9 {
    height: 200rpx;
    margin-bottom: 12rpx;
    margin-right: 12rpx;
    width: 200rpx;
}
.gm .a9q .ack .a9w .a9x .e9:nth-of-type(3n) {
    margin-bottom: 0;
    margin-right: 0;
}
.gm .a9q .ack .a9w .a9x .e9 .uz {
    border-radius: 4rpx;
    height: 100%;
    overflow: hidden;
    width: 100%;
}
@import '@/packageToB/pages/orderRefund/a/a.css';
</style>
