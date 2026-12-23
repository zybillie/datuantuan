<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack($event, { path: 'isBackModalShow' })" data-path="isBackModalShow" :title="context.pageTitle"></el>
            <v class="be5">
                <v class="aiy">
                    <v class="d5k">
                        <v class="t">创建{{ context.discountName }}</v>
                        <v class="dd">
                            <block v-if="selectGoodsCount !== goodsList.length">
                                已选
                                <text class="d5l">{{ selectGoodsCount ? '部分' : '全部' }}</text>
                                商品，
                            </block>
                            已创建
                            <text class="d5l">{{ hasInputCount }}</text>
                            /{{ context.maxDiscountItemNum }}个{{ context.discountName }}
                        </v>
                    </v>
                    <v @tap.native="gotoSelectGoods" class="d5m" v-if="canModifyMultipleDiscount">
                        <v class="lj">优惠商品设置</v>
                        <v class="lk" v-if="goodsList.length">
                            <v class="value-content">
                                <block v-if="selectGoodsCount === goodsList.length">全部商品不参与优惠</block>
                                <block v-else-if="selectGoodsCount">{{ selectGoodsCount }}个商品不参与优惠</block>
                                <block v-else>全部商品参与优惠</block>
                            </v>
                            <v class="d"></v>
                        </v>
                        <v class="v4" v-else>该团未添加商品，暂时无法设置</v>
                    </v>
                </v>
                <v class="aiy d5n">
                    <v class="b4s">
                        <v class="t">{{ context.settingName }}设置</v>
                    </v>
                    <v class="ctr">
                        <v class="d5o" v-for="(item, index) in discountItemList" :key="index">
                            <block v-if="discountType === DISCOUNT_PAGE_TYPE.multiple">
                                <v class="d5p">
                                    <v class="eo">满</v>
                                    <input
                                        @blur="handleNumberBlur"
                                        @input="handleInput"
                                        class="ap0 nr"
                                        :data-path="'discountItemList[' + index + '].goodsMinNumber'"
                                        :disabled="!canModifyMultipleDiscount"
                                        type="number"
                                        :value="item.goodsMinNumber || ''"
                                    />
                                    <v class="v6">件</v>
                                </v>
                                <v class="cml">
                                    <v class="eo">打</v>
                                    <input
                                        @blur="handleDiscountBlur"
                                        @input="handleInput"
                                        class="ap0"
                                        :data-path="'discountItemList[' + index + '].percent'"
                                        :disabled="!canModifyMultipleDiscount"
                                        type="digit"
                                        :value="item.percent || ''"
                                    />
                                    <v class="v6">折</v>
                                </v>
                            </block>

                            <block v-else>
                                <v class="d5p">
                                    <v class="eo">满</v>
                                    <input
                                        @blur="handlePriceBlur"
                                        @input="handleInput"
                                        class="ap0"
                                        :data-path="'discountItemList[' + index + '].minAmount'"
                                        type="digit"
                                        :value="item.minAmount || ''"
                                    />
                                    <v class="v6">元</v>
                                </v>
                                <v class="cml">
                                    <v class="eo">减</v>
                                    <input
                                        @blur="handlePriceBlur"
                                        @input="handleInput"
                                        class="ap0"
                                        :data-path="'discountItemList[' + index + '].discountAmount'"
                                        type="digit"
                                        :value="item.discountAmount || ''"
                                    />
                                    <v class="v6">元</v>
                                </v>
                            </block>

                            <v @tap.native="delItem($event, { index })" class="d5q" :data-index="index" v-if="canModifyMultipleDiscount"></v>
                        </v>
                    </v>
                    <v class="d5r">
                        <v @tap.native="addItem" class="a1a" v-if="discountItemList.length < context.maxDiscountItemNum && canModifyMultipleDiscount">
                            <v class="d5s"></v>
                            {{ discountItemList.length > 0 ? '继续' : '' }}添加
                        </v>
                        <v class="bs-" v-else>*每个团活动最多创建{{ context.maxDiscountItemNum }}个{{ context.discountName }}</v>
                    </v>
                </v>
                <t deltaHeight="162"></t>
            </v>
            <v class="dt1" v-if="canModifyMultipleDiscount">
                <v class="pg">
                    <v @tap.native="submit" class="btn">保存</v>
                </v>
                <t></t>
            </v>
            <i
                overHeader
                @cancel="setDataBooleanChange($event, { path: 'isBackModalShow' })"
                @confirm="handleConfirmBack($event, { path: 'isBackModalShow' })"
                cancelText="取消"
                confirmText="确定"
                contentClass="d5g"
                data-path="isBackModalShow"
                v-if="isBackModalShow"
            >
                <v class="t">当前内容未保存，确定要退出？</v>
                <v class="dl">删除此模版后需重新添加</v>
            </i>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../$/a5');
