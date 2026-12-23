<template>
    <view>
        <r style="display: contents">
            <el usePlace title="帮卖团长审核"></el>
            <v class="be5">
                <v class="epu">
                    <v class="aga ep6">
                        <v class="epv epw">
                            <v class="ep0">成为帮卖团长需要通过团长审核</v>
                            <v class="bz0">开启会增加成为您帮卖团长的难度，请谨慎开启</v>
                        </v>
                        <switch
                            @change="handleAuditSwitchChange"
                            :checked="auditSwitch"
                            class="epx epz ep1"
                            color="#07C160"
                            :disabled="auditSwitchLocking"
                            style="scale: 0.88"
                        ></switch>
                    </v>
                </v>
                <v class="epu" v-if="auditSwitch">
                    <v @tap.native="goToSetAutoCheckPreview" class="aga">
                        <v class="epx epy ep0">自动审核</v>
                        <v class="epv">
                            <text class="ep3" v-if="autoAuditEnable">已开启</text>
                            <text class="ep3" v-else>去设置</text>
                            <v class="d"></v>
                        </v>
                    </v>
                </v>
                <v class="epu">
                    <v class="aga">
                        <v class="ep4">
                            <v>允许团长主动申请帮卖</v>
                            <v @tap.native.stop.prevent="handleHelpSellExplationModal" class="ep5"></v>
                        </v>
                        <switch disabled @tap="modifyHelpSellSet" :checked="allowApplyHelpSellEnable" color="#07C160" style="scale: 0.88"></switch>
                    </v>
                </v>
                <v class="epu" v-if="allowApplyHelpSellEnable">
                    <v class="aga">
                        <v class="ep4">申请帮卖时展示我的帮卖门槛</v>
                        <switch disabled @tap="changeHelpSellSill" :checked="helpSellSill" color="#07C160" style="scale: 0.88"></switch>
                    </v>
                    <v class="dyl" v-if="helpSellSill">
                        <v class="c6v" v-if="autoAuditEnable">
                            <v>{{ passRuleText }}：</v>
                            <v v-if="fansCntMin">1.团成员人数需大于{{ fansCntMin }}人</v>
                            <v v-if="orderCntMin">{{ fansCntMin ? '2' : '1' }}.跟团次数需大于{{ orderCntMin }}次</v>
                        </v>
                        <block v-else>
                            <v class="ash">
                                <textarea
                                    autoHeight
                                    @blur="onInput"
                                    @input="onInput"
                                    class="dei"
                                    maxlength="40"
                                    placeholder="输入帮卖门槛条件,如:帮卖金额超过100元"
                                    :value="description"
                                ></textarea>
                                <v class="dqv">
                                    <text>{{ description.length }}</text>
                                    /40
                                </v>
                            </v>
                            <v @tap.native="handleConfirm" class="aa">确定</v>
                        </block>
                    </v>
                </v>
            </v>
            <!-- parse <include src="../../g/b/a.wxml"></include> -->
            <block>
                <c @close="handleHelpSellExplationModal" closeType="inner" v-if="showHelpSellExplation">
                    <v class="em0">
                        <v class="t">主动申请帮卖</v>
                        <v class="dd">该功能仅针对团长出，团长申请后会出现在待审核列表中，记得通过哦</v>
                        <v @tap.native.stop.prevent="handleHelpSellExplationModal" class="fp">我知道了</v>
                    </v>
                </c>
            </block>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var l = require('../../$/a5');
