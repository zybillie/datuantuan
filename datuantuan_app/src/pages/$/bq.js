Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.d = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../@babel/runtime/a');
var s = require('../../c');
var i = require('./jk.js');
var r = require('./jt.js');
var a = require('./k3.js');
var d = require('./k0.js');
var o = require('./iu.js');
var n = require('./ir.js');
var l = require('./ix.js');
var u = require('./f4.js');
var c = require('./ln.js');
var v = (e) => {
    var t = {};
    return e.reduce((e, s) => (t[s] || (e.push(s), (t[s] = true)), e), []);
};
var h = {
    data: {
        expressType: '',
        expressList: [],
        displayCustomList: [],
        addressId: 0,
        name: '',
        mobile: '',
        addressStr: '',
        cityId: '',
        districtId: '',
        provinceId: '',
        city: '',
        district: '',
        province: '',
        addressSnapshotId: 0,
        showChangeAddress: false,
        noMentionAddress: false,
        addressInfoVo: {},
        noShippingAddress: {},
        noShippingCities: {},
        collectionSiteNo: '',
        curCustomIndex: -1,
        isShowCustomSelectPanel: false,
        curOptionList: [],
        CUSTOM_TYPE: s.bF,
        EXPRESS_TYPE: s.bE,
        ADDRESS_INVALID_TYPE: u.A,
        selfAddressInfo: {
            invalidType: u.A.VALID,
            invalidTip: ''
        },
        showAddressSelector: false
    },
    defaultCustomAddress: {
        name: '',
        mobile: '',
        addressStr: ''
    }
};
var p = {
    openCustomSelectPanel(e) {
        var { index: t } = (0, s.g)(e);
        var { displayCustomList: i } = this;
        this.setData({
            isShowCustomSelectPanel: true,
            curCustomIndex: t,
            curOptionList: i[t].optionList || []
        });
    },
    closeCustomSelectPanel() {
        this.setData({
            isShowCustomSelectPanel: false
        });
    },
    selectOptionItem(e) {
        var { value: t, index: i } = (0, s.g)(e);
        var { displayCustomList: r } = this;
        r[i].value = t;
        this.setData({
            displayCustomList: r
        });
    },
    handleInput(e) {
        var { key: i, value: r } = (0, s.g)(e);
        this.setData(t({}, i, r));
    },
    handleCustomImgChange(e) {
        var { customItemIndex: i, imgList: r } = (0, s.g)(e);
        this.setData(t({}, 'displayCustomList[' + i + '].imageList', r));
    },
    loadDefaultMentionAddress: (0, s._)(function (t) {
        var i;
        var r;
        var d;
        var that = this;
        var { activityNo: l } = that;
        var u = {};
        var c = t ? [t] : (0, s.aF)(() => JSON.parse(s.w.getStorageSync('20') || '[]'), []);
        return (0, s.d)(
            function () {
                if (l && c.length) {
                    return (0, s.f)(null === (i = that.tryGetLocation) || void 0 === i ? void 0 : i.call(that), function () {
                        return (0, s.f)(
                            (0, s.b)(
                                e(
                                    e({}, n.g),
                                    {},
                                    {
                                        data: {
                                            collectionSiteNos: c,
                                            collectionActivityNo: l,
                                            locationId: that.locationId || null
                                        }
                                    }
                                )
                            ).catch((e) => {
                                throw e;
                            }),
                            function (e) {
                                u =
                                    null === (d = null === (r = null == (e = e || {}) ? void 0 : e.result) || void 0 === r ? void 0 : r.addressInfoList) || void 0 === d
                                        ? void 0
                                        : d[0];
                            }
                        );
                    });
                }
            },
            function () {
                var t = null == u ? void 0 : u.siteNo;
                return (0, s.f)(that.loadMentionAddressTip(t), function (s) {
                    that.setData({
                        addressInfoVo: e(e({}, (0, a.f)(u)), s),
                        collectionSiteNo: t
                    });
                });
            }
        );
    }),
    changeMentionAddress() {
        var e;
        var t;
        var i;
        var { noMentionAddress: r, activityNo: a, collectionSiteNo: d, subActivityType: o } = this;
        r
            ? this.__showToast({
                  title: '无可用' + (o === s.S.COMMUNITY_PUBLIC ? '服务小区' : '自提点') + '，请联系团长解决'
              })
            : ((0, s.k)(this, '$currentPage.$eventChannel') &&
                  (null === (e = this.$currentPage) || void 0 === e || e.$eventChannel.cancel(292),
                  null === (t = this.$currentPage) ||
                      void 0 === t ||
                      t.$eventChannel.emitPromise(292, {
                          siteNo: d
                      }),
                  s.J.cancel(293),
                  null === (i = this.$currentPage) ||
                      void 0 === i ||
                      i.$addNextShowCallback(() => {
                          var e;
                          null === (e = this.$currentPage) ||
                              void 0 === e ||
                              e.$eventChannel.on(293, (e) => {
                                  var { siteNo: t } = e;
                                  this.loadDefaultMentionAddress(t);
                              });
                      })),
              (0, s.O)({
                  url: s.L.mentionAdress,
                  params: {
                      collection_activity_no: a,
                      is_community_activity: o === s.S.COMMUNITY_PUBLIC ? 1 : ''
                  }
              }));
    },
    initAddress: (0, s._)(function () {
        var that = this;
        that.cP('loadAddressId');
        return (0, s.A)(d.l, function (t) {
            var i;
            that.cP('loadAddressId');
            if (t) {
                var { addressId: r, addressValue: a, mobile: d, contact: o, defaultAddressId: n } = t || {};
                i = n || r || 0;
                that.defaultCustomAddress = {
                    name: o || '',
                    mobile: d || '',
                    addressStr: a || ''
                };
            }
            i || (i = (0, s.aF)(() => s.w.getStorageSync('12'), 0));
            return (0, s.a8)(that.loadDefaultAddress(i, !!i));
        });
    }),
    loadDefaultAddress: (0, s._)(function (t, i) {
        if (void 0 === i) {
            i = false;
        }
        var r;
        var d;
        var that = this;
        null === (r = that.cP) || void 0 === r || r.call(that, 'loadLastAddress');
        return (0, s.f)((0, a.l)(t), function (t) {
            null === (d = that.cP) || void 0 === d || d.call(that, 'loadLastAddress');
            return (0, s.D)(function () {
                if (t && t.addressId) {
                    var { name: r, mobile: a, addressStr: d } = t || {};
                    return (0, s.f)(that.getCostTemplate(t.addressSnapshotId), function (s) {
                        that.setData(
                            e(
                                e({}, t),
                                {},
                                {
                                    selfAddressInfo: e(e({}, t), s)
                                }
                            )
                        );
                        if (i) {
                            that.defaultCustomAddress = {
                                name: that.defaultCustomAddress.name || r,
                                mobile: that.defaultCustomAddress.mobile || a,
                                addressStr: that.defaultCustomAddress.addressStr || d
                            };
                        }
                    });
                }
            });
        });
    }),
    chooseAddress(e) {
        var { reSubmit: t = false } = void 0 === e ? {} : e;
        return 'relatives' === this.actionAddressType ? (this.changeRelativesAddress(), void this.c2()) : this._overWriteChooseAddress(t);
    },
    _overWriteChooseAddress(e) {
        var t;
        if (void 0 === e) {
            e = false;
        }
        s.J.cancel(126);
        null === (t = this.$currentPage) ||
            void 0 === t ||
            t.$addNextShowCallback(() => {
                var that = this;
                s.J.listen(
                    126,
                    (0, s._)(function (i) {
                        var r;
                        var a;
                        var d;
                        var o;
                        var n = false;
                        s.J.cancel(126);
                        var l = Date.now();
                        return (0, s.d)(
                            function () {
                                if (i) {
                                    return i === (null === (r = that.relativesAddressInfo) || void 0 === r ? void 0 : r.addressId)
                                        ? (that.$addNextShowCallback(() => {
                                              that.__showToast({
                                                  title: '不可选择重复的地址'
                                              });
                                          }),
                                          void (n = true))
                                        : (0, s.a8)(that.loadDefaultAddress(i));
                                }
                                that.clearAddress();
                            },
                            function (i) {
                                return n
                                    ? i
                                    : (0, s.f)(null === (a = that.updateOrderAmount) || void 0 === a ? void 0 : a.call(that), function () {
                                          null === (d = that.cR) || void 0 === d || d.call(that, 'addressChange', Date.now() - l);
                                          if (e) {
                                              null === (o = that.submit) || void 0 === o || o.call(that);
                                          }
                                      });
                            }
                        );
                    })
                );
            });
        this.forwardAddressPage(this.addressId, e);
        this.c2();
    },
    forwardAddressPage(e, t) {
        if (void 0 === t) {
            t = false;
        }
        var { noShippingAddress: i, noShippingCities: r } = this;
        s.J.cancel(149);
        s.J.trigger(149, {
            noShippingAddress: i,
            noShippingCities: r
        });
        (0, s.O)({
            url: s.L.address,
            params: {
                choosed_id: e || '',
                need_check_no_shipping: 1,
                address_scene: t ? 1 : ''
            }
        });
        this.c2();
    },
    clearAddress() {
        this.setData({
            addressId: 0,
            name: '',
            mobile: '',
            addressStr: '',
            cityId: '',
            districtId: '',
            provinceId: '',
            city: '',
            district: '',
            province: '',
            addressSnapshotId: 0,
            selfAddressInfo: {
                invalidType: u.A.VALID,
                invalidTip: ''
            }
        });
    },
    c2() {
        this.setData({
            showChangeAddress: false
        });
        this.actionAddressType = '';
    },
    getDefaultCustomValueFromAddress(t) {
        if (void 0 === t) {
            t = [];
        }
        var { name: i = '', mobile: r = '', addressStr: a = '' } = this.defaultCustomAddress || {};
        return 0 === t.length
            ? []
            : t.map((t) => {
                  var d = t.value;
                  t.type === s.bF.ADDRESS ? (d = d || a) : t.type === s.bF.PHONE ? (d = d || r) : t.type === s.bF.USER_NAME && (d = d || i);
                  return e(
                      e({}, t),
                      {},
                      {
                          value: t.value || d
                      }
                  );
              });
    },
    c3(e) {
        if (void 0 === e) {
            e = {};
        }
        var that = this;
        var { expressType: i, isCustomEmpty: r, customList: a = [], intraCityCostInfo: d } = e || {};
        var o = a;
        var n = false;
        if (a.filter((e) => (0, s.hD)(e.type)).length >= 3) {
            n = true;
            o = a.filter((e) => !(0, s.hD)(e.type));
        }
        if (!r && null !== r && a.length <= 0) {
            n = true;
        }
        var l = (0, s.k)(d || {}, 'intraCityTemplateDesc') || '';
        this.setData(
            {
                expressType: i,
                displayCustomList: this.getDefaultCustomValueFromAddress(o),
                showAddressSelector: n,
                cityDeliveryDesc: l,
                intraCityCostInfo: d || {}
            },
            (0, s._)(function () {
                if (o.filter((e) => !(0, s.hD)(e.type)).length > 0 || i === s.bE.mention) {
                    that.loadDefaultVal();
                }
                return (0, s.f)(that.getCostTemplate(that.selfAddressInfo.addressSnapshotId), function (e) {
                    if (e) {
                        var s = Object.keys(e).reduce((t, s) => ((t['selfAddressInfo.' + s] = e[s]), t), {});
                        that.setData(s);
                    }
                });
            })
        );
    },
    getCostTemplate(e) {
        if (void 0 === e) {
            e = 0;
        }
        return this._overWriteGetCostTemplate(e);
    },
    _overWriteGetCostTemplate: (0, s._)(function (t) {
        if (void 0 === t) {
            t = 0;
        }
        var that = this;
        var { activityNo: r, expressType: a, skuGoodsList: d } = that;
        if (a === s.bE.express) {
            return (0, s.f)(
                (0, s.b)(
                    e(
                        e({}, o.q),
                        {},
                        {
                            data: {
                                activityNo: r,
                                addressSnapshotId: t,
                                goodsIdList: v(d.map((e) => e.goodsId))
                            }
                        }
                    )
                ).catch(s.e),
                function (e) {
                    if (null == e ? void 0 : e.result) {
                        var { noShippingAreas: t = [], cityIdBlackList: s = [], regionCheckResult: r = u.A.VALID, regionCheckTips: a = '' } = e.result;
                        var d = t.reduce((e, t) => ((e[t] = true), e), {});
                        var o = s.reduce((e, t) => ((e[t] = true), e), {});
                        that.setData({
                            noShippingAddress: d,
                            noShippingCities: o
                        });
                        return {
                            invalidType: r,
                            invalidTip: r !== u.A.VALID && a ? a : ''
                        };
                    }
                    return {
                        invalidType: u.A.VALID,
                        invalidTip: ''
                    };
                }
            );
        }
    }),
    c4(e) {
        return this._overWriteClickLogisticsTab(e);
    },
    _overWriteClickLogisticsTab(t) {
        var i;
        var r;
        var that = this;
        var { item: d, index: o } = (0, s.g)(t);
        var { expressList: n, expressType: l } = this;
        if (l === d.expressType) {
            return null;
        }
        var u = {};
        if (null === (i = this.dU) || void 0 === i ? void 0 : i.call(this)) {
            u = null === (r = this.dV) || void 0 === r ? void 0 : r.call(this);
        }
        this.setData(
            e(
                e({}, u),
                {},
                {
                    expressType: d.expressType
                }
            ),
            (0, s._)(function () {
                var e;
                var t;
                var i = Date.now();
                return (0, s.f)(null === (e = that.updateOrderAmount) || void 0 === e ? void 0 : e.call(that), function () {
                    null === (t = that.cR) || void 0 === t || t.call(that, 'expressTypeChange', Date.now() - i);
                    that.c3(n[o]);
                });
            })
        );
    },
    loadDefaultVal: (0, s._)(function () {
        var t;
        var i;
        var that = this;
        return (0, s.d)(
            function () {
                if (!(that.expressType !== s.bE.mention || (that.collectionSiteNo && (null === (t = that.addressInfoVo) || void 0 === t ? void 0 : t.siteNo)))) {
                    return (0, s.a8)(null === (i = that.tryGetLocation) || void 0 === i ? void 0 : i.call(that));
                }
            },
            function () {
                return (0, s.f)(
                    (0, s.b)(
                        e(
                            e({}, r.q),
                            {},
                            {
                                data: {
                                    collectionActivityNo: that.activityNo,
                                    locationId: that.locationId || null
                                }
                            }
                        )
                    ).catch(s.e),
                    function (t) {
                        var { customInputValueItemList: i, mentionAddressInfo: r } = (t || {}).result || {};
                        var { expressType: o, displayCustomList: n } = that;
                        if (n.filter((e) => !(0, s.hD)(e.type)).length > 0 && i && i.length) {
                            var { displayCustomList: l } = that;
                            that.setData({
                                displayCustomList: l.map((t) => {
                                    if (!(0, s.hD)(t.type)) {
                                        var r = i.find((e) => e.name === t.name && !(0, s.hD)(e.type));
                                        var a = r ? r.value : '';
                                        if (
                                            (t.type === s.bF.OPTION && r && !(t.optionList || []).includes(r.value)) ||
                                            (t.type === s.bF.NUMBER_FILL_IN && r && !/^[0-9]*$/.test(r.value))
                                        ) {
                                            a = '';
                                        }
                                        return e(
                                            e({}, t),
                                            {},
                                            {
                                                value: t.value || a
                                            }
                                        );
                                    }
                                    return t;
                                })
                            });
                        }
                        return (function () {
                            if (o === s.bE.mention) {
                                var { addressInfoVo: t, collectionSiteNo: i } = that;
                                return (null == t ? void 0 : t.siteNo) && i
                                    ? null
                                    : (0, s.D)(function () {
                                          if (r && r.siteNo) {
                                              var t = r.siteNo;
                                              return (0, s.f)(that.loadMentionAddressTip(t), function (i) {
                                                  that.setData({
                                                      addressInfoVo: e(e({}, (0, a.f)(r)), i),
                                                      collectionSiteNo: t
                                                  });
                                                  s.w
                                                      .setStorage({
                                                          key: '20',
                                                          data: JSON.stringify([t])
                                                      })
                                                      .catch(s.e);
                                              });
                                          }
                                          that.loadMentionAddress();
                                      });
                            }
                        })();
                    }
                );
            }
        );
    }),
    loadMentionAddress: (0, s._)(function () {
        var t;
        var that = this;
        return (0, s.f)(null === (t = that.tryGetLocation) || void 0 === t ? void 0 : t.call(that), function () {
            return (0, s.f)(
                (0, s.b)(
                    e(
                        e({}, i.g),
                        {},
                        {
                            data: {
                                collectionActivityNo: that.activityNo,
                                pageSize: 5,
                                pageNo: 1,
                                locationId: that.locationId || null
                            }
                        }
                    )
                ).catch((e) => {
                    throw e;
                }),
                function (t) {
                    var i = ((null == t ? void 0 : t.result) || {}).addressInfoList || [];
                    return (0, s.d)(
                        function () {
                            if (1 === i.length && that.subActivityType !== s.S.COMMUNITY_PUBLIC) {
                                var t = i[0].siteNo;
                                return (0, s.f)(that.loadMentionAddressTip(t), function (d) {
                                    that.setData({
                                        addressInfoVo: e(e({}, (0, a.f)(i[0])), d),
                                        collectionSiteNo: t
                                    });
                                    s.w
                                        .setStorage({
                                            key: '20',
                                            data: JSON.stringify([t])
                                        })
                                        .catch(s.e);
                                });
                            }
                        },
                        function () {
                            if (0 === i.length) {
                                that.setData({
                                    noMentionAddress: true
                                });
                            }
                        }
                    );
                }
            );
        });
    }),
    c5: (0, s._)(function () {
        var that = this;
        var { collectionSiteNo: t, addressInfoVo: i = {} } = that;
        if (t && i.siteName && that.subActivityType === s.S.COMMUNITY_PUBLIC) {
            return (0, s.f)(that.loadMentionAddressTip(t), function (t) {
                var { startDeliveryNumber: s, currPurchaseNumber: r, progressDesc: a, progressPercent: d } = t;
                var o = '';
                var n = false;
                s && s !== r ? (o = '【' + i.siteName + '】拼团中，还差' + (s - r) + '人，拼满发货！') : ((o = '【' + i.siteName + '】拼团中，就差你了，拼满发货！'), (n = true));
                that.setData({
                    cmShareData: {
                        progressDesc: a,
                        progressPercent: d,
                        title: o,
                        isFinish: n
                    }
                });
            });
        }
    }),
    c6() {
        var { expressType: e, addressId: t, selfAddressInfo: i } = this;
        return !(
            e === s.bE.express &&
            (t && i.invalidType === u.A.NO_SHIPPING
                ? (this.setData({
                      showChangeAddress: true
                  }),
                  1)
                : this.dW &&
                  !this.dW() &&
                  (this.setData({
                      showChangeAddress: true
                  }),
                  (this.actionAddressType = 'relatives'),
                  1))
        );
    },
    c7() {
        var { expressType: e, addressId: t, selfAddressInfo: i } = this;
        return !(
            e === s.bE.express &&
            (t && i.invalidType === u.A.INVALID_VAL
                ? (this.chooseAddress({
                      reSubmit: true
                  }),
                  1)
                : this.dX &&
                  !this.dX() &&
                  (this.changeRelativesAddress({
                      reSubmit: true
                  }),
                  1))
        );
    },
    loadMentionAddressTip: (0, s._)(function (t) {
        var { activityNo: i } = this;
        return i && t
            ? (0, s.f)(
                  this.$baseRequest(
                      e(
                          e({}, l.q),
                          {},
                          {
                              data: {
                                  activitySiteNo: t,
                                  activityNo: i
                              }
                          }
                      )
                  ).catch(s.e),
                  function (e) {
                      var t = (0, s.k)(e, 'result.startDeliveryNumber') || 0;
                      var i = (0, s.k)(e, 'result.currPurchaseNumber') || 0;
                      return {
                          tip: (0, s.k)(e, 'result.activitySiteTip') || '',
                          showProgress: t > 0,
                          startDeliveryNumber: t,
                          currPurchaseNumber: i,
                          progressDesc: t > 0 ? (i < t ? '还差' + (t - i) + '件起送' : '已达到起送件数') : '',
                          progressPercent: t > 0 ? Math.min((i / t) * 100, 100) : 0
                      };
                  }
              )
            : {
                  tip: '',
                  showProgress: false,
                  progressDesc: '',
                  progressPercent: 0
              };
    })
};
exports.a = e(
    e(
        {
            mixins: [c.l]
        },
        h
    ),
    p
);
exports.d = (0, s.b$)(
    e(
        e(
            {
                b: [c.a]
            },
            h
        ),
        {},
        {
            m: p
        }
    )
);
