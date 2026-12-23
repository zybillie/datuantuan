<template>
    <view>
        <c @close="closeDialog" :showClose="false">
            <v class="gk">
                <a src="wx/5bc4" vClass="gl"></a>
                <v class="gm">
                    <v class="dd">
                        <v class="t">
                            邀请好友成为“
                            <text>{{ owner.userName || owner.nickname }}</text>
                            ”的帮卖团长
                        </v>
                        <v class="dl">你将获得推荐佣金：</v>
                        <v class="gn">
                            <v class="go">好友卖出金额</v>
                            <v class="gp"></v>
                            <v class="gq">{{ recommendCommissionRate }}%</v>
                        </v>
                        <v class="gr">以2%推荐佣金举例：推荐好友A成为帮卖团长，A每卖出1000元您可获得1000x2%=20元的佣金</v>
                    </v>
                    <v @tap.native="handleAgree" class="gs" v-if="showProtocol">
                        <v class="gt" v-if="showToast && !kttIsAgree"></v>
                        <v :class="'gu ' + (kttIsAgree ? 'gv' : '')"></v>
                        <v class="gw">
                            我已阅读并同意《
                            <text @tap.stop.prevent="li">快团团推广功能技术服务条款</text>
                            》
                        </v>
                    </v>
                    <v @tap.native.stop.prevent="lf($event, { inviteType: 'helpSell' })" class="gx" data-invite-type="helpSell"></v>
                </v>
            </v>
            <v class="q">
                <j externalClass="h" :src="bubbleList[bubbleIndex].avatar"></j>
                <v class="d4">
                    {{ bubbleList[bubbleIndex].text }}已推荐团长
                    <text class="gy">{{ bubbleList[bubbleIndex].result }}</text>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
