<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="smsPermTipBar" v-if="false">
            <v class="b2r">
                如需管理员发送短信通知，可提前为其开通权限
                <v @tap.native="Va" class="bh3">开通</v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="smsFeeTipBar" v-if="false">
            <v class="b2r">
                {{ smsNoticeNeedFeeStartTimeStr }}起，短信发送成本将由团长自行承担
                <v @tap.native="iD" class="bh3" v-if="isSelf">充值</v>
            </v>
        </block>
        <r style="display: contents">
            <el usePlace title="通知"></el>
            <v class="gl_">
                <v class="fwn" v-if="!isCommunity">
                    <v @tap.native="handleSwitchTab($event, { noticeChannel: notificationType.SERVICE })" class="tab-item" :data-notice-channel="notificationType.SERVICE">
                        <v :class="(noticeChannel === notificationType.SERVICE ? 'lz' : '') + ' lj'">服务通知</v>
                    </v>
                    <v @tap.native="handleSwitchTab($event, { noticeChannel: notificationType.MESSAGE })" class="tab-item" :data-notice-channel="notificationType.MESSAGE">
                        <v :class="(noticeChannel === notificationType.MESSAGE ? 'lz' : '') + ' lj'">短信通知</v>
                    </v>
                </v>
                <swiper
                    circular
                    vertical
                    :autoplay="smsNoticeNeedFeeStartTimeStr && isSelf && smsNoticePermInfo.forceCheckTime"
                    class="nw"
                    :duration="1000"
                    easingFunction="linear"
                    :interval="5000"
                    v-if="noticeChannel === notificationType.MESSAGE && (smsNoticeNeedFeeStartTimeStr || (isSelf && smsNoticePermInfo.forceCheckTime))"
                >
                    <swiper-item @touchmove.stop.prevent="U_" v-if="noticeChannel === notificationType.MESSAGE && smsNoticeNeedFeeStartTimeStr">
                        <!-- parse <template is="smsFeeTipBar" :data="{smsNoticeNeedFeeStartTimeStr:smsNoticeNeedFeeStartTimeStr,isSelf:isSelf}"></template> -->
                        <block name="smsFeeTipBar">
                            <v class="b2r">
                                {{ smsNoticeNeedFeeStartTimeStr }}起，短信发送成本将由团长自行承担
                                <v @tap.native="iD" class="bh3" v-if="isSelf">充值</v>
                            </v>
                        </block>
                    </swiper-item>
                    <swiper-item @touchmove.stop.prevent="U_" v-if="noticeChannel === notificationType.MESSAGE && isSelf && smsNoticePermInfo.forceCheckTime">
                        <!-- parse <template is="smsPermTipBar" data></template> -->
                        <block name="smsPermTipBar">
                            <v class="b2r">
                                如需管理员发送短信通知，可提前为其开通权限
                                <v @tap.native="Va" class="bh3">开通</v>
                            </v>
                        </block>
                    </swiper-item>
                </swiper>
                <v class="bm_">
                    <v @tap.native="U6" class="gl-">
                        <v class="gma">选择通知对象</v>
                        <v class="cqk" v-if="hadSelectedMembersNum > 0">已选择{{ hadSelectedMembersNum }}个团员</v>
                        <v class="gmb" v-else>去选择</v>
                    </v>
                    <v @tap.native="U7" class="gl-">
                        <v class="gma">选择消息模板</v>
                        <v :class="hadSelectedTemplateData.title ? 'cqk' : 'gmb'">{{ hadSelectedTemplateData.title || '去选择' }}</v>
                    </v>
                </v>
                <v class="gmc" v-if="hadSelectedTemplateData.example">
                    <v class="gj4">{{ hadSelectedTemplateData.example }}</v>
                </v>
                <v class="gr">
                    <v class="t">温馨提示</v>
                    <v class="a83">
                        <v
                            class="c33"
                            v-for="(item, index) in noticeChannel === notificationType.SERVICE
                                ? notificationTips.SERVICE_NOTIFICATION_TIPS
                                : smsNoticeNeedFee
                                ? notificationTips.NEED_FEE_MESSAGE_NOTIFICATION_TIPS
                                : notificationTips.MESSAGE_NOTIFICATION_TIPS"
                            :key="index"
                        >
                            {{ item }}
                        </v>
                    </v>
                </v>
                <v class="ha">
                    <button @tap="handleSubmit" class="lf">发送通知</button>
                </v>
            </v>
            <c @close="iB" :canBgClose="false" closeType="inner" v-if="smsRechargeDialog.show">
                <t1
                    @confirm="iE"
                    :isDirectRecharge="smsRechargeDialog.directRecharge"
                    :smsBalanceInfo="smsBalanceInfo"
                    :smsNoticeNeedFee="smsNoticeNeedFee"
                    :smsNoticeNeedFeeStartTimeStr="smsNoticeNeedFeeStartTimeStr"
                ></t1>
            </c>
            <t2 @close="iA" @confirm="U9" :curUserInfo="curUserInfo" :isSelf="isSelf" :smsBalanceInfo="smsBalanceInfo" v-if="smsSendConfirmDialog.show"></t2>
            <t3 @close="iC" :poster="smsRechargeCodeDialog.poster" v-if="smsRechargeCodeDialog.show"></t3>
            <t4 :curUserInfo="curUserInfo" id="checkSmsNoticePermModal" :smsNoticePermInfo="smsNoticePermInfo"></t4>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../c');
