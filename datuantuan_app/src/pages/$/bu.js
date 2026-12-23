Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.s = exports.a = void 0;
var e = require('../../@babel/runtime/a');
var t = require('../../@babel/runtime/w');
var r = require('../../c');
var i = require('./li.js');
var n = require('./jn.js');
var o = require('./jc.js');
var a = require('./k0.js');
var d = require('./a8.js');
var s = require('./k5.js');
var u = require('./k4.js');
var c = require('./hg.js');
var l = require('./lh.js');
var f = require('./lf.js');
var v = require('./i2.js');
var p = require('./i0.js');
var y = require('./io.js');
var h = require('./in.js');
var g = require('./it.js');
var m = require('./f7.js');
var S = require('./fe.js');
var I = require('./ff.js');
var _ = require('./k1.js');
var P = require('./j2.js');
var O = require('./a4.js');
var b = {
    data: {
        paySuccessVisible: false,
        payTimeoutVisible: false,
        sucPopConfig: [],
        subPopExtra: {},
        orderChance: 0
    }
};
var L = {
    verifySuccess() {
        var e;
        var t = new r.bN();
        var i = this.expressType;
        t.add('maxLength', this.buyerMemo || '', 100, '备注最多100字');
        if (this.showAddressSelector) {
            t.add('required', this.addressId, '请填写收货地址');
            t.add('required', this.addressSnapshotId, '请填写收货地址');
        }
        this.displayCustomList.forEach((e) => {
            if (e.type === r.bF.PICTURE) {
                t.add('minLength', e.imageList || [], 1, '请填写选项 ' + e.name);
            } else {
                t.add('required', e.value, '请填写选项 ' + e.name);
                t.add('maxLength', e.value, 100, e.name + '内容最多填写100字');
            }
            if (e.type === r.bF.PHONE) {
                t.add('onlyNumber', e.value, '请输入正确的手机号码'), t.add('maxLength', e.value, 31, '请输入正确的手机号码');
            } else {
                if (e.type === r.bF.NUMBER_FILL_IN) {
                    t.add('onlyNumber', e.value, '选项 ' + e.name + ' 仅支持输入数字');
                }
            }
        });
        if (i === r.bE.mention) {
            t.add(
                'required',
                this.collectionSiteNo && (0, r.k)(this.addressInfoVo || {}, 'siteNo'),
                '请选择' + (this.subActivityType === r.S.COMMUNITY_PUBLIC ? '服务小区' : '自提点')
            );
        }
        if (i === r.bE.local) {
            var n = (0, r.k)(this.intraCityCostInfo || {}, 'intraCityTemplateId') || '';
            t.add('required', n, '请选择同城配送运费模版');
        }
        var o = t.validate() || (null === (e = this.dw) || void 0 === e ? void 0 : e.call(this));
        if (!o) {
            return true;
        }
        this.__showToast({
            title: o
        });
    },
    prepareSubmitData: (0, r._)(function () {
        var that = this;
        return (0, r.o)(
            function () {
                var t = Date.now();
                return (0, r.f)(that.updateOrderAmount(true), function () {
                    var i = false;
                    return (0, r.d)(
                        function () {
                            if (0 === that.skuGoodsList.filter((t) => !that.isSkuDisable(t)).length) {
                                that.__showToast({
                                    title: '商品已经售罄或到达购买上限，快去看看别的商品吧'
                                });
                                return (0, r.f)((0, r.cP)(1500), function () {
                                    return that.isLiveRoomOrder ? ((0, u.b)(false), (i = true), false) : (that.back(), (i = true), false);
                                });
                            }
                        },
                        function (n) {
                            return i
                                ? n
                                : (0, r.d)(
                                      function () {
                                          if (that.dU && that.dU()) {
                                              return (0, r.a8)(that.d0());
                                          }
                                          that.overQuantityText = '';
                                          var t = that.b1;
                                          return (0, r.f)(
                                              t
                                                  ? that.b1({
                                                        quantityThreshold: that.$gray.quantityThreshold,
                                                        collectionActivityNo: that.activityNo,
                                                        goodsList: that.skuGoodsList.map((t) => {
                                                            var { goodsId: i, skuId: n, goodsNum: o } = t;
                                                            return {
                                                                goodsId: i,
                                                                skuId: n,
                                                                targetCount: o,
                                                                quantity: (0, r.k)(that, 'data.goodsMap.' + i + '.skuMap.' + n + '.quantity')
                                                            };
                                                        })
                                                    })
                                                  : {},
                                              function (t) {
                                                  var i = 0;
                                                  return (0, r.n)(
                                                      (0, r.eT)(
                                                          function () {
                                                              return i < that.skuGoodsList.length;
                                                          },
                                                          function () {
                                                              return i++;
                                                          },
                                                          function () {
                                                              var { goodsNum: n, skuId: o } = that.skuGoodsList[i];
                                                              return (0, r.a8)(
                                                                  that.handleCountChange({
                                                                      deltaCount: 0,
                                                                      index: i,
                                                                      curCount: n,
                                                                      isSubmiting: true,
                                                                      realQuantity: t[o]
                                                                  })
                                                              );
                                                          }
                                                      ),
                                                      function () {
                                                          if (that.overQuantityText) {
                                                              that.__showToast({
                                                                  title: (0, d.f)(that.overQuantityText, 45)
                                                              });
                                                              that.overQuantityText = '';
                                                          }
                                                      }
                                                  );
                                              },
                                              !t
                                          );
                                      },
                                      function () {
                                          return (0, r.f)(that.updateOrderAmount(true), function () {
                                              var i = false;
                                              that.cR('submitDataPrepare', Date.now() - t);
                                              return (0, r.d)(
                                                  function () {
                                                      if (0 === that.skuGoodsList.filter((t) => !that.isSkuDisable(t)).length) {
                                                          that.__showToast({
                                                              title: '商品已经售罄或到达购买上限，快去看看别的商品吧'
                                                          });
                                                          return (0, r.f)((0, r.cP)(1500), function () {
                                                              return that.isLiveRoomOrder ? ((0, u.b)(false), (i = true), false) : (that.back(), (i = true), false);
                                                          });
                                                      }
                                                  },
                                                  function (t) {
                                                      return i ? t : !that.hasNewSoldOutSku && !that.hasNewDeleteSku && !that.hasNewLimitBuyUseUpGoods;
                                                  }
                                              );
                                          });
                                      }
                                  );
                        }
                    );
                });
            },
            function (e) {
                (0, r.aJ)({
                    msg: 'prepareSubmitData exception',
                    e: e
                });
                return false;
            }
        );
    }),
    di(e) {
        this.setData({
            orderChance: Number(e || 0)
        });
    },
    checkPayResult: (0, r._)(function () {
        var e;
        var that = this;
        that.__showLoading({
            title: '处理中',
            mask: true
        });
        return (0, r.f)((0, s.c)(null === (e = that.orderInfo) || void 0 === e ? void 0 : e.parentOrderSn).catch(r.e), function (e) {
            return e
                ? (that.__hideLoading(), (that.paying = false), (that.hasSuccessfullyPaid = true), that.onPaySuccess(), true)
                : (that.__hideLoading(),
                  (that.paying = false),
                  that.setData({
                      payTimeoutVisible: true
                  }),
                  false);
        });
    }),
    validateDialogBeforeSubmit: (0, r._)(function () {
        var e;
        var t;
        var i = false;
        var that = this;
        var { needAgreeWholesaler: o, payDialogType: a, needPaySecurityNotice: d, subActivityType: s } = that;
        return (0, r.d)(
            function () {
                return o
                    ? (0, r.f)(that.dy(), function (e) {
                          if (!e.confirm) {
                              i = true;
                              return false;
                          }
                          that.setData({
                              needAgreeWholesaler: false
                          });
                      })
                    : a === m.P.RISK_BIG_AMOUNT
                    ? (0, r.f)(
                          null === (t = null === (e = that.zpSelectComponent('#riskBigAmountPanel')) || void 0 === e ? void 0 : e.showPanel) || void 0 === t ? void 0 : t.call(e),
                          function (e) {
                              if (null == e ? void 0 : e.cancel) {
                                  i = true;
                                  return false;
                              }
                          }
                      )
                    : (function () {
                          if (d && 9 !== s) {
                              that.setData({
                                  needPaySecurityNotice: false
                              });
                              return (0, r.f)(
                                  that.$showModal({
                                      content: '支付后资金将进入对方账户，请确认对方信息后支付',
                                      cancelText: '取消',
                                      confirmText: '去支付',
                                      isInPage: true
                                  }),
                                  function (e) {
                                      if (!e.confirm) {
                                          i = true;
                                          return false;
                                      }
                                  }
                              );
                          }
                      })();
            },
            function (e) {
                return !i || e;
            }
        );
    }),
    validateAcgGroup() {
        var { acgGroupNickname: e } = this;
        var t = new r.bN();
        t.add('required', e, '请填写团内昵称');
        t.add('maxLength', e, 8, '团内昵称不能超过8个字');
        var i = t.validate();
        return (
            !i ||
            (this.$showToast({
                title: i
            }),
            false)
        );
    },
    dj() {
        var { activityNo: e, acgGroupNickname: t } = this;
        this.$baseRequest({
            url: '/api/ktt_group/acg/activity_customer/modify_exclusive_nick_name',
            $c: true,
            $e: true,
            noRequestLog: true,
            data: {
                activity_no: e,
                exclusive_nick_name: t
            }
        }).catch(r.e);
    },
    submit: (0, r.bX)(
        (0, r._)(function () {
            var e;
            var t;
            var i;
            var that = this;
            return (0, r.G)(
                (0, r.o)(
                    function () {
                        null === (e = that.cW) || void 0 === e || e.call(that);
                        return (0, r.f)(that.__submit(), function () {
                            null === (t = that.cX) || void 0 === t || t.call(that);
                        });
                    },
                    function () {
                        null === (i = that.cX) || void 0 === i || i.call(that);
                    }
                )
            );
        }),
        2000,
        {
            trailing: false
        }
    ),
    __submit: (0, r._)(function () {
        var e;
        var i;
        var n = false;
        var that = this;
        var d = a.g.call(that, 'CHECKOUT_SUBMIT_BTN');
        if (d) {
            that.$click({
                page_el_sn: d,
                extParams: t({}, that.getPayTrackingInfo())
            });
        }
        that.cS('submit');
        var { useOrderAmountVO: s, orderAmountVO: c, isZeroSignUpActivity: l, payDialogType: f, subActivityType: v, canCancelAcgOrder: p } = that;
        return (0, r.d)(
            function () {
                if (!l) {
                    return s && c.orderAmount
                        ? (0, r.f)(that.validateDialogBeforeSubmit(), function (e) {
                              e || (n = true);
                          })
                        : void (n = true);
                }
            },
            function (t) {
                var a = false;
                return n
                    ? t
                    : that.hasSuccessfullyPaid
                    ? void that.__showToast({
                          title: '当前订单已经成功支付，请勿重复操作'
                      })
                    : (0, r.d)(
                          function () {
                              if (f === m.P.SUPPLY_CHAIN_SHIPPING_DELAY) {
                                  return (0, r.f)(
                                      that.$showModal({
                                          content: '该商品为预售商品，发货时间可能存在延长，是否继续下单？',
                                          cancelText: '取消',
                                          confirmText: '继续下单',
                                          isInPage: true
                                      }),
                                      function (e) {
                                          e.confirm || (a = true);
                                      }
                                  );
                              }
                          },
                          function (t) {
                              return a
                                  ? t
                                  : that.c6() && that.c7() && that.verifySuccess() && that.dQ()
                                  ? (0, r.f)(that.cY(), function (t) {
                                        var n = false;
                                        if (t) {
                                            return (0, r.d)(
                                                function () {
                                                    if (9 === v) {
                                                        return that.validateAcgGroup()
                                                            ? (0, r.d)(
                                                                  function () {
                                                                      if (!p) {
                                                                          return (0, r.f)(
                                                                              that.$showModal({
                                                                                  title: '确定下单吗?',
                                                                                  content: '提交订单不可取消，请仔细核对订单，确认无误后再下单',
                                                                                  customButtonStyle: 'color: #7B4EFF;'
                                                                              }),
                                                                              function (e) {
                                                                                  e.confirm || (n = true);
                                                                              }
                                                                          );
                                                                      }
                                                                  },
                                                                  function (e) {
                                                                      if (n) {
                                                                          return e;
                                                                      }
                                                                      that.dj();
                                                                  }
                                                              )
                                                            : void (n = true);
                                                    }
                                                },
                                                function (t) {
                                                    return n
                                                        ? t
                                                        : (that.__showLoading({
                                                              title: '处理中',
                                                              mask: true,
                                                              delay: 1
                                                          }),
                                                          (0, r.f)(that.prepareSubmitData(), function (t) {
                                                              if (t) {
                                                                  null === (e = that.cW) || void 0 === e || e.call(that);
                                                                  return (0, r.f)(that.__allToastEnd(), function () {
                                                                      var e;
                                                                      var t = false;
                                                                      if (!that.paying) {
                                                                          that.paying = true;
                                                                          return (0, r.n)(
                                                                              (0, r.o)(
                                                                                  function () {
                                                                                      that.cS('createOrder');
                                                                                      return (0, r.f)(that.createOrder(), function (t) {
                                                                                          e = t;
                                                                                      });
                                                                                  },
                                                                                  function () {
                                                                                      return (0, r.d)(
                                                                                          function () {
                                                                                              if (that.isLiveRoomOrder) {
                                                                                                  return (0, r.f)((0, r.cP)(1500), function () {
                                                                                                      (0, u.b)(false);
                                                                                                      t = true;
                                                                                                  });
                                                                                              }
                                                                                          },
                                                                                          function (e) {
                                                                                              if (t) {
                                                                                                  return e;
                                                                                              }
                                                                                              if (9 === v) {
                                                                                                  that.__hideLoading(true);
                                                                                                  that.paying = false;
                                                                                                  t = true;
                                                                                              }
                                                                                          }
                                                                                      );
                                                                                  }
                                                                              ),
                                                                              function (n) {
                                                                                  if (t) {
                                                                                      return n;
                                                                                  }
                                                                                  that.setData({
                                                                                      createOrderRes: e
                                                                                  });
                                                                                  var { paySn: a } = e || {};
                                                                                  return a || 9 === v
                                                                                      ? ((that.orderInfo = e),
                                                                                        that.reportAfterCreateOrder(),
                                                                                        (0, r.D)(function () {
                                                                                            if (9 !== v) {
                                                                                                return (0, r.D)(function () {
                                                                                                    return l
                                                                                                        ? (0, r.f)((0, r.cP)(1000), function () {
                                                                                                              that.paying = false;
                                                                                                              that.onPaySuccess();
                                                                                                          })
                                                                                                        : (null === (i = that.updateWaitToPayEndTime) ||
                                                                                                              void 0 === i ||
                                                                                                              i.call(that),
                                                                                                          that.cS('pay'),
                                                                                                          (0, r.a8)(that.onPay()));
                                                                                                });
                                                                                            }
                                                                                            that.paying = false;
                                                                                            that.onPaySuccess();
                                                                                        }))
                                                                                      : (that.__hideLoading(true), void (that.paying = false));
                                                                              }
                                                                          );
                                                                      }
                                                                  });
                                                              }
                                                              that.__hideLoading();
                                                          }));
                                                }
                                            );
                                        }
                                    })
                                  : void 0;
                          }
                      );
            }
        );
    }),
    onPay: (0, r._)(function () {
        var e;
        var t;
        var i;
        var that = this;
        return (0, r.G)(
            (0, r.o)(
                function () {
                    null === (e = that.cW) || void 0 === e || e.call(that);
                    return (0, r.f)(that.__onPay(), function () {
                        null === (t = that.cX) || void 0 === t || t.call(that);
                    });
                },
                function () {
                    null === (i = that.cX) || void 0 === i || i.call(that);
                }
            )
        );
    }),
    __onPay: (0, r._)(function () {
        var e;
        var t;
        var i;
        var n = false;
        var that = this;
        var { payMethod: a, appId: d } = that.selectedPaymentInfo || {};
        var { type: s, paySn: v, parentOrderSn: p } = that.orderInfo || {};
        return (0, r.d)(
            function () {
                if (a === c.P.FRIEND_PAY) {
                    return (0, r.n)(
                        (0, r.o)(
                            function () {
                                return (0, r.f)(
                                    new f.F({
                                        orderSn: p
                                    }).forwardInviteFriendPay(that.dt() ? r.dz : r.O),
                                    function () {
                                        r.J.trigger('payResult', {
                                            result: true,
                                            collectionActivityNo: that.activityNo
                                        });
                                        null === (e = that.afterForwardNextPage) || void 0 === e || e.call(that);
                                        that.paying = false;
                                        that.__hideLoading();
                                    }
                                );
                            },
                            function () {
                                that.paying = false;
                                that.__hideLoading();
                                that.onPayCancel(p);
                                if (that.isLiveRoomOrder) {
                                    (0, u.b)(false);
                                }
                            }
                        ),
                        function () {
                            n = true;
                        }
                    );
                }
            },
            function (e) {
                return n
                    ? e
                    : (0, r.G)(
                          (0, r.o)(
                              function () {
                                  var e = new l.W({
                                      orderSn: v,
                                      createType: s,
                                      appId: d
                                  });
                                  return (0, r.f)(e.start(), function () {
                                      that.checkPayResult();
                                  });
                              },
                              function () {
                                  that.paying = false;
                                  that.__hideLoading();
                                  (null === (t = that.isWaitToPayAvailable) || void 0 === t ? void 0 : t.call(that))
                                      ? (r.J.trigger('payResult', {
                                            result: false,
                                            collectionActivityNo: that.activityNo
                                        }),
                                        null === (i = that.openWaitToPayPop) || void 0 === i || i.call(that))
                                      : (that.onPayCancel(p), that.isLiveRoomOrder && (0, u.b)(false));
                              }
                          )
                      );
            }
        );
    }),
    onPayCancel(e) {
        var t;
        var { skuGoodsList: i, goodsMap: n, $gray: o } = this;
        var a = e || (null === (t = this.orderInfo) || void 0 === t ? void 0 : t.parentOrderSn);
        i.find((e) => {
            var { quantity: t } = (0, r.k)(n, e.goodsId + '.skuMap.' + e.skuId) || {};
            var { limitBuy: i } = (0, r.k)(n, e.goodsId + '') || {};
            return !this.isSkuDisable(e) && (t < (o.returnQuantityLimit || 100) || i > 0);
        })
            ? (0, r.kf)({
                  data: {
                      parentOrderSn: a
                  }
              }).catch(r.e)
            : setTimeout(() => {
                  (0, r.kf)({
                      data: {
                          parentOrderSn: a
                      }
                  }).catch(r.e);
              }, 3000);
    },
    onPaySuccess: (0, r._)(function () {
        var e;
        var t;
        var i;
        var n;
        var o;
        var a;
        var d;
        var s = false;
        var that = this;
        var { groupBuyParams: l, isShare: f, displayType: v } = that;
        that.cS('paySuccess');
        that.cmtvPaySuccess();
        return (0, r.d)(
            function () {
                if (that.isLiveRoomOrder) {
                    return (0, r.f)((0, r.cP)(200), function () {
                        (0, u.b)(true);
                        that.__hideLoading();
                        s = true;
                    });
                }
            },
            function (u) {
                var p = false;
                return s
                    ? u
                    : (r.J.trigger('payResult', {
                          result: true,
                          collectionActivityNo: that.activityNo
                      }),
                      (null === (e = that.orderInfo) || void 0 === e ? void 0 : e.isMultiActivity)
                          ? void (null === (t = that.dH) || void 0 === t || t.call(that))
                          : (0, r.d)(
                                function () {
                                    return (null == l ? void 0 : l.gamePlaySn)
                                        ? (0, r.f)((0, r.cP)(200), function () {
                                              that.ds();
                                          })
                                        : f
                                        ? (0, O.c)({
                                              displayType: v
                                          })
                                            ? (that.dk(), void (p = true))
                                            : (0, r.f)(that.dl(), function () {
                                                  return (0, r.f)((0, r.cP)(200), function () {
                                                      var e = !that.hasLadderPriceGoods;
                                                      return (0, r.f)(
                                                          e &&
                                                              (null ===
                                                                  (o =
                                                                      null === (i = that.loadShareImageUrl) || void 0 === i
                                                                          ? void 0
                                                                          : i.call(
                                                                                that,
                                                                                that.activityNo,
                                                                                null === (n = that.orderInfo) || void 0 === n ? void 0 : n.parentOrderSn
                                                                            )) || void 0 === o
                                                                  ? void 0
                                                                  : o.catch(r.e)),
                                                          function (e) {
                                                              that.dq();
                                                              return (0, r.f)(that.c5(), function () {
                                                                  var { parentOrderSn: e, skuList: t } = that.orderInfo || {};
                                                                  var r = Array.isArray(t) ? t[0].goodsId : '';
                                                                  null === (a = that.cZ) || void 0 === a || a.call(that, e || '', r);
                                                                  null === (d = that.cU) || void 0 === d || d.call(that, r, that.ownerUserNo, e);
                                                                  that.showSuccessPop();
                                                              });
                                                          },
                                                          !e
                                                      );
                                                  });
                                              })
                                        : (0, r.f)((0, r.cP)(200), function () {
                                              that.dr();
                                          });
                                },
                                function (e) {
                                    if (p) {
                                        return e;
                                    }
                                    that.__hideLoading();
                                }
                            ));
            }
        );
    }),
    cmtvPaySuccess() {
        var e;
        var t;
        var i;
        var n =
            (null === (t = null === (e = null == this ? void 0 : this.$currentPage) || void 0 === e ? void 0 : e.pageProperties) || void 0 === t ? void 0 : t.page_name) ||
            'unknown';
        var o = null === (i = null == this ? void 0 : this.$currentPage) || void 0 === i ? void 0 : i.$query._x_rec_universal_src;
        var a = {
            payPage: n,
            type: o || 'unknown'
        };
        o ||
            Object.assign(a, {
                scene: getApp().globalData.$scene
            });
        (0, r.K)({
            type: 'pay_success',
            tags: a
        });
    },
    dk() {
        var e;
        var t;
        var { orderAmountVO: i = {}, activityNo: n, displayType: o, ownerUserNo: a } = this;
        if (null === (e = this.orderInfo) || void 0 === e ? void 0 : e.parentOrderSn) {
            var d = (null == i ? void 0 : i.orderAmount) || '';
            var s = Math.round(100 * parseFloat(d));
            (this.dt() ? r.dz : r.O)({
                url: r.L.paySuccessRecommend,
                params: (0, O.g)({
                    parentOrderSn: this.orderInfo.parentOrderSn,
                    activityNo: n,
                    costAmount: s,
                    displayType: o,
                    ownerUserNo: a
                })
            });
            null === (t = this.afterForwardNextPage) || void 0 === t || t.call(this);
        }
    },
    dl: (0, r._)(function () {
        var e;
        var i;
        var that = this;
        var { orderAmountVO: o = {}, activityNo: a, displayType: d, ownerUserNo: s } = that;
        var u = (null == o ? void 0 : o.orderAmount) || '';
        var c = Math.round(100 * parseFloat(u));
        return (0, r.A)(r.F, function (o) {
            var { startActivityAllAccept: u } = o;
            return (0, r.f)(
                (0, r.b)(
                    t(
                        t({}, p.q),
                        {},
                        {
                            data: {
                                parentOrderSn: null === (e = that.orderInfo) || void 0 === e ? void 0 : e.parentOrderSn,
                                activityNo: a,
                                extraParams: {
                                    costAmount: c,
                                    displayType: d,
                                    ownerUserNo: s,
                                    noSubscribeStartActivity: u ? void 0 : '1'
                                }
                            }
                        }
                    )
                ).catch(r.e),
                function (e) {
                    if (null == e ? void 0 : e.result) {
                        var { orderSucPopContents: r = [] } = e.result;
                        var o = {};
                        var a = r.filter((e) => e.scene === S.O.ASSIST_ORDER_FREE)[0];
                        if (null == a ? void 0 : a.hasContent) {
                            Object.assign(o, {
                                assistOrderFreeContent: t(
                                    {
                                        hasContent: true,
                                        parentOrderSn: null === (i = that.orderInfo) || void 0 === i ? void 0 : i.parentOrderSn
                                    },
                                    a.content
                                )
                            });
                        }
                        var d = r
                            .filter((e) => Object.values(S.O).indexOf(e.scene) > -1 && -1 === [S.O.SUPPLY_REC_ACTIVITY, S.O.LOCAL_LIFE, S.O.ASSIST_ORDER_FREE].indexOf(e.scene))
                            .slice(0, 3)
                            .map((e) => {
                                var r;
                                if (e.scene === S.O.WHEEL)
                                    e.content = t(
                                        t({}, e.content),
                                        {},
                                        {
                                            orderChance: null === (r = e.content) || void 0 === r ? void 0 : r.increasedChance
                                        }
                                    );
                                else if (e.scene === S.O.POINT) {
                                    var { incrPoints: i, totalPoints: n } = e.content;
                                    e.content = t(
                                        t({}, e.content),
                                        {},
                                        {
                                            incrPoints: i,
                                            totalPoints: n
                                        }
                                    );
                                } else if (e.scene === S.O.VIP) {
                                    var { convertScore: o, vipLevel: a, discount: d, scoreGap2NextLevel: s, nextScoreThreshold: u, isHighestLevel: c, isUpgraded: l } = e.content;
                                    var f = Math.floor(390 * (1 - parseFloat(s) / u));
                                    e.content = t(
                                        t({}, e.content),
                                        {},
                                        {
                                            allWidth: 390,
                                            vipLevel: a,
                                            scoreNextLevel: Math.ceil(parseFloat(s)),
                                            convertScore: Math.floor(parseFloat(o)),
                                            curWidth: f > 0 ? f : 0,
                                            isHighestLevel: c,
                                            isUpgraded: l,
                                            discount: (parseInt(d || 0, 10) / 10).toFixed(1)
                                        }
                                    );
                                }
                                return e;
                            });
                        that.setData({
                            sucPopConfig: d,
                            subPopExtra: o
                        });
                    } else {
                        if (that.orderChance > 0) {
                            that.setData({
                                sucPopConfig: [
                                    {
                                        scene: S.O.WHEEL,
                                        content: {
                                            orderChance: that.orderChance
                                        }
                                    }
                                ],
                                subPopExtra: {}
                            });
                        }
                    }
                }
            );
        });
    }),
    createOrder: (0, r._)(function () {
        var i;
        var n;
        var that = this;
        var {
            buyerMemo: d,
            addressId: s,
            city: u,
            district: c,
            province: l,
            addressSnapshotId: f,
            expressType: v,
            collectionSiteNo: p,
            showAddressSelector: g,
            displayCustomList: m,
            mallPromotionList: S,
            merchantCoupon: P,
            addressInfoVo: O = {},
            intraCityCostInfo: b,
            platformPromotion: L,
            groupBuyParams: k,
            activityNo: N,
            isZeroSignUpActivity: T,
            subActivityType: A,
            buyOneMoreSelected: C,
            realNameCardInfo: q
        } = that;
        var x = that.dm();
        if (x.length) {
            return (0, r.n)(
                (0, r.o)(
                    function () {
                        return (0, r.A)(_.g, function (e) {
                            n = e;
                        });
                    },
                    function (e) {
                        throw e;
                    }
                ),
                function (_) {
                    if (n) {
                        var U = {};
                        U = {
                            singlePromotionList: S
                        };
                        if (P && P.promotionId) {
                            U.merchantCoupon = P;
                        }
                        if (L && L.promotionId) {
                            U.platformCouponId = L.promotionId;
                        }
                        var { $scene: w = '', latestReferShareUserNo: D = '' } = getApp();
                        var M = (0, r.k)(b || {}, 'intraCityTemplateId') || '';
                        var R = {};
                        return (0, r.d)(
                            function () {
                                if (null == k ? void 0 : k.gamePlaySn) {
                                    var e = k.gamePlaySn;
                                    return (0, r.n)(
                                        (0, r.o)(function () {
                                            return (0, r.f)(that.dn(), function (t) {
                                                if (null == t ? void 0 : t.result) {
                                                    e = (0, r.k)(t, 'result.orderGroupSn') || k.gamePlaySn;
                                                    that.setData({
                                                        'groupBuyParams.gamePlaySn': e
                                                    });
                                                }
                                            });
                                        }, r.q),
                                        function () {
                                            R = {
                                                gamePlaySn: e,
                                                isMultiPersonGroup: true
                                            };
                                        }
                                    );
                                }
                                return (0, r.D)(function () {
                                    if (that.dp()) {
                                        return (0, r.G)(
                                            (0, r.o)(function () {
                                                return (0, r.f)(that.getGivingGamePlaySn(), function (e) {
                                                    var t = (0, r.k)(e, 'result.giveawayParentSn') || '';
                                                    if (t) {
                                                        R = {
                                                            gamePlaySn: t
                                                        };
                                                    }
                                                });
                                            }, r.q)
                                        );
                                    }
                                });
                            },
                            function () {
                                return (0, r.o)(
                                    function () {
                                        var S;
                                        return (0, r.d)(
                                            function () {
                                                if (T) {
                                                    var { goodsId: e, skuId: _, goodsNumber: P } = x[0] || {};
                                                    return (0, r.f)(
                                                        (0, r.b)(
                                                            t(
                                                                t({}, o.b),
                                                                {},
                                                                {
                                                                    data: {
                                                                        goodsId: e,
                                                                        skuId: _,
                                                                        goodsNumber: P,
                                                                        intraCityTemplateId: M,
                                                                        expressType: v,
                                                                        srcShareUserNo: that.groupUserNo || '',
                                                                        shareUserNo: D,
                                                                        sourceScene: w,
                                                                        activityNo: N,
                                                                        buyerMemo: d,
                                                                        addressId: g ? s : 0,
                                                                        addressSnapshotId: g ? f : 0,
                                                                        customList: m.map((e) => ({
                                                                            id: e.id,
                                                                            value: e.value,
                                                                            type: e.type,
                                                                            name: e.name,
                                                                            uniqueId: e.uniqueId,
                                                                            imageList: e.imageList && e.imageList.map((e) => e.url)
                                                                        })),
                                                                        pageSn: (0, r.k)(that.$currentPage, 'pageProperties.page_sn') || '',
                                                                        ocMktTrSc: that.recUniversalSrc,
                                                                        siteNo: v === r.bE.mention && O.siteNo ? p : '',
                                                                        sourceType: that.isLiveRoomOrder ? I.O.LIVE_ROOM : that.dt() ? I.O.NORMAL : I.O.QUICK_OC,
                                                                        signUpCustomList: that.dx(),
                                                                        bizOrderNo: n,
                                                                        kttBizType: 3,
                                                                        appBaseInfo: (0, r.ke)(),
                                                                        idCardSnapshotId: (null == q ? void 0 : q.cardSnapshotId) || ''
                                                                    }
                                                                }
                                                            )
                                                        ),
                                                        function (e) {
                                                            S = e;
                                                        }
                                                    );
                                                }
                                                return (0, r.D)(function () {
                                                    if (C) {
                                                        return (0, r.f)(that.dF(n), function (e) {
                                                            S = e;
                                                        });
                                                    }
                                                    var e = y.b;
                                                    var o = that.isLiveRoomOrder ? I.O.LIVE_ROOM : that.dt() ? I.O.NORMAL : I.O.QUICK_OC;
                                                    if (9 === A) {
                                                        e = h.b;
                                                    }
                                                    var _ = {
                                                        data: t(
                                                            t(
                                                                t({}, R),
                                                                {},
                                                                {
                                                                    intraCityTemplateId: M,
                                                                    expressType: v,
                                                                    srcShareUserNo: that.groupUserNo || '',
                                                                    shareUserNo: D,
                                                                    sourceScene: w,
                                                                    orderGoodsList: x,
                                                                    buyerMemo: d,
                                                                    addressId: g ? s : 0,
                                                                    city: g ? u : null,
                                                                    district: g ? c : null,
                                                                    province: g ? l : null,
                                                                    addressSnapshotId: g ? f : 0,
                                                                    customList: m.map((e) => ({
                                                                        id: e.id,
                                                                        value: e.value,
                                                                        type: e.type,
                                                                        name: e.name,
                                                                        uniqueId: e.uniqueId,
                                                                        imageList: e.imageList && e.imageList.map((e) => e.url)
                                                                    })),
                                                                    pageSn: (0, r.k)(that.$currentPage, 'pageProperties.page_sn') || '',
                                                                    ocMktTrSc: that.recUniversalSrc,
                                                                    siteNo: v === r.bE.mention && O.siteNo ? p : ''
                                                                },
                                                                U
                                                            ),
                                                            {},
                                                            {
                                                                sourceType: o,
                                                                signUpCustomList: that.dx(),
                                                                payType: that.getPayType(),
                                                                parentSourceBizSn: n,
                                                                activityNo: N,
                                                                externalEventSn: (null === (i = that.$currentPage) || void 0 === i ? void 0 : i.$query._x_custom_ticket) || null,
                                                                txCpsId: that.cpsId || null,
                                                                appBaseInfo: (0, r.ke)(),
                                                                idCardSnapshotId: (null == q ? void 0 : q.cardSnapshotId) || ''
                                                            }
                                                        )
                                                    };
                                                    return (0, r.f)((0, r.b)(t(t({}, _), e)), function (e) {
                                                        S = e;
                                                    });
                                                });
                                            },
                                            function () {
                                                var {
                                                    type: r,
                                                    orderSn: i,
                                                    paySn: n,
                                                    parentOrderSnList: o = [],
                                                    parentDetailList: d = [],
                                                    hasFailedSubOrder: s = false
                                                } = (null == S ? void 0 : S.result) || {};
                                                var u = o;
                                                var c = d;
                                                if (C) {
                                                    u = d.map((e) => e.parentOrderSn);
                                                    c = d.map((r) => {
                                                        var i;
                                                        var n;
                                                        var o;
                                                        var d;
                                                        var s;
                                                        var u = e(
                                                            e({}, that.activityNo, {
                                                                thumbnailUrl: null === (i = that.activityInfo) || void 0 === i ? void 0 : i.thumbnailUrl,
                                                                title: null === (n = that.activityInfo) || void 0 === n ? void 0 : n.title
                                                            }),
                                                            (null === (o = that.buyOneMoreSkuInfo) || void 0 === o ? void 0 : o.activityNo) || '',
                                                            {
                                                                thumbnailUrl: null === (d = that.buyOneMoreActivityInfo) || void 0 === d ? void 0 : d.thumbnailUrl,
                                                                title: null === (s = that.buyOneMoreActivityInfo) || void 0 === s ? void 0 : s.title
                                                            }
                                                        )[r.activityNo];
                                                        return t(t({}, r), u);
                                                    });
                                                }
                                                return {
                                                    skuList: x,
                                                    paySn: n || i,
                                                    parentOrderSn: u.length > 0 ? u[0] : i,
                                                    type: r,
                                                    parentOrderSnList: u,
                                                    activityOrderList: c,
                                                    hasFailedSubOrder: s,
                                                    isMultiActivity: C
                                                };
                                            }
                                        );
                                    },
                                    function (e) {
                                        if (e.unifyErrorMsg === r.kd && e.requestCostTime < 3000) {
                                            that.__showToast({
                                                title: '创建订单失败，请升级微信版本'
                                            });
                                        }
                                        r.J.trigger(156, true);
                                        return Promise.reject(e);
                                    }
                                );
                            }
                        );
                    }
                }
            );
        }
        (0, r.aJ)({
            msg: 'submit goodsList is empty'
        });
    }),
    reportAfterCreateOrder: (0, r._)(function () {
        var e;
        var i;
        var that = this;
        var o = (0, r.k)(that.$currentPage, '$query._x_request_id') || '';
        var a = (0, r.k)(that, 'orderInfo.parentOrderSnList') || [];
        return (0, r.D)(function () {
            if (a.length > 0) {
                return (0, r.a8)(
                    that
                        .$baseRequest(
                            t(
                                t({}, v.r),
                                {},
                                {
                                    data: {
                                        requestId: o,
                                        orderSnList: a,
                                        parentDetailList: (0, r.k)(that, 'orderInfo.activityOrderList') || [],
                                        ocMktTrSc: that.recUniversalSrc,
                                        parentOrderSn: (0, r.k)(that, 'orderInfo.parentOrderSn') || '',
                                        ocMktTrSubSc: (null === (e = null == that ? void 0 : that.$currentPage) || void 0 === e ? void 0 : e.$query._x_sub_universal_src) || '',
                                        rfPid: (null === (i = null == that ? void 0 : that.$currentPage) || void 0 === i ? void 0 : i.$query.refer_page_id) || ''
                                    }
                                }
                            )
                        )
                        .catch(r.e)
                );
            }
        });
    }),
    showSuccessPop() {
        this.setData({
            paySuccessVisible: true
        });
    },
    hideSuccessPopup() {
        this.setData({
            paySuccessVisible: false
        });
    },
    onShareOrderReport: (0, r._)(function () {
        var e;
        var i;
        var n;
        var that = this;
        return (0, r.d)(
            function () {
                if (!that.orderShareTicket) {
                    return (0, r.a8)(
                        null ===
                            (n =
                                null === (e = that.loadShareImageUrl) || void 0 === e
                                    ? void 0
                                    : e.call(that, that.activityNo, null === (i = that.orderInfo) || void 0 === i ? void 0 : i.parentOrderSn)) || void 0 === n
                            ? void 0
                            : n.catch(r.e)
                    );
                }
            },
            function () {
                that.$baseRequest(
                    t(
                        t({}, P.s),
                        {},
                        {
                            data: {
                                ticket: that.orderShareTicket,
                                clickShare: true
                            }
                        }
                    )
                ).catch(r.e);
            }
        );
    }),
    closePayTimeoutPop() {
        this.setData({
            payTimeoutVisible: false
        });
    },
    dm() {
        var { skuGoodsList: e, relativesSkuGoodsList: r, relativesAddressInfo: i, addressId: n, addressSnapshotId: o } = this;
        var a = e
            .filter((e) => e.goodsNum && !this.isSkuDisable(e))
            .map((e) => ({
                goodsId: e.goodsId,
                skuId: e.skuId,
                goodsNumber: e.goodsNum
            }));
        if (this.dU && this.dU()) {
            a = a.map((e) =>
                t(
                    t({}, e),
                    {},
                    {
                        addressId: n || 0,
                        addressSnapshotId: o || 0
                    }
                )
            );
            var d = r
                .filter((e) => e.goodsNum && !this.isSkuDisable(e))
                .map((e) => ({
                    goodsId: e.goodsId,
                    skuId: e.skuId,
                    goodsNumber: e.goodsNum,
                    addressId: i.addressId || 0,
                    addressSnapshotId: i.addressSnapshotId || 0
                }));
            a.push(...d);
        }
        return a;
    },
    dn() {
        var { groupBuyParams: e, activityNo: i, skuGoodsList: o } = this;
        var a = {
            activity_no: i,
            goods_id: (0, r.k)(o, '0.goodsId'),
            order_group_sn: null == e ? void 0 : e.gamePlaySn
        };
        return (0, r.b)(
            t(
                t({}, n.g),
                {},
                {
                    data: t({}, a)
                }
            )
        );
    },
    dp() {
        var { skuGoodsList: e, goodsMap: t } = this;
        return e
            .filter((e) => !this.isSkuDisable(e))
            .some((e) => {
                var { goodsId: r } = e;
                return !!t[r].giftConfigured;
            });
    },
    getGivingGamePlaySn() {
        var { skuGoodsList: e, activityNo: i } = this;
        return (0, r.b)(
            t(
                t({}, g.p),
                {},
                {
                    data: {
                        activityNo: i,
                        orderingGoodsList: e
                            .filter((e) => !this.isSkuDisable(e))
                            .map((e) => ({
                                goodsId: e.goodsId,
                                skuId: e.skuId,
                                goodsNum: e.goodsNum
                            }))
                    }
                }
            )
        );
    },
    dq: (0, r._)(function () {
        var e;
        var that = this;
        if (that.displayType === r.bG.pointMall) {
            var o = (that.skuGoodsList || [])[0];
            return o
                ? (0, r.f)(
                      i.a.call(that, {
                          collectionActivityNo: that.activityNo,
                          goodsId: o.goodsId
                      }),
                      function (o) {
                          i.b.call(
                              that,
                              t(
                                  t({}, o),
                                  {},
                                  {
                                      orderSn: null === (e = that.orderInfo) || void 0 === e ? void 0 : e.parentOrderSn,
                                      userNo: (0, r.ae)()
                                  }
                              )
                          );
                      }
                  )
                : void 0;
        }
    }),
    dr() {
        var e;
        var t;
        this.hideSuccessPopup();
        if (null === (e = this.orderInfo) || void 0 === e ? void 0 : e.parentOrderSn) {
            var i = {
                order_sn: this.orderInfo.parentOrderSn,
                is_from_order_checkout: true
            };
            (this.dt() ? r.dz : r.O)({
                url: r.L.orderDetail,
                params: i
            });
            null === (t = this.afterForwardNextPage) || void 0 === t || t.call(this);
        }
    },
    ds() {
        var e;
        var { orderAmountVO: t = {}, activityNo: i, groupBuyParams: n, isShare: o, skuGoodsList: a } = this;
        if (null === (e = this.orderInfo) || void 0 === e ? void 0 : e.parentOrderSn) {
            var d = t.orderAmount;
            var s = Math.round(100 * parseFloat(d));
            var u = {
                order_group_sn: null == n ? void 0 : n.gamePlaySn,
                order_sn: this.orderInfo.parentOrderSn,
                collection_activity_no: i,
                target_goods_ids: null == n ? void 0 : n.goodsId,
                cost_amount: s,
                sku_id: a[0].skuId,
                is_share: o
            };
            (this.dt() ? r.dz : r.O)({
                url: r.L.groupBuyDetail,
                params: u
            });
            if (this.afterForwardNextPage) {
                this.afterForwardNextPage();
            }
        }
    },
    dt() {
        return !!this.pageProperties;
    }
};
exports.a = t(t({}, b), L);
exports.s = (0, r.b$)(
    t(
        t({}, b),
        {},
        {
            m: L
        }
    )
);