var o = [
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/ecf7.jpg',
        text: '上海的阑xx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/8699.jpg',
        text: '北京的scxx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/744c.jpg',
        text: '广东的Caxx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/edea.jpg',
        text: '四川的四姑xx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/cf79.jpg',
        text: '江苏的黄xx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/d641.jpg',
        text: '安徽的柳xx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/9c01.jpg',
        text: '云南的雪xx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/8d47.jpg',
        text: '陕西的甜xx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/5e77.jpg',
        text: '湖北的刘xx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/a74c.jpg',
        text: '湖南的Saxx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/469b.jpg',
        text: '福建的维xx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/0d43.jpg',
        text: '香港的Benxx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/f0e3.jpg',
        text: '台湾的林xx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/8f7f.jpg',
        text: '黑龙江的老xx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/be4a.jpg',
        text: '新疆的狼xx团长'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/d7a8.jpg',
        text: '西藏的仓xx团'
    }
];
(0, t.p)({
    b: [t.a4],
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    this.lg();
                }
            }
        ],
        owner: [3, {}],
        recommendCommissionRate: [1, 0]
    },
    bubbleInterval: null,
    d: {
        shareParams: {},
        bubbleList: [
            {
                result: '赚了1092.4元'
            },
            {
                result: '赚了2101元'
            },
            {
                result: '赚了864元'
            },
            {
                result: '赚了385元'
            },
            {
                result: '赚了1423.33元'
            },
            {
                result: '赚了265.7元'
            },
            {
                result: '赚了354.65元'
            },
            {
                result: '赚了807元'
            },
            {
                result: '赚了3256.41元'
            },
            {
                result: '赚了421元'
            },
            {
                result: '赚了1003.1元'
            },
            {
                result: '赚了632元'
            },
            {
                result: '赚了546元'
            },
            {
                result: '赚了289.8元'
            },
            {
                result: '赚了631.23元'
            },
            {
                result: '赚了523.65元'
            }
        ].map((t, e) => Object.assign(t, o[e] || o[0])),
        bubbleIndex: 0,
        BUBBLE_GAP: 3000,
        showProtocol: false,
        kttIsAgree: false,
        showToast: false
    },
    lifetimes: {
        attached: (0, t._)(function () {
            var that = this;
            that.$impr({
                page_el_sn: 4579309
            });
            return (0, t.f)(that.getBUserDataInfo(), function (e) {
                var r = (0, t.a7)([t.a6.ktt_helpsell], e).length > 0;
                that.s({
                    showProtocol: r
                });
            });
        }),
        detached() {
            if (this.bubbleInterval) {
                clearInterval(this.bubbleInterval);
            }
        }
    },
    m: {
        closeDialog() {
            this.$click({
                page_el_sn: 4579322
            });
            this.t('close');
        },
        lf: (0, t._)(function (o) {
            var e = false;
            var that = this;
            that.$click({
                page_el_sn: 4579310
            });
            var { kttIsAgree: p, showProtocol: a } = that;
            return (0, t.d)(
                function () {
                    if (!a || p) {
                        return (0, t.D)(function () {
                            if (p && a) {
                                return (0, t.D)(function () {
                                    return that.$getCurrentProxyUserNo()
                                        ? (0, t.a8)(
                                              (0, t.aa)({
                                                  protocols: [t.a6.ktt_helpsell]
                                              })
                                          )
                                        : (0, t.a8)(
                                              (0, t.a9)({
                                                  protocols: [t.a6.ktt_helpsell]
                                              })
                                          );
                                });
                            }
                        });
                    }
                    that.s({
                        showToast: true
                    });
                    e = true;
                },
                function (p) {
                    if (e) {
                        return p;
                    }
                    var { inviteType: a } = (0, t.g)(o);
                    that.t('openRecommendHelpSellSharePanel', {
                        inviteType: a
                    });
                }
            );
        }),
        lg() {
            var { BUBBLE_GAP: t } = this;
            this.bubbleInterval = setInterval(() => {
                this.lh();
            }, t);
        },
        lh() {
            var { bubbleList: t } = this;
            var o = this.bubbleIndex;
            o = ++o === t.length ? 0 : o;
            this.s({
                bubbleIndex: o
            });
        },
        handleAgree() {
            this.s({
                kttIsAgree: !this.kttIsAgree
            });
        },
        li() {
            (0, t.a5)(t.a6.ktt_helpsell);
        }
    }
});
</script>
<style>
.gk {
    background: #42d47e;
    border-radius: 16rpx;
    overflow: hidden;
}
.gk .gl {
    height: 206rpx;
    width: 606rpx;
}
.gm {
    background: linear-gradient(180deg, #42d47e, #20ad7e);
    padding-bottom: 40rpx;
    width: 606rpx;
}
.gm,
.gm .dd {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.gm .dd {
    background: #fff;
    border-radius: 28rpx;
    padding: 32rpx;
    width: 542rpx;
}
.gm .dd .dl,
.gm .dd .t {
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 44rpx;
}
.gm .dd .dl text,
.gm .dd .t text {
    color: #151516;
    font-weight: 700;
    max-width: 132rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gm .dd .gn {
    align-items: center;
    color: #eb6828;
    display: flex;
    margin-top: 44rpx;
}
.gm .dd .gn .go {
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: -8rpx;
}
.gm .dd .gn .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a268.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin: 0 4rpx -8rpx;
    width: 32rpx;
}
.gm .dd .gn .gq {
    font-size: 56rpx;
    font-weight: 700;
    line-height: 1;
}
.gm .dd .gr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 40rpx;
    padding-top: 24rpx;
    width: 478rpx;
}
.gm .gs {
    align-items: center;
    display: flex;
    margin-top: 24rpx;
    position: relative;
}
.gm .gs .gt {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f042.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 46rpx;
    left: -4rpx;
    position: absolute;
    top: -46rpx;
    width: 232rpx;
}
.gm .gs .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/979a.png.slim.png');
}
.gm .gs .gu,
.gm .gs .gu.gv {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 28rpx;
}
.gm .gs .gu.gv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/88b1.png.slim.png');
}
.gm .gs .gw {
    color: #fff;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.gm .gs .gw text {
    text-decoration: underline;
}
.gm .gx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4c37.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 100rpx;
    margin-top: 28rpx;
    width: 478rpx;
}
.q {
    align-items: center;
    color: #fff;
    display: flex;
    justify-content: center;
    padding: 24rpx 0 0;
}
.q .h {
    border-radius: 4rpx;
    height: 48rpx;
    margin-right: 8rpx;
    overflow: hidden;
    width: 48rpx;
}
.q .d4 {
    font-size: 24rpx;
    line-height: 34rpx;
}
.q .d4 .gy {
    color: #ff6722;
    font-weight: 700;
}
</style>
