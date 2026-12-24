<template>
    <view>
        <p slow @close="close" :show="show" title="复制订单信息">
            <v class="a-z" slot="body">
                <v class="a-0">
                    <v
                        @tap.native.stop.prevent="vb($event, { index, option: item })"
                        class="a6o"
                        :data-index="index"
                        :data-option="item"
                        v-for="(item, index) in optionsList"
                        :key="index"
                    >
                        <m :select="selectOptionsMap[item.type]"></m>

                        <v class="a-1">{{ item.name }}</v>
                    </v>
                </v>
                <v @tap.native.stop.prevent="ahM" class="lm">确认并复制</v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import __wtu_imp_p from '../../../../../e/b7/c';
import m from '../../../../../e/b4/c/a';
import __wtu_imp_t from '../../../../../e/b4/a/a';
import __wtu_imp_a from '../../../../../e/bv/e';
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.getAfterSalesInfo = void 0;
var e;
var t = require('../../../../../@babel/runtime/w');
var s = require('../../../../../@babel/runtime/a');
var i = require('../../../../../c');
require('../../../../../n/bh/a');
var n = {
    NO: 1,
    ORDER_SN: 2,
    NICKNAME: 3,
    BUYER_MEMO: 4,
    APPLY_REFUND_AMOUNT: 5,
    APPLY_REFUND_FEE: 6,
    APPLY_REFUND_GOODS: 7,
    APPLY_REASON: 8,
    SHIPPING_INFO: 9,
    RECEIVE_INFO: 10,
    RETURN_SHIPPING: 11,
    BUSINESS_NOTE: 12
};
var a = [
    {
        type: n.NO,
        name: '跟团号'
    },
    {
        type: n.ORDER_SN,
        name: '订单编号'
    },
    {
        type: n.NICKNAME,
        name: '团员微信昵称'
    },
    {
        type: n.BUYER_MEMO,
        name: '团员备注'
    },
    {
        type: n.BUSINESS_NOTE,
        name: '团长备注'
    },
    {
        type: n.APPLY_REFUND_AMOUNT,
        name: '申请退款金额'
    },
    {
        type: n.APPLY_REFUND_FEE,
        name: '申请退款运费'
    },
    {
        type: n.APPLY_REFUND_GOODS,
        name: '申请退款商品明细'
    },
    {
        type: n.APPLY_REASON,
        name: '团员退款原因'
    },
    {
        type: n.SHIPPING_INFO,
        name: '快递单号'
    },
    {
        type: n.RECEIVE_INFO,
        name: '收货信息'
    },
    {
        type: n.RETURN_SHIPPING,
        name: '退货快递'
    }
];
var r = [n.NO, n.SHIPPING_INFO];
var o = (e, t) => {
    var a;
    var r = '';
    var o = '';
    var N = '';
    var E = '';
    var p = '';
    if (t) {
        E = t.reason ? '团员退款原因：' + t.reason + ' “' + t.description + '”' : '团员退款原因：暂无';
        r = t.refundAmount ? '申请退款金额：￥' + i.N.price(t.refundAmount, 100) : '申请退款金额：暂无';
        if (t.refundShippingAmount) {
            var O = t.refundShippingAmount;
            o = '申请退款运费：￥' + i.N.price(O, 100);
        } else {
            o = '申请退款运费：暂无';
        }
        t.subExtensions && t.subExtensions.length
            ? (N = t.subExtensions
                  .map((e) => {
                      var t = e.spec ? '(' + e.spec + ')' : '';
                      var s = ',退款￥' + i.N.price(e.refundGoodsAmount, 100);
                      return '' + e.goodsName + t + s;
                  })
                  .filter((e) => !!e)).length > 0 && (N = ['申请退款商品明细：', ...N].join('\n'))
            : (N = '申请退款商品明细：暂无');
        t.returnGoodsLogisticsList && t.returnGoodsLogisticsList.length
            ? (p = t.returnGoodsLogisticsList.map((e) => (e.company || '无配送方') + ' ' + e.trackNo).filter((e) => !!e)).length > 0 && (p = ['退货快递信息：', ...p].join('\n'))
            : (p = '退货快递信息：暂无');
    }
    var _ = '跟团号：' + e.participateNo;
    var P = '订单编号：' + e.parentOrderSn;
    var S = '团员微信昵称：' + e.nickName;
    var u = '团员备注：' + (e.buyerMemo || '暂无');
    var I = '团长备注：' + (e.businessNote || '暂无');
    var R = '收货信息：' + (0, i.dj)(e);
    var l = '发货快递信息：' + ((0, i.fw)(e) || '暂无');
    s(
        s(
            s(
                s(s(s(s(s(s(s((a = {}), n.NO, _), n.ORDER_SN, P), n.NICKNAME, S), n.BUYER_MEMO, u), n.BUSINESS_NOTE, I), n.APPLY_REFUND_AMOUNT, r), n.APPLY_REFUND_FEE, o),
                n.APPLY_REFUND_GOODS,
                N
            ),
            n.APPLY_REASON,
            E
        ),
        n.SHIPPING_INFO,
        l
    );
    return s(s(a, n.RECEIVE_INFO, R), n.RETURN_SHIPPING, p);
};
exports.getAfterSalesInfo = o;
(0, i.p)({
    p: {
        item: [3, {}],
        afterSalesInfo: [3, {}]
    },
    d: {
        show: false,
        OPTION_TYPES: n,
        optionsList: [],
        selectOptionsMap:
            ((e = {}),
            s(
                s(
                    s(
                        s(
                            s(s(s(s(s(s(e, n.NO, true), n.ORDER_SN, true), n.NICKNAME, true), n.BUYER_MEMO, true), n.BUSINESS_NOTE, true), n.APPLY_REFUND_AMOUNT, true),
                            n.APPLY_REFUND_FEE,
                            true
                        ),
                        n.APPLY_REFUND_GOODS,
                        true
                    ),
                    n.APPLY_REASON,
                    true
                ),
                n.SHIPPING_INFO,
                true
            ),
            s(s(e, n.RECEIVE_INFO, true), n.RETURN_SHIPPING, true))
    },
    attached() {
        this.u_();
        this.$baseRequest(
            t(
                t({}, i.l),
                {},
                {
                    data: {
                        scene: 48
                    }
                }
            )
        ).then((e) => {
            if (e && e.result) {
                this.cloudStorageOptions = e.result;
                var t = JSON.parse(this.cloudStorageOptions);
                var { selectOptionsMap: s } = this;
                this.s({
                    selectOptionsMap: Object.assign({}, s, t)
                });
            }
        });
        this.s({
            show: true
        });
    },
    m: {
        close() {
            this.t('close');
        },
        u_() {
            var { item: e } = this;
            var t = [];
            if (e.displayType === i.bG.localLifeServer) {
                t = r;
            }
            this.s({
                optionsList: a.filter((e) => {
                    var { type: s } = e;
                    return -1 === t.indexOf(s);
                })
            });
        },
        vb(e) {
            var { selectOptionsMap: t } = this;
            var { option: s } = (0, i.g)(e);
            t[s.type] = !t[s.type];
            this.s({
                selectOptionsMap: t
            });
        },
        ve() {
            var { item: e, afterSalesInfo: s, optionsList: i, selectOptionsMap: n = {} } = this;
            var a = s && s.applyExtension;
            var r = s && s.returnGoodsLogisticsList;
            var N = o(
                e,
                t(
                    t({}, a),
                    {},
                    {
                        returnGoodsLogisticsList: r
                    }
                )
            );
            return i.filter((e) => n[e.type]).map((e) => N[e.type] || '');
        },
        ahM() {
            var e = this.ve();
            if (e && e.length) {
                var t = e.reduce((e, t) => (t && (e = e + '\n' + t), e));
                this.vf();
                (0, i.P)({
                    data: t
                }).then(() => {
                    this.close();
                });
            }
        },
        vf() {
            var { selectOptionsMap: e } = this;
            var s = JSON.stringify(e);
            if (s !== this.cloudStorageOptions) {
                this.$baseRequest(
                    t(
                        t({}, i.m),
                        {},
                        {
                            data: {
                                scene: 48,
                                value: s
                            }
                        }
                    )
                );
            }
        }
    }
});
</script>
<style>
.a-z {
    background: #fff;
    color: #58595b;
    font-size: 28rpx;
    overflow: hidden;
    width: 100%;
}
.a-z .a-0 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 16rpx 32rpx;
}
.a-z .a-0 .a6o {
    align-items: center;
    display: flex;
    padding: 16rpx 0;
}
.a-z .a-0 .a6o .a-1 {
    margin-left: 16rpx;
}
.a-z .lm {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin: 24rpx 32rpx;
}
</style>
