<template>
    <view>
        <v class="ehe" :style="'margin-top:' + (isFromWxGroup ? '24rpx' : 0)" v-if="followOrderChainList.length > 1">
            <v class="b91">
                <g
                    externalClass="auk"
                    :src="hasCouponDiscount ? 'https://promotion.pddpic.com/promo/ktt/wx/2b41.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/c448.png.slim.png'"
                ></g>
                <v class="h9"></v>
                <v class="b9t">{{ participateCount }}人已经跟团，快来抢购吧</v>
            </v>
            <v class="g--">
                <v @tap.native="onBuy" class="aib"></v>
            </v>
            <dd circular vertical :autoplay="pageVisible" duration="400" :indicatorDots="false" :interval="3000" vClass="ehf">
                <de v-for="(item, index) in newIdxList" :key="index">
                    <v class="ehg" v-for="(idx, index1) in item" :key="index1">
                        <v class="uq" v-if="newOrderList[idx].avatarList.length">
                            <v class="ur" v-for="(avatar, index2) in newOrderList[idx].avatarList" :key="index2">
                                <j externalClass="amh" :src="avatar"></j>
                            </v>
                        </v>

                        <v class="ehh">
                            <v class="bww">
                                <v class="ehi" v-if="newOrderList[idx].buyOrderCnt && !newOrderList[idx].isTwo && !newOrderList[idx].isGroupFriend">
                                    拼团{{ newOrderList[idx].buyOrderCnt }}次
                                </v>
                                <g
                                    externalClass="g-9"
                                    src="https://promotion.pddpic.com/promo/ktt/wx/3cea.png.slim.png"
                                    v-if="newOrderList[idx].isGroupFriend && !newOrderList[idx].isTwo"
                                ></g>
                                <v class="right">
                                    <v :class="'amt ' + (newOrderList[idx].isTwo ? 'ehj' : '')" v-if="newOrderList[idx].nameStr">{{ newOrderList[idx].nameStr }}</v>
                                    <v class="d1" v-if="!newOrderList[idx].isTwo">{{ newOrderList[idx].createdAt }}跟团</v>
                                </v>
                            </v>
                            <v class="adg">
                                <v :class="'d0 ' + (newOrderList[idx].isTwo ? 'ehk' : '')">{{ newOrderList[idx].goodsName }}</v>
                                <v class="ame">+{{ newOrderList[idx].goodsNumber }}件</v>
                            </v>
                        </v>

                        <v class="ehl">
                            <text>去跟团</text>
                            <v class="ehm" v-if="hasCouponDiscount"></v>
                            <v class="ehm g-_" v-else-if="endLess24Hours"></v>
                            <v class="ehm d6" v-else-if="participateCount > 499"></v>
                            <v class="ehm ehn" v-else-if="participateCount > 49"></v>
                        </v>
                    </v>
                </de>
            </dd>
        </v>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import g from '../../../e/bz/d';
