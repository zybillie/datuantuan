<template>
    <view>
        <r style="display: contents">
            <el showHeader usePlace title="我的会员卡"></el>
            <v class="gk">
                <v class="gm">
                    <v class="bj-">
                        <a :src="avatar" vClass="c_g"></a>
                        <v class="dy">
                            <v class="amt">
                                <v class="j2">{{ '名称' }}</v>
                                <a mode="heightFix" :src="imgUtil.getCDNImgURL(nowVipTag)" vClass="a0_" v-if="isVip"></a>
                            </v>
                            <v class="c_h" v-if="tipText">{{ tipText }}</v>
                        </v>
                    </v>
                    <swiper
                        skipHiddenItemLayout
                        :autoplay="false"
                        @change="handleSwiperChange"
                        class="nb"
                        :current="nowVipLevel - 1 > 0 ? nowVipLevel - 1 : 0"
                        duration="300"
                        nextMargin="44rpx"
                        previousMargin="44rpx"
                    >
                        <swiper-item style="display: flex; justify-content: center" v-for="(item, index) in vipLevelInfoList" :key="index">
                            <v class="aiy" :id="'card-' + item.vipLevel" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.bgUrl) + ');'">
                                <v class="b4s" v-if="item.vipLevel !== 0 && item.vipLevel !== -1">
                                    <v class="c_i">VIP{{ NOT_VIP_INFO.vipLevel }}</v>
                                    <v :class="'c_j ' + (item.vipLevel > 9 ? 'c_l' : '')">购物享受{{ item.discount }}</v>
                                    <v class="c_m" v-if="item.vipLevel === nowVipLevel">当前等级</v>
                                    <v class="c_m" v-if="item.vipLevel > nowVipLevel">未达到</v>
                                </v>
                                <v class="b4s" v-else>
                                    <v class="c_j c_k">{{ item.discount }}</v>
                                </v>
                                <v class="bki">
                                    <v class="a34">
                                        <a :src="groupAvatar" vClass="c_n"></a>
                                        <v class="aiz">{{ groupName }}</v>
                                    </v>
                                    <v class="full-level" v-if="nowVipLevel === maxLevel && item.vipLevel === maxLevel">
                                        <v class="c_o">恭喜你！已成为团长满级会员</v>
                                        <v class="c_p">待团长开启新权益后，可优先享受</v>
                                    </v>
                                    <v class="not-full-level" v-else-if="item.vipLevel === nowVipLevel">
                                        <v class="c_t">
                                            <v class="c_v">V{{ nowVipLevel }}</v>
                                            <v class="c_w">
                                                <v class="c_x" :style="'width:' + vipLevelInfoList[index].proportion * 100 + '%'"></v>
                                                <v class="c_y"></v>
                                            </v>
                                            <v class="c_u">V{{ vipLevelInfoList[index + 1].vipLevel }}</v>
                                        </v>
                                        <v class="c_z">
                                            当前
                                            <text>{{ score }}</text>
                                            成长值，{{ item.vipLevel === 0 ? '成为会员' : '升级' }}还需{{ vipLevelInfoList[index + 1].diffScore }}成长值
                                        </v>
                                    </v>
                                    <v class="got-level" v-else-if="nowVipLevel > item.vipLevel || score === item.scoreThreshold">
                                        <v class="c_q">
                                            <a src="/static/packageCenter/pages/myMembershipCards/wx/ce4f.png" vClass="c_r"></a>
                                            <v>已达到该等级</v>
                                            <a src="/static/packageCenter/pages/myMembershipCards/wx/ce4f.png" vClass="c_r c_s"></a>
                                        </v>
                                    </v>
                                    <v class="not-full-level" v-else>
                                        <v class="c_t">
                                            <v class="c_v">V{{ nowVipLevel }}</v>
                                            <v class="c_w">
                                                <v class="c_x" :style="'width:' + item.proportion * 432 + 'rpx'"></v>
                                                <v class="c_y"></v>
                                            </v>
                                            <v class="c_u">V{{ item.vipLevel }}</v>
                                        </v>
                                        <v class="c_z" v-if="!item.overThisThreshold">
                                            当前
                                            <text>{{ score }}</text>
                                            成长值，{{ item.vipLevel === 0 ? '成为会员' : '升级' }}还需{{ item.diffScore }}成长值
                                        </v>
                                    </v>
                                </v>
                                <v :class="'cpa ' + (lightLoaded ? 'c_0' : '')" v-if="curSwiperCardLevel === item.vipLevel && item.vipLevel > 0">
                                    <a @imgLoadFinish="handleLightLoaded" :resizeWidth="540" src="/static/packageCenter/pages/myMembershipCards/wx/3eeb.png" vClass="cpb"></a>
                                </v>
                            </v>
                        </swiper-item>
                    </swiper>
                </v>
                <v class="c_1" v-if="subscribeScore || (scoreProportion && moneyProportion)">
                    <v class="t">会员升级方式</v>
                    <v class="h1">仅统计会员在当前团长的消费</v>
                    <v class="hf">
                        <v class="c_2" v-if="subscribeScore">
                            <a src="/static/packageCenter/pages/myMembershipCards/wx/599c.png" vClass="gp"></a>
                            <v class="c_3">首次订阅团长</v>
                            <v class="c_4">得{{ subscribeScore }}成长值</v>
                            <bp
                                onlyOnce
                                @onSubscribeChange="handleSubscribeChange"
                                :followTrackingEle="0"
                                :isFollow="hasFollow"
                                :locationSubscribeMessage="$gray.locationSubscribeMessage"
                                useExternal="0"
                                :userNo="ownerUserNo"
                            >
                                <v :class="'c_5 ' + (hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? 'c_6' : '')">
                                    {{ hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? '已完成' : '立即订阅' }}
                                </v>
                            </bp>
                        </v>
                        <v class="c_2" v-if="scoreProportion && moneyProportion">
                            <a src="/static/packageCenter/pages/myMembershipCards/wx/ce8b.png" vClass="gp"></a>
                            <v class="c_3">跟团购物金额</v>
                            <v class="c_4">消费{{ moneyProportion }}元，得{{ scoreProportion }}成长值</v>
                            <v @tap.native.stop.prevent="handleOwnerClick" class="c_5">去跟团</v>
                        </v>
                    </v>
                </v>
                <v class="c_7" v-if="vipLevelInfoList.length !== 0">
                    <v class="t">会员等级说明</v>
                    <v class="h1">等级说明与折扣均为团长设置</v>
                    <v class="c_8">
                        <v class="mn">
                            <v class="c_-">VIP等级</v>
                            <v class="c_z">所需成长值</v>
                            <v class="c-a">享受折扣</v>
                        </v>
                        <v class="c_9">
                            <v class="c__" v-if="item.vipLevel !== 0" v-for="(item, index) in vipLevelInfoList" :key="index">
                                <v class="c_-">VIP{{ NOT_VIP_INFO.vipLevel }}</v>

                                <v class="c_z">{{ item.scoreThreshold }}</v>

                                <v class="c-a">{{ item.discount }}</v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <kp @close="closeDiaLog" :vipLevel="nowVipLevel" v-if="showTipDialog"></kp>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var r = require('../../../c');
