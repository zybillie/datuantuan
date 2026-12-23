<template>
    <view>
        <c overHeader @close="handleClose" :canBgClose="false" closeType="inner" :showClose="false" v-if="show">
            <v class="a54">
                <e useNew @onImpr="onImpr">
                    <v class="fo">
                        <v class="a55">
                            <v class="a56"></v>
                            为了你的权益保障
                        </v>
                        <v class="t">{{ isLocalLife ? '请确认是否兑换卡券服务？' : '请确认是否收到商品？' }}</v>
                    </v>
                    <v class="abd">
                        <v class="abe" v-for="(item, index) in orderGoodsList" :key="index">
                            <v class="adg">
                                <v class="fj">
                                    <g externalClass="m4" mode="aspectFill" resizeWidth="130" :src="item.thumbUrl"></g>
                                </v>
                                <v class="a57">
                                    <v class="a58" v-if="item.goodsNameDesc">{{ item.goodsNameDesc }}</v>
                                    <block v-else>
                                        <v class="d0">{{ item.goodsName }}</v>
                                        <v class="_v">{{ item.spec }}</v>
                                    </block>
                                    <v class="adb">
                                        <text class="a59">￥</text>
                                        {{ item.parentGoodsAmountStr }}
                                    </v>
                                </v>
                            </v>

                            <v class="a5_">
                                <v
                                    @tap.native.stop.prevent="handleSelect($event, { index, item, type: CONFIRM_TYPE.RECEIVED })"
                                    class="arl a6a"
                                    :data-index="index"
                                    :data-item="item"
                                    :data-type="CONFIRM_TYPE.RECEIVED"
                                >
                                    <m :select="item.selectType === CONFIRM_TYPE.RECEIVED"></m>
                                    <text class="a5-">{{ item.isLocalLifeOrder ? '已兑换' : '已收到货' }}</text>
                                </v>
                                <v
                                    @tap.native.stop.prevent="handleSelect($event, { index, item, type: CONFIRM_TYPE.NOT_RECEIVED })"
                                    class="arl a6a"
                                    :data-index="index"
                                    :data-item="item"
                                    :data-type="CONFIRM_TYPE.NOT_RECEIVED"
                                >
                                    <m :select="item.selectType === CONFIRM_TYPE.NOT_RECEIVED"></m>
                                    <text class="a5-">{{ item.isLocalLifeOrder ? '未兑换' : '尚未收到' }}</text>
                                </v>
                                <v
                                    @tap.native.stop.prevent="handleSelect($event, { index, item, type: CONFIRM_TYPE.REFUND })"
                                    class="arl"
                                    :data-index="index"
                                    :data-item="item"
                                    :data-type="CONFIRM_TYPE.REFUND"
                                >
                                    <m :select="item.selectType === CONFIRM_TYPE.REFUND"></m>
                                    <text class="a5-">已退款</text>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native.stop.prevent="handleSubmit" class="lf">立即提交</v>
                </e>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import g from '../../e/bz/d';
