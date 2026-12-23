<template>
    <view>
        <r style="display: contents">
            <el hideHome usePlace title=""></el>
            <v class="ul" :style="' height: calc(100vh - ' + navBarHeight + 'px);'" v-if="showAuthPhonePage">
                <v class="um"></v>
                <v class="t">{{ name }}邀请你授权快团团</v>
                <v class="dl">完成快团团授权后才可获取完整服务，准确定位分享或购买信息</v>
                <b8
                    @btnTap="parseEventDynamicCode($event, hasAccount ? 'handleHasAccount' : '')"
                    @getPhoneNumber="parseEventDynamicCode($event, hasAccount ? '' : 'phoneRiskAuthOverload')"
                    :disabled="loading"
                    :externalClass="'uo ' + (loading ? 'flb' : '')"
                    :openType="hasAccount ? '' : 'getPhoneNumber'"
                    style="display: contents"
                >
                    <b9 :text="loading ? '加载中...' : '授权快团团'"></b9>
                </b8>
                <v class="gw">
                    授权后即表示您同意
                    <text @tap="readProtocol" class="j2">《用户授权协议》</text>
                </v>
                <v class="up"></v>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var n = require('../../../c');
var i = require('../../$/a5');
var r = require('../../c');
var { navBarHeight: e } = (0, n.H)();
(0, i.p)({
    mixins: [n.h7],
    pageProperties: r.au,
    data: {
        navBarHeight: e,
        name: '',
        hasAccount: false,
        bUserInfo: {},
        loading: true
    },
    hasSigned: false,
    dataObservers(t) {
        var { bUserInfo: n } = t;
        if (Object.prototype.hasOwnProperty.call(n, 'hasAccount')) {
            this.initHasAccount();
        }
        return t;
    },
    initHasAccount: (0, n._)(function () {
        var that = this;
        return (0, n.f)(that.I(), function (n) {
            that.setData({
                loading: false,
                hasAccount: n
            });
        });
    }),
    onSignIn: (0, n._)(function () {
        var that = this;
        that.initQuery();
        that.$showLoading();
        return (0, n.f)(that.G(), function () {
            return (0, n.f)(that.checkProtocolSignedStatus(), function () {
                that.$hideLoading();
            });
        });
    }),
    initQuery() {
        var { name: t = '' } = this.$query;
        t = decodeURIComponent(t);
        this.setData({
            name: t.length > 5 ? t.substring(0, 5) + '...' : t
        });
    },
    checkProtocolSignedStatus: (0, n._)(function () {
        var that = this;
        return (0, n.f)((0, n.gB)(n.a6.ktt_distribution_authorization), function (n) {
            that.hasSigned = n;
        });
    }),
    phoneRiskAuthOverload: (0, n._)(function (t) {
        var that = this;
        that.K(t, n.ca.DFA);
        return (0, n.f)(that.F(t), function (t) {
            return (0, n.f)(
                t && that.ticketAuth(),
                function (t) {
                    if (t) {
                        that.showAuthSuccess();
                    }
                },
                !t
            );
        });
    }),
    showAuthSuccess: (0, n._)(function () {
        var that = this;
        return (0, n.f)(
            that.$showModal({
                title: '授权成功',
                confirmText: '确认',
                showCancel: false
            }),
            function (n) {
                if (n.confirm) {
                    that.exitMiniProgram();
                }
            }
        );
    }),
    handleHasAccount: (0, n._)(function () {
        var that = this;
        return (0, n.f)(that.ticketAuth(), function (n) {
            if (n) {
                that.showAuthSuccess();
            }
        });
    }),
    exitMiniProgram() {
        if (uni.canIUse('exitMiniProgram')) {
            uni.exitMiniProgram();
        }
    },
    signAuthProtocol: (0, n._)(function () {
        var that = this;
        return (0, n.f)((0, n.f8)([n.a6.ktt_distribution_authorization]), function (n) {
            return n
                ? ((that.hasSigned = true), true)
                : (that.$showToast({
                      title: '签署协议失败，请重试'
                  }),
                  false);
        });
    }),
    ticketAuth: (0, n._)(function () {
        var that = this;
        var { custom_ticket: e } = that.$query;
        if (!e) {
            return that.$showToast({
                title: '缺少必要参数，请稍后重试'
            });
        }
        var o = !that.hasSigned;
        return (0, n.f)(
            o && that.signAuthProtocol(),
            function (a) {
                if (!o || a) {
                    return (0, n.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, r.av),
                                    {},
                                    {
                                        data: {
                                            customTicket: e
                                        }
                                    }
                                )
                            )
                            .catch(n.e),
                        function (t) {
                            var { success: n } = t || {};
                            return n;
                        }
                    );
                }
            },
            !o
        );
    }),
    readProtocol() {
        (0, n.a5)(n.a6.ktt_distribution_authorization);
    }
});
</script>
<style>
.ul {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
}
.um {
    flex: 1;
}
.t {
    color: #151516;
    font-size: 40rpx;
    font-weight: 500;
    line-height: 40rpx;
    margin-top: 48rpx;
}
.dl,
.t {
    text-align: center;
}
.dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 16rpx;
    width: 458rpx;
}
@media only screen and (min-device-width: 390px) {
    .dl {
        width: 440rpx;
    }
}
.uo {
    border: none;
    display: block;
    margin-top: 56rpx;
    padding: 0;
    width: 670rpx;
}
.uo.flb {
    opacity: 0.5;
}
.gw {
    color: #58595b;
    font-size: 26rpx;
    margin-top: 40rpx;
    text-align: center;
}
.gw .j2 {
    color: #07c160;
}
.uo::after {
    content: unset;
}
.up {
    flex: 2;
}
</style>