var o = require('../../$/a5');
var i = require('../../c');
require('../../../n/bh/a');
(0, o.p)({
    pageProperties: i.c9,
    mixins: [r.g0],
    data: {
        cardsBg: i.V,
        SUBSCRIBE_STATUS: r.cl,
        groupAvatar: '',
        groupName: '',
        avatar: '',
        name: '',
        isVip: false,
        tipText: '',
        moneyProportion: 0,
        scoreProportion: 0,
        subscribeScore: 0,
        hasFollow: false,
        vipRuleChangedPopup: false,
        lockSubStatusVal: '',
        nowVipLevel: 0,
        nowVipTag: '',
        vipLevelInfoList: [],
        ownerUserNo: '',
        curSwiperCardLevel: 0,
        lightLoaded: false,
        $gray: {
            locationSubscribeMessage: false
        }
    },
    onLoad() {
        var { group_owner_user_no: e } = this.$query || {};
        this.getVipInfo(e);
        this.setData({
            ownerUserNo: e
        });
    },
    onShow() {
        if (this.hasShow) {
            this.ax();
        }
    },
    getVipInfo: (0, r._)(function (o) {
        var that = this;
        return (0, r.G)(
            (0, r.o)(
                function () {
                    return (0, r.f)(
                        (0, r.b)(
                            e(
                                e({}, i.ca),
                                {},
                                {
                                    data: {
                                        group_owner_user_no: o
                                    }
                                }
                            )
                        ),
                        function (e) {
                            var r = e.result || {};
                            that.formatVipInfo(r);
                        }
                    );
                },
                function () {
                    (0, r.h)({
                        title: '网络异常，请稍后重试',
                        icon: 'none'
                    });
                }
            )
        );
    }),
    handleOwnerClick() {
        (0, r.y)({
            page_el_sn: 3604754
        });
        var e = this.ownerUserNo || '';
        if (e) {
            (0, r.O)({
                url: r.L.captain,
                params: {
                    user_no: e
                }
            });
        }
    },
    handleSubscribeChange(e) {
        var { isFollow: o } = (0, r.g)(e);
        this.setData(
            {
                hasFollow: !!o
            },
            () => {
                (0, r.y)({
                    page_el_sn: 3604753
                });
                this.getVipInfo(this.ownerUserNo);
            }
        );
    },
    preventObjUndefined: (e) => (null == e ? {} : e),
    closeDiaLog() {
        this.setData({
            showTipDialog: false
        });
    },
    formatVipLevelList(e) {
        var { list: r, isVip: o = false, score: s = 0, nowVipThreshold: t = 0 } = e;
        if (!r) {
            return [];
        }
        var a = r.map((e, o) => {
            var t = r[o + 1];
            var { scoreThreshold: a } = e;
            var n = a;
            var l = 1;
            if (t) {
                n = t.scoreThreshold;
            }
            s < a ? (l = s / a) : s < n && (l = s / n);
            return {
                scoreThreshold: e.scoreThreshold,
                discount: e.discount / 10 + '折',
                vipLevel: e.vipLevel,
                proportion: l > 1 ? 1 : l,
                bgUrl: i.V[e.vipLevel],
                overThisThreshold: s >= e.scoreThreshold,
                diffScore: e.scoreThreshold - s > 0 ? e.scoreThreshold - s : 0
            };
        });
        return o
            ? a
            : [
                  {
                      discount: '升级成为会员，购物最高享' + a[a.length - 1].discount + '优惠',
                      vipLevel: 0,
                      bgUrl: i.V[0],
                      scoreThreshold: a[0].scoreThreshold,
                      proportion: s / a[0].scoreThreshold,
                      overThisThreshold: false,
                      diffScore: a[0].scoreThreshold - s > 0 ? a[0].scoreThreshold - s : 0
                  },
                  ...a
              ];
    },
    formatVipInfo(e) {
        if (0 === Object.keys(e).length) {
            return {};
        }
        var o = this.preventObjUndefined(e.groupOwnerInfo);
        var i = this.preventObjUndefined(e.userInfo);
        var s = this.preventObjUndefined(e.vipLevelRule);
        var { orderScoreRule: t = {}, subscribeRule: a = {} } = this.preventObjUndefined(e.scoreGenerateRule);
        var { vipLevelInfoList: n = [] } = s;
        var l = n.findIndex((r) => r.vipLevel === e.vipLevel);
        var h = l > -1 ? n[l] : {};
        var p = {
            groupAvatar: o.avatar,
            groupName: o.nickname,
            avatar: i.avatar,
            name: i.nickname,
            isVip: e.isVip,
            tipText: e.isVip ? '累积已省：' + r.N.price(e.savedMoney, 100) + '元（截至昨日数据）' : '你还不是团长的会员',
            moneyProportion: r.N.price(t.moneyProportion, 100),
            scoreProportion: t.scoreProportion,
            subscribeScore: a.subscribeScore,
            hasFollow: e.subscribed,
            showTipDialog: e.vipRuleChangedPopup,
            nowVipLevel: e.vipLevel || 0,
            curSwiperCardLevel: e.vipLevel || 0,
            nowVipTag: (0, r.h4)(e.vipLevel || 0),
            vipLevelInfoList: this.formatVipLevelList({
                list: n,
                isVip: e.isVip,
                score: Math.floor(+e.score) || 0,
                nowVipThreshold: h.scoreThreshold || 0
            }),
            score: Math.floor(+e.score) || 0,
            maxLevel: this.preventObjUndefined(n[n.length - 1]).vipLevel,
            savedMoney: e.savedMoney
        };
        this.setData(p);
    },
    handleSwiperChange(e) {
        var { current: o } = (0, r.g)(e);
        var { vipLevelInfoList: i } = this;
        this.setData({
            curSwiperCardLevel: i[o].vipLevel
        });
    },
    handleLightLoaded() {
        var { lightLoaded: e } = this;
        e ||
            this.setData({
                lightLoaded: true
            });
    }
});
</script>
<style>
page {
    padding-bottom: env(safe-area-inset-bottom);
}
.gk .gm {
    background: #fff;
    margin-bottom: 24rpx;
    width: 100%;
}
.gk .gm .bj- {
    align-items: center;
    display: flex;
    flex-direction: row;
    padding: 32rpx 32rpx 24rpx 58rpx;
}
.gk .gm .bj- .c_g {
    border-radius: 8rpx;
    height: 92rpx;
    width: 92rpx;
}
.gk .gm .bj- .dy {
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-left: 16rpx;
}
.gk .gm .bj- .dy .amt {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 30rpx;
    margin-bottom: 12rpx;
}
.gk .gm .bj- .dy .amt .j2 {
    font-size: 30rpx;
    font-weight: 500;
    line-height: 30rpx;
    max-width: 470rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.gk .gm .bj- .dy .amt .a0_ {
    display: block;
    height: 30rpx;
    margin-left: 8rpx;
    width: 48rpx;
}
.gk .gm .bj- .dy .c_h {
    font-size: 26rpx;
    line-height: 26rpx;
}
.gk .nb {
    height: 386rpx;
    white-space: nowrap;
    width: 100%;
}
.gk .nb .aiy {
    background-repeat: no-repeat;
    background-size: cover;
    display: inline-block;
    height: 342rpx;
    margin-right: 24rpx;
    overflow: hidden;
    position: relative;
    width: 634rpx;
}
.gk .nb .aiy:last-of-type {
    margin-right: 0;
}
.gk .nb .aiy .b4s {
    align-items: center;
    color: #fff;
    display: flex;
    height: 80rpx;
    position: relative;
}
.gk .nb .aiy .b4s .c_i {
    font-size: 36rpx;
    font-weight: 700;
    line-height: 36rpx;
    padding-left: 32rpx;
}
.gk .nb .aiy .b4s .c_j {
    font-size: 26rpx;
    line-height: 1;
    padding-left: 4rpx;
}
.gk .nb .aiy .b4s .c_k {
    padding-left: 32rpx;
}
.gk .nb .aiy .b4s .c_l {
    padding-left: 124rpx;
}
.gk .nb .aiy .b4s .c_m {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.3);
    border-bottom-left-radius: 8rpx;
    border-top-right-radius: 14rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    line-height: 36rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 106rpx;
}
.gk .nb .aiy .bki {
    color: rgba(0, 0, 0, 0.7);
    padding: 24rpx 32rpx;
    width: 100%;
}
.gk .nb .aiy .bki .a34 {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 76rpx;
    overflow: hidden;
}
.gk .nb .aiy .bki .a34 .c_n {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 76rpx;
    width: 76rpx;
}
.gk .nb .aiy .bki .a34 .aiz {
    font-size: 28rpx;
    font-weight: 700;
    margin-left: 12rpx;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.gk .nb .aiy .bki .c_o {
    color: rgba(0, 0, 0, 0.6);
    font-size: 32rpx;
    font-weight: 700;
    margin-top: 34rpx;
}
.gk .nb .aiy .bki .c_p {
    color: rgba(0, 0, 0, 0.6);
    font-size: 24rpx;
    margin-top: 12rpx;
}
.gk .nb .aiy .bki .c_q {
    align-items: center;
    color: rgba(0, 0, 0, 0.6);
    display: flex;
    flex-direction: row;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-top: 48rpx;
}
.gk .nb .aiy .bki .c_q .c_r {
    height: 62rpx;
    width: 40rpx;
}
.gk .nb .aiy .bki .c_q .c_s {
    transform: rotateY(180deg);
}
.gk .nb .aiy .bki .c_t {
    align-items: center;
    display: flex;
    flex-direction: row;
    font-size: 24rpx;
    height: 24rpx;
    line-height: 1;
    margin-top: 66rpx;
}
.gk .nb .aiy .bki .c_t .c_u {
    color: rgba(0, 0, 0, 0.3);
}
.gk .nb .aiy .bki .c_t .c_v {
    color: rgba(0, 0, 0, 0.7);
}
.gk .nb .aiy .bki .c_t .c_w {
    height: 8rpx;
    margin: 0 8rpx;
    position: relative;
    width: 432rpx;
}
.gk .nb .aiy .bki .c_t .c_w .c_x {
    background-color: rgba(0, 0, 0, 0.36);
    border-radius: 200rpx;
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
}
.gk .nb .aiy .bki .c_t .c_w .c_y {
    background-color: rgba(0, 0, 0, 0.07);
    border-radius: 200rpx;
    height: 100%;
    width: 100%;
}
.gk .nb .aiy .bki .c_z {
    color: rgba(0, 0, 0, 0.6);
    font-size: 24rpx;
    line-height: 1;
    margin-top: 6rpx;
}
.gk .nb .aiy .bki .c_z text {
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.gk .nb .aiy .cpa {
    height: 540rpx;
    left: 0;
    opacity: 0;
    pointer-events: none;
    position: absolute;
    top: 50%;
    transform: translate(0, -50%);
    width: 540rpx;
}
.gk .nb .aiy .cpa.c_0 {
    animation: light-myMembershipCards 0.7s linear 1s;
}
.gk .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    margin-bottom: 16rpx;
}
.gk .h1,
.gk .t {
    text-align: center;
    width: 100%;
}
.gk .h1 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.gk .c_1 {
    background-color: #fff;
    margin-bottom: 24rpx;
    padding-top: 32rpx;
}
.gk .c_1 .hf {
    display: flex;
    flex-direction: row;
    justify-content: center;
    padding: 0 32rpx 32rpx;
    width: 100%;
}
.gk .c_1 .hf .c_2 {
    align-items: center;
    display: flex;
    flex: 1;
    flex-direction: column;
    text-align: center;
}
.gk .c_1 .hf .c_2 .gp {
    height: 64rpx;
    margin-top: 50rpx;
    width: 64rpx;
}
.gk .c_1 .hf .c_2 .c_3 {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-top: 24rpx;
}
.gk .c_1 .hf .c_2 .c_4 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 16rpx;
}
.gk .c_1 .hf .c_2 .c_5 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 26rpx;
    height: 50rpx;
    line-height: 50rpx;
    margin-top: 24rpx;
    width: 128rpx;
}
.gk .c_1 .hf .c_2 .c_6 {
    opacity: 0.2;
}
.gk .c_7 {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    padding-bottom: 40rpx;
    padding-top: 32rpx;
    width: 100%;
}
.gk .c_7 .c_8 {
    margin-top: 32rpx;
    width: 686rpx;
}
.gk .c_7 .c_8 .mn {
    background-color: rgba(0, 0, 0, 0.04);
    color: #58595b;
    display: flex;
    flex-direction: row;
    font-size: 30rpx;
    justify-content: space-around;
    line-height: 80rpx;
    text-align: center;
    width: 100%;
}
.gk .c_7 .c_8 .c_9 {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.04);
}
.gk .c_7 .c_8 .c_9:last-of-type {
    border-bottom: none;
}
.gk .c_7 .c_8 .c_9 .c__ {
    background-color: rgba(0, 0, 0, 0.02);
    color: #151516;
    display: flex;
    flex-direction: row;
    font-size: 28rpx;
    justify-content: space-around;
    line-height: 100rpx;
    text-align: center;
    width: 100%;
}
.gk .c_7 .c_8 .c-a,
.gk .c_7 .c_8 .c_-,
.gk .c_7 .c_8 .c_z {
    width: 200rpx;
}
@keyframes light-myMembershipCards {
    from {
        opacity: 1;
        transform: translate(-100%, -50%);
    }
    to {
        opacity: 1;
        transform: translate(1174rpx, -50%);
    }
}
</style>
