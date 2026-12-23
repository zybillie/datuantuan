<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" title="设置阶梯价"></el>
            <v class="b9e">
                <v class="bt-">阶梯价说明：</v>
                <v class="bua">
                    <v>当商品跟团数量≥设置跟团数量时，所有跟团用户将自动获得对应阶梯价（与支付金额的差价原路退回）；</v>
                    <v>
                        阶梯价将在活动
                        <text>截团后自动退款</text>
                        ，请确保账户余额充足。
                    </v>
                </v>
            </v>
            <v class="a61" v-if="goodsInfo && goodsInfo.unique">
                <v class="t">已选商品</v>
                <m2 onlyDisplay :goodsInfo="goodsInfo"></m2>
            </v>
            <v class="deo">
                <v class="det">
                    <v class="edk">设置阶梯价</v>
                    <v class="edl">
                        <v @tap.native="handleAllClear" :class="'btn ' + (stepList.length === 1 && !stepList[0].priceYuan && !stepList[0].buyNum ? 'b' : '')">清空</v>
                        <v @tap.native="handleUseTemplate" class="btn">推荐模版</v>
                    </v>
                </v>
                <v class="cr-" v-for="(item, index) in stepList" :key="index">
                    <v class="edi">
                        <v class="dh3">阶梯价{{ index + 1 }}</v>
                        <v
                            @tap.native="handleStepDelete($event, { stepIdx: index })"
                            :class="'dph ' + (!item.priceYuan && !item.buyNum && stepList.length === 1 ? 'b' : '')"
                            :data-step-idx="index"
                        >
                            删除
                        </v>
                    </v>

                    <v class="edj">
                        <v class="bq3">
                            <v class="lj">
                                金额
                                <text>(¥)</text>
                            </v>
                            <v class="ckq">
                                <input
                                    @blur="handlePriceBlur"
                                    @input="handlePriceChange"
                                    class="y4 ep"
                                    :data-step-idx="index"
                                    placeholder="请输入阶梯价金额（需小于团购价）"
                                    placeholderClass="aam"
                                    type="digit"
                                    :value="item.priceYuan"
                                />
                            </v>
                        </v>
                        <v class="bq3">
                            <v class="lj">跟团数量</v>
                            <v class="ckq">
                                <input
                                    @blur="handleBuyNumBlur"
                                    @input="handleBuyNumChange"
                                    class="y4"
                                    :data-step-idx="index"
                                    placeholder="请输入对应的跟团数量"
                                    placeholderClass="aam"
                                    type="number"
                                    :value="item.buyNum"
                                />
                            </v>
                        </v>
                    </v>
                </v>
                <v @tap.native="handleAddStep" class="a1a" v-if="stepList.length < MAX_STEP_NUM">
                    <v class="ax3"></v>
                    继续添加
                </v>
            </v>
            <v class="edm">
                如要设置多个阶梯价，请按阶梯价
                <text>从高到低</text>
                添加
            </v>
            <v class="edg">
                <t></t>
            </v>
            <v class="fe">
                <v @tap.native="handleConfirm" :class="'zw ' + (!isSettedBefore && !hasEdit ? 'b' : '')">确定</v>
                <t></t>
            </v>
            <m3
                @cancel="handleBackConfirm"
                @close=""
                @confirm="handleBackCancel"
                cancelText="确认退出"
                confirmText="返回保存"
                title="您还未保存编辑，退出后本次修改不会保存"
                v-if="showBackConfirmDialog"
            ></m3>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../$/a5');