var i = require('../../c');
var a = require('../../$/kq');
(0, l.p)({
    pageProperties: i.O,
    mixins: [
        {
            data: {
                showHelpSellExplation: false
            },
            handleHelpSellExplationModal() {
                this.setData({
                    showHelpSellExplation: !this.showHelpSellExplation
                });
            }
        }
    ],
    data: {
        auditSwitchLocking: false,
        auditSwitch: false,
        autoAuditEnable: false,
        allowApplyHelpSellEnable: false,
        description: '',
        fansCntMin: '',
        orderCntMin: '',
        passRuleText: '',
        helpSellSill: false,
        helpSellSillDesc: ''
    },
    onLoadNoLogin() {
        this.modifyHelpSellSet = (0, t.bM)(this.modifyHelpSellSet);
        this.handleConfirm = (0, t.bM)(this.handleConfirm);
        this.changeHelpSellSill = (0, t.bM)(this.changeHelpSellSill);
    },
    onShow() {
        this.queryApplyAuditSetting();
        this.queryAutoAuditSetting();
    },
    queryApplyAuditSetting: (0, t._)(function () {
        var that = this;
        return (0, t.f)(that.$baseRequest(i.Q).catch(t.e), function (l) {
            that.setData({
                auditSwitch: !!(0, t.k)(l || {}, 'result.auditSwitch')
            });
        });
    }),
    queryAutoAuditSetting: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            (0, a.g)({
                data: {
                    settingGroup: 1
                }
            }).catch(t.e),
            function (t) {
                var { result: l } = t || {};
                if (l) {
                    var { helpSellAuditSetting: a = {}, applyHelpSellSetting: n = {}, helpSellSillVo: s = {} } = l;
                    var { autoEnable: o, fansCntMin: u = '', orderCntMin: r = '', passRule: c } = a;
                    var { sill: h, desc: p = '' } = s;
                    that.setData({
                        autoAuditEnable: !!o,
                        allowApplyHelpSellEnable: n.allowApplyHelpSellEnable,
                        fansCntMin: u,
                        orderCntMin: r,
                        passRuleText: c === i.U.CHECK_ONE ? '满足任一设置条件' : '满足全部设置条件',
                        helpSellSill: !!h,
                        description: that.description || p
                    });
                }
            }
        );
    }),
    handleAuditSwitchChange: (0, t._)(function (l) {
        var a = false;
        var that = this;
        var { auditSwitchLocking: s, auditSwitch: o } = that;
        if (!s) {
            that.$click({
                page_el_sn: 5216791
            });
            return (0, t.d)(
                function () {
                    if (!o) {
                        return (0, t.f)(
                            that.$showModal({
                                title: '是否确认开启团长审核？',
                                content: '开启后会增大团长成为您帮卖团长的难度哦，请谨慎确认',
                                cancelText: '关闭',
                                confirmText: '开启'
                            }),
                            function (e) {
                                if (e.cancel) {
                                    that.setData({
                                        auditSwitch: false
                                    });
                                    a = true;
                                }
                            }
                        );
                    }
                },
                function (s) {
                    if (a) {
                        return s;
                    }
                    that.setData({
                        auditSwitchLocking: true
                    });
                    var { value: o } = (0, t.g)(l);
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, i.V),
                                    {},
                                    {
                                        data: {
                                            op: o ? 1 : 0
                                        }
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            if (e && e.success) {
                                that.setData({
                                    auditSwitch: o
                                });
                            }
                            that.setData({
                                auditSwitchLocking: false
                            });
                        }
                    );
                }
            );
        }
    }),
    goToSetAutoCheckPreview() {
        this.$click({
            page_el_sn: 5216792
        });
        (0, t.O)({
            url: t.L.helpSellAutoCheckPreview
        });
    },
    modifyHelpSellSet: (0, t._)(function () {
        var that = this;
        var { allowApplyHelpSellEnable: i } = that;
        return (0, t.f)(
            that
                .$baseRequest(
                    e(
                        e({}, t.f7),
                        {},
                        {
                            data: {
                                allow_apply_help_sell_enable: !i
                            }
                        }
                    )
                )
                .catch(t.e),
            function (e) {
                if (e && e.result) {
                    that.setData({
                        allowApplyHelpSellEnable: !i
                    });
                }
            }
        );
    }),
    onInput(e) {
        var { value: l } = (0, t.g)(e);
        this.setData({
            description: l
        });
    },
    validateDesc(e) {
        var t = '';
        e ? e.length > 40 && (t = '帮卖门槛条件不能超过40个字') : (t = '请输入帮卖门槛条件');
        return (
            !t ||
            (this.$showToast({
                title: t
            }),
            false)
        );
    },
    handleConfirm: (0, t._)(function (l) {
        var that = this;
        var { description: a, helpSellSill: n } = that;
        if (that.validateDesc(a)) {
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, t.f7),
                            {},
                            {
                                data: {
                                    help_sell_sill_vo: {
                                        sill: n,
                                        desc: a
                                    }
                                }
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    if (e && e.result) {
                        that.$showToast({
                            title: '设置成功'
                        });
                    }
                }
            );
        }
    }),
    changeHelpSellSill: (0, t._)(function (l) {
        var that = this;
        var { helpSellSill: a, autoAuditEnable: n, description: s } = that;
        if (a || n || s) {
            var o = n || a ? '' : s;
            return !o || that.validateDesc(o)
                ? (0, t.f)(
                      that
                          .$baseRequest(
                              e(
                                  e({}, t.f7),
                                  {},
                                  {
                                      data: {
                                          help_sell_sill_vo: {
                                              sill: !a,
                                              desc: o
                                          }
                                      }
                                  }
                              )
                          )
                          .catch(t.e),
                      function (e) {
                          if (e && e.result) {
                              that.setData({
                                  helpSellSill: !a
                              });
                              that.$showToast({
                                  title: '设置成功'
                              });
                          }
                      }
                  )
                : void 0;
        }
        that.setData({
            helpSellSill: true
        });
    })
});
</script>
<style>
.em0 {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 0;
    width: 580rpx;
}
.em0 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
}
.em0 .dd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 24rpx;
}
.em0 .dd,
.em0 .fp {
    text-align: center;
    width: 516rpx;
}
.em0 .fp {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 48rpx;
}
.epu {
    background-color: #fff;
    margin-top: 24rpx;
}
.epu:first-child {
    margin-top: 0;
}
.dyl {
    padding-bottom: 32rpx;
}
.ash {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin: 0 auto;
    padding: 20rpx 24rpx 24rpx;
    width: 686rpx;
}
.ash .dei {
    color: #151516;
    font-size: 30rpx;
    line-height: 50rpx;
    white-space: pre-wrap;
    width: 100%;
    word-break: break-all;
}
.ash .dqv {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 20rpx;
    text-align: right;
}
.ash .dqv text {
    color: #58595b;
}
.aa {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    margin: 24rpx 0 0 616rpx;
    width: 100rpx;
}
.c6v {
    color: #9c9c9c;
    line-height: 40rpx;
    width: 560rpx;
    word-break: break-all;
}
.aga,
.c6v {
    font-size: 30rpx;
    padding: 0 32rpx;
}
.aga {
    justify-content: space-between;
    line-height: 42rpx;
    min-height: 96rpx;
}
.aga,
.aga .epv {
    align-items: center;
    display: flex;
}
.aga .epv {
    flex-grow: 1;
    justify-content: flex-end;
}
.aga .epv.epw {
    display: block;
}
.aga .epx {
    flex-shrink: 0;
}
.aga .epx.epy {
    margin-right: 24rpx;
}
.aga .epx.epz {
    margin-left: 24rpx;
}
.aga .ep0 {
    color: #151516;
}
.aga .bz0 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 8rpx;
}
.aga .ep1 {
    margin-right: -12rpx;
}
.aga .ep3 {
    color: #9c9c9c;
}
.aga .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b6d3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.aga .ep4 {
    align-items: center;
    display: flex;
}
.aga .ep4 .ep5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/09ba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 28rpx;
    height: 36rpx;
    width: 36rpx;
}
.ep6 {
    padding: 28rpx 32rpx 32rpx;
}
</style>