import m from '../../e/b4/c/a';
import __wtu_imp_e from '../../e/b1/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var s = {
    url: '/api/ktt_order/customer/logistics/pop_up_receipt',
    $c: true,
    $s: true,
    $e: true
};
var i = (s) => {
    var i = s.skuNumber;
    return e(
        e({}, s),
        {},
        {
            goodsNameDesc: i > 1 ? s.goodsName + '等' + i + '个商品' : '',
            parentGoodsAmountStr: t.N.price(s.parentGoodsAmount, 100),
            isLocalLifeOrder: s.subActivityType === t.S.LOCAL_LIFE
        }
    );
};
(0, t.p)({
    p: {
        orderData: [
            3,
            {},
            function (e) {
                this.initData(e);
            }
        ],
        isLocalLife: [2, false]
    },
    d: {
        show: false,
        CONFIRM_TYPE: {
            RECEIVED: 1,
            NOT_RECEIVED: 2,
            REFUND: 3
        },
        orderGoodsList: []
    },
    popUpId: '',
    submiting: false,
    lifetimes: {
        attached() {
            this.handleSubmit = (0, t.bM)(this.handleSubmit);
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        close() {
            this.t('close');
        },
        handleClose() {
            this.$click({
                page_el_sn: 8060062
            });
            this.tW();
            this.close();
        },
        tW() {
            var e = (0, t.k)(this, '$currentPage.pageProperties.page_name');
            if ('ktt_activity' === e) {
                var s = (0, t.k)(this, '$currentPage.data.organizer.userNo');
                if (s) {
                    (0, t.cr)(s);
                }
            } else {
                if ('ktt_index' === e) {
                    (0, t.cr)();
                }
            }
        },
        onImpr() {
            this.$impr({
                page_el_sn: 6687013,
                extParams: {
                    pop_up_id: this.popUpId,
                    order_sn_list: JSON.stringify(this.orderGoodsList.map((e) => e.parentOrderSn))
                }
            });
        },
        initData(e) {
            var { orderGoodsList: s = [] } = e;
            if (s.length > 0) {
                this.s({
                    show: true,
                    orderGoodsList: s.map(i)
                });
                this.popUpId = (0, t.bO)();
            }
        },
        handleSelect(e) {
            var { item: s, index: i, type: r } = (0, t.g)(e);
            s.selectType === r ? (s.selectType = '') : (s.selectType = r);
            var { orderGoodsList: o } = this;
            o[i] = s;
            this.s({
                orderGoodsList: o
            });
        },
        handleSubmit: (0, t._)(function () {
            var that = this;
            var { orderGoodsList: r, orderData: o } = that;
            that.$click({
                page_el_sn: 6687014,
                extParams: {
                    pop_up_id: that.popUpId,
                    order_list: JSON.stringify(
                        r.map((e) => ({
                            order_sn: e.parentOrderSn,
                            operate_type: e.selectType || 4
                        }))
                    )
                }
            });
            that.tW();
            var a = r.some((e) => !!e.selectType);
            if (r.every((e) => !!e.selectType)) {
                if (a) {
                    if (!that.submiting) {
                        that.submiting = true;
                        that.$showLoading({
                            delay: 1000
                        });
                        var p = r
                            .filter((e) => e.selectType)
                            .map((e) => ({
                                parentOrderSn: e.parentOrderSn,
                                evaluationResult: e.selectType
                            }));
                        return (0, t.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, s),
                                        {},
                                        {
                                            data: {
                                                orderEvaluationList: p,
                                                checkType: o.checkType
                                            }
                                        }
                                    )
                                )
                                .catch(() => {}),
                            function () {
                                that.$hideLoading();
                                that.submiting = false;
                                return (0, t.f)(
                                    (0, t.aj)({
                                        title: '提交成功'
                                    }),
                                    function () {
                                        that.close();
                                    }
                                );
                            }
                        );
                    }
                } else {
                    that.close();
                }
            } else {
                that.$showToast({
                    title: '请确认是否收到商品'
                });
            }
        })
    }
});
</script>
<style>
.a54 {
    background-color: #fff;
    border-radius: 16rpx;
    line-height: 1;
    padding: 40rpx 32rpx;
    position: relative;
    width: 580rpx;
}
.a54 .fo {
    flex-direction: column;
    justify-content: center;
    margin-bottom: 28rpx;
}
.a54 .fo,
.a54 .fo .a55 {
    align-items: center;
    display: flex;
}
.a54 .fo .a55 {
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
}
.a54 .fo .a55 .a56 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/968b.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.a54 .fo .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    margin-top: 16rpx;
}
.a54 .abe {
    margin-bottom: 48rpx;
}
.a54 .abe .adg {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    overflow: hidden;
    padding: 16rpx;
}
.a54 .abe .adg .fj {
    border-radius: 4rpx;
    margin-right: 16rpx;
    overflow: hidden;
}
.a54 .abe .adg .fj,
.a54 .abe .adg .fj .m4 {
    height: 130rpx;
    width: 130rpx;
}
.a54 .abe .adg .a57 {
    flex: 1;
    overflow: hidden;
    padding-top: 8rpx;
}
.a54 .abe .adg .a57 .a58 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    line-height: 40rpx;
    white-space: normal;
    word-break: break-all;
}
.a54 .abe .adg .a57 .a58,
.a54 .abe .adg .a57 .d0 {
    color: #151516;
    font-size: 30rpx;
    margin-bottom: 20rpx;
    overflow: hidden;
    text-overflow: ellipsis;
}
.a54 .abe .adg .a57 .d0 {
    white-space: nowrap;
}
.a54 .abe .adg .a57 ._v {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-bottom: 16rpx;
}
.a54 .abe .adg .a57 .adb {
    color: #ff6722;
    font-size: 28rpx;
    font-weight: 700;
}
.a54 .abe .adg .a57 .adb .a59 {
    font-size: 18rpx;
}
.a54 .abe .a5_ {
    justify-content: space-between;
    margin-top: 24rpx;
}
.a54 .abe .a5_,
.a54 .abe .a5_ .arl {
    align-items: center;
    display: flex;
}
.a54 .abe .a5_ .arl .a5- {
    color: #151516;
    font-size: 26rpx;
    margin-left: 8rpx;
}
.a54 .abe .a5_ .arl.a6a {
    margin-right: 36rpx;
}
.a54 .lf {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
</style>