var n = require('../../c');
var r = {
    priceYuan: null,
    buyNum: null
};
var s = (e) => {
    try {
        var t = parseFloat(e, 10).toString();
        var a = (t.split('.')[1] || '').length;
        return parseInt(Number(t.replace('.', '')) / Math.pow(10, a - 2), 10);
    } catch (e) {
        console.log('CatchClause', e);
        console.log('CatchClause', e);
        (0, i.aJ)({
            e: e,
            msg: 'yuanToCent err'
        });
    }
    return 0;
};
var u = (e) => {
    var t = String(e || '');
    var i = t.indexOf('.');
    var a = '';
    if (i >= 0) {
        a = t.slice(i + 1);
    }
    return t ? (/^(0|[1-9]\d*)($|\.\d+$)/.test(t) ? (a.length > 2 ? '金额小数点后最多输入两位' : s(e) <= 0 ? '金额需要大于0' : void 0) : '金额格式不正确') : '金额必填';
};
var o = (e) => {
    var t = new i.bN();
    t.add('onlyNumber', e, '跟团数量需为整数');
    return t.validate() || ((parseInt(e) || 0) < 2 ? '跟团数量需≥2' : void 0);
};
var c = (e, t, i) => {
    var { skuList: a } = i || {};
    var { priceInYuan: n } = a[0];
    return t ? (e.price >= t.price ? '阶梯价需要逐渐递减' : e.buyNum <= t.buyNum ? '阶梯数量要逐渐递增' : void 0) : e.price >= s(n) ? '阶梯价格需小于商品价格' + n + '元' : void 0;
};
(0, a.p)({
    pageProperties: n.dV,
    data: {
        goodsInfo: {},
        stepList: [],
        MAX_STEP_NUM: 30,
        isSettedBefore: false,
        hasEdit: false,
        showBackConfirmDialog: false,
        defaultStepList: []
    },
    cancelStepPriceGoodsInfoListener: null,
    onLoad() {
        if (this.cancelStepPriceGoodsInfoListener) {
            this.cancelStepPriceGoodsInfoListener();
        }
        this.cancelStepPriceGoodsInfoListener = i.J.listenOnce(203, (e) => {
            var { goodsInfo: i = {} } = e;
            var { goodsStepPrice: a } = i;
            this.setData({
                goodsInfo: i,
                stepList: a
                    ? a.goodsStepPriceItemList.map((e) => ({
                          priceYuan: parseFloat(((e.price || 0) / 100).toFixed(2) || 0),
                          buyNum: e.buyNum || 0
                      }))
                    : [t({}, r)],
                isSettedBefore: !!a,
                hasEdit: false
            });
        });
    },
    onUnload() {
        if (this.cancelStepPriceGoodsInfoListener) {
            this.cancelStepPriceGoodsInfoListener();
        }
    },
    getGoodsStepPriceConfig: (0, i._)(function () {
        var { goodsInfo: e = {} } = this;
        var { skuList: t = [] } = e;
        return (0, i.f)(
            (0, n.dW)({
                data: {
                    skuPriceList: this.getSkuPriceList(t)
                }
            }).catch(i.e),
            function (e) {
                if (e && e.success) {
                    var { minRecommendPriceLimit: t, recommendConfigList: i = [] } = e.result || {};
                    return {
                        minRecommendPriceLimit: t,
                        recommendConfigList: i
                    };
                }
            }
        );
    }),
    getSkuPriceList: (e) => (e || []).map((e) => (0, n.z)(e.priceInYuan || 0)),
    handleUseTemplate: (0, i._)(function () {
        var e = false;
        var that = this;
        that.$click({
            page_el_sn: 4737101
        });
        return (0, i.d)(
            function () {
                if (!that.isStepListEmpty()) {
                    return (function () {
                        if (!that.isEqualDefaultStepList()) {
                            return (0, i.f)(
                                (0, i.eQ)({
                                    title: '确认使用推荐模板吗？',
                                    content: '使用后已填写的内容将被覆盖且无法恢复',
                                    cancelText: '再想想',
                                    confirmText: '确认'
                                }),
                                function (t) {
                                    if (t.cancel) {
                                        e = true;
                                    }
                                }
                            );
                        }
                        (0, i.h)({
                            title: '已使用推荐模版'
                        });
                        e = true;
                    })();
                }
            },
            function (a) {
                return e
                    ? a
                    : (0, i.f)(that.getGoodsStepPriceConfig(), function (e) {
                          if (e) {
                              var { minRecommendPriceLimit: a, recommendConfigList: n = [] } = e || {};
                              if (n && n.length && n[0]) {
                                  var { stepPriceItemList: r = [] } = n[0] || {};
                                  if (r && r.length) {
                                      var s = (r || []).map((e) => ({
                                          priceYuan: i.N.price(e.price, 100),
                                          buyNum: (e.buyNum || '').toString()
                                      }));
                                      that.setData({
                                          hasEdit: true,
                                          stepList: s,
                                          defaultStepList: (0, i.dB)(s)
                                      });
                                  }
                              } else {
                                  var u = i.N.price(a, 100);
                                  (0, i.h)({
                                      title: '推荐模板需在团购价格≧¥' + u + '时使用'
                                  });
                              }
                          }
                      });
            }
        );
    }),
    isStepListEmpty() {
        var { stepList: e = [] } = this;
        return !e || !e.length || e.every((e) => !e.priceYuan && !e.buyNum);
    },
    isEqualDefaultStepList() {
        var { stepList: e = [], defaultStepList: t = [] } = this;
        return e.length === t.length && e.every((e, i) => e.priceYuan === t[i].priceYuan && e.buyNum === t[i].buyNum);
    },
    handleAllClear() {
        var { stepList: e } = this;
        if (1 !== e.length || e[0].priceYuan || e[0].buyNum) {
            this.setData({
                hasEdit: true,
                stepList: [t({}, r)]
            });
        }
    },
    handleAddStep() {
        this.setData({
            hasEdit: true,
            stepList: this.stepList.concat([t({}, r)])
        });
    },
    handleStepDelete(e) {
        var { stepIdx: a } = (0, i.g)(e);
        var { stepList: n } = this;
        if (1 !== n.length || n[0].priceYuan || n[0].buyNum) {
            1 !== n.length
                ? (n.splice(a, 1),
                  this.setData({
                      hasEdit: true,
                      stepList: n
                  }))
                : this.setData({
                      hasEdit: true,
                      stepList: [t({}, r)]
                  });
        }
    },
    handlePriceChange: (0, i.bV)(function (t) {
        var { value: a, stepIdx: n } = (0, i.g)(t);
        this.setData(
            e(
                {
                    hasEdit: true
                },
                'stepList[' + n + '].priceYuan',
                a
            )
        );
    }),
    handlePriceBlur(e) {
        var { value: t } = (0, i.g)(e);
        var a = u(t);
        if (a) {
            (0, i.h)({
                title: a
            });
        }
    },
    handleBuyNumChange: (0, i.bV)(function (t) {
        var { value: a, stepIdx: n } = (0, i.g)(t);
        this.setData(
            e(
                {
                    hasEdit: true
                },
                'stepList[' + n + '].buyNum',
                a
            )
        );
    }),
    handleBuyNumBlur(e) {
        var { value: t } = (0, i.g)(e);
        var a = o(t);
        if (a) {
            (0, i.h)({
                title: a
            });
        }
    },
    handleConfirm: (0, i.bV)(
        (0, i._)(function () {
            var e = false;
            var { isSettedBefore: a, hasEdit: n, stepList: r, goodsInfo: d } = this;
            if (a || n) {
                var { goodsStepPrice: l } = d;
                var p = [];
                return (0, i.d)(
                    function () {
                        if (1 === r.length && !r[0].priceYuan && !r[0].buyNum) {
                            return (0, i.D)(function () {
                                if (l && l.goodsStepPriceItemList.length > 0) {
                                    (0, i.h)({
                                        title: '阶梯价已清空'
                                    });
                                    return (0, i.a8)((0, i.cP)(1000));
                                }
                            });
                        }
                        for (var t = 0; t < r.length; t++) {
                            var { priceYuan: a, buyNum: n } = r[t];
                            var h = t > 0 ? p[t - 1] : null;
                            var f = {
                                price: s(a),
                                buyNum: parseInt(n) || 0
                            };
                            var m = u(a) || o(n) || c(f, h, d);
                            if (m) {
                                (0, i.h)({
                                    title: '阶梯价' + (t + 1) + '的' + m
                                });
                                return void (e = true);
                            }
                            p.push(f);
                        }
                    },
                    function (a) {
                        if (e) {
                            return a;
                        }
                        i.J.cancelEvent(207);
                        i.J.trigger(207, {
                            goodsInfo: t(
                                t({}, d),
                                {},
                                {
                                    goodsStepPrice:
                                        p.length > 0
                                            ? {
                                                  goodsStepPriceItemList: p
                                              }
                                            : null
                                }
                            )
                        });
                        (0, i.dy)();
                    }
                );
            }
            (0, i.h)({
                title: '请设置阶梯价'
            });
        })
    ),
    handleBack() {
        var { hasEdit: e } = this;
        e
            ? this.setData({
                  showBackConfirmDialog: true
              })
            : (0, i.dy)();
    },
    handleBackConfirm() {
        (0, i.dy)();
    },
    handleBackCancel() {
        this.setData({
            showBackConfirmDialog: false
        });
    }
});
</script>
<style>
.b9e {
    background-color: #fff9e4;
    padding: 32rpx 32rpx 26rpx;
}
.b9e .bt- {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    margin-bottom: 12rpx;
}
.b9e .bua {
    color: #58595b;
    font-size: 26rpx;
    line-height: 36rpx;
}
.b9e .bua text {
    color: #ff6722;
}
.a61 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
    width: 100%;
}
.a61 .t {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
    margin-bottom: 24rpx;
}
.deo {
    background-color: #fff;
    padding: 32rpx;
    width: 100%;
}
.deo .cr- {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-bottom: 24rpx;
    overflow: hidden;
    width: 100%;
}
.deo .cr-:last-of-type {
    margin-bottom: 0;
}
.deo .cr- .edi {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 100rpx;
    justify-content: space-between;
    padding: 0 24rpx;
    width: 100%;
}
.deo .cr- .edi .dh3 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
}
.deo .cr- .edi .dph {
    align-items: center;
    background-color: hsla(0, 0%, 100%, 0.5);
    border: 1px solid hsla(0, 0%, 61%, 0.5);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 44rpx;
    justify-content: center;
    width: 82rpx;
}
.deo .cr- .edi .dph.b {
    opacity: 0.3;
}
.deo .cr- .edj {
    padding-left: 24rpx;
}
.deo .cr- .edj .bq3 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 94rpx;
    width: 100%;
}
.deo .cr- .edj .bq3:last-child {
    border-bottom: none;
}
.deo .cr- .edj .bq3 .lj {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    width: 152rpx;
}
.deo .cr- .edj .bq3 .lj text {
    font-size: 24rpx;
}
.deo .cr- .edj .bq3 .ckq {
    flex-grow: 1;
    height: 100%;
}
.deo .cr- .edj .bq3 .ckq .y4 {
    color: #58595b;
    display: block;
    font-size: 30rpx;
    height: 100%;
    width: 100%;
}
.deo .cr- .edj .bq3 .ckq .y4.ep {
    color: #ff6722;
}
.deo .cr- .edj .bq3 .ckq .aam {
    color: #9c9c9c;
    font-size: 30rpx;
}
.deo .a1a {
    align-items: center;
    background: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 32rpx;
    height: 92rpx;
    justify-content: center;
    margin-top: 24rpx;
    width: 100%;
}
.deo .a1a .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f82d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 12rpx;
    width: 28rpx;
}
.det {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding-bottom: 24rpx;
}
.edk {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.edl {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.edl .btn {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    line-height: 1;
    min-width: 136rpx;
    padding: 12rpx;
    text-align: center;
}
.edl .btn:not(:first-child) {
    margin-left: 24rpx;
}
.edl .btn.b {
    opacity: 0.3;
}
.edm {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    padding: 32rpx 32rpx 48rpx;
}
.edm text {
    color: #151516;
}
.edg {
    padding: 24rpx 0 114rpx;
}
.edg,
.fe {
    width: 100%;
}
.fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 10;
}
.fe .zw {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    line-height: 90rpx;
    text-align: center;
}
.fe .zw.b {
    opacity: 0.3;
}
</style>