var i = require('../../../c');
var s = require('../../c');
var o = require('../../$/ky');
var n = (t) =>
    t === s.b0.multiple
        ? {
              goodsMinNumber: 0,
              percent: 0
          }
        : {
              minAmount: 0,
              discountAmount: 0
          };
var u = (t) =>
    t === s.b0.multiple
        ? {
              sourceToView: (t) => {
                  var { goodsMinNumber: e, percent: i } = t;
                  return {
                      goodsMinNumber: e || 0,
                      percent: i / 10 || 0
                  };
              },
              viewToSource(t) {
                  var { goodsMinNumber: e, percent: i } = t;
                  return {
                      goodsMinNumber: parseInt(e || 0),
                      percent: parseFloat(10 * i || 0)
                  };
              }
          }
        : {
              sourceToView(t) {
                  var { minAmount: e, discountAmount: s } = t;
                  return {
                      minAmount: +i.N.price(e, 100),
                      discountAmount: +i.N.price(s, 100)
                  };
              },
              viewToSource(t) {
                  var { minAmount: e, discountAmount: i } = t;
                  return {
                      minAmount: Math.round(100 * parseFloat(e || 0)),
                      discountAmount: Math.round(100 * parseFloat(i || 0))
                  };
              }
          };
(0, e.p)({
    mixins: [i.gl],
    pageProperties: s.cc,
    data: {
        DISCOUNT_PAGE_TYPE: s.b0,
        discountType: s.b0.discount,
        canModifyMultipleDiscount: true,
        context: {
            ignoreKey: 'ignoreFullReduction',
            pageTitle: '创建满减优惠',
            discountName: '满减优惠',
            settingName: '金额',
            maxDiscountItemNum: 5
        },
        discountItemList: [n()],
        hasInputCount: 0,
        selectGoodsCount: 0,
        goodsList: []
    },
    onLoad() {
        this.setup();
        this.unsubscribeReqSetItem = i.J.listen(87, this.onReqSetItem.bind(this));
        i.J.listen(104, this.onReqDiscountGoods.bind(this));
    },
    setup() {
        var t = {
            discountType: this.$query.show_coupon || ''
        };
        if (t.discountType === s.b0.multiple) {
            Object.assign(t, {
                context: {
                    ignoreKey: 'ignoreQuantityDiscount',
                    pageTitle: '多件多折',
                    discountName: '多件多折优惠',
                    settingName: '折扣',
                    maxDiscountItemNum: 3
                },
                discountItemList: [n(t.discountType)]
            });
        }
        this.setData(t);
    },
    onUnload() {
        if (this.unsubscribeReqSetItem) {
            this.unsubscribeReqSetItem();
        }
        i.J.cancel(104);
    },
    onReqSetItem(t) {
        var { list: e = [] } = t;
        var { discountType: s } = this;
        this.setData({
            discountItemList: e.map(u(s).sourceToView),
            hasInputCount: e.length
        });
        i.J.cancelEvent(87);
    },
    onReqDiscountGoods(t) {
        var { goodsList: e = [], canModifyMultipleDiscount: i = true } = t || {};
        var {
            context: { ignoreKey: s }
        } = this;
        this.setData({
            goodsList: e,
            canModifyMultipleDiscount: i,
            selectGoodsCount: e.filter((t) => t[s]).length
        });
    },
    handleInput(e) {
        var { value: s, path: o } = (0, i.g)(e);
        this.setData(t({}, o, ('' + s).trim()));
        this.calcHasInputItemCount();
    },
    handlePriceBlur(e) {
        var { value: s, path: o } = (0, i.g)(e);
        this.setData(t({}, o, +i.N.price(s)));
        this.calcHasInputItemCount();
    },
    handleNumberBlur(e) {
        var { value: s, path: o } = (0, i.g)(e);
        this.setData(t({}, o, parseInt(s) || 0));
        this.calcHasInputItemCount();
    },
    handleDiscountBlur(e) {
        var { value: s, path: o } = (0, i.g)(e);
        this.setData(t({}, o, +i.N.price(10 * parseInt(10 * s), 100)));
        this.calcHasInputItemCount();
    },
    addItem() {
        var {
            discountItemList: t,
            context: { maxDiscountItemNum: e, discountName: i },
            discountType: s
        } = this;
        t.length >= e
            ? this.$showToast({
                  title: '最多只能添加' + e + '个' + i
              })
            : (t.push(n(s)),
              this.setData({
                  discountItemList: t
              }));
    },
    delItem(t) {
        var { index: e } = (0, i.g)(t);
        var { discountItemList: s } = this;
        s.splice(e, 1);
        this.setData({
            discountItemList: s
        });
        this.calcHasInputItemCount();
    },
    handleConfirmBack(t) {
        this.setDataBooleanChange(t);
        (0, i.dy)();
    },
    gotoSelectGoods() {
        var { goodsList: t = [], discountType: e } = this;
        if (t.length) {
            i.J.cancel(105);
            i.J.listen(105, this.onReqDiscountGoods.bind(this));
            i.J.trigger(104, {
                goodsList: t
            });
            (0, i.O)({
                url: i.L.createDiscountBindGoods,
                params: {
                    show_coupon: e
                }
            });
        }
    },
    calcHasInputItemCount() {
        var { discountItemList: t = [], discountType: e } = this;
        var i = t.reduce(
            ((t) =>
                function (e, i) {
                    if (void 0 === e) {
                        e = 0;
                    }
                    if (t === s.b0.multiple) {
                        var { goodsMinNumber: o, percent: n } = i;
                        return o && n ? e + 1 : e;
                    }
                    var { minAmount: u, discountAmount: a } = i;
                    return u && a ? e + 1 : e;
                })(e),
            0
        );
        this.setData({
            hasInputCount: i
        });
    },
    submit() {
        var { discountItemList: t = [], goodsList: e = [], discountType: n } = this;
        var a = ((t) => (t === s.b0.multiple ? o.v : o.a))(n)({
            items: t
        });
        if (a) {
            this.$showToast({
                title: a
            });
        } else {
            var c = t.map(u(n).viewToSource).sort(
                (
                    (t) => (e, i) =>
                        t === s.b0.multiple ? e.goodsMinNumber - i.goodsMinNumber : e.minAmount - i.minAmount
                )(n)
            );
            i.J.trigger(88, {
                list: c,
                goodsList: e
            });
            n !== s.b0.discount
                ? (0, i.dy)()
                : (0, i.dz)({
                      url: i.L.createDiscount,
                      params: {
                          show_coupon: n
                      }
                  });
        }
    },
    handleBack(t) {
        if (!this.canModifyMultipleDiscount) {
            return (0, i.dy)();
        }
        this.setDataBooleanChange(t);
    }
});
</script>
<style>
.be5 .aiy + .aiy {
    margin-top: 24rpx;
}
.be5 .aiy {
    background-color: #fff;
}
.d5k {
    line-height: 1;
    padding: 32rpx;
}
.d5k .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
}
.d5k .dd {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 16rpx;
}
.d5k .dd .d5l {
    color: #151516;
}
.d5m {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    line-height: 1;
    padding: 32rpx;
}
.d5m .lj {
    color: #151516;
    font-size: 32rpx;
}
.d5m .lk {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
}
.d5m .lk .d {
    margin-left: 6rpx;
}
.d5m .v4 {
    color: #9c9c9c;
    font-size: 30rpx;
}
.d5n .b4s {
    padding: 32rpx 32rpx 0;
}
.d5n .b4s .t {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.d5n .d5o {
    align-items: center;
    display: flex;
    margin-top: 24rpx;
    padding: 0 32rpx;
}
.d5n .d5o .cml,
.d5n .d5o .d5p {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 8rpx;
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    justify-content: space-between;
    padding: 24rpx;
    width: 312rpx;
}
.d5n .d5o .cml .eo,
.d5n .d5o .d5p .eo {
    color: #58595b;
}
.d5n .d5o .cml .ap0,
.d5n .d5o .d5p .ap0 {
    color: #ff6722;
    flex-grow: 1;
    margin: 0 16rpx;
}
.d5n .d5o .cml .ap0.nr,
.d5n .d5o .cml .v6,
.d5n .d5o .d5p .ap0.nr,
.d5n .d5o .d5p .v6 {
    color: #151516;
}
.d5n .d5o .cml {
    margin-left: 10rpx;
}
.d5n .d5o .d5q {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/23f9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-left: 16rpx;
    width: 36rpx;
}
.d5n .d5r {
    line-height: 1;
    padding: 32rpx;
}
.d5n .d5r .a1a {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 32rpx;
    height: 90rpx;
    justify-content: center;
}
.d5n .d5r .a1a .d5s {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8cb8.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 12rpx;
    width: 28rpx;
}
.d5n .d5r .bs- {
    color: #9c9c9c;
    font-size: 26rpx;
}
.dt1 {
    background: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
}
.dt1 .pg {
    padding: 24rpx;
}
.dt1 .pg .btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
}
.d5g .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 50rpx;
}
.d5g .dl {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 16rpx;
}
</style>
