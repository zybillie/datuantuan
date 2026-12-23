<template>
    <view>
        <d @close="close" :cntLimitNum="cntLimit" :supplyCntNum="supplyCnt" v-if="showSupplyLimitModal"></d>
        <c @close="close" :showClose="false" v-else-if="hasLoadData && hasLoadLimitData">
            <v class="o" :style="'top: ' + -cursorSpacing + 'rpx;'">
                <v class="p" v-if="bubbleList.length">
                    <v class="q">
                        <v class="r"></v>
                        <v class="d4">
                            <text v-if="bubbleList[bubbleIndex].showCount">{{ bubbleList[bubbleIndex].count }}人</text>
                            <text v-else>团长们</text>
                            <text>评价他“{{ bubbleList[bubbleIndex].name }}”</text>
                        </v>
                    </v>
                </v>
                <v class="s">
                    <v class="t">
                        申请成为
                        <v class="j">{{ captainName }}</v>
                        的帮卖团长
                    </v>
                    <v class="u" v-if="helpSellSill && (autoAuditEnable || helpSellSillDesc)">
                        <block v-if="autoAuditEnable">
                            <v>我希望{{ passRuleText }}：</v>
                            <v v-if="fansCntMin">1.团成员人数需大于{{ fansCntMin }}人</v>
                            <v v-if="orderCntMin">{{ fansCntMin ? '2' : '1' }}.跟团次数需大于{{ orderCntMin }}次</v>
                        </block>
                        <block v-else>我的帮卖门槛：{{ helpSellSillDesc }}</block>
                    </v>
                    <v class="v">
                        <v class="w">
                            <textarea
                                disableDefaultPadding
                                fixed
                                @blur="ky"
                                @focus="adjustPosition"
                                @input="kx"
                                class="y"
                                :maxlength="100"
                                :placeholder="placeHolderText"
                                placeholderStyle="color:#9C9C9C"
                                :value="applyText"
                            ></textarea>
                            <v class="x">{{ applyText.length }}/100</v>
                        </v>
                    </v>
                    <v class="z">
                        <v @tap.native="close" class="btn _">取消</v>
                        <v @tap.native="confirm" :class="'btn aa ' + (!applyText ? 'ab' : '')">确认</v>
                    </v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import d from './y';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var a = require('../$/d');
