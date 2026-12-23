<template>
    <view>
        <template name="rangeItem">
            <v class="c0z">
                <a :src="avatar" vClass="g3"></a>
            </v>
            <v class="amt">{{ nick_name }}</v>
            <v class="history-cost">{{ fmtCostAmount }}元</v>
        </template>
        <v :class="'hna __' + ('vip-' + vipLevel)">
            <v class="fo">
                <v class="awl">
                    <block v-if="!vipLevel || vipLevel === -1">
                        <v class="hnb hnc">{{ vipLevel === -1 ? '黑名单' : '非会员' }}</v>
                        <v class="dj_">不享受优惠</v>
                    </block>
                    <block v-else>
                        <v class="hnb">VIP{{ vipLevel }}</v>
                        <v class="dj_" v-if="memberNum">成长值{{ scoreThreshold }}，享{{ discount }}折</v>
                        <v class="dj_" v-else>达到{{ scoreThreshold }}成长值，可享{{ discount }}折</v>
                    </block>
                </v>
                <v class="awm">
                    <block v-if="memberNum">
                        <v @tap.native="Ek" class="f1">查看更多</v>
                        <v class="d7"></v>
                    </block>
                    <block v-else>
                        <v class="f1">暂无团员</v>
                        <v class="d7 t6"></v>
                    </block>
                </v>
            </v>
            <v class="dd" v-if="memberNum">
                <v class="hnd">
                    <v class="hne" v-for="(item, index) in topMembersList" :key="index">
                        <a :src="item.avatar" vClass="c3x"></a>
                    </v>
                    <v class="hnf">
                        <text>共</text>
                        <text class="hng">{{ memberNum }}</text>
                        <text>位团员</text>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var t = ['wx/7a16.png', 'wx/2448.png', 'wx/215a.png', 'wx/6648.png', 'wx/0140.png', 'wx/2e4c.png', 'wx/6d40.png', 'wx/fc49.png', 'wx/8626.png', 'wx/71c7.png', 'wx/2c98.png'];
(0, e.p)({
    p: {
        levelInfo: [
            3,
            {},
            function (e) {
                this.initData(e);
            }
        ]
    },
    d: {},
    m: {
        initData(r) {
            var { vip_level: s, top_members: n, discount: a, score_threshold: i, member_num: o } = r;
            var p = [];
            var m = (n || [])
                .map((t) => {
                    var { avatar: r, cost_amount: s } = t;
                    p.push(r);
                    t.fmtCostAmount = e.N.price(s || 0, 100);
                    return t;
                })
                .slice(0, 3);
            this.s({
                vipLevel: s,
                subAvatarList: p,
                topMembersList: m,
                discount: parseFloat((a / 10).toFixed(1)),
                scoreThreshold: Math.floor(i),
                memberNum: o,
                backGroundImgUrl: t[+s]
            });
        },
        Ek() {
            var { vipLevel: e, discount: t, memberNum: r } = this;
            this.t('loadMoreUser', {
                vipLevel: e,
                discount: t,
                memberNum: r
            });
        }
    }
});
</script>
<style>
.hna {
    background: linear-gradient(135deg, #9cb1ba, #8b9da6);
    border-radius: 12rpx;
}
.hna.__vip--1 {
    background: linear-gradient(135deg, #cacaca, #b4b4b4);
}
.hna.__vip-0 {
    background: linear-gradient(135deg, #9cb1ba, #8b9da6);
}
.hna.__vip-1 {
    background: linear-gradient(135deg, #7accaa, #4dbf8f);
}
.hna.__vip-2 {
    background: linear-gradient(135deg, #7ac5cc, #49aeb8);
}
.hna.__vip-3 {
    background: linear-gradient(135deg, #8fa8cc, #698dbf);
}
.hna.__vip-4 {
    background: linear-gradient(135deg, #9a95cc, #7973bf);
}
.hna.__vip-5 {
    background: linear-gradient(135deg, #b095cc, #9973bf);
}
.hna.__vip-6 {
    background: linear-gradient(135deg, #d49bcf, #c777c0);
}
.hna.__vip-7 {
    background: linear-gradient(135deg, #d998ad, #cc708f);
}
.hna.__vip-8 {
    background: linear-gradient(135deg, #db9f9a, #cf7972);
}
.hna.__vip-9 {
    background: linear-gradient(135deg, #e6b08a, #d99362);
}
.hna.__vip-10 {
    background: linear-gradient(135deg, #f2ca79, #e6ab45);
}
.hna .fo {
    height: 96rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.hna .fo,
.hna .fo .awl {
    align-items: center;
    display: flex;
}
.hna .fo .hnb {
    color: #fff;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 36rpx;
}
.hna .fo .hnb.hnc {
    font-size: 30rpx;
    line-height: 30rpx;
}
.hna .fo .dj_ {
    color: #fff;
    font-size: 26rpx;
    line-height: 26rpx;
    padding-left: 4rpx;
}
.hna .fo .awm {
    align-items: center;
    display: flex;
}
.hna .fo .f1 {
    color: #fff;
    font-size: 28rpx;
    line-height: 28rpx;
    position: relative;
}
.hna .fo .f1::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.hna .fo .d7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2574.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 4rpx;
    width: 18rpx;
}
.hna .fo .d7.t6 {
    opacity: 0;
}
.hna .dd {
    border-top: 1px solid hsla(0, 0%, 100%, 0.08);
    height: 104rpx;
    padding: 0 24rpx;
}
.hna .dd,
.hna .dd .hnd {
    align-items: center;
    display: flex;
}
.hna .dd .hne {
    border: 1px solid #fff;
    border-radius: 8rpx;
    height: 48rpx;
    overflow: hidden;
    position: relative;
    width: 48rpx;
}
.hna .dd .hne::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.hna .dd .hne:not(:first-child) {
    margin-left: -20rpx;
}
.hna .dd .hne .c3x {
    display: block;
    height: 100%;
    width: 100%;
}
.hna .dd .hnf {
    color: #fff;
    font-size: 26rpx;
    line-height: 26rpx;
    padding-left: 8rpx;
}
.hna .dd .hnf .hng {
    color: #fff;
    font-family: ktt-number;
    font-size: 32rpx;
    line-height: 32rpx;
}
</style>
