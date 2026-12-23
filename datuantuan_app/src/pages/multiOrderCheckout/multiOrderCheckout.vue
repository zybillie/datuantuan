<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="openBackDialog" :title="pageDisplayInfo.title"></el>
            <v class="gk">
                <block v-if="showAddressSelector || commonExpressCustomList.length > 0">
                    <fk :addressInfo="selfAddressInfo" @chooseAddress="chooseAddress" externalClass="bjf" v-if="hasLogisticsActivity && showAddressSelector"></fk>
                    <fl
                        :addressInfo="selfAddressInfo"
                        @chooseAddress="chooseAddress($event, { customListPath: 'commonExpressCustomList' })"
                        @inputChange="handleCustomInput($event, { customListPath: 'commonExpressCustomList' })"
                        data-custom-list-path="commonExpressCustomList"
                        :displayCustomList="commonExpressCustomList"
                        headTitleClass="bjg"
                        :showAddressSelector="showAddressSelector"
                        v-else
                    ></fl>
                </block>
                <fv @update="dP" :realNameCardInfo="realNameCardInfo" v-if="needIdCard"></fv>
                <v style="width: 100%; height: 24rpx" v-else></v>
                <fp
                    :activityInfo="activityMap[item.activityNo]"
                    :activityItem="item"
                    @changeMentionAddress="
                        changeMentionAddress($event, {
                            activityIdx: index,
                            activityNo: item.activityNo,
                            customListPath: 'activityMap.' + item.activityNo + '.displayCustomList',
                            tagId: 'validActivity' + index
                        })
                    "
                    @countChange="
                        handleCountChange($event, {
                            activityIdx: index,
                            activityNo: item.activityNo,
                            customListPath: 'activityMap.' + item.activityNo + '.displayCustomList',
                            tagId: 'validActivity' + index
                        })
                    "
                    @customImgChange="
                        handleCustomImgChange($event, {
                            activityIdx: index,
                            activityNo: item.activityNo,
                            customListPath: 'activityMap.' + item.activityNo + '.displayCustomList',
                            tagId: 'validActivity' + index
                        })
                    "
                    @customInput="
                        handleCustomInput($event, {
                            activityIdx: index,
                            activityNo: item.activityNo,
                            customListPath: 'activityMap.' + item.activityNo + '.displayCustomList',
                            tagId: 'validActivity' + index
                        })
                    "
                    @openCustomSelectPanel="
                        openCustomSelectPanel($event, {
                            activityIdx: index,
                            activityNo: item.activityNo,
                            customListPath: 'activityMap.' + item.activityNo + '.displayCustomList',
                            tagId: 'validActivity' + index
                        })
                    "
                    @openExpressChoosePanel="
                        openExpressChoosePanel($event, {
                            activityIdx: index,
                            activityNo: item.activityNo,
                            customListPath: 'activityMap.' + item.activityNo + '.displayCustomList',
                            tagId: 'validActivity' + index
                        })
                    "
                    @openPromotionDisplayPanel="
                        openPromotionDisplayPanel($event, {
                            activityIdx: index,
                            activityNo: item.activityNo,
                            customListPath: 'activityMap.' + item.activityNo + '.displayCustomList',
                            tagId: 'validActivity' + index
                        })
                    "
                    @openRemarkEditPanel="
                        openRemarkEditPanel($event, {
                            activityIdx: index,
                            activityNo: item.activityNo,
                            customListPath: 'activityMap.' + item.activityNo + '.displayCustomList',
                            tagId: 'validActivity' + index
                        })
                    "
                    :data-activity-idx="index"
                    :data-activity-no="item.activityNo"
                    :data-custom-list-path="'activityMap.' + item.activityNo + '.displayCustomList'"
                    :id="'validActivity' + index"
                    v-for="(item, index) in validActivityList"
                    :key="index"
                ></fp>
                <v class="bjh" v-if="invalidActivityList.length > 0">以下商品无法合并支付</v>
                <e :log="tracking.INVALID_ACTIVITY_LIST" v-if="invalidActivityList.length > 0">
                    <e :log="tracking.INVALID_ACTIVITY_ITEM" v-for="(item, index) in invalidActivityList" :key="index">
                        <fp disabled :activityInfo="activityMap[item.activityNo]" :activityItem="item"></fp>
                    </e>
                </e>
                <v class="bjk">
                    <bn :checked="kttIsAgree" :isB="false" wrapStyle="padding: 24rpx"></bn>
                </v>
                <v class="bjl">
                    <v class="bjm" v-if="hasLadderPriceGoods"></v>
                    <t></t>
                </v>
                <v class="bjn">
                    <v class="gr" v-if="hasLadderPriceGoods">本订单含参与阶梯价优惠商品，截团后为您退还阶梯价差价</v>
                    <bn @checkboxChange="checkboxChange" :checked="kttIsAgree" :isB="false" wrapStyle="padding: 24rpx"></bn>
                    <e useNew :log="tracking.BOTTOM_PAY_BAR">
                        <v class="bjo">
                            <v class="avd">
                                <block v-if="useOrderAmountVO && orderAmountVO.orderAmount">
                                    <v class="bjp">
                                        <text>实际支付：</text>
                                        <text class="di">¥</text>
                                        <text class="g5">{{ orderAmountVO.orderAmount || 0 }}</text>
                                    </v>
                                    <v class="bjq" v-if="orderAmountVO.couponPriceYuan > 0">
                                        <text>已优惠¥{{ orderAmountVO.couponPriceYuan }}</text>
                                    </v>
                                </block>
                            </v>
                            <v
                                @tap.native="submit"
                                :class="'lf ' + ((needIdCard && !realNameCardInfo.cardSnapshotId) || !useOrderAmountVO || !orderAmountVO.orderAmount ? 'b' : '')"
                            >
                                {{ pageDisplayInfo.payBtn }}
                            </v>
                        </v>
                    </e>
                    <t></t>
                </v>
                <v @tap.native.stop.prevent="cX" class="bjt" v-if="showDisableOperateMask"></v>
            </v>
            <fm
                @change="handleExpressTypeChange"
                @close="closeExpressChoosePanel"
                :expressList="expressChoosePanel.data.expressList"
                :expressType="expressChoosePanel.data.expressType"
                :show="expressChoosePanel.show"
            ></fm>
            <fn @change="handleRemarkChange" @close="closeRemarkEditPanel" :buyerMemo="remarkEditPanel.data.buyerMemo" :show="remarkEditPanel.show"></fn>
            <fo
                @close="closePromotionDisplayPanel"
                :displayPromotionList="promotionDisplayPanel.data.displayPromotionList"
                :show="promotionDisplayPanel.show"
                :totalPromotionPriceYuan="promotionDisplayPanel.data.totalPromotionPriceYuan"
            ></fo>
            <fs
                @close="closeCustomSelectPanel"
                @selectOptionItem="selectOptionItem"
                :optionList="customSelectPanel.curCustomItem.optionList"
                :show="customSelectPanel.show"
                :title="customSelectPanel.curCustomItem.name"
                :value="customSelectPanel.curCustomItem.value"
            ></fs>
            <fq :activityList="paySuccessPop.activityList" @close="forwardOrderListToC" :tracking="tracking" v-if="paySuccessVisible"></fq>
            <fr @close="closePayTimeoutPop" v-if="payTimeoutVisible"></fr>
            <ft
                @closeOrder="closeOrderToPay"
                @goDetail="goDetailToPay"
                @reCheckout="reCheckoutToPay"
                @rePay="rePayToPay"
                :endTime="waitToPayEndTime"
                :orderActivityList="waitToPayPop.orderActivityList"
                :waitToPaySaleTipMap="waitToPaySaleTipMap"
                v-if="waitToPayPop.show"
            ></ft>
            <an id="_wxModal"></an>
            <a1 @close="hideAuthSignProtocol" @success="X" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
            <fu id="riskBigAmountPanel" :totalAmountYuan="orderAmountVO.orderAmount"></fu>
        </r>
    </view>
</template>

