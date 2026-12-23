<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="(isEdit ? '修改' : '新建') + '满减优惠'"></el>
            <v class="mall-discount-container">
                <v class="aiy">
                    <v class="t">满减名称</v>
                    <v class="dd">
                        <v class="feh">
                            <input @input="N0" class="y4" placeholder="默认展示第一个满减梯度，例满50减8" placeholderClass="c" :value="discountActivityName" />
                            <v class="v6">{{ discountActivityName.length }}/{{ DISCOUNT_NAME_MAX_LENGTH }}</v>
                        </v>
                    </v>
                </v>
                <v class="aiy fej">
                    <v class="left">
                        <v class="t">店铺首页展示</v>
                        <v class="dl">开启后在首页展示，最多展示{{ SHOW_DISCOUNT_ACTIVITY_MAX_NUM }}个，无商品不展示</v>
                    </v>
                    <v @tap.native="N1" class="right">
                        <switch :checked="showInHomepage" color="#07C160" :disabled="!canHomeShow" style="scale: 0.88; margin-right: -12rpx"></switch>
                    </v>
                </v>
                <v class="aiy fek">
                    <v class="aw2">
                        <v class="t">满减梯度</v>
                        <v class="dl">每个满减最多设置{{ DISCOUNT_ITEMS_MAX_NUM }}个梯度</v>
                        <v class="vm">
                            <v class="dh_" v-for="(item, index) in items" :key="index">
                                <v class="feh">
                                    <v class="eo">满</v>
                                    <input
                                        @blur="N2"
                                        :data-path="'items[' + index + '].minAmount'"
                                        placeholder="请输入"
                                        placeholderClass="c"
                                        type="digit"
                                        :value="item.minAmount"
                                    />
                                    <v class="v6">元</v>
                                </v>

                                <v class="feh">
                                    <v class="eo">减</v>
                                    <input
                                        @blur="N2"
                                        :data-path="'items[' + index + '].discountAmount'"
                                        placeholder="请输入"
                                        placeholderClass="c"
                                        type="digit"
                                        :value="item.discountAmount"
                                    />
                                    <v class="v6">元</v>
                                </v>

                                <v @tap.native="handleDelete($event, { index })" class="d6y" :data-index="index">删除</v>
                            </v>
                        </v>
                    </v>
                    <v class="ha" v-if="items.length < DISCOUNT_ITEMS_MAX_NUM">
                        <v @tap.native="handleAdd" class="fei">新增梯度</v>
                    </v>
                </v>
                <t :deltaHeight="162"></t>
            </v>
            <v class="dt1">
                <v class="ha">
                    <v @tap.native="handleSubmit" class="lm">{{ isEdit ? '保存' : '确定' }}</v>
                </v>
                <t></t>
            </v>
            <pv
                @close="N3($event, { path: 'showEditConfirmDialog' })"
                @confirm="N4($event, { path: 'showEditConfirmDialog' })"
                :contentText="usedGoodsNum + '个商品已设置该满减优惠，修改后，对应商品中满减优惠将自动修改'"
                data-path="showEditConfirmDialog"
                :show="showEditConfirmDialog"
                title="确认修改该满减优惠吗？"
            ></pv>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var i = require('../../../@babel/runtime/w');
