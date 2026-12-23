<template>
    <view>
        <e
            useNew
            log="8504143"
            v-if="
                showDouble11 &&
                tab === HomeFeedsTabs.ALL &&
                (!cateInfoListMap[tab].list || (cateInfoListMap[tab].list.length && cateInfoListMap[tab].active === cateInfoListMap[tab].list[0].cateId))
            "
        >
            <v @tap.native="vM" class="he1">
                <g externalClass="he2" src="https://promotion.pddpic.com/promo/ktt/mht/0551ee.png.slim.png"></g>
                <swiper circular vertical :autoplay="pageShow" @change="swiperChange" class="he3" :indicatorDots="false" :interval="2000">
                    <swiper-item v-for="(item, index) in helpSellSwiperList" :key="index">
                        <v class="he6 he7">{{ item }}</v>
                    </swiper-item>
                </swiper>
            </v>
        </e>
        <e useNew log="8504145" v-else-if="showHelpSellDouble11 && tab === HomeFeedsTabs.HELPSELL">
            <v @tap.native="vN" class="he4">
                <swiper circular vertical :autoplay="pageShow" @change="swiperChange" class="he5" :indicatorDots="false" :interval="2000">
                    <swiper-item v-for="(item, index) in helpSellSwiperList" :key="index">
                        <v class="he6 he8">{{ item }}</v>
                    </swiper-item>
                </swiper>
            </v>
        </e>
    </view>
</template>

<script>
import g from '../../../../e/bz/d';
import __wtu_imp_e from '../../../../e/b1/b';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    b: [
        (0, e.bI)({
            mapState: {
                showDouble11: e.fP,
                showHelpSellDouble11: e.fQ
            }
        })
    ],
    swiperTimes: 0,
    helpSellSwiperTimes: 0,
    _helpSellChecking: false,
    p: {
        pageShow: [2, true],
        tab: [1, e.fM.ALL],
        cateInfoListMap: [3, {}],
        showTabList: [4, []]
    },
    d: {
        HomeFeedsTabs: e.fM,
        helpSellSwiperList: []
    },
    observers: {
        showTabList: function (l) {
            if ((l || []).some((l) => l.tabCode === e.fM.HELPSELL)) {
                this.checkShowHelpSellDouble11();
            }
        }
    },
    lifetimes: {
        attached() {
            this.swiperTimes = 0;
            this.helpSellSwiperTimes = 0;
            this._helpSellChecking = false;
            this.checkShowDouble11();
        }
    },
    m: {
        vM() {
            this.$click({
                page_el_sn: 8504143
            });
            (0, e.O)({
                url: e.L.double11Feeds
            });
        },
        vN() {
            this.$click({
                page_el_sn: 8504145
            });
            (0, e.O)({
                url: e.L.helpSellRewardList
            });
        },
        checkShowHelpSellDouble11() {
            this.showHelpSellDouble11 ||
                this._helpSellChecking ||
                ((this._helpSellChecking = true),
                this.$baseRequest({
                    url: '/api/ktt_gateway/dragon_tiger_billboard/has_entrance/by_seller',
                    $c: true,
                    data: {}
                })
                    .then((l) => {
                        if ((0, e.k)(l, 'result.hasEntrance')) {
                            e.aR.dispatch((0, e.fN)(true));
                            this.vO();
                        }
                    })
                    .catch(e.e)
                    .finally(() => {
                        this._helpSellChecking = false;
                    }));
        },
        checkShowDouble11() {
            (0, e.fO)()
                .then((e) => {
                    if (e) {
                        this.swiperChange();
                    }
                })
                .catch(e.e);
        },
        vO() {
            this.helpSellSwiperTimes++;
            if ((this.helpSellSwiperTimes + 1) % 2 == 0) {
                this.vP();
            }
        },
        swiperChange() {
            var { tab: l } = this;
            this.swiperTimes++;
            if ((this.swiperTimes + 1) % 2 == 0) {
                if (l === e.fM.ALL) {
                    this.m3();
                } else {
                    this.vP();
                }
            }
        },
        m3() {
            var e = [Math.floor(500 * Math.random() + 500), Math.floor(300 * Math.random() + 200), Math.floor(5 * Math.random() + 1)];
            var l = [e[0] + '个团员正浏览', e[1] + '个团员正下单', '刚刚上新' + e[2] + '个团购'];
            this.s({
                helpSellSwiperList: l
            });
        },
        vP() {
            var e = [Math.floor(30 * Math.random() + 20), Math.floor(30 * Math.random() + 20), Math.floor(30 * Math.random() + 20)];
            var l = [e[0] + '万团长正参赛', e[1] + '万团长正帮卖', e[2] + '万团长正浏览'];
            this.s({
                helpSellSwiperList: l
            });
        }
    }
});
</script>
<style>
.he1 {
    height: 74rpx;
    position: relative;
}
.he1 .he2 {
    height: 74rpx;
    margin: 16rpx auto 0;
    width: 702rpx;
}
.he1 .he3 {
    height: 52rpx;
    left: 0;
    position: absolute;
    top: 11rpx;
    width: 100%;
}
.he4 {
    align-items: center;
    background: no-repeat 100%/100%url ('https://promotion.pddpic.com/promo/ktt/mht/ec8b70.png.slim.png');
    display: flex;
    height: 74rpx;
    margin: 16rpx auto 4rpx;
    position: relative;
    width: 702rpx;
}
.he5 {
    height: 52rpx;
    width: 100%;
}
.he6 {
    color: #fff;
    font-size: 24rpx;
    line-height: 52rpx;
    text-align: right;
}
.he7 {
    padding-right: 130rpx;
}
.he8 {
    padding-right: 106rpx;
}
</style>
