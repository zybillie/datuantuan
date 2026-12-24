<template>
    <view>
        <r style="display: contents">
            <el usePlace title="积分商城设置"></el>
            <v class="fns" v-if="isNew">
                <qp :currentStep="currentStep" v-if="currentStep > 0"></qp>
                <qo
                    @ruleChange="handleRuleChange"
                    @showMaterial="toggleMaterial"
                    :canSetCommentsPoint="canSetCommentsPoint"
                    :commentsPoint="commentsPoint"
                    :pointPerYuan="pointPerYuan"
                    :prizeLimitPerDay="prizeLimitPerDay"
                    :shareAfterOrderPoint="shareAfterOrderPoint"
                    :signInPoint="signInPoint"
                    :subscribePoint="subscribePoint"
                    v-if="currentStep === 1"
                ></qo>
                <qn
                    @add="handlePrizeAdd"
                    @delete="handlePrizeDelete"
                    @edit="handlePrizeEdit"
                    @expressSet="handleExpressSet"
                    @setTop="handlePrizeSetTop"
                    :prizeList="prizeList"
                    :selectedExpressValue="selectedExpressValue"
                    v-else-if="currentStep === 2"
                ></qn>
                <v class="setting-preview" v-else-if="currentStep === 3">
                    <qq
                        :canSetCommentsPoint="canSetCommentsPoint"
                        :commentsPoint="commentsPoint"
                        :hasChatPointProgram="hasChatPointProgram"
                        :pointPerYuan="pointPerYuan"
                        :prizeLimitPerDay="prizeLimitPerDay"
                        :shareAfterOrderPoint="shareAfterOrderPoint"
                        :shareConditionType="shareConditionType"
                        :signInPoint="signInPoint"
                        :subscribePoint="subscribePoint"
                    ></qq>
                    <qr :prizeList="prizeList"></qr>
                </v>
                <v v-if="currentStep > 0">
                    <v class="a4-">
                        <v class="fnv"></v>
                    </v>
                    <v class="fe">
                        <v class="as5">
                            <v @tap.native="handleGoPrev" class="fnw" v-if="currentStep > 1">上一步</v>
                            <v @tap.native="parseEventDynamicCode($event, currentStep === 3 ? 'handleOpen' : 'handleGoNext')" class="fnx">
                                {{ currentStep === 3 ? '确认' : '下一步' }}
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="fns" v-else>
                <v class="ffd" v-if="isOn">
                    <v class="fnt">积分商城开启中</v>
                    <v @tap.native="handleStop" class="fnu">关闭</v>
                </v>
                <qs
                    @ruleModify="handleRuleModify"
                    :canSetCommentsPoint="canSetCommentsPoint"
                    :commentsPoint="commentsPoint"
                    :hasChatPointProgram="hasChatPointProgram"
                    :pointPerYuan="pointPerYuan"
                    :prizeLimitPerDay="prizeLimitPerDay"
                    :shareAfterOrderPoint="shareAfterOrderPoint"
                    :shareConditionType="shareConditionType"
                    :signInPoint="signInPoint"
                    :subscribePoint="subscribePoint"
                ></qs>
                <v id="setting-prize-container">
                    <qn
                        @add="handlePrizeAdd"
                        @delete="handlePrizeDelete"
                        @edit="handlePrizeEdit"
                        @expressSet="handleExpressSet"
                        @setTop="handlePrizeSetTop"
                        :prizeList="prizeList"
                        :selectedExpressValue="selectedExpressValue"
                    ></qn>
                </v>
                <block v-if="!isOn">
                    <v class="a4-">
                        <v class="fnv"></v>
                    </v>
                    <v class="fe">
                        <v class="as5">
                            <v @tap.native="handleBottomCancel" class="fnw">取消</v>
                            <v @tap.native="handleRestart" class="fnx">确认重启</v>
                        </v>
                    </v>
                </block>
            </v>
            <qu @cancel="closeNewCouponDialog" @confirm="handleCouponEditDialogConfirm" :prize="newCouponDialogConfig.prize" v-if="newCouponDialogConfig.visible"></qu>
            <qt
                @cancel="closeRuleModifyDialog"
                @confirm="handleRuleModifyDialogConfirm"
                @showMaterial="toggleMaterial"
                :originValue="ruleModifyDialogConfig.originValue"
                :shareConditionType="shareConditionType"
                :targetKey="ruleModifyDialogConfig.targetKey"
                v-if="ruleModifyDialogConfig.visible"
            ></qt>
            <qv
                @cancel="closeConfirmDialog"
                @confirm="parseEventDynamicCode($event, confirmDialogConfig.handleConfirm)"
                :config="confirmDialogConfig.config"
                v-if="confirmDialogConfig.visible"
            ></qv>
            <ca @cancel="handleUpdatePrize" @confirm="aQ" v-if="showCouponControlModal"></ca>
            <c @close="toggleMaterial" :showClose="false" v-if="pointTipsDialog.visible">
                <v class="fny">
                    <a :src="pointTipsDialog.poster" vClass="ih"></a>
                    <v @tap.native.stop.prevent="downloadPoster" class="btn">保存图片至相册</v>
                </v>
            </c>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var n = require('../../$/a5');
