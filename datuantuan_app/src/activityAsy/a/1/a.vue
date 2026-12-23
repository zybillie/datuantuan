<template>
    <view>
        <c useDefaultBg @close="close">
            <v class="blj">
                <block v-if="isAcceptedRecoHelpSell === RECOMMEND_HELP_SELL.CAN_SELL || isAcceptedRecoHelpSell === RECOMMEND_HELP_SELL.FIRST_ACCEPT">
                    <v class="t blk">
                        <block v-if="isAcceptedRecoHelpSell === RECOMMEND_HELP_SELL.CAN_SELL">你已经成为{{ organizer.userName }}的帮卖团长，立即帮卖赚佣金吧</block>
                        <block v-else-if="isAcceptedRecoHelpSell === RECOMMEND_HELP_SELL.FIRST_ACCEPT">已申请成为{{ organizer.userName }}的帮卖团长，等待通过</block>
                    </v>
                    <v @tap.native="close" class="fp">我知道了</v>
                </block>
                <block v-else-if="hasFollow && subscribeStatus">
                    <a :src="organizer.avatar" vClass="tj"></a>
                    <text class="gn">你已经成为{{ organizer.userName }}的帮卖团长</text>
                    <text class="dl">现在就卖货赚佣金吧</text>
                    <v @tap.native="close" class="fp">好的</v>
                </block>
                <block v-else>
                    <v class="t">恭喜成为帮卖团长</v>
                    <v class="dd">你已经成为{{ organizer.userName }}的帮卖团长，订阅{{ organizer.userName }}，获取最新团购消息</v>
                    <v @tap.native="subscribe" class="fp">一键订阅</v>
                </block>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var r = require('../../$/go');
(0, t.p)({
    p: {
        organizer: [3, {}],
        hasFollow: [2, false],
        isAcceptedRecoHelpSell: [1, -1]
    },
    d: {
        subscribeStatus: true,
        mpArticleUrl: '',
        RECOMMEND_HELP_SELL: r.R
    },
    lifetimes: {
        attached() {
            this.getSubscribeInfo();
            this.handleImpr();
        }
    },
    m: {
        close() {
            this.t('close');
        },
        handleImpr() {
            var e = (this.$currentPage || {}).route || '';
            if ('/' + e === t.L.activity) {
                this.track_page_el_sn = 4376660;
            } else {
                if ('/' + e === t.L.captain) {
                    this.track_page_el_sn = 4376658;
                }
            }
            if (this.track_page_el_sn) {
                this.$impr({
                    page_el_sn: this.track_page_el_sn
                });
            }
        },
        getSubscribeInfo: (0, t._)(function () {
            var that = this;
            return (0, t.f)((0, t.b)(e({}, t.ai)).catch(t.e), function (e) {
                if (e && e.success) {
                    var t = e.result || {};
                    var s = !!t.subscribeStatus;
                    var a = t.mpArticleUrl;
                    that.s({
                        subscribeStatus: s,
                        mpArticleUrl: a
                    });
                }
            });
        }),
        handleSubscribe: (0, t._)(function () {
            var { userNo: r } = this.organizer;
            if (r) {
                return (0, t.b)(
                    e(
                        e({}, t.z),
                        {},
                        {
                            data: {
                                user_no: r,
                                type: 1
                            }
                        }
                    )
                );
            }
        }),
        jumpArticle() {
            var { mpArticleUrl: e } = this;
            if (e) {
                (0, t.O)({
                    url: t.L.web,
                    params: {
                        src: e
                    }
                });
            }
        },
        subscribe: (0, t._)(function () {
            var that = this;
            return (0, t.G)(
                (0, t.o)(function () {
                    if (that.track_page_el_sn) {
                        that.$click({
                            page_el_sn: that.track_page_el_sn
                        });
                    }
                    var { hasFollow: r, subscribeStatus: s } = that;
                    return (0, t.d)(
                        function () {
                            if (!r) {
                                return (0, t.f)(that.handleSubscribe(), function () {
                                    return (0, t.a8)(
                                        (0, t.aj)({
                                            title: '订阅成功',
                                            icon: 'none'
                                        })
                                    );
                                });
                            }
                        },
                        function () {
                            s || that.jumpArticle();
                            that.t('close', {
                                hasFollow: true
                            });
                            that.t('changeFollowStatus');
                        }
                    );
                }, t.q)
            );
        })
    }
});
</script>
<style>
.blj {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 48rpx 0;
}
.blj .tj {
    border-radius: 52rpx;
    height: 104rpx;
    width: 104rpx;
}
.blj .gn {
    color: #151516;
    font-size: 34rpx;
    margin-top: 32rpx;
    max-width: 520rpx;
    min-height: 34rpx;
    text-align: center;
}
.blj .dl,
.blj .gn {
    font-weight: 400;
    line-height: 34rpx;
}
.blj .dl {
    color: #9c9c9c;
    font-size: 30rpx;
    height: 34px;
    margin-top: 20rpx;
}
.blj .fp {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-weight: 400;
    height: 90rpx;
    line-height: 90rpx;
    width: 502rpx;
}
.blj .fp,
.blj .t {
    font-size: 34rpx;
    text-align: center;
}
.blj .t {
    color: #151516;
    font-weight: 500;
    line-height: 1;
}
.blj .t.blk {
    line-height: 46rpx;
    margin-bottom: 48rpx;
    width: 516rpx;
}
.blj .dd {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 40rpx;
    margin: 24rpx auto 48rpx;
    text-align: center;
    width: 516rpx;
}
</style>