var l = require('../$/ac');
(0, t.p)({
    cacheApplyText: '',
    b: [a.b, l.s],
    p: {
        helpSellTicket: [0, ''],
        organizer: [
            3,
            {},
            function (e) {
                this.updateName();
                this.queryScoreLabelInfo();
                this.queryAutoAuditSetting(null == e ? void 0 : e.userNo);
            }
        ],
        isFromApplyHelpSell: [2, false]
    },
    d: {
        placeHolderText: '输入你的基本信息（如自提点、卖货优势等）团长更容易通过哦',
        applyText: '',
        captainName: '团长',
        cursorSpacing: 0,
        bubbleList: [],
        autoAuditEnable: false,
        fansCntMin: 0,
        orderCntMin: 0,
        passRuleText: '',
        helpSellSill: false,
        helpSellSillDesc: '',
        hasLoadData: false,
        hasLoadLimitData: false
    },
    lifetimes: {
        attached: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.loadRelaCntWithLimit().catch(t.e), function () {
                that.s({
                    hasLoadLimitData: true
                });
                that.kz();
            });
        })
    },
    m: {
        queryScoreLabelInfo: (0, t._)(function () {
            var that = this;
            var { organizer: a } = that;
            if (a.userNo) {
                return (0, t.f)(
                    that
                        .$baseRequest({
                            url: '/api/score/query_score_label',
                            $c: true,
                            $s: true,
                            $e: true,
                            data: {
                                supplier_user_no: a.userNo
                            }
                        })
                        .catch(t.e),
                    function (a) {
                        var l = (0, t.k)((a = a || {}), 'result.labelList') || [];
                        var s = (0, t.k)(a, 'result.minDisplayLabelCount') || 0;
                        if (l.length) {
                            that.s({
                                bubbleList: l.map((e) => ((e.showCount = e.count >= s), e))
                            });
                            that.initBubbleInterval();
                        }
                    }
                );
            }
        }),
        kx(e) {
            var { value: t } = e.detail;
            this.s({
                applyText: t
            });
        },
        ky(e) {
            var { value: t } = e.detail;
            this.s({
                applyText: t,
                cursorSpacing: 0
            });
        },
        updateName() {
            var { organizer: e } = this;
            var t = (e || {}).userName || '';
            var a = t.length > 6 ? t.substring(0, 6) + '...' : t;
            if (a) {
                this.s({
                    captainName: a
                });
            }
        },
        confirm() {
            this.lock || this.sendApplyText();
        },
        sendApplyText: (0, t._)(function () {
            var that = this;
            var { applyText: a, helpSellTicket: l, isFromApplyHelpSell: s, organizer: i } = that;
            if (a) {
                that.lock = true;
                that.setCacheApplyText();
                return (0, t.n)(
                    (0, t.o)(function () {
                        var n;
                        return (0, t.d)(
                            function () {
                                return s
                                    ? (0, t.f)(
                                          that.$baseRequest({
                                              url: '/api/ktt_gateway/rec_help_sell/apply_for_helpsell',
                                              $c: true,
                                              data: {
                                                  target_user_no: i.userNo,
                                                  remark: a
                                              }
                                          }),
                                          function (e) {
                                              n = e;
                                          }
                                      )
                                    : (0, t.f)(
                                          that.$baseRequest({
                                              url: '/api/ktt_gateway/help_sell/create_help_sell_application',
                                              $c: true,
                                              data: {
                                                  ticket: l,
                                                  remark: a
                                              }
                                          }),
                                          function (e) {
                                              n = e;
                                          }
                                      );
                            },
                            function () {
                                if (null == n ? void 0 : n.success) {
                                    (0, t.h)({
                                        title: '申请成功！您可以在供货团长--管理页面查看帮卖申请进度',
                                        icon: 'none'
                                    });
                                    if (s) {
                                        that.t('submit');
                                    }
                                    that.close();
                                }
                            }
                        );
                    }, t.q),
                    function () {
                        that.lock = false;
                    }
                );
            }
            (0, t.h)({
                title: '请填写备注',
                icon: 'none'
            });
        }),
        close() {
            this.t('close');
        },
        kz() {
            this.$baseRequest(
                e(
                    e({}, t.l),
                    {},
                    {
                        data: {
                            scene: 6
                        }
                    }
                )
            ).then((e) => {
                if (e && e.success) {
                    this.cacheApplyText = e.result || '';
                    this.s({
                        applyText: this.cacheApplyText
                    });
                }
            });
        },
        setCacheApplyText() {
            var { applyText: a } = this;
            if (a !== this.cacheApplyText) {
                this.$baseRequest(
                    e(
                        e({}, t.m),
                        {},
                        {
                            data: {
                                scene: 6,
                                value: a
                            }
                        }
                    )
                );
            }
        },
        adjustPosition() {
            this.s({
                cursorSpacing: 220
            });
        },
        queryAutoAuditSetting: (0, t._)(function (e) {
            if (void 0 === e) {
                e = '';
            }
            var that = this;
            if (e) {
                return (0, t.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/user/setting/help_sell_sill/query',
                            $c: true,
                            data: {
                                owner_user_no: e
                            }
                        })
                        .catch(t.e),
                    function (e) {
                        if (null == e ? void 0 : e.result) {
                            var { helpSellAuditSetting: t = {}, helpSellSillVo: l = {} } = e.result;
                            var { autoEnable: s, fansCntMin: i, orderCntMin: n, passRule: r } = t;
                            that.s({
                                autoAuditEnable: !!s,
                                fansCntMin: i,
                                orderCntMin: n,
                                passRuleText: 0 === r ? '满足任一设置条件' : '满足全部设置条件',
                                helpSellSill: !!l.sill,
                                helpSellSillDesc: l.desc || '',
                                hasLoadData: true
                            });
                        } else {
                            that.s({
                                hasLoadData: true
                            });
                        }
                    }
                );
            }
            that.s({
                hasLoadData: true
            });
        })
    }
});
</script>
<style>
.o {
    position: relative;
    top: 0;
    transition: all 0.4s ease-in-out;
}
.p {
    justify-content: center;
    margin-bottom: 24rpx;
}
.p,
.q {
    align-items: center;
    display: flex;
}
.q {
    background: hsla(0, 0%, 61%, 0.4);
    border-radius: 32rpx;
    color: #fff;
    font-size: 24rpx;
    height: 56rpx;
    line-height: 1;
    padding: 0 28rpx;
}
.q .r {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/16f9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 16rpx;
    width: 32rpx;
}
.s {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    flex-direction: column;
    padding: 40rpx 0 0;
    width: 580rpx;
}
.s,
.s .t {
    display: flex;
}
.s .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 34rpx;
    margin-bottom: 32rpx;
}
.s .t .j {
    max-width: 170rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.s .u {
    background: #fff9e4;
    border-radius: 8rpx;
    color: #151516;
    font-size: 26rpx;
    line-height: 40rpx;
    margin: 0 auto 20rpx;
    padding: 16rpx 20rpx;
    width: 516rpx;
}
.s .v {
    margin-bottom: 36rpx;
    padding: 0 32rpx;
    width: 100%;
}
.s .w {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    font-size: 30rpx;
    padding: 24rpx 24rpx 42rpx;
    position: relative;
    width: 100%;
}
.s .w .x {
    bottom: 16rpx;
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    position: absolute;
    right: 16rpx;
}
.s .y {
    color: #58595b;
    height: 254rpx;
    width: 100%;
}
.s .z {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 100rpx;
    width: 100%;
}
.s .btn {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 34rpx;
    justify-content: center;
    line-height: 1;
    width: 50%;
}
.s .btn._ {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
}
.s .btn.aa {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.s .btn.ab {
    opacity: 0.3;
}
</style>