<script>
var t = require('../../@babel/runtime/w');
var e = require('../../@babel/runtime/a');
var i = require('../../c');
var a = require('../$/a5');
var r = require('../$/fx');
var s = require('../$/au');
var o = require('../$/u');
var n = require('../$/jk');
var d = require('../$/jt');
var c = require('../$/k3');
var u = require('../$/k0');
var l = require('../$/ir');
var v = require('../$/ix');
var p = require('../$/f4');
var y = require('../$/ln');
var f = require('../$/iy');
var h = require('../$/k4');
var m = require('../$/f7');
var g = require('../$/lo');
var P = require('../$/lq');
var S = require('../$/lh');
var I = require('../$/k5');
var L = require('../$/i2');
var _ = require('../$/is');
var A = require('../$/ff');
var T = require('../$/k1');
var k = require('../$/lr');
var N = require('../$/lp');
require('../../n/bh/a');
var C = {
    data: {
        CUSTOM_TYPE: i.bF,
        EXPRESS_TYPE: i.bE,
        ADDRESS_INVALID_TYPE: p.A,
        expressChoosePanel: {
            show: false,
            data: {
                expressList: []
            }
        },
        hasLogisticsActivity: false,
        showAddressSelector: false,
        selfAddressInfo: {
            invalidType: p.A.VALID,
            invalidTip: ''
        },
        noShippingAddress: {},
        noShippingCities: {},
        noMentionAddress: false,
        addressInfoVo: {},
        commonExpressCustomList: [],
        customSelectPanel: {
            show: false,
            customListPath: '',
            curCustomIndex: 0,
            curCustomItem: {}
        }
    },
    defaultCustomAddress: {
        name: '',
        mobile: '',
        addressStr: ''
    }
};
var D = {
    openExpressChoosePanel(t) {
        var { activityIdx: e } = (0, i.g)(t);
        var { validActivityList: a, activityMap: r } = this;
        var { activityNo: s } = (0, i.k)(a, '[' + e + ']') || {};
        var { expressType: o, expressList: n } = (0, i.k)(r, s) || {};
        if (s) {
            this.setData({
                expressChoosePanel: {
                    show: true,
                    data: {
                        activityNo: s,
                        expressType: o,
                        expressList: n
                    }
                }
            });
        }
    },
    closeExpressChoosePanel() {
        this.setData({
            expressChoosePanel: {
                show: false,
                data: {
                    expressList: []
                }
            }
        });
    },
    handleExpressTypeChange: (0, i._)(function (a) {
        var that = this;
        var { expressType: s } = (0, i.g)(a);
        var { activityNo: o = '', expressType: n } = that.expressChoosePanel.data;
        that.closeExpressChoosePanel();
        if (s !== n) {
            return (0, i.f)(that.$setDataAsync(e({}, 'activityMap.' + o + '.expressType', s)), function () {
                return (0, i.n)(
                    (0, i.o)(
                        function () {
                            return (0, i.a8)(
                                that.__executeWithLoading(
                                    {
                                        delay: 500
                                    },
                                    that.loadMultiOcInfo
                                )
                            );
                        },
                        function () {
                            var { expressType: e, expressList: a } = that.activityMap[o];
                            var s = that.formatSelectLogisticsInfo(e, a, o);
                            var n = Object.keys(s).reduce((t, e) => ((t['activityMap.' + o + '.' + e] = s[e]), t), {});
                            return (0, i.f)(that.$setDataAsync(n), function () {
                                that.setData(t({}, that.formatCommonLogisticsData(that.validActivityList, that.invalidActivityList, that.activityMap)));
                            });
                        }
                    ),
                    function () {
                        that.loadDefaultVal(o);
                    }
                );
            });
        }
    }),
    openCustomSelectPanel(t) {
        var { index: e, customListPath: a } = (0, i.g)(t);
        var r = (0, i.k)(this, a) || {};
        this.setData({
            customSelectPanel: {
                show: true,
                customListPath: a,
                curCustomIndex: e,
                curCustomItem: (0, i.k)(r, '[' + e + ']')
            }
        });
    },
    closeCustomSelectPanel() {
        this.setData({
            customSelectPanel: {
                show: false,
                customListPath: '',
                curCustomIndex: 0,
                curCustomItem: {}
            }
        });
    },
    selectOptionItem(t) {
        var { value: a } = (0, i.g)(t);
        var { curCustomIndex: r, customListPath: s } = this.customSelectPanel;
        this.setData(e({}, s + '[' + r + '].value', a));
    },
    handleCustomInput(t) {
        var { customIdx: a, value: r, customListPath: s } = (0, i.g)(t);
        this.setData(e({}, s + '[' + a + '].value', r));
    },
    handleCustomImgChange(t) {
        var { customItemIndex: a, imgList: r, customListPath: s } = (0, i.g)(t);
        this.setData(e({}, s + '[' + a + '].imageList', r));
    },
    loadDefaultMentionAddress: (0, i._)(function (a, r) {
        var s;
        var o;
        var n;
        var d;
        var that = this;
        var v = a ? [a] : (0, i.aF)(() => JSON.parse(i.w.getStorageSync('20') || '[]'), []);
        return (0, i.d)(
            function () {
                if (r && v.length) {
                    return (0, i.f)(null === (s = that.tryGetLocation) || void 0 === s ? void 0 : s.call(that), function () {
                        return (0, i.f)(
                            (0, i.b)(
                                t(
                                    t({}, l.g),
                                    {},
                                    {
                                        data: {
                                            collectionSiteNos: v,
                                            collectionActivityNo: r,
                                            locationId: that.locationId || null
                                        }
                                    }
                                )
                            ).catch((t) => {
                                throw t;
                            }),
                            function (t) {
                                d = null === (n = null === (o = null == t ? void 0 : t.result) || void 0 === o ? void 0 : o.addressInfoList) || void 0 === n ? void 0 : n[0];
                            }
                        );
                    });
                }
            },
            function () {
                var a = null == d ? void 0 : d.siteNo;
                return (0, i.f)(that.loadMentionAddressTip(a, r), function (i) {
                    that.setData(
                        e(
                            e(
                                {},
                                'activityMap.' + r + '.addressInfoVo',
                                t(
                                    t({}, (0, c.f)(d)),
                                    {},
                                    {
                                        tip: i
                                    }
                                )
                            ),
                            'activityMap.' + r + '.collectionSiteNo',
                            a
                        )
                    );
                });
            }
        );
    }),
    changeMentionAddress(t) {
        var e;
        var a;
        var r;
        var { activityNo: s } = (0, i.g)(t);
        if (s) {
            var { noMentionAddress: o, collectionSiteNo: n, subActivityType: d } = this.activityMap[s];
            o
                ? this.__showToast({
                      title: '无可用' + (d === i.S.COMMUNITY_PUBLIC ? '服务小区' : '自提点') + '，请联系团长解决'
                  })
                : ((0, i.k)(this, '$currentPage.$eventChannel') &&
                      (null === (e = this.$currentPage) || void 0 === e || e.$eventChannel.cancel(292),
                      null === (a = this.$currentPage) ||
                          void 0 === a ||
                          a.$eventChannel.emitPromise(292, {
                              siteNo: n
                          }),
                      i.J.cancel(293),
                      null === (r = this.$currentPage) ||
                          void 0 === r ||
                          r.$addNextShowCallback(() => {
                              var t;
                              null === (t = this.$currentPage) ||
                                  void 0 === t ||
                                  t.$eventChannel.on(293, (t) => {
                                      var { siteNo: e } = t;
                                      this.loadDefaultMentionAddress(e, s);
                                  });
                          })),
                  (0, i.O)({
                      url: i.L.mentionAdress,
                      params: {
                          collection_activity_no: s,
                          is_community_activity: d === i.S.COMMUNITY_PUBLIC ? 1 : ''
                      }
                  }));
        }
    },
    loadMentionAddress: (0, i._)(function (a) {
        var r;
        var that = this;
        if (!a) {
            return (0, i.f)(null === (r = that.tryGetLocation) || void 0 === r ? void 0 : r.call(that), function () {
                return (0, i.f)(
                    (0, i.b)(
                        t(
                            t({}, n.g),
                            {},
                            {
                                data: {
                                    collectionActivityNo: a,
                                    pageSize: 5,
                                    pageNo: 1,
                                    locationId: that.locationId || null
                                }
                            }
                        )
                    ).catch((t) => {
                        throw t;
                    }),
                    function (r) {
                        var o = ((r && r.result) || {}).addressInfoList || [];
                        var { subActivityType: n } = that.activityMap[a];
                        return (0, i.d)(
                            function () {
                                if (1 === o.length && n !== i.S.COMMUNITY_PUBLIC) {
                                    var r = o[0].siteNo;
                                    return (0, i.f)(that.loadMentionAddressTip(r, a), function (n) {
                                        that.setData(
                                            e(
                                                e(
                                                    {},
                                                    'activityMap.' + a + '.addressInfoVo',
                                                    t(
                                                        t({}, (0, c.f)(o[0])),
                                                        {},
                                                        {
                                                            tip: n
                                                        }
                                                    )
                                                ),
                                                'activityMap.' + a + '.collectionSiteNo',
                                                r
                                            )
                                        );
                                        i.w
                                            .setStorage({
                                                key: '20',
                                                data: JSON.stringify([r])
                                            })
                                            .catch(i.e);
                                    });
                                }
                            },
                            function () {
                                if (0 === o.length) {
                                    that.setData(e({}, 'activityMap.' + a + '.noMentionAddress', true));
                                }
                            }
                        );
                    }
                );
            });
        }
    }),
    loadMentionAddressTip: (0, i._)(function (e, a) {
        return a && e
            ? (0, i.f)(
                  this.$baseRequest(
                      t(
                          t({}, v.q),
                          {},
                          {
                              data: {
                                  activitySiteNo: e,
                                  activityNo: a
                              }
                          }
                      )
                  ).catch(i.e),
                  function (t) {
                      return (0, i.k)(t, 'result.activitySiteTip') || '';
                  }
              )
            : '';
    }),
    initAddress: (0, i._)(function () {
        var that = this;
        that.cP('loadAddressId');
        return (0, i.A)(u.l, function (e) {
            var a;
            that.cP('loadAddressId');
            if (e) {
                var { addressId: r, addressValue: s, mobile: o, contact: n, defaultAddressId: d } = e || {};
                a = d || r || 0;
                that.defaultCustomAddress = {
                    name: n || '',
                    mobile: o || '',
                    addressStr: s || ''
                };
            }
            a || (a = (0, i.aF)(() => i.w.getStorageSync('12'), 0));
            return (0, i.a8)(that.loadDefaultAddress(a, !!a));
        });
    }),
    loadDefaultAddress: (0, i._)(function (t, e) {
        if (void 0 === e) {
            e = false;
        }
        var that = this;
        that.cP('loadLastAddress');
        return (0, i.f)((0, c.l)(t), function (t) {
            that.cP('loadLastAddress');
            if (t && t.addressId) {
                var { name: i, mobile: r, addressStr: s } = t || {};
                that.setData({
                    selfAddressInfo: t
                });
                if (e) {
                    that.defaultCustomAddress = {
                        name: that.defaultCustomAddress.name || i,
                        mobile: that.defaultCustomAddress.mobile || r,
                        addressStr: that.defaultCustomAddress.addressStr || s
                    };
                }
            }
        });
    }),
    chooseAddress(t) {
        var { reSubmit: e = false } = void 0 === t ? {} : t;
        return this._overWriteChooseAddress(e);
    },
    _overWriteChooseAddress(t) {
        var e;
        if (void 0 === t) {
            t = false;
        }
        var { addressId: a } = this.selfAddressInfo;
        i.J.cancel(126);
        null === (e = this.$currentPage) ||
            void 0 === e ||
            e.$addNextShowCallback(() => {
                var that = this;
                i.J.listen(
                    126,
                    (0, i._)(function (a) {
                        i.J.cancel(126);
                        var r = Date.now();
                        return (0, i.d)(
                            function () {
                                if (a) {
                                    return (0, i.a8)(that.loadDefaultAddress(a));
                                }
                                that.clearAddress();
                            },
                            function () {
                                return (0, i.f)(
                                    that.__executeWithLoading(
                                        {
                                            delay: 500
                                        },
                                        that.loadMultiOcInfo
                                    ),
                                    function () {
                                        that.cR('addressChange', Date.now() - r);
                                        if (t) {
                                            that.submit();
                                        }
                                    }
                                );
                            }
                        );
                    })
                );
            });
        this.forwardAddressPage(a || 0, t);
    },
    forwardAddressPage(t, e) {
        if (void 0 === e) {
            e = false;
        }
        var { noShippingAddress: a, noShippingCities: r } = this;
        i.J.cancel(149);
        i.J.trigger(149, {
            noShippingAddress: a,
            noShippingCities: r
        });
        (0, i.O)({
            url: i.L.address,
            params: {
                choosed_id: t || '',
                need_check_no_shipping: 1,
                address_scene: e ? 1 : ''
            }
        });
    },
    clearAddress() {
        this.setData({
            selfAddressInfo: {
                invalidType: p.A.VALID,
                invalidTip: ''
            }
        });
    },
    getDefaultCustomValueFromAddress(e) {
        if (void 0 === e) {
            e = [];
        }
        var { name: a = '', mobile: r = '', addressStr: s = '' } = this.defaultCustomAddress || {};
        return 0 === e.length
            ? []
            : e.map((e) => {
                  var o = e.value;
                  e.type === i.bF.ADDRESS ? (o = o || s) : e.type === i.bF.PHONE ? (o = o || r) : e.type === i.bF.USER_NAME && (o = o || a);
                  return t(
                      t({}, e),
                      {},
                      {
                          value: e.value || o
                      }
                  );
              });
    },
    formatSelectLogisticsInfo(t, e, a) {
        var { displayCustomList: r = [] } = this.activityMap[a] || {};
        var s = e.find((e) => e.expressType === t);
        if (!s) {
            return {
                needCustomAddress: false,
                expressCustomList: [],
                displayCustomList: [],
                cityDeliveryDesc: '',
                intraCityCostInfo: {}
            };
        }
        var { isCustomEmpty: o, customList: n = [], intraCityCostInfo: d } = s || {};
        var c = false;
        var u = [];
        var l = n.filter((t) => !(0, i.hD)(t.type));
        if (n.filter((t) => (0, i.hD)(t.type)).length >= 3) {
            c = true;
        }
        if (!o && null !== o && n.length <= 0) {
            c = true;
        }
        c || (u = n.filter((t) => (0, i.hD)(t.type)));
        var v = (0, i.k)(d || {}, 'intraCityTemplateDesc') || '';
        return {
            needCustomAddress: c,
            expressCustomList: u,
            displayCustomList: this.checkCustomListDiff(r, l) ? this.getDefaultCustomValueFromAddress(l) : r,
            cityDeliveryDesc: v,
            intraCityCostInfo: d || {}
        };
    },
    checkCustomListDiff: function (t, e) {
        if (void 0 === t) {
            t = [];
        }
        if (void 0 === e) {
            e = [];
        }
        return t.length !== e.length || !!e.find((e) => !t.find((t) => ['type', 'name', 'isHidden'].reduce((i, a) => i && t[a] === e[a], true)));
    },
    loadDefaultVal: (0, i._)(function (a) {
        var r;
        var that = this;
        if (a && that.activityMap[a]) {
            var { expressType: o, displayCustomList: n, addressInfoVo: u, collectionSiteNo: l } = that.activityMap[a];
            return 0 !== n.length || +o === i.bE.mention
                ? (0, i.d)(
                      function () {
                          if (!(o !== i.bE.mention || (l && (null == u ? void 0 : u.siteNo)))) {
                              return (0, i.a8)(null === (r = that.tryGetLocation) || void 0 === r ? void 0 : r.call(that));
                          }
                      },
                      function () {
                          return (0, i.f)(
                              (0, i.b)(
                                  t(
                                      t({}, d.q),
                                      {},
                                      {
                                          data: {
                                              collectionActivityNo: a,
                                              locationId: that.locationId || null
                                          }
                                      }
                                  )
                              ).catch(i.e),
                              function (r) {
                                  var { customInputValueItemList: d, mentionAddressInfo: v } = (null == r ? void 0 : r.result) || {};
                                  if (n.length > 0 && d && d.length) {
                                      var p = n.map((e) => {
                                          var a = d.find((t) => t.name === e.name && !(0, i.hD)(t.type));
                                          var r = a ? a.value : '';
                                          if (
                                              (e.type === i.bF.OPTION && a && !(e.optionList || []).includes(a.value)) ||
                                              (e.type === i.bF.NUMBER_FILL_IN && a && !/^[0-9]*$/.test(a.value))
                                          ) {
                                              r = '';
                                          }
                                          return t(
                                              t({}, e),
                                              {},
                                              {
                                                  value: e.value || r
                                              }
                                          );
                                      });
                                      that.setData(e({}, 'activityMap.' + a + '.displayCustomList', p));
                                  }
                                  return (function () {
                                      if (o === i.bE.mention) {
                                          return u && u.siteNo && l
                                              ? null
                                              : (0, i.D)(function () {
                                                    if (v && v.siteNo) {
                                                        var r = v.siteNo;
                                                        return (0, i.f)(that.loadMentionAddressTip(r, a), function (o) {
                                                            that.setData(
                                                                e(
                                                                    e(
                                                                        {},
                                                                        'activityMap.' + a + '.addressInfoVo',
                                                                        t(
                                                                            t({}, (0, c.f)(v)),
                                                                            {},
                                                                            {
                                                                                tip: o
                                                                            }
                                                                        )
                                                                    ),
                                                                    'activityMap.' + a + '.collectionSiteNo',
                                                                    r
                                                                )
                                                            );
                                                            i.w
                                                                .setStorage({
                                                                    key: '20',
                                                                    data: JSON.stringify([r])
                                                                })
                                                                .catch(i.e);
                                                        });
                                                    }
                                                    that.loadMentionAddress(a);
                                                });
                                      }
                                  })();
                              }
                          );
                      }
                  )
                : void 0;
        }
    })
};
var b = t(
    t(
        {
            mixins: [y.l]
        },
        C
    ),
    D
);
var M = {
    url: '/api/ktt_order/customer/query/batch_has_order_before',
    $c: true,
    $e: true,
    $s: true
};
var w = t(
    t(
        {},
        {
            data: {
                validActivityList: [],
                invalidActivityList: [],
                activityMap: {},
                hasLadderPriceGoods: false,
                orderAmountVO: {},
                useOrderAmountVO: true,
                payDialogType: m.P.COMMON,
                needPaySecurityNotice: false,
                promotionDisplayPanel: {
                    show: false,
                    data: {}
                },
                remarkEditPanel: {
                    show: false,
                    data: {}
                }
            }
        }
    ),
    {
        loadSkus() {
            return new Promise((t, e) => {
                i.J.listenOnce('acceptSkus', (a) => {
                    i.J.cancel('acceptSkus');
                    var r = (0, c.a)(a);
                    this.firstLoadMultiOcInfo(r).then(t, e);
                });
            });
        },
        firstLoadMultiOcInfo: (0, i._)(function (t) {
            var that = this;
            return (0, i.G)(
                (0, i.o)(
                    function () {
                        that.cP('loadMultiOcInfo');
                        return (0, i.f)(that.loadMultiOcInfo(t), function () {
                            that.cP('loadMultiOcInfo');
                        });
                    },
                    function () {
                        return (0, i.f)((0, i.cP)(1000), function () {
                            that.isLiveRoomOrder ? (0, h.b)(false) : that.back();
                        });
                    }
                )
            );
        }),
        loadMultiOcInfo: (0, i._)(function (e) {
            var that = this;
            var { selfAddressInfo: r, activityMap: s, validActivityList: o, invalidActivityList: n } = that;
            var { $scene: d = '' } = getApp();
            var c = e && e.length > 0;
            var u = c
                ? e.map((t) => ({
                      activityNo: t.activityNo,
                      expressType: null,
                      addressId: r.addressId || 0,
                      addressSnapshotId: r.addressSnapshotId || 0,
                      goodsSkuList: t.skus.map((t) => ({
                          goodsId: t.goodsId,
                          skuId: t.skuId,
                          goodsNumber: t.goodsNum
                      }))
                  }))
                : o.concat(n).map((e) =>
                      t(
                          t(
                              {
                                  activityNo: e.activityNo,
                                  expressType: s[e.activityNo].expressType
                              },
                              s[e.activityNo].needCustomAddress || s[e.activityNo].expressType === i.bE.logistics
                                  ? {
                                        addressId: r.addressId || 0,
                                        addressSnapshotId: r.addressSnapshotId || 0
                                    }
                                  : {
                                        addressId: 0,
                                        addressSnapshotId: 0
                                    }
                          ),
                          {},
                          {
                              goodsSkuList: e.skuGoodsList.map((t) => ({
                                  goodsId: t.goodsId,
                                  skuId: t.skuId,
                                  goodsNumber: t.goodsNum
                              }))
                          }
                      )
                  );
            return u.length
                ? (0, i.o)(
                      function () {
                          return (0, i.f)(
                              that.$baseRequest(
                                  t(
                                      t({}, f.q),
                                      {},
                                      {
                                          data: {
                                              activityGoodsList: u,
                                              sourceScene: d
                                          }
                                      }
                                  )
                              ),
                              function (e) {
                                  var {
                                      confirmMessage: r = '',
                                      activityItemList: s,
                                      invalidActivityItemList: o,
                                      returnDialog: n,
                                      priceDetail: d,
                                      payDialogType: u,
                                      needIdCard: l
                                  } = (0, i.k)(e, 'result') || {};
                                  if (r) {
                                      that.__showToast({
                                          title: r
                                      });
                                  }
                                  var v = that.formatAllActivityList(s, o);
                                  var p = that.formatTotalAmountData(d);
                                  return (0, i.f)(
                                      that.$setDataAsync(
                                          t(
                                              t(t({}, v), p),
                                              {},
                                              {
                                                  backDialog: t({}, n),
                                                  payDialogType: u,
                                                  needIdCard: l
                                              }
                                          )
                                      ),
                                      function () {
                                          if (c) {
                                              that.validActivityList.concat(that.invalidActivityList).forEach((t) => {
                                                  var { activityNo: e } = t;
                                                  that.loadDefaultVal(e);
                                              });
                                          }
                                      }
                                  );
                              }
                          );
                      },
                      function (e) {
                          that.$errorV2({
                              name: 'queryMultiOcInfo_or_format_fail',
                              error: e,
                              errorCode: 17728001
                          });
                          that.setData(t({}, that.formatTotalAmountData()));
                          return Promise.reject(e);
                      }
                  )
                : (that.__showToast({
                      title: '尚无可购商品'
                  }),
                  Promise.reject());
        }),
        formatAllActivityList(e, i, a) {
            if (void 0 === a) {
                a = false;
            }
            var r = {};
            var s = false;
            var o = (t) =>
                (t || []).map((t) => {
                    var { activityNo: e, skuGoodsList: i, activityInfo: a, hasLadderPriceGoods: o } = this.formatActivityItem(t);
                    r[e] = a;
                    if (!s && o) {
                        s = true;
                    }
                    return {
                        activityNo: e,
                        skuGoodsList: i
                    };
                });
            var n = o(e);
            var d = o(i);
            return t(
                {
                    hasLadderPriceGoods: s,
                    activityMap: r,
                    validActivityList: n,
                    invalidActivityList: d
                },
                this.formatCommonLogisticsData(n, d, r)
            );
        },
        formatActivityItem(e) {
            var { activityNo: a, skuGoodsList: r, activityInfo: s, goodsMap: o, amountInfo: n, hasLadderPriceGoods: d } = (0, c.b)(e);
            var { expressType: u, shippingInfo: l } = e;
            var { expressList: v = [] } = s || {};
            var p = this.activityMap[a];
            return {
                activityNo: a,
                skuGoodsList: r,
                activityInfo: t(
                    t(
                        t(t({}, s), n),
                        {},
                        {
                            goodsMap: o,
                            expressType: u
                        },
                        this.formatSelectLogisticsInfo(u, v, a)
                    ),
                    {},
                    {
                        shippingInfo: l
                            ? t(
                                  t({}, l),
                                  {},
                                  {
                                      shippingPriceStr: u === i.bE.logistics ? (l.shippingPrice ? '¥' + i.N.price(l.shippingPrice, 100) : '包邮') : '',
                                      servicePriceStr: u === i.bE.local ? (l.servicePrice ? '¥' + i.N.price(l.servicePrice, 100) : '包邮') : ''
                                  }
                              )
                            : null,
                        buyerMemo: p ? p.buyerMemo : '',
                        collectionSiteNo: p ? p.collectionSiteNo : '',
                        addressInfoVo: p ? p.addressInfoVo : {}
                    }
                ),
                hasLadderPriceGoods: d
            };
        },
        formatCommonLogisticsData(t, e, a) {
            var { commonExpressCustomList: r = [] } = this;
            var s = false;
            var o = false;
            var n = [];
            (t || []).concat(e || []).forEach((t) => {
                var { activityNo: e } = t;
                var r = a[e];
                o || (r.expressType !== i.bE.logistics && !r.needCustomAddress) || (o = true);
                s || r.expressType !== i.bE.logistics || (s = true);
                if (r.expressCustomList.length > 0) {
                    r.expressCustomList.forEach((t) => {
                        n.find((e) => e.type === t.type) || n.push(t);
                    });
                }
            });
            if (o || n.length >= 3) {
                o = true;
                n = [];
            }
            return {
                hasLogisticsActivity: s,
                showAddressSelector: o,
                commonExpressCustomList: this.checkCustomListDiff(r, n) ? this.getDefaultCustomValueFromAddress(n) : r
            };
        },
        formatTotalAmountData(t) {
            var { payPrice: e = 0, couponPrice: a = 0 } = t || {};
            return e
                ? {
                      useOrderAmountVO: true,
                      orderAmountVO: {
                          orderAmount: i.N.price(e, 100),
                          couponPriceYuan: i.N.price(a, 100)
                      }
                  }
                : {
                      useOrderAmountVO: false
                  };
        },
        handleCountChange: (0, i._)(function (t) {
            var that = this;
            var { activityIdx: r, skuIdx: s, value: o } = (0, i.g)(t);
            var { validActivityList: n } = that;
            var d = Date.now();
            var { skuId: c, goodsNum: u } = (0, i.k)(n, '[' + r + '].skuGoodsList[' + s + ']') || {};
            if (c) {
                return (0, i.f)(that.$setDataAsync(e({}, 'validActivityList[' + r + '].skuGoodsList[' + s + '].goodsNum', o)), function () {
                    if (o !== u) {
                        return (0, i.f)(
                            that.__executeWithLoading(
                                {
                                    delay: 500
                                },
                                that.loadMultiOcInfo
                            ),
                            function () {
                                that.cR('goodsCountChange', Date.now() - d);
                            }
                        );
                    }
                });
            }
        }),
        getSkuIsSoldOut(t) {
            var { skuId: e, goodsId: a, activityNo: r } = t || {};
            return (0, i.k)(this.activityMap, r + '.goodsMap.' + a + '.skuMap.' + e + '.isSoldOut') || false;
        },
        getGoodsIsLimitBuyUseUp(t) {
            var { goodsId: e, activityNo: a } = t || {};
            return (0, i.k)(this.activityMap, a + '.goodsMap.' + e + '.isLimitBuyUseUp') || false;
        },
        getGoodsIsSpikeInactive(t) {
            var { goodsId: e, activityNo: a } = t || {};
            return (0, i.k)(this.activityMap, a + '.goodsMap.' + e + '.isSpikeGoodsInactive') || false;
        },
        isSkuDisable(t) {
            return this.getSkuIsSoldOut(t) || this.getGoodsIsLimitBuyUseUp(t) || this.getGoodsIsSpikeInactive(t);
        },
        openRemarkEditPanel(t) {
            var { activityIdx: e } = (0, i.g)(t);
            var { validActivityList: a, activityMap: r } = this;
            var { activityNo: s } = (0, i.k)(a, '[' + e + ']') || {};
            if (s) {
                var { buyerMemo: o } = (0, i.k)(r, s) || {};
                this.setData({
                    remarkEditPanel: {
                        show: true,
                        data: {
                            activityNo: s,
                            buyerMemo: o
                        }
                    }
                });
            }
        },
        closeRemarkEditPanel() {
            this.setData({
                remarkEditPanel: {
                    show: false,
                    data: {}
                }
            });
        },
        handleRemarkChange(t) {
            var { buyerMemo: a } = (0, i.g)(t);
            var { activityNo: r } = this.remarkEditPanel.data;
            this.closeRemarkEditPanel();
            this.setData(e({}, 'activityMap.' + r + '.buyerMemo', a));
        },
        openPromotionDisplayPanel(t) {
            var { activityIdx: e } = (0, i.g)(t);
            var { validActivityList: a, activityMap: r } = this;
            var { activityNo: s } = (0, i.k)(a, '[' + e + ']') || {};
            if (s) {
                var { displayPromotionList: o, totalPromotionPriceYuan: n } = (0, i.k)(r, s) || {};
                this.setData({
                    promotionDisplayPanel: {
                        show: true,
                        data: {
                            displayPromotionList: o,
                            totalPromotionPriceYuan: n
                        }
                    }
                });
            }
        },
        closePromotionDisplayPanel() {
            this.setData({
                promotionDisplayPanel: {
                    show: false,
                    data: {
                        displayPromotionList: [],
                        totalPromotionPriceYuan: ''
                    }
                }
            });
        },
        initPaySecurityNotice: (0, i._)(function () {
            var that = this;
            var { validActivityList: a, invalidActivityList: r } = that;
            var s = [...a, ...r].map((t) => t.activityNo);
            if (0 !== s.length) {
                return (0, i.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, M),
                                {},
                                {
                                    data: {
                                        activityNoList: s
                                    }
                                }
                            )
                        )
                        .catch(i.e),
                    function (t) {
                        if (t && false === t.result) {
                            that.setData({
                                needPaySecurityNotice: true
                            });
                        }
                    }
                );
            }
        })
    }
);
var x = t(
    t(
        {
            mixins: [P.r],
            data: {
                $gray: {
                    returnQuantityLimit: 100,
                    quantityThreshold: 100
                },
                pageDisplayInfo: {
                    title: '跟团购买',
                    payBtn: '立即支付'
                }
            },
            isLiveRoomOrder: false,
            groupUserNo: ''
        },
        {
            init() {},
            initData: (0, i._)(function () {
                var that = this;
                that.cP('initLoading');
                that.__showLoading({
                    title: '加载中',
                    delay: 1000,
                    mask: true
                });
                return (0, i.f)(that.initAddress().catch(i.e), function () {
                    var e = false;
                    return (0, i.n)(
                        (0, i.o)(
                            function () {
                                return (0, i.f)(that.loadSkus(), function () {
                                    that.__hideLoading();
                                    that.cP('initLoading');
                                    that.cQ();
                                });
                            },
                            function () {
                                e = true;
                            }
                        ),
                        function (i) {
                            if (e) {
                                return i;
                            }
                            that.initPaySecurityNotice();
                            that.initShareInfo();
                        }
                    );
                });
            }),
            destroy() {
                if (this.orderInfo && this.orderInfo.parentOrderSn) {
                    i.J.trigger('checkoutDestroy');
                }
                i.J.cancel('acceptSkus');
                i.J.cancel(126);
                i.J.cancel(149);
                i.J.cancel(293);
                this.cT();
                this.__uploadToastLog();
            },
            initShareInfo() {
                var { validActivityList: t, invalidActivityList: e } = this;
                [...t, ...e].map((t) => {
                    var { activityNo: e } = t;
                    return this.initActivityShareInfo(e);
                });
            },
            initActivityShareInfo(t) {
                var { validActivityList: e, activityMap: a } = this;
                var { goodsMap: r, thumbnailUrl: s } = a[t];
                var { skuGoodsList: o = [] } = e.find((e) => e.activityNo === t) || {};
                var n = o.filter((t) => !this.isSkuDisable(t)).find((e) => (0, i.k)(a, t + '.goodsMap.' + e.goodsId + '.hasLadderPriceGoods'));
                if (this.$currentPage) {
                    this.$currentPage.$prepareShare(
                        {
                            card: {
                                imageUrl: s,
                                title: (0, i.k)(r, (o[0] || {}).goodsId + '.goodsName') || '',
                                path: i.L.activity,
                                params: {
                                    collection_activity_no: t
                                }
                            }
                        },
                        t
                    );
                }
                if (n && this.$currentPage) {
                    this.$currentPage.$prepareShare(
                        {
                            cardMsgFromServer: {
                                shareScene: 8,
                                collectionActivityNo: t,
                                goodsId: n.goodsId,
                                path: i.L.activity,
                                params: {
                                    goods_id: n.goodsId,
                                    collection_activity_no: t
                                }
                            }
                        },
                        t
                    );
                }
            },
            loadActivityShareInfo(a, r) {
                var s;
                if (a) {
                    var { validActivityList: o, activityMap: n } = this;
                    var { skuGoodsList: d = [] } = o.find((t) => t.activityNo === a) || {};
                    var c = d.filter((t) => !this.isSkuDisable(t)).find((t) => (0, i.k)(n, a + '.goodsMap.' + t.goodsId + '.hasLadderPriceGoods'));
                    var u = a;
                    return null === (s = this.$currentPage) || void 0 === s
                        ? void 0
                        : s
                              .$prepareShare(
                                  {
                                      cardMsgFromServer: {
                                          shareScene: r ? 4 : 1,
                                          collectionActivityNo: a,
                                          parentOrderSn: r,
                                          path: i.L.activity,
                                          params: t(
                                              t(
                                                  {
                                                      paramsFromServer: ['gamePlaySn']
                                                  },
                                                  c
                                                      ? {
                                                            goods_id: c.goodsId
                                                        }
                                                      : {}
                                              ),
                                              {},
                                              {
                                                  collection_activity_no: a
                                              }
                                          )
                                      }
                                  },
                                  u
                              )
                              .then((t) => {
                                  var { nextMessage: a } = t;
                                  var r = a.params.gamePlaySn;
                                  var s = (0, i.k)(this, '$currentPage.data.$shareInfoMessageMap.' + u);
                                  if (s) {
                                      delete s.params.paramsFromServer;
                                      delete s.params.gamePlaySn;
                                      if (r) {
                                          s.params.share_mission_sn = r;
                                      }
                                      this.setData(e({}, '$shareInfoMessageMap.' + u, s));
                                  }
                              });
                }
            },
            getShareInfo(t) {
                var e;
                var { activityNo: a } = (0, i.g)(t);
                var { paySuccessVisible: r } = this;
                if (t && 'button' === t.from && r) {
                    this.$click({
                        page_el_sn: u.g.call(this, 'orderSuccessDialogShareEle'),
                        extParams: {
                            activity_no: a
                        }
                    });
                }
                var s = (0, i.k)(this, '$currentPage.pageProperties.page_sn') + '_paysuccess_card';
                return null === (e = this.$currentPage) || void 0 === e
                    ? void 0
                    : e.$share({
                          type: a,
                          extUrlParams: {
                              _x_ref_share_src: s
                          }
                      });
            }
        }
    ),
    {
        init() {
            this.cO('multi_oc_page');
            (0, i.g2)();
            this.initQuery();
            this.cV();
            this.initData();
        },
        initQuery() {
            var { is_from_live: t, _x_group_user_no: e, _x_rec_universal_src: i } = this.$query;
            this.isLiveRoomOrder = !!t;
            this.groupUserNo = e || '';
            this.recUniversalSrc = i || '';
            this.orderInfo = {};
        },
        back() {
            (0, i.dy)();
        }
    }
);
var O = {
    url: '/api/ktt_gameplay/giveaway/prepare_giveaway_order/batch',
    $e: true,
    $c: true,
    $s: true
};
(0, a.p)({
    mixins: [
        x,
        b,
        w,
        t(
            {
                data: {
                    paySuccessVisible: false,
                    paySuccessPop: {
                        show: false
                    },
                    payTimeoutVisible: false,
                    orderChance: 0
                }
            },
            {
                validateDialogBeforeSubmit: (0, i._)(function () {
                    var t;
                    var e;
                    var a = false;
                    var that = this;
                    var { payDialogType: s, needPaySecurityNotice: o } = that;
                    return (0, i.d)(
                        function () {
                            return s === m.P.RISK_BIG_AMOUNT
                                ? (0, i.f)(
                                      null === (e = null === (t = that.zpSelectComponent('#riskBigAmountPanel')) || void 0 === t ? void 0 : t.showPanel) || void 0 === e
                                          ? void 0
                                          : e.call(t),
                                      function (t) {
                                          if (null == t ? void 0 : t.cancel) {
                                              a = true;
                                              return false;
                                          }
                                      }
                                  )
                                : (function () {
                                      if (o) {
                                          that.setData({
                                              needPaySecurityNotice: false
                                          });
                                          return (0, i.f)(
                                              that.$showModal({
                                                  content: '支付后资金将进入对方账户，请确认对方信息后支付',
                                                  cancelText: '取消',
                                                  confirmText: '去支付',
                                                  isInPage: true
                                              }),
                                              function (t) {
                                                  if (!t.confirm) {
                                                      a = true;
                                                      return false;
                                                  }
                                              }
                                          );
                                      }
                                  })();
                        },
                        function (t) {
                            return !a || t;
                        }
                    );
                }),
                submit: (0, i.bX)(
                    (0, i._)(function () {
                        var t;
                        var e;
                        var a;
                        var that = this;
                        return (0, i.G)(
                            (0, i.o)(
                                function () {
                                    null === (t = that.cW) || void 0 === t || t.call(that);
                                    return (0, i.f)(that.__submit(), function () {
                                        null === (e = that.cX) || void 0 === e || e.call(that);
                                    });
                                },
                                function () {
                                    null === (a = that.cX) || void 0 === a || a.call(that);
                                }
                            )
                        );
                    }),
                    2000,
                    {
                        trailing: false
                    }
                ),
                __submit: (0, i._)(function () {
                    var e;
                    var a;
                    var that = this;
                    that.cS('submit');
                    var { useOrderAmountVO: s, orderAmountVO: o, payDialogType: n, validActivityList: d } = that;
                    var c = (d || []).reduce((t, e) => {
                        var i = (e.skuGoodsList || []).map((t) => t.goodsId);
                        return t.concat(i);
                    }, []);
                    var l = u.g.call(that, 'CHECKOUT_SUBMIT_BTN');
                    if (l) {
                        that.$click({
                            page_el_sn: l,
                            extParams: t(
                                t({}, that.getPayTrackingInfo()),
                                {},
                                {
                                    goods_list: c
                                }
                            )
                        });
                    }
                    if (s && o.orderAmount) {
                        return (0, i.f)(that.validateDialogBeforeSubmit(), function (t) {
                            var s = false;
                            if (t) {
                                if (!that.hasSuccessfullyPaid) {
                                    return (0, i.d)(
                                        function () {
                                            if (n === m.P.SUPPLY_CHAIN_SHIPPING_DELAY) {
                                                return (0, i.f)(
                                                    that.$showModal({
                                                        content: '该商品为预售商品，发货时间可能存在延长，是否继续下单？',
                                                        cancelText: '取消',
                                                        confirmText: '继续下单',
                                                        isInPage: true
                                                    }),
                                                    function (t) {
                                                        t.confirm || (s = true);
                                                    }
                                                );
                                            }
                                        },
                                        function (t) {
                                            return s
                                                ? t
                                                : that.verifySuccess()
                                                ? (0, i.f)(that.cY(), function (t) {
                                                      if (t) {
                                                          that.__showLoading({
                                                              title: '处理中',
                                                              mask: true,
                                                              delay: 1
                                                          });
                                                          return (0, i.f)(that.prepareSubmitData(), function (t) {
                                                              if (t) {
                                                                  null === (e = that.cW) || void 0 === e || e.call(that);
                                                                  return (0, i.f)(that.__allToastEnd(), function () {
                                                                      var t;
                                                                      var e = false;
                                                                      if (!that.paying) {
                                                                          that.paying = true;
                                                                          return (0, i.n)(
                                                                              (0, i.o)(
                                                                                  function () {
                                                                                      that.cS('createOrder');
                                                                                      return (0, i.f)(that.createOrder(), function (e) {
                                                                                          t = e;
                                                                                      });
                                                                                  },
                                                                                  function () {
                                                                                      return (0, i.D)(function () {
                                                                                          if (that.isLiveRoomOrder) {
                                                                                              return (0, i.f)((0, i.cP)(1500), function () {
                                                                                                  (0, h.b)(false);
                                                                                                  e = true;
                                                                                              });
                                                                                          }
                                                                                      });
                                                                                  }
                                                                              ),
                                                                              function (s) {
                                                                                  if (e) {
                                                                                      return s;
                                                                                  }
                                                                                  var { paySn: o } = t || {};
                                                                                  return o
                                                                                      ? ((that.orderInfo = t),
                                                                                        that.reportAfterCreateOrder(),
                                                                                        null === (a = that.updateWaitToPayEndTime) || void 0 === a || a.call(that),
                                                                                        that.cS('pay'),
                                                                                        (0, i.a8)(that.onPay()))
                                                                                      : (that.__hideLoading(true), void (that.paying = false));
                                                                              }
                                                                          );
                                                                      }
                                                                  });
                                                              }
                                                              that.__hideLoading();
                                                          });
                                                      }
                                                  })
                                                : void 0;
                                        }
                                    );
                                }
                                that.__showToast({
                                    title: '当前订单已经成功支付，请勿重复操作'
                                });
                            }
                        });
                    }
                }),
                verifySuccess() {
                    var t;
                    var e;
                    var { validActivityList: a, activityMap: r, showAddressSelector: s, commonExpressCustomList: o, selfAddressInfo: n } = this;
                    var d = (t) => {
                        var e = new i.bN();
                        t.forEach((t) => {
                            t.type === i.bF.PICTURE
                                ? e.add('minLength', t.imageList || [], 1, '请填写选项 ' + t.name)
                                : (e.add('required', t.value, '请填写选项 ' + t.name), e.add('maxLength', t.value, 100, t.name + '内容最多填写100字'));
                            t.type === i.bF.PHONE
                                ? (e.add('onlyNumber', t.value, '请输入正确的手机号码'), e.add('maxLength', t.value, 31, '请输入正确的手机号码'))
                                : t.type === i.bF.NUMBER_FILL_IN && e.add('onlyNumber', t.value, '选项 ' + t.name + ' 仅支持输入数字');
                        });
                        return e.validate();
                    };
                    t = new i.bN();
                    if (s) {
                        t.add('required', n.addressId, '请填写收货地址');
                        t.add('required', n.addressSnapshotId, '请填写收货地址');
                    }
                    return (e = t.validate() || d(o))
                        ? (this.__showToast({
                              title: e
                          }),
                          i.w.pageScrollTo({
                              scrollTop: 0
                          }),
                          false)
                        : !(() => {
                              var t = -1;
                              var e = a
                                  .map((e, a) => {
                                      var s = new i.bN();
                                      var { activityNo: o } = e;
                                      var {
                                          expressType: n,
                                          buyerMemo: c,
                                          displayCustomList: u,
                                          collectionSiteNo: l,
                                          addressInfoVo: v,
                                          subActivityType: p,
                                          intraCityCostInfo: y
                                      } = r[o];
                                      if (n === i.bE.mention) {
                                          s.add('required', l && (0, i.k)(v || {}, 'siteNo'), '请选择' + (p === i.S.COMMUNITY_PUBLIC ? '服务小区' : '自提点'));
                                      }
                                      if (n === i.bE.local) {
                                          var f = (0, i.k)(y || {}, 'intraCityTemplateId') || '';
                                          s.add('required', f, '请选择同城配送运费模版');
                                      }
                                      s.add('maxLength', c, 100, '备注最多100字');
                                      var h = s.validate() || d(u);
                                      if (h && t < 0) {
                                          t = a;
                                      }
                                      return h;
                                  })
                                  .filter((t) => !!t);
                              return (
                                  e.length > 0 &&
                                  (this.__showToast({
                                      title: '有' + e.length + '个团的必填信息未完善'
                                  }),
                                  (0, i.gi)(this, '#validActivity' + t, {
                                      skipNavBar: true
                                  }),
                                  true)
                              );
                          })();
                },
                prepareSubmitData: (0, i._)(function () {
                    var that = this;
                    return (0, i.o)(
                        function () {
                            var e = Date.now();
                            return (0, i.f)(that.loadMultiOcInfo(), function () {
                                var a = false;
                                that.cR('submitDataPrepare', Date.now() - e);
                                return (0, i.d)(
                                    function () {
                                        if (0 === that.validActivityList.length) {
                                            that.__showToast({
                                                title: '商品已经售罄或到达购买上限，快去看看别的商品吧'
                                            });
                                            return (0, i.f)((0, i.cP)(1500), function () {
                                                return that.isLiveRoomOrder ? ((0, h.b)(false), (a = true), false) : (that.back(), (a = true), false);
                                            });
                                        }
                                    },
                                    function (t) {
                                        return !a || t;
                                    }
                                );
                            });
                        },
                        function (t) {
                            (0, i.aJ)({
                                msg: 'prepareSubmitData exception',
                                e: t
                            });
                            return false;
                        }
                    );
                }),
                getSubmitActivityListData: (0, i._)(function () {
                    var that = this;
                    var { validActivityList: a, activityMap: r, showAddressSelector: s, commonExpressCustomList: o, selfAddressInfo: n } = that;
                    return (0, i.f)(that.getGivingGamePlaySn(), function (d) {
                        var { latestReferShareUserNo: c = '' } = getApp();
                        return a.map((a) => {
                            var { activityNo: u, skuGoodsList: l } = a;
                            var {
                                expressType: v,
                                needCustomAddress: p,
                                buyerMemo: y = '',
                                expressCustomList: f,
                                displayCustomList: h,
                                intraCityCostInfo: m,
                                collectionSiteNo: g,
                                mallPromotionList: P,
                                platformPromotion: S
                            } = r[u];
                            var I = [
                                ...f.map((e) => {
                                    var a = '';
                                    if (s) {
                                        var { addressStr: r, mobile: d, name: c } = n;
                                        e.type === i.bF.ADDRESS ? (a = r || '') : e.type === i.bF.PHONE ? (a = d || '') : e.type === i.bF.USER_NAME && (a = c || '');
                                    } else {
                                        a = (o.find((t) => t.type === e.type) || {}).value || '';
                                    }
                                    return t(
                                        t({}, e),
                                        {},
                                        {
                                            value: a
                                        }
                                    );
                                }),
                                ...h
                            ].map((t) => ({
                                id: t.id,
                                value: t.value,
                                type: t.type,
                                name: t.name,
                                uniqueId: t.uniqueId,
                                imageList: t.imageList && t.imageList.map((t) => t.url)
                            }));
                            return t(
                                t(
                                    {
                                        activityNo: u,
                                        orderGoodsList: l
                                            .filter((t) => !that.isSkuDisable(t))
                                            .map((t) => ({
                                                goodsId: t.goodsId,
                                                skuId: t.skuId,
                                                goodsNumber: t.goodsNum
                                            })),
                                        expressType: v
                                    },
                                    v === i.bE.logistics || p
                                        ? {
                                              addressId: n.addressId || 0,
                                              addressSnapshotId: n.addressSnapshotId || 0,
                                              city: n.city,
                                              district: n.district,
                                              province: n.province
                                          }
                                        : {
                                              addressId: 0,
                                              addressSnapshotId: 0,
                                              city: null,
                                              district: null,
                                              province: null
                                          }
                                ),
                                {},
                                {
                                    intraCityTemplateId: (0, i.k)(m || {}, 'intraCityTemplateId') || '',
                                    siteNo: v === i.bE.mention && g ? g : '',
                                    customList: I,
                                    mallPromotionList: P,
                                    platformPromotion: S,
                                    buyerMemo: y,
                                    gamePlaySn: d[u],
                                    srcShareUserNo: null,
                                    shareUserNo: c,
                                    sourceType: A.O.MULTI_CHECKOUT
                                }
                            );
                        });
                    });
                }),
                getGivingGamePlaySn: (0, i._)(function () {
                    var that = this;
                    var { activityMap: a, validActivityList: r } = that;
                    var s = r
                        .filter((t) => {
                            var { activityNo: i, skuGoodsList: r } = t;
                            return r
                                .filter((t) => !that.isSkuDisable(t))
                                .some((t) => {
                                    var { goodsId: e } = t;
                                    return !!a[i].goodsMap[e].giftConfigured;
                                });
                        })
                        .map((t) => {
                            var { activityNo: i, skuGoodsList: a } = t;
                            return {
                                activityNo: i,
                                orderingGoodsList: a
                                    .filter((t) => !that.isSkuDisable(t))
                                    .map((t) => ({
                                        goodsId: t.goodsId,
                                        skuId: t.skuId,
                                        goodsNum: t.goodsNum
                                    }))
                            };
                        });
                    if (0 === s.length) {
                        return {};
                    }
                    var o = {};
                    var n = {};
                    s.forEach((t, e) => {
                        o[e] = t.activityNo;
                        n[e] = t;
                    });
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, O),
                                    {},
                                    {
                                        data: {
                                            prepareGiveawayOrderRequestMap: n
                                        }
                                    }
                                )
                            )
                            .catch(i.e),
                        function (t) {
                            return Object.entries((0, i.k)(t, 'result.giveawayParentSnMap') || {}).reduce((t, e) => {
                                var [i, a] = e;
                                t[o[i]] = a;
                                return t;
                            }, {});
                        }
                    );
                }),
                reportAfterCreateOrder: (0, i._)(function () {
                    var e;
                    var a;
                    var that = this;
                    var s = (0, i.k)(that.$currentPage, '$query._x_request_id') || '';
                    var o = (0, i.k)(that, 'orderInfo.parentOrderSnList') || [];
                    return (0, i.D)(function () {
                        if (o.length > 0) {
                            return (0, i.a8)(
                                that
                                    .$baseRequest(
                                        t(
                                            t({}, L.r),
                                            {},
                                            {
                                                data: {
                                                    requestId: s,
                                                    orderSnList: o,
                                                    parentDetailList: (0, i.k)(that, 'orderInfo.activityOrderList') || [],
                                                    ocMktTrSc: that.recUniversalSrc,
                                                    parentOrderSn: (0, i.k)(that, 'orderInfo.parentOrderSn') || '',
                                                    ocMktTrSubSc:
                                                        (null === (e = null == that ? void 0 : that.$currentPage) || void 0 === e ? void 0 : e.$query._x_sub_universal_src) || '',
                                                    rfPid: (null === (a = null == that ? void 0 : that.$currentPage) || void 0 === a ? void 0 : a.$query.refer_page_id) || ''
                                                }
                                            }
                                        )
                                    )
                                    .catch(i.e)
                            );
                        }
                    });
                }),
                createOrder: function () {
                    var that = this;
                    return (0, i.A)(T.g, function (a) {
                        if (a) {
                            return (0, i.f)(that.getSubmitActivityListData(), function (r) {
                                var { $scene: s = '' } = getApp();
                                var { realNameCardInfo: o } = that;
                                return (0, i.o)(
                                    function () {
                                        return (0, i.f)(
                                            (0, i.b)(
                                                t(
                                                    t({}, _.m),
                                                    {},
                                                    {
                                                        data: {
                                                            parentSourceBizSn: a,
                                                            sourceScene: s,
                                                            pageSn: (0, i.k)(that.$currentPage, 'pageProperties.page_sn') || '',
                                                            ocMktTrSc: that.recUniversalSrc,
                                                            payType: that.getPayType(),
                                                            activityCreateOrderList: r,
                                                            appBaseInfo: (0, i.ke)(),
                                                            idCardSnapshotId: (null == o ? void 0 : o.cardSnapshotId) || ''
                                                        }
                                                    }
                                                )
                                            ),
                                            function (t) {
                                                var { type: e, orderSn: i, paySn: a, parentDetailList: r = [] } = t.result || {};
                                                return {
                                                    paySn: a || i,
                                                    parentOrderSn: r.length > 0 ? r[0].parentOrderSn : i,
                                                    type: e,
                                                    parentOrderSnList: r.map((t) => t.parentOrderSn),
                                                    activityOrderList: r
                                                };
                                            }
                                        );
                                    },
                                    function (t) {
                                        if (t.unifyErrorMsg === i.kd && t.requestCostTime < 3000) {
                                            that.__showToast({
                                                title: '创建订单失败，请升级微信版本'
                                            });
                                        }
                                        i.J.trigger(156, true);
                                        return Promise.reject(t);
                                    }
                                );
                            });
                        }
                    });
                },
                onPay: (0, i._)(function () {
                    var t;
                    var e;
                    var a;
                    var that = this;
                    return (0, i.G)(
                        (0, i.o)(
                            function () {
                                null === (t = that.cW) || void 0 === t || t.call(that);
                                return (0, i.f)(that.__onPay(), function () {
                                    null === (e = that.cX) || void 0 === e || e.call(that);
                                });
                            },
                            function () {
                                null === (a = that.cX) || void 0 === a || a.call(that);
                            }
                        )
                    );
                }),
                __onPay: (0, i._)(function () {
                    var t;
                    var that = this;
                    var { appId: a } = that.selectedPaymentInfo || {};
                    var { type: r, paySn: s, parentOrderSn: o } = that.orderInfo;
                    return (0, i.G)(
                        (0, i.o)(
                            function () {
                                var t = new S.W({
                                    orderSn: s,
                                    createType: r,
                                    appId: a
                                });
                                return (0, i.f)(t.start(), function () {
                                    that.checkPayResult();
                                });
                            },
                            function () {
                                that.paying = false;
                                that.__hideLoading();
                                (null === (t = that.isWaitToPayAvailable) || void 0 === t ? void 0 : t.call(that))
                                    ? (i.J.trigger('payResult', {
                                          result: false
                                      }),
                                      that.openWaitToPayPop && that.openWaitToPayPop())
                                    : (that.onPayCancel(o), that.isLiveRoomOrder && (0, h.b)(false));
                            }
                        )
                    );
                }),
                checkPayResult: (0, i._)(function () {
                    var that = this;
                    that.__showLoading({
                        title: '处理中',
                        mask: true
                    });
                    return (0, i.f)((0, I.c)(that.orderInfo.parentOrderSn).catch(i.e), function (e) {
                        return e
                            ? (0, i.f)((0, i.cP)(200), function () {
                                  that.__hideLoading();
                                  that.paying = false;
                                  that.hasSuccessfullyPaid = true;
                                  that.onPaySuccess();
                                  return true;
                              })
                            : (that.__hideLoading(),
                              (that.paying = false),
                              that.setData({
                                  payTimeoutVisible: true
                              }),
                              false);
                    });
                }),
                onPaySuccess: (0, i._)(function () {
                    var that = this;
                    that.cS('paySuccess');
                    that.cmtvPaySuccess();
                    if (!that.isLiveRoomOrder) {
                        i.J.trigger('payResult', {
                            result: true
                        });
                        var e = that.getPaySuccessActivityList(true);
                        return (0, i.D)(function () {
                            if (e.length > 0) {
                                that.__showLoading({
                                    title: '处理中',
                                    mask: true
                                });
                                return (0, i.f)(
                                    Promise.all(
                                        e.map((e) => {
                                            var { activityNo: i, parentOrderSn: a } = e;
                                            return that.loadActivityShareInfo(i, a);
                                        })
                                    ),
                                    function () {
                                        that.__hideLoading();
                                        that.showSuccessPop(e);
                                    }
                                );
                            }
                            that.forwardOrderListToC();
                        });
                    }
                    (0, h.b)(true);
                }),
                cmtvPaySuccess() {
                    var t;
                    var e;
                    var a;
                    var r =
                        (null === (e = null === (t = null == this ? void 0 : this.$currentPage) || void 0 === t ? void 0 : t.pageProperties) || void 0 === e
                            ? void 0
                            : e.page_name) || 'unknown';
                    var s = null === (a = null == this ? void 0 : this.$currentPage) || void 0 === a ? void 0 : a.$query._x_rec_universal_src;
                    var o = {
                        payPage: r,
                        type: s || 'unknown'
                    };
                    s ||
                        Object.assign(o, {
                            scene: getApp().globalData.$scene
                        });
                    (0, i.K)({
                        type: 'pay_success',
                        tags: o
                    });
                },
                showSuccessPop(t) {
                    if (void 0 === t) {
                        t = [];
                    }
                    this.setData({
                        paySuccessVisible: true,
                        paySuccessPop: {
                            show: true,
                            activityList: t
                        }
                    });
                },
                hideSuccessPopup() {
                    this.setData({
                        paySuccessVisible: false,
                        paySuccessPop: {
                            show: false
                        }
                    });
                },
                getPaySuccessActivityList(e) {
                    if (void 0 === e) {
                        e = false;
                    }
                    var { activityMap: i } = this;
                    return (this.orderInfo.activityOrderList || [])
                        .filter((t) => {
                            var { activityNo: a } = t;
                            return !e || !!i[a].isShare;
                        })
                        .map((e) =>
                            t(
                                t({}, e),
                                {},
                                {
                                    title: i[e.activityNo].title,
                                    thumbnailUrl: i[e.activityNo].thumbnailUrl
                                }
                            )
                        );
                },
                onPayCancel(t) {
                    var e;
                    var a = t || (null === (e = this.orderInfo) || void 0 === e ? void 0 : e.parentOrderSn);
                    setTimeout(() => {
                        (0, i.kf)({
                            data: {
                                parentOrderSn: a
                            }
                        }).catch(i.e);
                    }, 3000);
                },
                closePayTimeoutPop() {
                    this.setData({
                        payTimeoutVisible: false
                    });
                },
                forwardOrderListToC() {
                    var t;
                    var { parentOrderSnList: e } = this.orderInfo;
                    this.hideSuccessPopup();
                    if (e && 0 !== e.length) {
                        (0, i.dz)({
                            url: i.L.complexOrderList,
                            params: {
                                page_type: 'c'
                            }
                        });
                        null === (t = this.afterForwardNextPage) || void 0 === t || t.call(this);
                    }
                }
            }
        ),
        t(
            {
                data: {
                    waitToPayPop: {
                        show: false,
                        orderActivityList: []
                    },
                    waitToPayEndTime: 0,
                    waitToPaySaleTipMap: {}
                },
                hasShowWaitToPayDialog: false
            },
            {
                isWaitToPayAvailable() {
                    return !this.hasShowWaitToPayDialog;
                },
                updateWaitToPayEndTime() {
                    if (this.isWaitToPayAvailable()) {
                        this.setData({
                            waitToPayEndTime: Date.now() + 300000
                        });
                    }
                },
                rePayToPay() {
                    this.paying = true;
                    this.onPay();
                    this.closeWaitToPayPop();
                },
                reCheckoutToPay() {
                    this.submit();
                    this.closeWaitToPayPop();
                },
                goDetailToPay() {
                    var { parentOrderSnList: t } = this.orderInfo;
                    if (t && 0 !== t.length) {
                        (0, i.dz)({
                            url: i.L.complexOrderList,
                            params: {
                                page_type: 'c',
                                page_tab: 'to_pay'
                            }
                        });
                        this.closeWaitToPayPop();
                        if (this.afterForwardNextPage) {
                            this.afterForwardNextPage();
                        }
                    }
                },
                closeOrderToPay() {
                    this.onPayCancel();
                    this.closeWaitToPayPop();
                },
                openWaitToPayPop() {
                    var t = this.getPaySuccessActivityList().slice(0, 5);
                    this.setData({
                        waitToPayPop: {
                            show: true,
                            orderActivityList: t
                        }
                    });
                    this.hasShowWaitToPayDialog = true;
                    this.querySaleTip(t);
                },
                closeWaitToPayPop() {
                    this.setData({
                        waitToPayEndTime: 0,
                        waitToPayPop: {
                            show: false,
                            orderActivityList: []
                        },
                        waitToPaySaleTipMap: {}
                    });
                },
                querySaleTip: (0, i._)(function (t) {
                    var that = this;
                    if (t && 0 !== t.length) {
                        return (0, i.f)(
                            Promise.all(
                                t.map(
                                    (0, i._)(function (t) {
                                        var { activityNo: e } = t;
                                        return (0, i.f)(
                                            (0, i.fa)({
                                                data: {
                                                    collectionActivityNo: e
                                                }
                                            }).catch(i.e),
                                            function (t) {
                                                var { defaultAvatarList: a = [], salesTip: r = '' } = (0, i.k)(t, 'result') || {};
                                                return [
                                                    e,
                                                    {
                                                        avatarList: a.slice(0, 3),
                                                        salesTip: r
                                                    }
                                                ];
                                            }
                                        );
                                    })
                                )
                            ),
                            function (t) {
                                that.setData({
                                    waitToPaySaleTipMap: t.reduce((t, e) => {
                                        var [i, a] = e;
                                        t[i] = a;
                                        return t;
                                    }, {})
                                });
                            }
                        );
                    }
                })
            }
        ),
        g.a,
        o.a,
        k.a,
        N.r
    ],
    pageProperties: r.M,
    data: {
        tracking: s.t,
        backDialog: {
            tanchuangId: 0,
            title: '',
            subTitle: ''
        }
    },
    hasShowBackDialog: false,
    onLoad() {
        this.init();
    },
    onUnload() {
        this.destroy();
    },
    onShareAppMessage(t) {
        return this.getShareInfo(t);
    },
    openBackDialog: (0, i._)(function () {
        var t = false;
        var that = this;
        var { backDialog: a } = that;
        return (0, i.d)(
            function () {
                if (!that.hasShowBackDialog && a && a.title) {
                    that.hasShowBackDialog = true;
                    return (0, i.f)(
                        i.w.showModal({
                            title: a.title,
                            content: a.subTitle,
                            cancelText: '残忍离开',
                            cancelColor: '#9C9C9C',
                            confirmText: '继续支付',
                            confirmColor: '#07C160'
                        }),
                        function (e) {
                            e.confirm || (0, i.dy)();
                            t = true;
                        }
                    );
                }
            },
            function (e) {
                if (t) {
                    return e;
                }
                (0, i.dy)();
            }
        );
    })
});
</script>
<style>
.bjf {
    margin-bottom: 24rpx;
}
.bjg {
    font-size: 32rpx;
}
.bjh {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 1;
    margin: 32rpx;
}
.bjh:after,
.bjh:before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0e40.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 24rpx;
    margin: 0 12rpx;
    width: 40rpx;
}
v,
view {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
.bjk {
    opacity: 0;
    pointer-events: none;
}
.bjl {
    padding-top: 108rpx;
    width: 100%;
}
.bjl .bjm {
    height: 70rpx;
    width: 100%;
}
.bjn {
    background: #fff;
    bottom: 0;
    position: fixed;
    width: 100%;
    z-index: 90;
}
.bjn .gr {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    font-weight: 400;
    height: 70rpx;
    line-height: 70rpx;
    padding-left: 32rpx;
}
.bjn .bjo {
    align-items: center;
    display: flex;
    font-size: 20rpx;
    justify-content: space-between;
    line-height: 1;
    margin: 0;
}
.bjn .bjo .avd {
    align-items: flex-start;
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;
    font-weight: 400;
    justify-content: center;
    margin: 12rpx 0 12rpx 32rpx;
}
.bjn .bjo .avd .bjp {
    align-items: baseline;
    color: #151516;
    display: flex;
    font-family: ktt-number;
    font-size: 28rpx;
}
.bjn .bjo .avd .bjp .di {
    color: #ff6722;
    font-size: 34rpx;
    text-indent: -8rpx;
}
.bjn .bjo .avd .bjp .g5 {
    color: #ff6722;
    font-size: 44rpx;
}
.bjn .bjo .avd .bjq {
    color: #58595b;
    font-size: 22rpx;
    line-height: 22rpx;
    margin-top: 8rpx;
}
.bjn .bjo .lf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 0rpx;
    color: #fff;
    font-size: 34rpx;
    font-weight: 500;
    height: 108rpx;
    line-height: 108rpx;
    text-align: center;
    width: 292rpx;
}
.bjn .bjo .lf.b {
    opacity: 0.5;
}
.bjt {
    background-color: initial;
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    z-index: 91;
}
</style>
