<template>
    <view class="placeholder">页面模板待修复</view>
    </template> -->
                <block name="listItem" v-if="!canFold">
                    <v @tap.native="uf" class="gm">
                        <v class="a9s">
                            <v class="left">
                                <v class="a9t">{{ item.operatorNickName }}{{ item.operation }}</v>
                                <v class="a9u" v-if="item.operateTimeStr">{{ item.operateTimeStr }}</v>
                            </v>
                            <v class="right">
                                <v :class="'a9v ' + (!isFold && 'h4')" v-if="index === 0 && canFold && operationList.length > 1"></v>
                            </v>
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
                </block>

                <block v-else>
                    <!-- parse <template is="listItem" :data="{item:item,index:index,canFold:canFold,operationList:operationList,isFold:isFold}" v-if="isFold&&index===0"></template> -->
                    <block name="listItem" v-if="false" v-if="isFold && index === 0">
                        <v @tap.native="uf" class="gm">
                            <v class="a9s">
                                <v class="left">
                                    <v class="a9t">{{ item.operatorNickName }}{{ item.operation }}</v>
                                    <v class="a9u" v-if="item.operateTimeStr">{{ item.operateTimeStr }}</v>
                                </v>
                                <v class="right">
                                    <v :class="'a9v ' + (!isFold && 'h4')" v-if="index === 0 && canFold && operationList.length > 1"></v>
                                </v>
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
                    </block>
                    <!-- parse <template is="listItem" :data="{item:item,index:index,canFold:canFold,operationList:operationList,isFold:isFold}" v-else-if="(!isFold)"></template> -->
                    <block name="listItem" v-if="false" v-else-if="!isFold">
                        <v @tap.native="uf" class="gm">
                            <v class="a9s">
                                <v class="left">
                                    <v class="a9t">{{ item.operatorNickName }}{{ item.operation }}</v>
                                    <v class="a9u" v-if="item.operateTimeStr">{{ item.operateTimeStr }}</v>
                                </v>
                                <v class="right">
                                    <v :class="'a9v ' + (!isFold && 'h4')" v-if="index === 0 && canFold && operationList.length > 1"></v>
                                </v>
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
                    </block>
                </block>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var a = (a) =>
    a.map((a) =>
        e(
            e({}, a),
            {},
            {
                operateTimeStr: t.N.formatTime(a.operateTime / 1000, 'YYYY/MM/dd hh:mm:ss')
            }
        )
    );