var o = require('../../../c');
require('../../../n/bh/a');
var n = require('../../c');
var e = require('../../$/ie');
var a = require('../../$/if');
var s = require('../../$/ky');
var r = {
    minAmount: '',
    discountAmount: ''
};
(0, o.f_)({
    behaviors: [o.s],
    pageProperties: n.a,
    initProperties: {
        kttMallActivityNo: '',
        discountActivityNo: '',
        index: -1
    },
    data: {
        DISCOUNT_NAME_MAX_LENGTH: 18,
        DISCOUNT_ITEMS_MAX_NUM: 5,
        SHOW_DISCOUNT_ACTIVITY_MAX_NUM: a.S,
        isEdit: false,
        showEditConfirmDialog: false,
        discountActivityName: '',
        showInHomepage: false,
        canHomeShow: true,
        items: [i({}, r)],
        usedGoodsNum: 0
    },
    methods: {
        onLoad(t) {
            var that = this;
            this.N4 = (0, o.bX)(this.N4, 1000);
            var { isEdit: n = '', discount_activity_no: e, collection_activity_no: a, can_home_show: s = '' } = t || {};
            this.kttMallActivityNo = a || '';
            this.discountActivityNo = e || '';
            this.s({
                isEdit: !!n,
                canHomeShow: !!s
            });
            o.J.listen(95, function (t) {
                if (void 0 === t) {
                    t = {};
                }
                var { discountActivity: n = {}, index: e } = t;
                that.index = e;
                var a = (function (t) {
                    var { promotionName: i = '', isHomepageShow: n = 0, discountInfoList: e = [], goodsNum: a = 0 } = t;
                    return {
                        discountActivityName: i,
                        showInHomepage: !!n,
                        items: e.map((t) => ({
                            minAmount: parseFloat(o.N.price(t.minAmount || 0, 100)),
                            discountAmount: parseFloat(o.N.price(t.discountAmount || 0, 100))
                        })),
                        usedGoodsNum: a
                    };
                })(n);
                that.s(a);
            });
        },
        onUnload() {
            o.J.cancel(95);
        },
        N0: (0, o.bX)(
            function (t) {
                var { value: i = '' } = (0, o.g)(t);
                i = i.trim();
                var { discountActivityName: n } = this;
                if (i !== n) {
                    if (i.length >= 18) {
                        (0, o.h)({
                            title: '最多设置18个字符',
                            icon: 'none'
                        }),
                            (i = i.slice(0, 18));
                    }
                    this.s({
                        discountActivityName: i
                    });
                }
            },
            300,
            {
                trailing: true
            }
        ),
        N1() {
            var { showInHomepage: t, canHomeShow: i } = this;
            if (i) {
                this.s({
                    showInHomepage: !t
                });
            } else {
                (0, o.h)({
                    title: '首页已展示' + a.S + '个满减',
                    icon: 'none'
                });
            }
        },
        N2(i) {
            var { value: n, path: e } = (0, o.g)(i);
            this.s(t({}, e, Math.max(Math.round(100 * parseFloat(n) || 0) / 100, 0)));
        },
        handleDelete(t) {
            var { index: n } = (0, o.g)(t);
            var { items: e = [] } = this;
            n < 0 ||
                n >= e.length ||
                (0 === n ? e.splice(n, 1, i({}, r)) : e.splice(n, 1),
                this.s({
                    items: e
                }));
        },
        handleAdd() {
            var { items: t = [] } = this;
            if (t.length >= 5) {
                return (0, o.h)({
                    title: '最多设置5个梯度',
                    icon: 'none'
                });
            }
            t.push(i({}, r));
            this.s({
                items: t
            });
        },
        handleSubmit() {
            var { isEdit: t, usedGoodsNum: i } = this;
            if (t && i) {
                return this.s({
                    showEditConfirmDialog: true
                });
            }
            this.N4();
        },
        N3(i) {
            var { path: n } = (0, o.g)(i);
            this.s(t({}, n, false));
        },
        N4: (0, o._)(function () {
            var that = this;
            var { isEdit: i, items: n = [], discountActivityName: a } = that;
            var r = (0, s.a)({
                items: n
            });
            if (r) {
                return (0, o.h)({
                    title: r,
                    icon: 'none'
                });
            }
            that.$showLoading({
                mask: true,
                title: ''
            });
            var u = (function (t) {
                var { activityNo: i, promotionType: o, promotionEventSn: n, data: e } = t;
                var { discountActivityName: a = '', showInHomepage: s = false, items: r = [] } = e || {};
                var u = {
                    activityNo: i,
                    promotionType: o,
                    promotionName: a || (r.length ? '满' + r[0].minAmount + '减' + r[0].discountAmount : ''),
                    isHomepageShow: s ? 1 : 0,
                    discountInfoList: r
                        .sort((t, i) => t.minAmount - i.minAmount)
                        .map((t) => ({
                            discountType: o,
                            discountDesc: '',
                            minAmount: Math.round(100 * parseFloat(t.minAmount)),
                            discountAmount: Math.round(100 * parseFloat(t.discountAmount))
                        }))
                };
                if (n) {
                    u.promotionEventSn = n;
                }
                return u;
            })({
                activityNo: that.kttMallActivityNo,
                promotionType: e.D,
                promotionEventSn: i ? that.discountActivityNo : '',
                data: that
            });
            if (!a && u.promotionName) {
                that.s({
                    discountActivityName: u.promotionName
                });
            }
            that.$baseRequest({
                url: i ? '/api/ktt_shop/shop_coupon/edit' : '/api/ktt_shop/shop_coupon/create',
                convertToCamel: true,
                convertRequestToSnake: true,
                noErrorToast: false,
                data: u
            }).then(
                (0, o._)(function (n) {
                    var { promotionEventSn: e } = n.result || {};
                    if (e) {
                        u.promotionEventSn = e;
                    }
                    o.J.trigger(96, {
                        discountActivity: u,
                        index: that.index
                    });
                    that.$hideLoading();
                    return (0, o.f)(
                        (0, o.aj)({
                            title: (i ? '修改' : '保存') + '成功',
                            icon: 'none'
                        }),
                        function () {
                            (0, o.dy)();
                        }
                    );
                })
            );
            return (0, o.f)();
        })
    }
});
</script>
<style>
.aiy {
    background-color: #fff;
    padding: 32rpx;
}
.aiy .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.aiy .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 16rpx;
}
.aiy .dd {
    padding: 24rpx 0 8rpx;
}
.aiy .dd .feh {
    align-items: center;
    background-color: #f7f7f7;
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 84rpx;
    line-height: 48rpx;
    padding: 0 24rpx;
    width: 100%;
}
.aiy .dd .feh input {
    flex-grow: 1;
    height: 48rpx;
}
.aiy .dd .feh .c {
    color: #9c9c9c;
}
.aiy .dd .feh .v6 {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 24rpx;
    margin-left: 12rpx;
}
.aiy .vm {
    padding-top: 24rpx;
}
.aiy .vm .dh_ {
    color: #58595b;
    display: flex;
}
.aiy .vm .dh_ .d6y {
    flex-shrink: 0;
    font-size: 28rpx;
    height: 80rpx;
    line-height: 80rpx;
    margin-left: 32rpx;
}
.aiy .vm .dh_ .feh {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    flex-grow: 1;
    height: 80rpx;
    line-height: 48rpx;
    padding: 0 24rpx;
}
.aiy .vm .dh_ .feh input {
    color: #ff6722;
    flex-grow: 1;
    font-size: 34rpx;
    font-weight: 700;
    height: 48rpx;
}
.aiy .vm .dh_ .feh .eo {
    flex-shrink: 0;
    font-size: 30rpx;
    margin-right: 12rpx;
}
.aiy .vm .dh_ .feh .v6 {
    flex-shrink: 0;
    font-size: 30rpx;
    margin-left: 12rpx;
}
.aiy .vm .dh_ .feh .c {
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
}
.aiy .vm .dh_ .feh + .feh {
    margin-left: 14rpx;
}
.aiy .vm .dh_ + .dh_ {
    margin-top: 16rpx;
}
.aiy .fei {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 30rpx;
    height: 100%;
    justify-content: center;
    line-height: 32rpx;
    width: 100%;
}
.aiy .fei::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b005.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 26rpx 26rpx;
    content: '';
    display: block;
    height: 32rpx;
    width: 38rpx;
}
.aiy + .aiy {
    margin-top: 24rpx;
}
.fej {
    align-items: center;
    display: flex;
}
.fej .left {
    flex-grow: 1;
}
.fej .right {
    flex-shrink: 0;
}
.fek {
    padding: 0;
}
.fek .aw2 {
    padding: 32rpx;
}
.fek .ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
}
.dt1 {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
}
.dt1 .ha {
    padding: 24rpx 30rpx;
}
.dt1 .ha .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
