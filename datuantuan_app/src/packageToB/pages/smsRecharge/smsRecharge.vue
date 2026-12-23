<template>
    <view>
        <r style="display: contents">
            <el usePlace title="短信购买"></el>
            <t1 isSmsRechargePage @confirm="iE" :smsBalanceInfo="smsBalanceInfo" :tracking="tracking" v-if="inited"></t1>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var n = require('../../c');
require('../../../n/bh/a');
(0, t.f_)({
    pageProperties: n.ec,
    noNeedProxy: true,
    withTicket: true,
    behaviors: [
        (0, t.b$)({
            d: {
                smsBalanceInfo: {
                    estimateSign: '',
                    balanceSmsCnt: 0,
                    expectSmsCnt: 0,
                    rechargeSmsCnt: 0,
                    smsUnitPrize: 0,
                    fmtSmsUnitPrize: ''
                }
            },
            initProperties: {
                smsAccountCreated: false
            },
            m: {
                createSmsAccount: function () {
                    var that = this;
                    return (0, t.A)(n.ab, function (t) {
                        that.smsAccountCreated = !!(null == t ? void 0 : t.success);
                    });
                },
                iy: (0, t._)(function () {
                    var i = false;
                    var that = this;
                    var { templateId: r, expectSendNum: s } = that;
                    var c = {
                        templateId: r,
                        expectSendUserNum: s
                    };
                    that.$showLoading({
                        mask: true
                    });
                    return (0, t.d)(
                        function () {
                            if (!that.smsAccountCreated) {
                                return (0, t.f)(that.createSmsAccount(), function () {
                                    that.smsAccountCreated || (that.$hideLoading(), (i = true));
                                });
                            }
                        },
                        function (t) {
                            return i
                                ? t
                                : that
                                      .$baseRequest(
                                          e(
                                              e({}, n.aS),
                                              {},
                                              {
                                                  data: c
                                              }
                                          )
                                      )
                                      .then((e) => {
                                          var {
                                              showAccountBalance: t = false,
                                              estimateSign: n = '',
                                              balanceSmsCnt: i = 0,
                                              expectSmsCnt: r = 0,
                                              rechargeSmsCnt: s = 0,
                                              smsUnitPrize: c = 0,
                                              fmtSmsUnitPrize: m = ''
                                          } = (null == e ? void 0 : e.result) || {};
                                          that.$hideLoading();
                                          if (t) {
                                              var o = {
                                                  estimateSign: n,
                                                  balanceSmsCnt: i,
                                                  expectSmsCnt: r,
                                                  rechargeSmsCnt: Math.max(1, s),
                                                  smsUnitPrize: c,
                                                  fmtSmsUnitPrize: m
                                              };
                                              that.s({
                                                  inited: true,
                                                  smsBalanceInfo: o
                                              });
                                          } else {
                                              that.$showToast({
                                                  title: '当前有短信正在发送中，请稍后再试'
                                              });
                                          }
                                      })
                                      .catch(() => {
                                          that.$hideLoading();
                                      });
                        }
                    );
                }),
                iE: (0, t._)(function (e) {
                    var that = this;
                    var { buyNum: a } = (0, t.g)(e);
                    var { smsBalanceInfo: r, templateId: s } = that;
                    return (0, t.G)(
                        (0, t.o)(function () {
                            return (0, t.f)(
                                n.aT.call(that, {
                                    estimateSign: r.estimateSign,
                                    templateId: s,
                                    expectRechargeNum: a,
                                    rechargeScene: n.aU.ORDER_NOTICE
                                }),
                                function () {
                                    that.$showToast({
                                        title: '充值成功'
                                    });
                                    setTimeout(() => {
                                        that.iy();
                                    }, 500);
                                }
                            );
                        }, t.q)
                    );
                })
            }
        })
    ],
    data: {
        inited: false,
        templateId: '',
        expectSendNum: '',
        ownerUserNo: '',
        tracking: {
            confirmBtn: 8633304
        }
    },
    initProperties: {},
    methods: {
        onSign: (0, t._)(function () {
            var e = false;
            var that = this;
            var { owner_user_no: i, template_id: a, expect_send_num: r } = that.$query;
            return (0, t.d)(
                function () {
                    if (!i || i !== (0, t.ae)()) {
                        that.$showToast({
                            title: '非团长本人'
                        });
                        return (0, t.f)((0, t.cP)(1500), function () {
                            (0, t.bk)({
                                url: t.L.index
                            });
                            e = true;
                        });
                    }
                },
                function (s) {
                    return e
                        ? s
                        : (that.s({
                              templateId: a || '',
                              expectSendNum: Math.max(Number(r) || 0, 1),
                              ownerUserNo: i || ''
                          }),
                          (0, t.f)(that.iy(), function () {
                              that.inited ||
                                  (0, t.bk)({
                                      url: t.L.index
                                  });
                          }));
                }
            );
        })
    }
});
</script>
<style>
page {
    background-color: #fff;
}
</style>