(0, t.p)({
    externalClasses: ['wrap-class'],
    options: {
        addGlobalClass: true
    },
    p: {
        isB: [2, false],
        canFold: [
            2,
            false,
            function (e) {
                if (e) {
                    this.s({
                        isFold: true
                    });
                }
            }
        ],
        hasDividingLine: [2, false],
        parentOrderSn: [0, ''],
        isRefund: [2, false],
        item: [
            3,
            {},
            function () {
                this.ue();
            }
        ]
    },
    d: {
        operationList: [],
        computedHelpSellSuggest: null,
        isFold: true
    },
    loadMoreMethod: null,
    loadMoreParams: {},
    lifetimes: {
        attached() {
            var { isRefund: e } = this;
            if (e) {
                this.ud();
            } else {
                this.getOperationList();
            }
        }
    },
    m: {
        ud: (0, t._)(function () {
            var that = this;
            var { parentOrderSn: i, computedHelpSellSuggest: o, item: s } = that;
            var n = o ? [o] : [];
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, t.fj),
                            {},
                            {
                                data: {
                                    parentOrderSn: i,
                                    afterSalesBizSn: i
                                }
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    if (e && e.result) {
                        var i = e.result;
                        var o = i.applyExtension || {};
                        var u = [];
                        var p = ((0, t.k)(o, 'subExtensions.length') || 0) > 0;
                        if (o.refundAmount && !p) {
                            u.push({
                                operation: '退款金额：￥' + o.refundAmount / 100
                            });
                        }
                        if (p) {
                            o.subExtensions.forEach((e) => {
                                u.push({
                                    operation: e.goodsName + (e.spec ? '(' + e.spec + ')' : '') + '，退款' + t.N.price(e.refundGoodsAmount, 100) + '元'
                                });
                            });
                        }
                        if (o.refundShippingAmount) {
                            var l = o.refundShippingAmount;
                            u.push({
                                operation: '运费，退款' + t.N.price(l, 100) + '元'
                            });
                        }
                        if (o.reason) {
                            u.push({
                                operation: '退款原因：' + o.reason
                            });
                        }
                        if (o.description) {
                            u.push({
                                operation: '申请说明：' + o.description
                            });
                        }
                        var d = a([
                            {
                                operateTime: i.applyTime,
                                operation: '申请退款',
                                operatorNickName: s.nickName,
                                imageList: o.imageList,
                                subOperationList: u
                            }
                        ]);
                        n = n.concat(d);
                    }
                    that.s({
                        operationList: n
                    });
                }
            );
        }),
        getOperationList: (0, t._)(function () {
            var that = this;
            var { isB: a } = that;
            that.loadMoreMethod = a ? t.fk : t.fl;
            that.loadMoreParams = a
                ? {
                      page_size: 50,
                      page_number: 1
                  }
                : {};
            return (0, t.a8)(that.loadMoreList().catch(t.e));
        }),
        loadMoreList: (0, t._)(function () {
            var that = this;
            var { parentOrderSn: i } = that;
            (0, t.i)();
            return (0, t.G)(
                (0, t.o)(
                    function () {
                        return (0, t.f)(
                            that.loadMoreMethod({
                                data: e(
                                    {
                                        parent_order_sn: i
                                    },
                                    that.loadMoreParams
                                )
                            }),
                            function (e) {
                                (0, t.j)();
                                if (e && e.result) {
                                    that.s({
                                        operationList: a(e.result)
                                    });
                                }
                            }
                        );
                    },
                    function (e) {
                        (0, t.j)();
                        (0, t.h)({
                            title: e.errorMsg || '系统错误'
                        });
                    }
                )
            );
        }),
        handleTapImg(e) {
            var { url: a, urlList: r } = (0, t.g)(e);
            t.w.previewImage({
                current: a,
                urls: r
            });
        },
        ue() {
            var { item: e } = this;
            if (e && e.helpSellerSuggestRefundAmount && parseFloat(e.helpSellerSuggestRefundAmount) > 0) {
                var t = {
                    operateTime: 0,
                    operation: '建议退款' + e.helpSellerSuggestRefundAmount + '元',
                    operatorNickName: e.helpSellNickname,
                    imageList: [],
                    subOperationList: []
                };
                this.s({
                    computedHelpSellSuggest: t
                });
            }
        },
        uf() {
            var { isFold: e, canFold: t } = this;
            if (t) {
                this.s({
                    isFold: !e
                });
            }
        }
    }
});
</script>
<style>
.gm {
    background-color: #f7f7f7;
}
.gm.a9p {
    background-color: initial;
    display: none;
    height: 0;
    overflow: hidden;
}
.gm .a9q .gm {
    background-color: #fff;
    padding: 32rpx;
}
.gm .a9q .gm.a9r {
    margin-bottom: 24rpx;
}
.gm .a9q .gm.a9r:last-of-type {
    margin-bottom: 0;
}
.gm .a9q .gm .a9s {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.gm .a9q .gm .a9s .left {
    flex-grow: 1;
    padding-right: 40rpx;
}
.gm .a9q .gm .a9s .left .a9t {
    align-items: flex-start;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    line-height: 1;
}
.gm .a9q .gm .a9s .left .a9u {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.gm .a9q .gm .a9s .right .a9v {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c4ce.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    transform: rotate(180deg);
    width: 36rpx;
}
.gm .a9q .gm .a9s .right .a9v.h4 {
    transform: rotate(0deg);
}
.gm .a9q .gm .a9w {
    margin-top: 18rpx;
}
.gm .a9q .gm .a9w .b7 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    word-break: break-all;
}
.gm .a9q .gm .a9w .a9x {
    display: flex;
    flex-wrap: wrap;
    margin-top: 22rpx;
    padding-bottom: 8rpx;
}
.gm .a9q .gm .a9w .a9x .e9 {
    height: 212rpx;
    margin-bottom: 24rpx;
    margin-right: 24rpx;
    width: 212rpx;
}
.gm .a9q .gm .a9w .a9x .e9:nth-of-type(3n) {
    margin-bottom: 0;
    margin-right: 0;
}
.gm .a9q .gm .a9w .a9x .e9 .uz {
    border-radius: 4rpx;
    height: 100%;
    overflow: hidden;
    width: 100%;
}
@import '@/mainAsy/a/b1.css';
</style>