require('../../../n/bh/a');
var i = {
    SELECT_INFORM_PEOPLE: 3714182,
    SELECT_TEMPLATE: 3714187,
    SUBMIT: 3714188
};
var s = {
    SELECT_INFORM_PEOPLE: 3714247,
    SELECT_TEMPLATE: 3714248,
    SUBMIT: 3714249
};
var r = (0, t.b$)({
    d: {
        smsNoticeNeedFee: false,
        smsNoticeNeedFeeStartTimeStr: '',
        smsBalanceInfo: {
            estimateSign: '',
            balanceSmsCnt: 0,
            expectSmsCnt: 0,
            rechargeSmsCnt: 0,
            smsUnitPrize: 0,
            fmtSmsUnitPrize: '',
            smsUnitPriceCenti: 0
        },
        smsSendConfirmDialog: {
            show: false,
            templateId: '',
            expectSendNum: 0
        },
        smsRechargeDialog: {
            show: false,
            directRecharge: false,
            templateId: '',
            expectSendNum: 0
        },
        smsRechargeCodeDialog: {
            show: false,
            poster: ''
        }
    },
    initProperties: {
        smsAccountCreated: false
    },
    m: {
        createSmsAccount: function () {
            var that = this;
            return (0, t.A)(a.ab, function (t) {
                that.smsAccountCreated = !!(null == t ? void 0 : t.success);
            });
        },
        iy: (0, t._)(function (i) {
            if (void 0 === i) {
                i = false;
            }
            var s = false;
            var that = this;
            var { isSelf: n, hadSelectedTemplateData: o, hadSelectedMembersNum: c } = that;
            var l = i
                ? {
                      templateId: '2#20#2',
                      expectSendUserNum: 1
                  }
                : {
                      templateId: o.customTemplateId,
                      expectSendUserNum: c
                  };
            that.$showLoading({
                mask: true
            });
            return (0, t.d)(
                function () {
                    if (n && !that.smsAccountCreated) {
                        return (0, t.f)(that.createSmsAccount(), function () {
                            that.smsAccountCreated || (that.$hideLoading(), (s = true));
                        });
                    }
                },
                function (o) {
                    return s
                        ? o
                        : that
                              .$baseRequest(
                                  e(
                                      e({}, a.aS),
                                      {},
                                      {
                                          noErrorToast: true,
                                          data: l
                                      }
                                  )
                              )
                              .then(
                                  (0, t._)(function (e) {
                                      var {
                                          showAccountBalance: a = false,
                                          estimateSign: s = '',
                                          balanceSmsCnt: o = 0,
                                          expectSmsCnt: c = 0,
                                          rechargeSmsCnt: d = 0,
                                          smsUnitPrize: m = 0,
                                          fmtSmsUnitPrize: u = '',
                                          smsUnitPriceCenti: h = 0
                                      } = (null == e ? void 0 : e.result) || {};
                                      that.$hideLoading();
                                      if (a) {
                                          var p = {
                                              estimateSign: s,
                                              balanceSmsCnt: o,
                                              expectSmsCnt: c,
                                              rechargeSmsCnt: d,
                                              smsUnitPrize: m,
                                              fmtSmsUnitPrize: u,
                                              smsUnitPriceCenti: h
                                          };
                                          return d <= 0 && !i
                                              ? (that.iB(),
                                                void that.s({
                                                    smsSendConfirmDialog: {
                                                        show: true,
                                                        templateId: l.templateId,
                                                        expectSendNum: l.expectSendUserNum
                                                    },
                                                    smsBalanceInfo: p
                                                }))
                                              : (function () {
                                                    if (d > 0 || i) {
                                                        p.rechargeSmsCnt = Math.max(1, d);
                                                        return n
                                                            ? void that.s({
                                                                  smsRechargeDialog: {
                                                                      show: true,
                                                                      directRecharge: i,
                                                                      templateId: l.templateId,
                                                                      expectSendNum: l.expectSendUserNum
                                                                  },
                                                                  smsBalanceInfo: p
                                                              })
                                                            : (0, t.f)(that.iz(l.templateId, l.expectSendUserNum), function (e) {
                                                                  if (e) {
                                                                      that.s({
                                                                          smsRechargeCodeDialog: {
                                                                              show: true,
                                                                              poster: e
                                                                          },
                                                                          smsBalanceInfo: p
                                                                      });
                                                                  }
                                                              });
                                                    }
                                                })();
                                      }
                                      that.$showToast({
                                          title: '当前有短信正在发送中，请稍后再试'
                                      });
                                  })
                              )
                              .catch(
                                  (0, t._)(function (e) {
                                      var a = false;
                                      return (0, t.d)(
                                          function () {
                                              if (28140402 === (null == e ? void 0 : e.errorCode)) {
                                                  return (0, t.f)(that.iz(l.templateId, l.expectSendUserNum), function (e) {
                                                      if (e) {
                                                          that.s({
                                                              smsRechargeCodeDialog: {
                                                                  show: true,
                                                                  poster: e
                                                              }
                                                          });
                                                          that.$hideLoading();
                                                          a = true;
                                                      }
                                                  });
                                              }
                                          },
                                          function (t) {
                                              if (a) {
                                                  return t;
                                              }
                                              that.$hideLoading();
                                              that.$showToast({
                                                  title: (null == e ? void 0 : e.errorMsg) || '网络异常，请稍后重试'
                                              });
                                          }
                                      );
                                  })
                              );
                }
            );
        }),
        iz(e, a) {
            var i;
            return null === (i = this.$currentPage) || void 0 === i
                ? void 0
                : i
                      .$prepareShare({
                          posterMsgFromServer: {
                              shareScene: 10012,
                              path: t.L.smsRecharge,
                              params: {
                                  ownerUserNo: this.$getCurrentUserNo(),
                                  templateId: e,
                                  expectSendNum: a
                              }
                          }
                      })
                      .then((e) => {
                          var { nextPoster: t } = e;
                          return (null == t ? void 0 : t.imageUrl) || '';
                      });
        },
        iA() {
            if (this.smsSendConfirmDialog.show) {
                this.s({
                    smsSendConfirmDialog: {
                        show: false,
                        templateId: '',
                        expectSendNum: 0
                    }
                });
            }
        },
        iB() {
            if (this.smsRechargeDialog.show) {
                this.s({
                    smsRechargeDialog: {
                        show: false,
                        directRecharge: false,
                        templateId: '',
                        expectSendNum: 0
                    }
                });
            }
        },
        iC() {
            if (this.smsRechargeCodeDialog.show) {
                this.s({
                    smsRechargeCodeDialog: {
                        show: false,
                        poster: ''
                    }
                });
            }
        },
        iD() {
            this.iy(true);
        },
        iE: (0, t._)(function (e) {
            var that = this;
            var { buyNum: s } = (0, t.g)(e);
            var { smsBalanceInfo: r, smsRechargeDialog: n } = that;
            return (0, t.G)(
                (0, t.o)(function () {
                    return (0, t.f)(
                        a.aT.call(that, {
                            estimateSign: r.estimateSign,
                            templateId: n.templateId,
                            expectRechargeNum: s,
                            rechargeScene: a.aU.ORDER_NOTICE
                        }),
                        function () {
                            if (that.smsRechargeDialog.directRecharge) {
                                that.$showToast({
                                    title: '充值成功'
                                });
                            }
                            setTimeout(() => {
                                if (that.smsRechargeDialog.show) {
                                    that.iy(that.smsRechargeDialog.directRecharge);
                                }
                            }, 500);
                        }
                    );
                }, t.q)
            );
        })
    }
});
(0, t.f_)({
    pageProperties: a.aV,
    behaviors: [r, t.cc],
    data: {
        notificationType: a.aH,
        notificationTips: a.aW,
        noticeChannel: a.aH.SERVICE,
        collectionNo: '',
        expressType: null,
        templateData: {},
        hadSelectedTemplateData: {},
        dealyDeliverText: '',
        pickUpTimeText: '',
        allHadSelectedData: {},
        hadSelectedMembersNum: 0,
        trackingInfo: i,
        isSelf: false,
        smsNotificationPerm: false,
        smsNoticePermInfo: {
            willCheckPerm: false,
            forceCheckPerm: false,
            forceCheckTime: 0,
            forceCheckTimeStr: ''
        },
        curUserInfo: {}
    },
    initProperties: {},
    methods: {
        onSign: (0, t._)(function () {
            var that = this;
            var { collection_activity_no: i, express_type: s, is_community: r } = that.$query;
            var n = !!r;
            that.s({
                collectionNo: i,
                isCommunity: n,
                expressType: parseInt(s, 10),
                isSelf: !that.$getCurrentProxyUserNo()
            });
            return (0, t.f)(that.U0(), function () {
                var i = false;
                return (0, t.d)(
                    function () {
                        if (n) {
                            return (0, t.f)(that.U3(), function (s) {
                                if (!s) {
                                    (0, t.dy)();
                                    return void (i = true);
                                }
                                that.U4(a.aH.MESSAGE);
                                that.U2();
                            });
                        }
                    },
                    function (a) {
                        if (i) {
                            return a;
                        }
                        t.J.cancel(199);
                        that.handleSubmit = (0, t.t)(that.handleSubmit, 2000);
                    }
                );
            });
        }),
        U0() {
            var that = this;
            var a = this;
            return Promise.all([
                (0, t._)(function () {
                    return (0, t.f)(that.al('sms_notification', false, false), function (t) {
                        that.s({
                            smsNotificationPerm: t
                        });
                    });
                })(),
                (0, t._)(function () {
                    return (0, t.f)(
                        (0, t.E)()
                            .getStore()
                            .catch(() => {}),
                        function (e) {
                            var { orderSmsNoticePerm: i, orderSmsNeedPay: s } = e || {};
                            var r = (0, t.am)();
                            a.s({
                                smsNoticePermInfo: {
                                    willCheckPerm: i && i > r,
                                    forceCheckPerm: i && i < r,
                                    forceCheckTime: i || 0,
                                    forceCheckTimeStr: i ? t.N.formatTime(i, 'YYYY年M月d日') : ''
                                },
                                smsNoticeNeedFee: s && s <= r,
                                smsNoticeNeedFeeStartTimeStr: s ? t.N.formatTime(s, 'YYYY年M月d日') : ''
                            });
                        }
                    );
                })(),
                this.U1()
            ]);
        },
        U1: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.h(), function (t) {
                that.s({
                    curUserInfo: t
                });
            });
        }),
        U2: (0, t._)(function () {
            var i;
            var s;
            var that = this;
            var { collectionNo: n, noticeChannel: o, expressType: c } = that;
            return (0, t.f)(
                that.$baseRequest(
                    e(
                        e({}, a.aI),
                        {},
                        {
                            data: {
                                activityNo: n,
                                noticeChannel: o,
                                page: 1,
                                size: 1,
                                expressType: c
                            }
                        }
                    )
                ),
                function (e) {
                    var t = (null === (i = null == e ? void 0 : e.result) || void 0 === i ? void 0 : i.canNoticeCount) || 0;
                    var n = (null === (s = null == e ? void 0 : e.result) || void 0 === s ? void 0 : s.informTemplates) || [];
                    if (t > 0 && n.length > 0) {
                        var o = n.find((e) => e.customTemplateId === a.aX);
                        if (o) {
                            o.example = (o.example || '').replace(/{goodsNamesAndQuantity}/g, '');
                            that.s({
                                hadSelectedMembersNum: t,
                                hadSelectedTemplateData: o,
                                allHadSelectedData: {
                                    defaultSelectAll: true,
                                    banParentOrderSnList: [],
                                    orderStatusParams: {}
                                }
                            });
                        }
                    }
                }
            );
        }),
        U3: (0, t._)(function () {
            var e;
            var a;
            var i = false;
            var that = this;
            var { smsNotificationPerm: r, smsNoticePermInfo: n } = that;
            return (0, t.d)(
                function () {
                    if (!r) {
                        return n.forceCheckPerm
                            ? (0, t.f)(null === (e = that.zpSelectComponent('#checkSmsNoticePermModal')) || void 0 === e ? void 0 : e.showModal(), function () {
                                  i = true;
                                  return false;
                              })
                            : (0, t.D)(function () {
                                  if (n.willCheckPerm) {
                                      return (0, t.a8)(null === (a = that.zpSelectComponent('#checkSmsNoticePermModal')) || void 0 === a ? void 0 : a.showModal());
                                  }
                              });
                    }
                },
                function (e) {
                    return !i || e;
                }
            );
        }),
        handleSwitchTab: (0, t._)(function (e) {
            var that = this;
            var { noticeChannel: s } = (0, t.g)(e);
            var r = s === a.aH.MESSAGE;
            return (0, t.f)(
                r && that.U3(),
                function (e) {
                    (r && !e) || that.U4(s);
                },
                !r
            );
        }),
        U4(e) {
            var t = e === a.aH.SERVICE ? i : s;
            this.s({
                noticeChannel: e,
                allHadSelectedData: {},
                hadSelectedMembersNum: 0,
                templateData: {},
                hadSelectedTemplateData: {},
                dealyDeliverText: '',
                trackingInfo: t
            });
        },
        handleSubmit() {
            var { hadSelectedTemplateData: e, allHadSelectedData: t, trackingInfo: i, noticeChannel: s, smsNoticeNeedFee: r } = this;
            0 !== Object.keys(t).length
                ? 0 !== Object.keys(e).length
                    ? (this.$click({
                          page_el_sn: i.SUBMIT
                      }),
                      r && s === a.aH.MESSAGE ? this.iy() : this.U5())
                    : this.$showToast({
                          title: '请选择消息模板'
                      })
                : this.$showToast({
                      title: '请选择通知对象'
                  });
        },
        U5() {
            var { expressType: e } = this;
            e === t.bE.mention || e === t.bE.noLogistics ? this.pickUpSubmit() : this.deliveryInformSubmit();
        },
        pickUpSubmit: (0, t._)(function () {
            var i = false;
            var that = this;
            var {
                expressType: r,
                collectionNo: n,
                noticeChannel: o,
                hadSelectedTemplateData: c,
                hadSelectedMembersNum: l,
                pickUpTimeText: d,
                allHadSelectedData: m,
                dealyDeliverText: u
            } = that;
            var {
                defaultSelectAll: h,
                startOrderTime: p = null,
                endOrderTime: S = null,
                hadSelectedGoodsList: f = [],
                currentVerificationStatus: g,
                siteNoList: T = [],
                buyersListMap: N = {},
                goodsList: v = [],
                selectAllSite: C,
                filterGroupingOrder: D = false,
                orderStatusParams: I = {}
            } = m;
            var b = f.map((e) => e.goodsId);
            var y = h || N[g].selectAll;
            var U = y ? [] : N[g].membersList.filter((e) => !!e.checked).map((e) => e.parentOrderSn);
            var E = y ? [] : N[g].banMembersList.map((e) => e.parentOrderSn);
            var x = e(
                e({}, I),
                {},
                {
                    activityNo: n,
                    noticeMessage: d,
                    predictDeliverTime: u,
                    customTemplateId: c.customTemplateId,
                    parentOrderSnList: E.length > 0 ? [] : U,
                    banParentOrderSnList: E,
                    noticeChannel: o,
                    siteNoList: C ? [] : T,
                    startOrderTime: p,
                    endOrderTime: S,
                    expressType: r,
                    goodsIds: v.length === b.length ? [] : b,
                    filterGroupingOrder: D,
                    predictSendCount: l
                }
            );
            return (0, t.d)(
                function () {
                    if (o !== a.aH.MESSAGE || !that.smsNoticeNeedFee) {
                        return (0, t.f)(
                            that.$showModal({
                                title: '确认要发送通知？',
                                content: l + '位成员将收到你的通知'
                            }),
                            function (e) {
                                e.confirm || (i = true);
                            }
                        );
                    }
                },
                function (r) {
                    return i
                        ? r
                        : (0, t.G)(
                              (0, t.o)(function () {
                                  return (0, t.f)(
                                      that.$baseRequest(
                                          e(
                                              e({}, a.aY),
                                              {},
                                              {
                                                  data: x
                                              }
                                          )
                                      ),
                                      function (e) {
                                          var { success: a = false } = e || {};
                                          a
                                              ? (that.$showToast({
                                                    title: '发送成功'
                                                }),
                                                that.iA(),
                                                setTimeout(() => {
                                                    (0, t.dy)();
                                                }, 1000))
                                              : that.$showToast({
                                                    title: '发送失败，请稍后重试'
                                                });
                                          that.$infoByBatch({
                                              msg: 'pickUpSubmit',
                                              data: {
                                                  requestData: x,
                                                  res: e
                                              }
                                          });
                                      }
                                  );
                              }, t.q)
                          );
                }
            );
        }),
        deliveryInformSubmit: (0, t._)(function () {
            var that = this;
            var { expressType: s, collectionNo: r, noticeChannel: n, hadSelectedTemplateData: o, dealyDeliverText: c, allHadSelectedData: l, hadSelectedMembersNum: d } = that;
            var {
                startOrderTime: m = null,
                endOrderTime: u = null,
                buyersListMap: h = {},
                hadSelectedGoodsList: p = [],
                shipStatus: S,
                goodsList: f = [],
                filterGroupingOrder: g = false,
                orderStatusParams: T = {}
            } = l;
            var N = h[S].selectAll;
            var v = p.map((e) => e.goodsId);
            var C = N ? [] : h[S].membersList.filter((e) => !!e.checked).map((e) => e.parentOrderSn);
            var D = N ? [] : h[S].banMembersList.map((e) => e.parentOrderSn);
            var I = e(
                e({}, T),
                {},
                {
                    parentOrderSnList: D.length > 0 ? [] : C,
                    banParentOrderSnList: D,
                    activityNo: r,
                    noticeChannel: n,
                    startOrderTime: m,
                    endOrderTime: u,
                    expressType: s,
                    goodsIds: v.length === f.length ? [] : v,
                    customTemplateId: o.customTemplateId,
                    predictDeliverTime: c,
                    filterGroupingOrder: g,
                    predictSendCount: d
                }
            );
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, a.aY),
                            {},
                            {
                                data: I
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    var { success: a = false } = e || {};
                    a
                        ? (that.$showToast({
                              title: '发送成功'
                          }),
                          that.iA(),
                          setTimeout(() => {
                              (0, t.dy)();
                          }, 2000))
                        : that.$showToast({
                              title: '发送失败，请稍后重试'
                          });
                    that.$infoByBatch({
                        msg: 'deliveryInformSubmit',
                        data: {
                            requestData: I,
                            res: e
                        }
                    });
                }
            );
        }),
        U6() {
            var e;
            var { collectionNo: a, expressType: i, noticeChannel: s, trackingInfo: r } = this;
            var { is_site_commission: n } = this.$query;
            e = i === t.bE.mention || i === t.bE.noLogistics ? t.L.pickUpNotifyList : t.L.expressNotifyList;
            (0, t.O)({
                url: e,
                params: {
                    collectionNo: a,
                    expressType: i,
                    noticeChannel: s,
                    is_site_commission: n
                }
            });
            this.$click({
                page_el_sn: r.SELECT_INFORM_PEOPLE
            });
            t.J.cancel(150);
            t.J.listen(150, (e) => {
                var a = {};
                var s = 0;
                if (i === t.bE.mention || i === t.bE.noLogistics) {
                    var { buyersListMap: r = {}, currentVerificationStatus: n } = e.allHadSelectedData;
                    s = r[n].curNoticeCount;
                    a = e.allHadSelectedData || {};
                } else {
                    var { shipStatus: o, buyersListMap: c = {} } = e.allHadSelectedData;
                    s = c[o].curNoticeCount || 0;
                    a = e.allHadSelectedData || {};
                }
                a.hasSelected = true;
                this.s({
                    hadSelectedMembersNum: s,
                    allHadSelectedData: a
                });
            });
            t.J.trigger(170, {
                allHadSelectedData: this.allHadSelectedData
            });
        },
        U7() {
            var { collectionNo: i, expressType: s, noticeChannel: r, allHadSelectedData: n, hadSelectedTemplateData: o, trackingInfo: c } = this;
            if (0 !== Object.keys(n).length) {
                var l = '';
                if (r === a.aH.MESSAGE) {
                    l = this.U8(n.goodsList);
                }
                this.$click({
                    page_el_sn: c.SELECT_TEMPLATE
                });
                (0, t.O)({
                    url: t.L.selectInfoTemplates,
                    params: {
                        collectionNo: i,
                        expressType: s,
                        noticeChannel: r
                    }
                });
                t.J.cancel(199);
                t.J.listen(199, (e) => {
                    var { customTemplate: t } = e;
                    this.s({
                        hadSelectedTemplateData: t
                    });
                });
                t.J.cancel(168);
                t.J.listen(168, (e) => {
                    var { templateData: t } = e;
                    var a = t.selectedTemplate;
                    this.s({
                        templateData: t,
                        hadSelectedTemplateData: a,
                        dealyDeliverText: t.dealyDeliverText,
                        pickUpTimeText: t.pickUpTimeText
                    });
                });
                t.J.trigger(169, {
                    templateData: e(
                        e({}, this.templateData),
                        {},
                        {
                            selectedTemplateId: o && o.customTemplateId,
                            goodsNameTemplate: l
                        }
                    )
                });
            } else {
                this.$showToast({
                    title: '请先选择通知对象'
                });
            }
        },
        U8(e) {
            if (void 0 === e) {
                e = [];
            }
            var t = '';
            var a = e.filter((e) => !!e.isGoodsSelected);
            a.slice(0, 3).forEach((e) => {
                var a = e.goodsName.length > 8 ? e.goodsName.slice(0, 8) + '...' : e.goodsName;
                t += '' + a;
            });
            return t + (a.length > 3 ? '等' + a.length + '件商品' : '');
        },
        U9() {
            this.U5();
        },
        U_() {},
        Va() {
            (0, t.O)({
                url: t.L.myGroupMember,
                params: {
                    tab: 'admin'
                }
            });
        }
    }
});
</script>
<style>
page {
    background-color: #f4f4f4;
}
.gl_ {
    position: relative;
}
.gl_ .fwn {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    display: flex;
    font-size: 32rpx;
    height: 92rpx;
    justify-content: space-between;
    line-height: 32rpx;
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 99;
}
.gl_ .fwn .tab-item {
    flex: 1;
    width: 120rpx;
}
.gl_ .fwn .tab-item,
.gl_ .fwn .tab-item .lj {
    align-items: center;
    display: flex;
    height: 100%;
    justify-content: center;
}
.gl_ .fwn .tab-item .lj {
    position: relative;
}
.gl_ .fwn .tab-item .lj.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.gl_ .fwn .tab-item .lj.lz::after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    display: block;
    height: 4rpx;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 100%;
}
.gl_ .nw {
    width: 100%;
}
.gl_ .b2r,
.gl_ .nw {
    background-color: #fff9e4;
    height: 70rpx;
}
.gl_ .b2r {
    color: #ff6722;
    justify-content: space-between;
    line-height: 34rpx;
    padding: 0 24rpx;
}
.gl_ .b2r,
.gl_ .b2r .bh3 {
    align-items: center;
    display: flex;
    font-size: 26rpx;
}
.gl_ .b2r .bh3 {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    height: 50rpx;
    justify-content: center;
    line-height: 1;
    width: 100rpx;
}
.gl_ .bm_ {
    background: #fff;
}
.gl_ .bm_ .gl- {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.gl_ .bm_ .gl- .gma {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
}
.gl_ .bm_ .gl- .cqk,
.gl_ .bm_ .gl- .gmb {
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 48rpx;
}
.gl_ .bm_ .gl- .cqk::after,
.gl_ .bm_ .gl- .gmb::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/38ae.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: inline-block;
    height: 48rpx;
    margin-left: 12rpx;
    width: 24rpx;
}
.gl_ .bm_ .gl- .gmb {
    color: #9c9c9c;
}
.gl_ .gmc {
    background: #fff;
    padding: 24rpx 32rpx;
}
.gl_ .gmc .gj4 {
    background: #f5f5f5;
    color: #58595b;
    font-size: 26rpx;
    line-height: 36rpx;
    padding: 18rpx 24rpx;
}
.gl_ .gr {
    background-color: #fff;
    margin-top: 24rpx;
}
.gl_ .gr .t {
    border-bottom: 2rpx solid #f4f4f4;
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
    padding: 40rpx 32rpx 32rpx;
}
.gl_ .gr .a83 {
    padding: 32rpx;
}
.gl_ .gr .a83 .c33 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 38rpx;
}
.gl_ .gr .a83 .c33:not(:last-child) {
    padding-bottom: 24rpx;
}
.gl_ .ha {
    background-color: #fff;
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
}
.gl_ .ha button,
.gl_ .ha button::after {
    border: none;
}
.gl_ .ha .lf {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
}
@media only screen and (min-device-height: 812px) {
    .gl_ {
        padding-bottom: 68rpx;
    }
    .ha {
        padding-bottom: 92rpx !important;
    }
}
@import '@/packageToB/pages/informNotice/informNotice.css';
</style>