import dd from '../../../e/b3/d';
import de from '../../../e/b3/c';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var r = require('../../../@babel/runtime/y');
var t = require('../../../c');
var a = ['username', 'avatar', 'subOrderInfo'];
(0, t.p)({
    p: {
        hasCouponDiscount: [2, false],
        followOrderChainList: [
            4,
            [],
            function (e) {
                if (null == e ? void 0 : e.length) {
                    var { newNum: r, newOrderList: t } = this.formatList(e);
                    this.s({
                        newIdxList: new Array(r).fill(0).map((e, r) => [2 * r, 2 * r + 1]),
                        newOrderList: t
                    });
                }
            }
        ],
        participateCount: [1, 0],
        pageVisible: [2, false],
        endLess24Hours: [2, false],
        isFromWxGroup: [2, false]
    },
    d: {
        newOrderList: [],
        newIdxList: []
    },
    lifetimes: {
        attached() {
            this.$impr({
                page_el_sn: 9338246
            });
        }
    },
    m: {
        onBuy() {
            this.t('onBuy', {
                log: 9338247
            });
        },
        formatList(t) {
            var i = [];
            var s = [];
            var n = {};
            t.forEach((t) => {
                var { username: o, avatar: u, subOrderInfo: d } = t;
                var m = r(t, a);
                var l = e(
                    e(e({}, m), d),
                    {},
                    {
                        avatarList: u ? [u] : [],
                        nameStr: o,
                        buyOrderCnt: t.buyOrderCnt
                    }
                );
                var { fkGid: c, goodsNumber: p } = d || {};
                var h = c + '_' + p;
                var { avatarList: L, nameStr: f } = n[h] || {};
                this.participateCount > 20 && o && u && c && f !== o
                    ? n[h]
                        ? (i.push(
                              e(
                                  e({}, n[h]),
                                  {},
                                  {
                                      avatarList: L.concat([u]),
                                      nameStr: f + '、' + o,
                                      isTwo: true
                                  }
                              )
                          ),
                          delete n[h])
                        : (n[h] = l)
                    : s.push(l);
            });
            var o = Object.keys(n).map((e) => n[e]);
            var u = i.concat(s).concat(o).slice(0, 10);
            return {
                newOrderList: u,
                newNum: Math.floor(u.length / 2)
            };
        }
    }
});
</script>
<style>
.ehe {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6ef4.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 16rpx;
    height: 270rpx;
    margin: 0 auto 16rpx;
    position: relative;
    width: 686rpx;
}
.ehe .b91 {
    align-items: center;
    display: flex;
    height: 64rpx;
    padding-left: 24rpx;
    width: 640rpx;
}
.ehe .b91 .auk {
    height: 26rpx;
    width: 142rpx;
}
.ehe .b91 .h9 {
    background: hsla(0, 0%, 100%, 0.24);
    height: 28rpx;
    margin: 0 12rpx;
    width: 2rpx;
}
.ehe .b91 .b9t {
    color: #fff;
    font-size: 26rpx;
    line-height: 1;
}
.ehe .ehf {
    border-radius: 16rpx;
    box-sizing: border-box;
    height: 200rpx;
    margin: 2rpx auto 0;
    padding: 4rpx 20rpx;
    position: relative;
    width: 678rpx;
}
.ehe .ehf .ehg {
    align-items: center;
    display: flex;
    height: 96rpx;
    width: 638rpx;
}
.ehe .ehf .ehg .uq {
    align-items: center;
    display: flex;
    margin-right: 16rpx;
    position: relative;
}
.ehe .ehf .ehg .uq .amh {
    border-radius: 32rpx;
    height: 64rpx;
    width: 64rpx;
}
.ehe .ehf .ehg .uq .ur {
    align-items: center;
    border: 4rpx solid #fff;
    border-radius: 50%;
    display: flex;
    height: 72rpx;
    justify-content: center;
    position: relative;
    width: 72rpx;
}
.ehe .ehf .ehg .uq .ur:not(:first-child) {
    margin-left: -24rpx;
}
.ehe .ehf .ehg .ehh {
    flex: 1;
}
.ehe .ehf .ehg .ehh .bww {
    align-items: center;
    display: flex;
}
.ehe .ehf .ehg .ehh .bww .ehi {
    background: linear-gradient(#ff8533, #ff6619);
    background-image: linear-gradient(107deg, #ff8533, #ff6619);
    border-radius: 4rpx;
    color: #fff;
    font-size: 20rpx;
    font-weight: 700;
    height: 28rpx;
    line-height: 28rpx;
    margin-right: 8rpx;
    padding-left: 4rpx;
    padding-right: 4rpx;
    white-space: nowrap;
}
.ehe .ehf .ehg .ehh .bww .g-9 {
    height: 30rpx;
    margin-right: 8rpx;
    width: 96rpx;
}
.ehe .ehf .ehg .ehh .bww .right {
    align-items: center;
    display: flex;
    width: 320rpx;
}
.ehe .ehf .ehg .ehh .bww .right .amt {
    color: #151516;
    font-size: 26rpx;
    line-height: 1;
    margin-right: 4rpx;
    max-width: 236rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ehe .ehf .ehg .ehh .bww .right .amt.ehj {
    max-width: 340rpx;
}
.ehe .ehf .ehg .ehh .bww .right .d1 {
    color: #ff6722;
    font-size: 24rpx;
    line-height: 1;
    white-space: nowrap;
}
.ehe .ehf .ehg .ehh .adg {
    align-items: center;
    display: flex;
    margin-top: 12rpx;
    width: 100%;
}
.ehe .ehf .ehg .ehh .adg .d0 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    max-width: 336rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ehe .ehf .ehg .ehh .adg .d0.ehk {
    max-width: 290rpx;
}
.ehe .ehf .ehg .ehh .adg .ame {
    color: #ff6722;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 4rpx;
}
.ehe .ehf .ehg .ehl {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    line-height: 1;
    position: relative;
    width: 118rpx;
}
.ehe .ehf .ehg .ehl .ehm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1911.png.slim.png');
    position: absolute;
    right: 0;
    top: -18rpx;
    width: 110rpx;
    z-index: 1;
}
.ehe .ehf .ehg .ehl .ehm,
.ehe .ehf .ehg .ehl .ehm.g-_ {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
}
.ehe .ehf .ehg .ehl .ehm.g-_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/294c.png.slim.png');
    width: 92rpx;
}
.ehe .ehf .ehg .ehl .ehm.d6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e13c.png.slim.png');
}
.ehe .ehf .ehg .ehl .ehm.d6,
.ehe .ehf .ehg .ehl .ehm.ehn {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 110rpx;
}
.ehe .ehf .ehg .ehl .ehm.ehn {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e34a.png.slim.png');
}
.g-- {
    align-items: center;
    bottom: 4rpx;
    display: flex;
    height: 200rpx;
    justify-content: flex-end;
    position: absolute;
    right: 4rpx;
    width: 678rpx;
    z-index: 99;
}
.g-- .aib {
    height: 200rpx;
    width: 172rpx;
}
</style>
