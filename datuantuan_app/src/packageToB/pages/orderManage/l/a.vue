<template>
    <view>
        <v :class="'gm ' + (hide ? 't6' : '')">
            <v class="aiy">
                <v class="t">
                    TA的服务怎么样
                    <v class="y5" :style="'opacity: ' + commentOpacity">
                        (
                        <text :class="countTwink ? 'h6r' : ''">{{ commentsCount }}</text>
                        人评价过)
                    </v>
                </v>
                <v class="dd">
                    <v :class="'ekw ' + (starTwink ? 'h6r' : '')">
                        <ef @onValueChange="XN" :value="totalLevel"></ef>
                    </v>
                    <v class="e2a">你的评价将影响供货团长的信用，一起维护更好的帮卖环境</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import ef from '../../../../mainAsy/a/f';
import a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
var n = require('../../../c');
(0, e.p)({
    b: [e.fd],
    p: {
        commentsCount: [1, 0],
        groupBaseInfo: [3, {}],
        trackingData: [3, {}]
    },
    d: {
        totalLevel: 0,
        MIN_GOOD_LEVEL: n.d6,
        starTwink: false,
        countTwink: false,
        hide: false
    },
    submited: false,
    lastCommentAnony: false,
    lifetimes: {
        attached() {
            this.submited = false;
        }
    },
    m: {
        XN: (0, e._)(function (a) {
            var that = this;
            var { trackingData: i } = that;
            that.$click({
                page_el_sn: i.fastCommentBlock
            });
            var s = a.detail;
            if (!(s < n.d6)) {
                var { groupBaseInfo: r = {} } = that;
                var { supplyActivityNo: c, supplyUserNo: u, activityNo: l } = r;
                return (0, e.f)(that.cJ(), function (a) {
                    return (0, e.G)(
                        (0, e.o)(
                            function () {
                                (0, e.i)();
                                return (0, e.f)(
                                    that.$baseRequest(
                                        t(
                                            t({}, n.d7),
                                            {},
                                            {
                                                data: {
                                                    score_act_no: l,
                                                    supplier_act_no: c,
                                                    supplier_act_uin: u,
                                                    total_score: s,
                                                    after_sale_score: s,
                                                    logistics_score: s,
                                                    qua_score: s,
                                                    is_anonymous: +a || 0
                                                }
                                            }
                                        )
                                    ),
                                    function () {
                                        (0, e.j)();
                                        that.s({
                                            starTwink: !that.starTwink
                                        });
                                        return (0, e.f)((0, e.cP)(200), function () {
                                            that.s({
                                                totalLevel: s
                                            });
                                            return (0, e.f)((0, e.cP)(500), function () {
                                                that.s({
                                                    countTwink: !that.countTwink
                                                });
                                                return (0, e.f)((0, e.cP)(200), function () {
                                                    that.s({
                                                        commentsCount: that.commentsCount + 1
                                                    });
                                                    return (0, e.f)((0, e.cP)(500), function () {
                                                        that.s({
                                                            hide: !that.hide
                                                        });
                                                        return (0, e.f)((0, e.cP)(600), function () {
                                                            that.t('onChangeScore', {
                                                                level: s
                                                            });
                                                        });
                                                    });
                                                });
                                            });
                                        });
                                    }
                                );
                            },
                            function () {
                                (0, e.j)();
                            }
                        )
                    );
                });
            }
            that.XO(s);
        }),
        XO(t) {
            this.$addNextShowCallback(() => {
                this.t('onRefresh');
            });
            (0, e.O)({
                url: e.L.supplyComments,
                params: {
                    total_lvevl: t,
                    user_no: (0, e.k)(this, 'data.groupBaseInfo.supplyUserNo') || '',
                    collection_activity_no: (0, e.k)(this, 'data.groupBaseInfo.activityNo') || '',
                    supply_activity_id: (0, e.k)(this, 'data.groupBaseInfo.supplyActivityNo') || ''
                }
            });
        },
        close() {
            this.t('onClose');
        }
    }
});
</script>
<style>
@keyframes twink {
    0% {
        opacity: 1;
    }
    50% {
        opacity: 0.2;
    }
    100% {
        opacity: 1;
    }
}
@keyframes hide {
    100% {
        opacity: 0;
        transform: translate(40%, -48rpx) scale(0.1, 0.1);
    }
}
@keyframes height-hide {
    100% {
        height: 0;
    }
}
.gm {
    align-items: center;
    display: flex;
    justify-content: center;
    overflow: visible;
}
.gm,
.gm .aiy {
    height: 240rpx;
    position: relative;
    width: 100%;
}
.gm .aiy {
    background-color: #fff;
    line-height: 1;
    padding: 32rpx;
}
.gm .aiy .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
}
.gm .aiy .t .y5 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-left: 4rpx;
}
.gm .aiy .t .y5 .h6r {
    animation: twink 0.4s ease-in-out forwards;
}
.gm .aiy .dd .ekw {
    margin: 33rpx 0 19rpx 162rpx;
}
.gm .aiy .dd .ekw.h6r {
    animation: twink 0.4s ease-in-out forwards;
}
.gm .aiy .dd .e2a {
    color: #9c9c9c;
    font-size: 26rpx;
    text-align: center;
}
.gm.t6 {
    animation: height-hide 0.6s ease-in forwards;
}
.gm.t6 .aiy {
    animation: hide 0.6s ease-in forwards;
}
</style>