var r = require('../../c');
var o = require('../../$/fs');
var a = require('../../$/fw');
var s = require('../../$/aw');
var c = require('../../$/g');
var l = (e) => {
    var { pointGoodsInfoWithSkuVo: n, couponAmount: r = 0 } = e || {};
    var { picUrlList: o, skuList: a } = n || {};
    var { price: s = 0 } = (a && a[0]) || {};
    return t(
        t({}, e),
        {},
        {
            formatCouponAmount: i.N.price(r, 100),
            goodsInfo: t(
                t({}, n),
                {},
                {
                    priceInYuan: i.N.price(s, 100),
                    restPriceYuan: i.N.price(s - r, 100),
                    goodsImg: o && o.length > 0 ? o[0] : i.ar[0]
                }
            )
        }
    );
};
var u = (e) => {
    var n = [
        {
            prizeType: r.b0.CASH,
            prizeList: []
        },
        {
            prizeType: r.b0.DISCOUNT,
            prizeList: []
        },
        {
            prizeType: r.b0.GOODS,
            prizeList: []
        }
    ];
    (e || []).forEach((e) => {
        e.prizeType === r.b0.CASH
            ? (n[0].prizeList = e.prizeList.map((e) =>
                  t(
                      t({}, e),
                      {},
                      {
                          formatCouponAmount: i.N.price(e.couponAmount, 100),
                          formatCouponThreshold: i.N.price(e.couponThreshold, 100)
                      }
                  )
              ))
            : e.prizeType === r.b0.DISCOUNT
            ? (n[1].prizeList = e.prizeList.map((e) =>
                  t(
                      t({}, e),
                      {},
                      {
                          formatCouponAmount: i.N.price(e.couponAmount, 100),
                          formatCouponThreshold: i.N.price(e.couponThreshold, 100)
                      }
                  )
              ))
            : e.prizeType === r.b0.GOODS && (n[2].prizeList = e.prizeList.map((e) => l(e)));
    });
    return n;
};
var p = 'RESTART';
var f = 'PRIZE_DELETE';
var h = 'RULE_MODIFY';
var d = 'PRIZE_MODIFY';
var g = e(
    e(
        e(
            e(
                e(
                    e({}, p, {
                        config: {
                            title: '确认重启积分商城吗？',
                            content: '点击确认后，积分商城将立即生效，请检查所有配置',
                            contentStyle: 'text-align: left;',
                            confirmText: '确认',
                            cancelText: '再想想'
                        },
                        handleConfirm: 'onRestartConfirm'
                    }),
                    'STOP',
                    {
                        config: {
                            title: '确认关闭积分商城吗？',
                            content: '关闭期间团员不会累积记分、无法兑换奖品，但团员原有的积分不会消失',
                            confirmText: '确认',
                            cancelText: '再想想'
                        },
                        handleConfirm: 'onStopConfirm'
                    }
                ),
                'OPEN',
                {
                    config: {
                        title: '确认开启积分商城吗？',
                        content: '点击确认后，积分商城将立即生效，请检查所有配置',
                        contentStyle: 'text-align: left;',
                        confirmText: '确认',
                        cancelText: '再想想'
                    },
                    handleConfirm: 'onOpenConfirm'
                }
            ),
            f,
            {
                config: {
                    title: '确定要删除该奖品吗？',
                    content: '删除后不可撤销，需重新创建',
                    confirmText: '确认',
                    cancelText: '再想想'
                },
                handleConfirm: 'onPrizeDeleteConfirm'
            }
        ),
        h,
        {
            config: {
                title: '',
                content: '点击确认后，新配置将会立即生效',
                confirmText: '确认',
                cancelText: '再想想'
            },
            handleConfirm: 'handleRuleModifyConfirm'
        }
    ),
    d,
    {
        config: {
            title: '',
            content: '点击确认后，新配置将会立即生效',
            confirmText: '确认',
            cancelText: '再想想'
        },
        handleConfirm: 'handleCouponEditConfirm'
    }
);
(0, n.p)({
    mixins: [
        {
            data: {
                confirmDialogConfig: {
                    visible: false,
                    config: {},
                    handleConfirm: '',
                    extraParams: {}
                }
            },
            openConfirmDialog(e, i, n) {
                if (void 0 === i) {
                    i = {};
                }
                if (void 0 === n) {
                    n = {};
                }
                var r = g[e];
                if (r) {
                    this.setData({
                        confirmDialogConfig: t(
                            t(
                                {
                                    visible: true
                                },
                                r
                            ),
                            {},
                            {
                                config: t(t({}, r.config), n),
                                extraParams: t({}, i)
                            }
                        )
                    });
                }
            },
            closeConfirmDialog() {
                this.setData({
                    confirmDialogConfig: {
                        visible: false,
                        config: {},
                        handleConfirm: '',
                        extraParams: {}
                    }
                });
            },
            getConfirmDialogExtraParams() {
                return this.confirmDialogConfig.extraParams;
            }
        },
        c.a,
        i.gZ
    ],
    pageProperties: r.b6,
    data: {
        isNew: true,
        isOn: false,
        currentStep: 0,
        prizeList: [
            {
                prizeType: r.b0.CASH,
                prizeList: []
            },
            {
                prizeType: r.b0.DISCOUNT,
                prizeList: []
            },
            {
                prizeType: r.b0.GOODS,
                prizeList: []
            }
        ],
        pointPerYuan: '',
        subscribePoint: '',
        canSetCommentsPoint: false,
        commentsPoint: '',
        shareAfterOrderPoint: '',
        shareConditionType: 0,
        signInPoint: '',
        prizeLimitPerDay: '',
        expressList: [],
        selectedExpressValue: '未设置',
        hasChatPointProgram: false,
        newCouponDialogConfig: {
            visible: false,
            prize: {}
        },
        ruleModifyDialogConfig: {
            visible: false,
            targetKey: '',
            originValue: ''
        },
        freqShowStore: {
            couponControlModal: false
        },
        pointTipsDialog: {
            visible: false,
            poster: ''
        }
    },
    onLoad: (0, i._)(function () {
        var that = this;
        return (0, i.f)(that.initData(true), function () {
            that.handleScrollToCouponArea();
        });
    }),
    onUnload() {
        i.J.cancelEvent(211);
        if (this.cancelPointGoodsUpdate) {
            this.cancelPointGoodsUpdate();
        }
    },
    initData: (0, i._)(function (e) {
        var that = this;
        if (e) {
            (0, i.i)({
                title: '加载中'
            });
        }
        return (0, i.f)(
            that.$baseRequest(t({}, r.b8)).catch((e) => {
                (0, i.h5)(e);
            }),
            function (o) {
                var { result: s } = o || {};
                if (e) {
                    (0, i.j)(!s);
                }
                if (s) {
                    var c = (0, i.k)(s, 'pointGenerateRule.orderRule.pointPerYuan') || 0;
                    var l = (0, i.k)(s, 'pointGenerateRule.subscribeRule.subscribePoint') || 0;
                    var p = (0, i.k)(s, 'canSetCommentsPoint') || false;
                    var f = (0, i.k)(s, 'pointGenerateRule.commentsRule.commentsPoint') || 0;
                    var h = (0, i.k)(s, 'pointGenerateRule.shareAfterOrderRule') || {};
                    var d = (0, i.k)(s, 'pointGenerateRule.signInRule.signInPoint') || 0;
                    var g = (0, i.k)(s, 'prizeExchangeRule.prizeLimitPerDay') || 0;
                    var m = (0, i.k)(s, 'hasChatPointProgram') || void 0;
                    var { shareConditionType: P, shareAfterOrderPoint: C = 0 } = h;
                    var b = {
                        pointMallStatus: s.pointMallStatus,
                        prizeList: u(s.prizeList),
                        pointPerYuan: c,
                        subscribePoint: l,
                        prizeLimitPerDay: g,
                        canSetCommentsPoint: p,
                        commentsPoint: f,
                        signInPoint: d,
                        shareAfterOrderPoint: C,
                        shareConditionType: P,
                        hasChatPointProgram: m
                    };
                    b.isNew = s.pointMallStatus === r.b7.PREVIEW;
                    b.isOn = s.pointMallStatus === r.b7.OPEN;
                    return (0, i.d)(
                        function () {
                            if (b.isNew) {
                                b.currentStep = 1;
                                if (c && l && g && (!p || f >= 0) && C >= 0 && d) {
                                    b.currentStep = 2;
                                }
                                return (0, i.D)(function () {
                                    if (1 === b.currentStep) {
                                        return (0, i.f)(that.getDefaultPointConfig(), function (e) {
                                            e = e || {};
                                            Object.assign(b, e);
                                        });
                                    }
                                });
                            }
                        },
                        function () {
                            b.expressList = (s.expressList || []).map((e) =>
                                t(
                                    t({}, e),
                                    {},
                                    {
                                        isNew: false
                                    }
                                )
                            );
                            b.selectedExpressValue = (0, a.g)(s.expressList || []);
                            that.setData(t({}, b));
                            if (e) {
                                that.stepImpr(b.currentStep);
                            }
                        }
                    );
                }
            }
        );
    }),
    getDefaultPointConfig: (0, i._)(function () {
        return (0, i.f)((0, r.b9)().catch(i.e), function (e) {
            if (e && e.success) {
                var {
                    defaultPointPerYuan: t,
                    defaultSubscribePoint: i,
                    defaultPrizeLimitPerDay: n,
                    defaultCommentsPoint: r,
                    defaultShareAfterOrderPoint: o,
                    defaultSignInPoint: a
                } = e.result || {};
                return {
                    pointPerYuan: t,
                    subscribePoint: i,
                    prizeLimitPerDay: n,
                    commentsPoint: r,
                    shareAfterOrderPoint: o,
                    signInPoint: a
                };
            }
        });
    }),
    handleStop() {
        this.openConfirmDialog('STOP');
    },
    onStopConfirm: (0, i._)(function () {
        var that = this;
        (0, i.i)({
            title: '停用中',
            mask: true
        });
        that.$click({
            page_el_sn: 4070643
        });
        return (0, i.f)(
            that.$baseRequest(t({}, r.ba)).catch(() => {}),
            function (t) {
                (0, i.j)(!(t && t.success));
                if (t && t.success) {
                    (0, i.dy)();
                    that.closeConfirmDialog();
                }
            }
        );
    }),
    handleRuleChange(t) {
        var { targetKey: n, value: r } = (0, i.g)(t);
        this.setData(e({}, n, r ? parseInt(r, 10) : ''));
    },
    handlePrizeAdd(e) {
        var { prizeType: t } = (0, i.g)(e);
        var { expressList: n } = this;
        if (!this.checkValidPrizeTotal()) {
            return t === r.b0.GOODS
                ? 0 === ((0, s.f)(n) || []).length
                    ? void this.$showToast({
                          title: '请先设置物流方式'
                      })
                    : (i.J.cancelEvent(211),
                      this.cancelPointGoodsUpdate && this.cancelPointGoodsUpdate(),
                      (this.cancelPointGoodsUpdate = i.J.listenOnce(211, (e) => {
                          var { prizeInfo: t } = e;
                          if (t && 3 === this.prizeList.length) {
                              this.setData({
                                  'prizeList[2].prizeList': this.prizeList[2].prizeList.concat(l(t))
                              });
                          }
                      })),
                      void (0, i.O)({
                          url: i.L.pointGoodsEdit,
                          params: {
                              is_charge_by_weight: (0, o.g)(n) ? '1' : '0'
                          }
                      }))
                : void this.setData({
                      newCouponDialogConfig: {
                          visible: true,
                          prize: {
                              prizeType: t
                          }
                      }
                  });
        }
    },
    handlePrizeEdit(e) {
        var { prize: t } = (0, i.g)(e);
        var { prizeType: n, prizeNo: a } = t || {};
        var { expressList: s } = this;
        if (n === r.b0.GOODS) {
            i.J.cancelEvent(211);
            if (this.cancelPointGoodsUpdate) {
                this.cancelPointGoodsUpdate();
            }
            this.cancelPointGoodsUpdate = i.J.listenOnce(211, () => {
                this.initData();
            });
            return void (0, i.O)({
                url: i.L.pointGoodsEdit,
                params: {
                    prize_no: a,
                    is_charge_by_weight: (0, o.g)(s) ? '1' : '0'
                }
            });
        }
        this.setData({
            newCouponDialogConfig: {
                visible: true,
                prize: t
            }
        });
    },
    handlePrizeDelete(e) {
        var { prize: t } = (0, i.g)(e);
        !this.isNew && this.getCurrentPrizeCount() <= 1
            ? this.$showToast({
                  title: '至少设置一个奖品'
              })
            : this.openConfirmDialog(f, {
                  prize: t
              });
    },
    onPrizeDeleteConfirm: (0, i._)(function () {
        var that = this;
        var { prize: n } = that.getConfirmDialogExtraParams();
        if (n) {
            (0, i.i)({
                title: '删除中',
                mask: true
            });
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, r.bb),
                            {},
                            {
                                data: {
                                    prizeNo: n.prizeNo
                                }
                            }
                        )
                    )
                    .catch(() => {}),
                function (t) {
                    (0, i.j)(!(t && t.success));
                    if (t && t.success) {
                        that.initData();
                    }
                    that.closeConfirmDialog();
                }
            );
        }
    }),
    handleRuleModify(e) {
        var { targetKey: t } = (0, i.g)(e);
        if (t) {
            this.setData({
                ruleModifyDialogConfig: {
                    visible: true,
                    targetKey: t,
                    originValue: this[t]
                }
            });
        }
    },
    handleRuleModifyDialogConfirm(e) {
        var { targetKey: t, value: n, shareType: r } = (0, i.g)(e);
        this.openConfirmDialog(
            h,
            {
                targetKey: t,
                value: n,
                shareType: r
            },
            {
                title:
                    '确认修改团员积分' +
                    (['pointPerYuan', 'subscribePoint', 'commentsPoint', 'shareAfterOrderPoint', 'signInPoint'].indexOf(t) > -1 ? '获得方式' : '使用限制') +
                    '吗？'
            }
        );
    },
    handleRuleModifyConfirm: (0, i._)(function () {
        var that = this;
        var { targetKey: t, value: n, shareType: r } = that.getConfirmDialogExtraParams();
        that.closeConfirmDialog();
        return (0, i.f)(that._ruleModify(t, n, r), function (t) {
            if (t) {
                that.closeRuleModifyDialog();
            }
        });
    }),
    closeRuleModifyDialog() {
        this.setData({
            ruleModifyDialogConfig: {
                visible: false,
                targetKey: '',
                originValue: ''
            }
        });
    },
    handleUpdatePrize: (0, i._)(function () {
        var e = false;
        var that = this;
        var n = that.currentPrize;
        return (0, i.d)(
            function () {
                if (that.isNew) {
                    return (0, i.f)(that._updatePrize(n), function () {
                        e = true;
                    });
                }
            },
            function (i) {
                if (e) {
                    return i;
                }
                that.openConfirmDialog(
                    d,
                    {
                        prize: n
                    },
                    {
                        title: '确认' + (n.prizeNo ? '修改' : '新增') + r.b1[n.prizeType] + '配置吗？'
                    }
                );
            }
        );
    }),
    handleCouponEditDialogConfirm: (0, i._)(function (e) {
        var that = this;
        if (!that.isCouponSetting) {
            that.isCouponSetting = true;
            var { prize: n } = (0, i.g)(e);
            that.currentPrize = n;
            var { prizeNo: o, prizeType: a, couponThreshold: s, couponAmount: c } = n;
            var l = !o && a === r.b0.DISCOUNT;
            return (0, i.f)(
                l && that.aP(s, c),
                function (e) {
                    if (!l || e) {
                        return (0, i.f)(that.handleUpdatePrize(), function () {
                            that.isCouponSetting = false;
                        });
                    }
                    that.isCouponSetting = false;
                },
                !l
            );
        }
    }),
    handleCouponEditConfirm() {
        var { prize: e } = this.getConfirmDialogExtraParams();
        this._updatePrize(e);
        this.closeConfirmDialog();
    },
    _updatePrize: (0, i._)(function (e) {
        var that = this;
        return (function () {
            if (e.prizeNo) {
                var o = (0, r.b3)(e) || (0, r.b5)(e);
                return o
                    ? void that.$showToast({
                          title: o
                      })
                    : ((e.quantityDelta = e.prizeQuantity - e.prevPrizeQuantity),
                      (0, i.G)(
                          (0, i.o)(function () {
                              return (0, i.f)(
                                  that.$baseRequest(
                                      t(
                                          t({}, r.bc),
                                          {},
                                          {
                                              data: t({}, e)
                                          }
                                      )
                                  ),
                                  function (e) {
                                      if (e.success) {
                                          that.closeNewCouponDialog();
                                          that.initData();
                                      }
                                  }
                              );
                          }, i.q)
                      ));
            }
            return (0, r.bd)(e)
                ? void that.$showToast({
                      title: 'checkValidResult'
                  })
                : (0, i.G)(
                      (0, i.o)(function () {
                          return (0, i.f)(
                              that.$baseRequest(
                                  t(
                                      t({}, r.be),
                                      {},
                                      {
                                          data: t({}, e)
                                      }
                                  )
                              ),
                              function (e) {
                                  if (e.success) {
                                      that.closeNewCouponDialog();
                                      that.initData();
                                  }
                              }
                          );
                      }, i.q)
                  );
        })();
    }),
    handleBottomCancel() {
        (0, i.dy)();
    },
    handleRestart() {
        this.checkRuleValid() || this.openConfirmDialog(p);
    },
    onRestartConfirm() {
        this.$click({
            page_el_sn: 4070608
        });
        if (this._setSubmit(true)) {
            this.closeConfirmDialog();
        }
    },
    handleGoPrev() {
        var { currentStep: e } = this;
        2 === e
            ? this.$click({
                  page_el_sn: 4122716
              })
            : 3 === e &&
              this.$click({
                  page_el_sn: 4122718
              });
        if (e > 1) {
            this.setData(
                {
                    currentStep: e - 1
                },
                () => {
                    this.stepImpr(e - 1);
                }
            );
        }
    },
    handleGoNext() {
        var { currentStep: e } = this;
        1 === e
            ? this.$click({
                  page_el_sn: 4122715
              })
            : 2 === e &&
              this.$click({
                  page_el_sn: 4122717
              });
        if (1 === e) this.setPreview();
        else if (2 === e) {
            if (this.getCurrentPrizeCount() <= 0) {
                return void this.$showToast({
                    title: '至少设置一个奖品'
                });
            }
            this.setData(
                {
                    currentStep: e + 1
                },
                () => {
                    this.stepImpr(e + 1);
                }
            );
        }
    },
    handleOpen() {
        this.checkRuleValid() || this.openConfirmDialog('OPEN');
    },
    onOpenConfirm: (0, i._)(function () {
        var that = this;
        that.$click({
            page_el_sn: 4069485
        });
        return (0, i.f)(that._setSubmit(), function (t) {
            if (t) {
                that.closeConfirmDialog();
            }
        });
    }),
    handleExpressSet() {
        var { expressList: e } = this;
        i.J.cancelEvent(63);
        i.J.trigger(63, {
            expressList: e,
            canSelectMultiLogistics: true,
            mentionManagerEnabled: false
        });
        i.J.cancelEvent(62);
        if (this.cancelSetLogisticsMethod) {
            this.cancelSetLogisticsMethod();
        }
        this.cancelSetLogisticsMethod = i.J.listenOnce(62, (e) => {
            var { expressList: t } = e;
            this.onExpressUpdate(t || []);
        });
        (0, i.O)({
            url: i.L.logisticsMethod,
            params: {
                can_edit_shipping_template: 1,
                can_edit_express: 1
            }
        });
    },
    onExpressUpdate: (0, i._)(function (e) {
        var that = this;
        (0, i.i)({
            title: '设置中',
            mask: true
        });
        return (0, i.f)(
            that
                .$baseRequest(
                    t(
                        t({}, r.bf),
                        {},
                        {
                            data: {
                                expressList: (0, s.f)(e)
                            }
                        }
                    )
                )
                .catch(i.e),
            function (t) {
                (0, i.j)(!(t && t.success));
                if (t && t.success) {
                    that.setData({
                        expressList: e,
                        selectedExpressValue: (0, a.g)(e)
                    });
                    if ((0, o.g)(e)) {
                        that.$showModal({
                            title: '请填写各商品物流重量',
                            content: '您使用了按重量计费的运费规则，需要填写商品重量',
                            showCancel: false,
                            confirmText: '知道了'
                        });
                    }
                }
            }
        );
    }),
    _setSubmit: (0, i._)(function (e) {
        var {
            pointPerYuan: n,
            subscribePoint: o,
            prizeLimitPerDay: a,
            canSetCommentsPoint: s,
            commentsPoint: c,
            signInPoint: l,
            shareAfterOrderPoint: u,
            shareConditionType: p
        } = this;
        (0, i.i)({
            title: e ? '重启中' : '开启中',
            mask: true
        });
        return (0, i.f)(
            this.$baseRequest(
                t(
                    t({}, r.bg),
                    {},
                    {
                        data: {
                            pointGenerateRule: t(
                                t(
                                    {
                                        orderRule: {
                                            pointPerYuan: n
                                        },
                                        subscribeRule: {
                                            subscribePoint: o
                                        },
                                        signInRule: {
                                            signInPoint: l
                                        }
                                    },
                                    s
                                        ? {
                                              commentsRule: {
                                                  commentsPoint: c
                                              }
                                          }
                                        : {}
                                ),
                                {},
                                {
                                    shareAfterOrderRule: {
                                        shareAfterOrderPoint: u,
                                        shareConditionType: p
                                    }
                                }
                            ),
                            prizeExchangeRule: {
                                prizeLimitPerDay: a
                            }
                        }
                    }
                )
            ).catch(() => {}),
            function (t) {
                (0, i.j)(!(t && t.success));
                return !(
                    !t ||
                    !t.success ||
                    (e
                        ? (0, i.dy)()
                        : (0, i.je)({
                              pageName: 'ktt_point_manage'
                          }),
                    0)
                );
            }
        );
    }),
    setPreview: (0, i._)(function () {
        var that = this;
        if (!that.checkRuleValid()) {
            var {
                currentStep: n,
                pointPerYuan: o,
                subscribePoint: a,
                prizeLimitPerDay: s,
                commentsPoint: c,
                canSetCommentsPoint: l,
                shareAfterOrderPoint: u,
                shareConditionType: p,
                signInPoint: f
            } = that;
            return (0, i.G)(
                (0, i.o)(function () {
                    return (0, i.f)(
                        that.$baseRequest(
                            t(
                                t({}, r.bh),
                                {},
                                {
                                    data: {
                                        pointGenerateRule: t(
                                            t(
                                                {
                                                    orderRule: {
                                                        pointPerYuan: o
                                                    },
                                                    subscribeRule: {
                                                        subscribePoint: a
                                                    },
                                                    signInRule: {
                                                        signInPoint: f
                                                    }
                                                },
                                                l
                                                    ? {
                                                          commentsRule: {
                                                              commentsPoint: c
                                                          }
                                                      }
                                                    : {}
                                            ),
                                            {},
                                            {
                                                shareAfterOrderRule: {
                                                    shareAfterOrderPoint: u,
                                                    shareConditionType: p
                                                }
                                            }
                                        ),
                                        prizeExchangeRule: {
                                            prizeLimitPerDay: s
                                        }
                                    }
                                }
                            )
                        ),
                        function (t) {
                            if (t.success) {
                                that.setData(
                                    {
                                        currentStep: n + 1
                                    },
                                    () => {
                                        that.stepImpr(n + 1);
                                    }
                                );
                            }
                        }
                    );
                }, i.q)
            );
        }
    }),
    checkRuleValid() {
        var { pointPerYuan: e, subscribePoint: t, prizeLimitPerDay: i, signInPoint: n, commentsPoint: o, canSetCommentsPoint: a, shareAfterOrderPoint: s } = this;
        var c = (0, r.bk)(e) || (0, r.bl)(t) || (0, r.bm)(i) || (0, r.bn)(n);
        if (a && !c) {
            c = (0, r.bo)(o);
        }
        c || (c = (0, r.bp)(s));
        if (c) {
            this.$showToast({
                title: c
            });
        }
        return c;
    },
    stepImpr(e) {
        var t = [4069482, 4069483, 4069484][e - 1];
        if (t) {
            this.$impr({
                page_el_sn: t
            });
        }
    },
    getCurrentPrizeCount() {
        var { prizeList: e } = this;
        return (e || []).reduce((e, t) => (!t || t.prizeList.length <= 0 ? e : e + t.prizeList.length), 0);
    },
    checkValidPrizeTotal() {
        if (this.getCurrentPrizeCount() >= 100) {
            var e = '总奖品数量需为1-100以内的整数';
            this.$showToast({
                title: e
            });
            return e;
        }
    },
    _ruleModify: (0, i._)(function (n, o, a) {
        var that = this;
        var { canSetCommentsPoint: c, commentsPoint: l, shareAfterOrderPoint: u, pointPerYuan: p, subscribePoint: f, prizeLimitPerDay: h, signInPoint: d } = that;
        var g = t(
            t(
                {
                    pointPerYuan: p,
                    subscribePoint: f,
                    signInPoint: d,
                    prizeLimitPerDay: h
                },
                c
                    ? {
                          commentsPoint: l
                      }
                    : {}
            ),
            {},
            e(
                {
                    shareAfterOrderPoint: u
                },
                n,
                o
            )
        );
        (0, i.i)({
            title: '修改中',
            mask: true
        });
        return (0, i.f)(
            that.$baseRequest(
                t(
                    t({}, r.bi),
                    {},
                    {
                        data: {
                            pointGenerateRule: t(
                                t(
                                    {
                                        orderRule: {
                                            pointPerYuan: g.pointPerYuan
                                        },
                                        subscribeRule: {
                                            subscribePoint: g.subscribePoint
                                        },
                                        signInRule: {
                                            signInPoint: g.signInPoint
                                        }
                                    },
                                    c
                                        ? {
                                              commentsRule: {
                                                  commentsPoint: g.commentsPoint
                                              }
                                          }
                                        : {}
                                ),
                                {},
                                {
                                    shareAfterOrderRule: {
                                        shareAfterOrderPoint: g.shareAfterOrderPoint,
                                        shareConditionType: a
                                    }
                                }
                            ),
                            prizeExchangeRule: {
                                prizeLimitPerDay: g.prizeLimitPerDay
                            }
                        }
                    }
                )
            ),
            function (e) {
                (0, i.j)(!(e && e.success));
                return !(
                    !e ||
                    !e.success ||
                    (that.$showToast({
                        title: '修改成功'
                    }),
                    that.initData(),
                    0)
                );
            }
        );
    }),
    closeNewCouponDialog() {
        this.setData({
            newCouponDialogConfig: {
                visible: false,
                prize: {}
            }
        });
    },
    handleScrollToCouponArea: (0, i._)(function () {
        var that = this;
        if ('1' === that.$query.scroll_to_coupon) {
            return (0, i.f)((0, i.cP)(300), function () {
                that.scrollToCouponArea();
            });
        }
    }),
    scrollToCouponArea: (0, i._)(function () {
        var that = this;
        var { navBarHeight: t } = (0, i.H)();
        return (0, i.f)((0, i.dL)(that, '#setting-prize-container'), function (n) {
            if (n) {
                that.scrolling = true;
                n -= t;
                i.w.pageScrollTo({
                    scrollTop: n,
                    duration: 300
                });
                return (0, i.f)((0, i.cP)(500), function () {
                    return (0, i.f)(
                        i.w.pageScrollTo({
                            scrollTop: n,
                            duration: 0
                        }),
                        function () {
                            setTimeout(() => {
                                that.scrolling = false;
                            }, 100);
                        }
                    );
                });
            }
        });
    }),
    toggleMaterial(e) {
        var { targetKey: t } = (0, i.g)(e);
        this.pointTipsDialog.visible
            ? this.setData({
                  pointTipsDialog: {
                      visible: false,
                      poster: ''
                  }
              })
            : this.setData({
                  pointTipsDialog: {
                      visible: true,
                      poster: r.bj[t]
                  }
              });
    },
    downloadPoster() {
        var { pointTipsDialog: e } = this;
        (0, i.Q)(e.poster)
            .then(() => {
                this.toggleMaterial();
            })
            .catch(i.e);
    },
    handlePrizeSetTop: (0, i.bM)(
        (0, i._)(function (e) {
            var that = this;
            var { prize: n } = (0, i.g)(e);
            var { prizeNo: r, isTop: o } = n || {};
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_vip/point_mall/business/set_prize_top',
                        $c: true,
                        data: {
                            prize_no: r,
                            is_top: !o
                        }
                    })
                    .catch(i.e),
                function (e) {
                    if (null == e ? void 0 : e.success) {
                        that.$showToast({
                            title: o ? '已取消置顶' : '置顶成功'
                        });
                        that.initData();
                    }
                }
            );
        })
    )
});
</script>
<style>
.fns {
    padding-bottom: 40rpx;
}
.ffd {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.ffd .fnt {
    font-size: 34rpx;
    font-weight: 700;
    justify-content: flex-start;
}
.ffd .fnt,
.ffd .fnu {
    align-items: center;
    color: #151516;
    display: flex;
}
.ffd .fnu {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    width: 120rpx;
}
.a4- {
    margin-top: 24rpx;
    padding: 24rpx 24rpx calc(24rpx + env(safe-area-inset-bottom));
}
.a4- .fnv {
    height: 90rpx;
}
.fe {
    background-color: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx 24rpx calc(24rpx + env(safe-area-inset-bottom));
    position: fixed;
    width: 100%;
}
.fe .as5,
.fe .as5 .fnw,
.fe .as5 .fnx {
    align-items: center;
    display: flex;
    justify-content: center;
}
.fe .as5 .fnw,
.fe .as5 .fnx {
    border-radius: 8rpx;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
}
.fe .as5 .fnw {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
    margin-right: 22rpx;
}
.fe .as5 .fnx {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.fny {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.fny .ih {
    height: 920rpx;
    width: 580rpx;
}
.fny .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    margin-top: 40rpx;
    text-align: center;
    width: 580rpx;
}
</style>
