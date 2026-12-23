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
                <v class="a-2">
                    <text>过滤已取消商品</text>
                    <switch @change="vc" :checked="selectOptionsMap[OPTION_TYPES.FILTER_CANCEL]" class="deu" color="#07C160" :data-type="OPTION_TYPES.FILTER_CANCEL"></switch>
                </v>
                <v @tap.native.stop.prevent="or" class="lm">确认并复制</v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import m from '../../e/b4/c/a';
import __wtu_imp_t from '../../e/b4/a/a';
import __wtu_imp_a from '../../e/bv/e';
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.getOrderDetailToB = a;
exports.getOrderDetailToC = r;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
function a(a) {
    if (void 0 === a) {
        a = {};
    }
    return (0, t.b)(
        e(
            {
                url: '/api/ktt_order/business/query/order_detail',
                $c: true,
                $s: true
            },
            a
        )
    ).then((e) => (e || {}).result || {});
}
function r(a) {
    if (void 0 === a) {
        a = {};
    }
    return (0, t.b)(
        e(
            e({}, t.fy),
            {},
            {
                convertRequestToSnake: true
            },
            a
        )
    ).then((e) => (e || {}).result || {});
}
var s = [
    {
        type: 1,
        name: '跟团号'
    },
    {
        type: 2,
        name: '订单编号'
    },
    {
        type: 3,
        name: '订单状态'
    },
    {
        type: 4,
        name: '团员微信昵称'
    },
    {
        type: 5,
        name: '商品信息'
    },
    {
        type: 11,
        name: '快递单号'
    },
    {
        type: 6,
        name: '收货信息'
    },
    {
        type: 7,
        name: '团员备注'
    },
    {
        type: 8,
        name: '团长备注'
    },
    {
        type: 9,
        name: '团长私密备注'
    }
];
var i = [1, 11];
var n = {
    1: false,
    2: false,
    3: false,
    4: false,
    5: true,
    11: false,
    6: true,
    7: false,
    8: false,
    9: false
};
(0, t.p)({
    componentId: t.al.copyOrderPanel,
    p: {
        item: [3, {}],
        orderSn: [
            0,
            '',
            function (e) {
                if (e) {
                    this.vd(e);
                }
            }
        ],
        isB: [2, true]
    },
    d: {
        show: false,
        OPTION_TYPES: {
            FILTER_CANCEL: 10
        },
        optionsList: [],
        selectOptionsMap: {}
    },
    cloudStorageOptions: {},
    attached() {
        this.s({
            show: true
        });
        this.u_();
        this.va();
    },
    m: {
        close() {
            this.t('close');
        },
        u_() {
            var { item: e } = this;
            var a = [];
            if (e.displayType === t.bG.localLifeServer) {
                a = i;
            }
            this.s({
                optionsList: s.filter((e) => {
                    var { type: t } = e;
                    return -1 === a.indexOf(t);
                })
            });
        },
        va: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, t.l),
                            {},
                            {
                                data: {
                                    scene: 7
                                }
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    var t = {};
                    if (null == e ? void 0 : e.result) {
                        that.cloudStorageOptions = e.result;
                        t = JSON.parse(that.cloudStorageOptions);
                    }
                    that.s({
                        selectOptionsMap: Object.assign({}, n, t)
                    });
                }
            );
        }),
        vb(e) {
            var { selectOptionsMap: a } = this;
            var { option: r } = (0, t.g)(e);
            a[r.type] = !a[r.type];
            this.s({
                selectOptionsMap: a
            });
        },
        vc(e) {
            var { selectOptionsMap: a } = this;
            var { type: r } = (0, t.g)(e);
            a[r] = !a[r];
            this.s({
                selectOptionsMap: a
            });
        },
        vd: (0, t._)(function (e) {
            var s;
            var that = this;
            return (0, t.G)(
                (0, t.o)(function () {
                    return (0, t.d)(
                        function () {
                            return that.isB
                                ? (0, t.f)(
                                      a({
                                          noErrorToast: true,
                                          data: {
                                              parentOrderSn: e
                                          }
                                      }),
                                      function (e) {
                                          s = e;
                                      }
                                  )
                                : (0, t.f)(
                                      r({
                                          noErrorToast: true,
                                          data: {
                                              parentOrderSn: e
                                          }
                                      }),
                                      function (e) {
                                          s = (s = e) && s.order;
                                      }
                                  );
                        },
                        function () {
                            if (s && s.activityNo) {
                                that.s({
                                    item: s
                                });
                            }
                        }
                    );
                }, t.q)
            );
        }),
        ve() {
            var { item: e, optionsList: a, selectOptionsMap: r = {} } = this;
            var s = r[10];
            return a
                .filter((e) => r[e.type])
                .map((a) => {
                    var r = '';
                    switch (a.type) {
                        case 1:
                            r = '跟团号：' + e.participateNo;
                            break;
                        case 2:
                            r = '订单编号：' + e.parentOrderSn;
                            break;
                        case 3:
                            r = '订单状态：' + (0, t.fx)(e.aggregateStatus);
                            break;
                        case 4:
                            r = '团员微信昵称：' + e.nickName;
                            break;
                        case 5:
                            r = (function (e, a) {
                                var { filterCancel: r = false } = void 0 === a ? {} : a;
                                return (
                                    '商品信息：\n' +
                                    (e.subOrderList || [])
                                        .map((e) => {
                                            if (r && e.cancelStatus === t.d8.CANCELLED) {
                                                return '';
                                            }
                                            var a = e.goodsSpecification ? '(' + e.goodsSpecification + ')' : '';
                                            var s = !r && e.alreadyCancelNumber ? '已取消' + e.alreadyCancelNumber + '件' : '';
                                            var i = e.verificationNumber ? '已核销' + e.verificationNumber + '件' : '';
                                            var n = r ? (e.goodsNumber || 0) - (e.alreadyCancelNumber || 0) : e.goodsNumber;
                                            var o = [s, i].filter((e) => !!e).join(',');
                                            o = o ? '(含' + o + ')' : '';
                                            return '' + e.goodsName + a + ' +' + n + o;
                                        })
                                        .filter((e) => !!e)
                                        .join(',\n')
                                );
                            })(e, {
                                filterCancel: s
                            });
                            break;
                        case 11:
                            r = '快递信息：' + ((0, t.fw)(e) || '暂无');
                            break;
                        case 6:
                            r = '收货信息：' + (0, t.dj)(e);
                            break;
                        case 7:
                            r = '团员备注：' + (e.buyerMemo || '暂无');
                            break;
                        case 8:
                            r = '团长备注：' + (e.businessNote || '暂无');
                            break;
                        case 9:
                            r = '团长私密备注：' + (e.secretRemark || '暂无');
                    }
                    return r;
                });
        },
        or() {
            var e = this.ve();
            if (e && e.length) {
                var a = e.reduce((e, t) => (t && (e = e + '\n' + t), e));
                this.vf();
                (0, t.P)({
                    data: a
                }).then(() => {
                    this.close();
                });
            }
        },
        vf() {
            var { selectOptionsMap: a } = this;
            var r = Object.keys(a)
                .filter((e) => a[e])
                .reduce((e, t) => ((e[t] = true), e), {});
            var s = JSON.stringify(r);
            if (s !== this.cloudStorageOptions) {
                this.$baseRequest(
                    e(
                        e({}, t.m),
                        {},
                        {
                            data: {
                                scene: 7,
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
.a-z .a-2 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 32rpx;
    height: 110rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.a-z .a-2,
.a-z .lm {
    align-items: center;
    display: flex;
}
.a-z .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin: 24rpx 32rpx;
}
</style>
