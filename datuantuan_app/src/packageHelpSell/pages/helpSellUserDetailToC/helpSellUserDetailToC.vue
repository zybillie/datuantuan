<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团长介绍"></el>
            <v class="be5">
                <v class="dy">
                    <a :resizeWidth="120" :src="avatar" vClass="doe" :webp="false"></a>
                    <v class="user-detail">
                        <v class="amt">
                            <text class="g4">{{ nickname }}</text>
                            <text class="am1" v-if="remark">({{ item.remark }})</text>
                        </v>
                        <v class="coz" v-if="tagList.length">
                            <iy :tagList="tagList"></iy>
                        </v>
                    </v>
                </v>
                <v class="b9l" v-if="mainCategory.length">
                    主营：
                    <v class="b9m" v-for="(item, index) in mainCategory" :key="index">{{ item.cateName }}</v>
                </v>
                <v class="b9n b9r" v-if="supplyRepuShowType === 1 && supplyRepuInfo.subType">
                    <v class="bww">
                        <a mode="heightFix" :src="MARK_OTHER_INFO[supplyRepuInfo.subType].icon" vClass="a3s" :webp="false"></a>
                        <swiper autoplay circular vertical class="a8z" duration="300" easingFunction="easeInOutCubic" interval="3000">
                            <swiper-item>
                                <v class="b9t">
                                    已超越同期
                                    <text>{{ MARK_OTHER_INFO[supplyRepuInfo.subType].rate }}</text>
                                    的团长
                                </v>
                            </swiper-item>
                            <swiper-item>
                                <v class="b9t">
                                    <a src="wx/016a" vClass="q3" :webp="false"></a>
                                    已开启订单保护期
                                </v>
                            </swiper-item>
                        </swiper>
                    </v>
                    <v class="b9o">
                        <v class="a81">
                            <v class="b9p">
                                <v class="b9q">72小时发货率:</v>
                                <v class="gq">
                                    <text>{{ supplyRepuInfo.shpRto }}</text>
                                    %
                                </v>
                            </v>
                            <v class="b9p">
                                <v class="b9q">好评率:</v>
                                <v class="gq">
                                    <text>{{ supplyRepuInfo.posEvalRto }}</text>
                                    %
                                </v>
                            </v>
                            <v class="b9p">
                                <v class="b9q">售后率排名:</v>
                                <v class="gq">
                                    前
                                    <text>{{ supplyRepuInfo.weightedCrtAfsRto }}</text>
                                    %
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="aiy" v-if="baseList.length || coreList.length || serviceList.length">
                    <v class="esu">优势数据</v>
                    <v class="p3">
                        <block v-if="baseList.length">
                            <v class="t">基础数据</v>
                            <v class="b9a">
                                <v class="b9b" v-for="(item, index) in baseList" :key="index">
                                    <v class="b9c">{{ item.title }}</v>

                                    <v>
                                        <text class="ll">{{ item.suffixNum }}</text>
                                        {{ item.suffixUnit }}
                                    </v>
                                </v>
                            </v>
                        </block>
                        <block v-if="coreList.length">
                            <v class="t">核心数据</v>
                            <v class="b9a">
                                <v class="b9b" v-for="(item, index) in coreList" :key="index">
                                    <v class="b9c">{{ item.title }}</v>

                                    <v>
                                        <text class="ll">{{ item.suffixNum }}</text>
                                        {{ item.suffixUnit }}
                                    </v>
                                </v>
                            </v>
                        </block>
                        <block v-if="serviceList.length">
                            <v class="t">服务数据</v>
                            <v class="b9a">
                                <v class="b9b" v-for="(item, index) in serviceList" :key="index">
                                    <v class="b9c">{{ item.title }}</v>

                                    <v>
                                        <text class="ll">{{ item.suffixNum }}</text>
                                        {{ item.suffixUnit }}
                                    </v>
                                </v>
                            </v>
                        </block>
                    </v>
                </v>
                <v class="esv" v-if="activityFeeds.length">
                    <v class="cjy">团长爆团推荐</v>
                    <v class="cj3" v-for="(item, index) in activityFeeds" :key="index">
                        <j>
                            <a mode="aspectFill" resizeWidth="288" :src="item.cover" vClass="o8" :webp="false"></a>
                        </j>

                        <v class="esw">
                            <v class="t">{{ item.activityTitle }}</v>
                            <v>
                                <v class="d1">{{ item.timeSpan }}</v>
                                <v class="ep">
                                    <text class="ay4">¥</text>
                                    <text class="abf">{{ item.fmtPrice }}</text>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/y');
var r = require('../../../c');
var a = require('../../c');
require('../../../n/bh/a');
var s = require('../../$/bh');
var i = ['posEvalRto', 'shpRto', 'weightedCrtAfsRto'];
var o = ['goodsPicList'];
function p(r) {
    if (!r) {
        return null;
    }
    var { posEvalRto: a, shpRto: s, weightedCrtAfsRto: o } = r;
    var p = t(r, i);
    return e(
        e({}, p),
        {},
        {
            posEvalRto: a ? parseFloat((100 * +a).toFixed(1)) : 0,
            shpRto: s ? parseFloat((100 * +s).toFixed(1)) : 0,
            weightedCrtAfsRto: o ? parseFloat((100 * +o).toFixed(1)) : 0
        }
    );
}
(0, r.f_)({
    pageProperties: a.aq,
    behaviors: [s.a],
    initProperties: {},
    data: {
        MARK_OTHER_INFO: r.cp
    },
    methods: {
        onSign() {
            var a = this.$query.user_no;
            this.$baseRequest({
                url: '/api/ktt_gateway/user/business/supply_intro/query_for_rec',
                $s: true,
                $c: true,
                data: {
                    owner_user_no: a
                }
            }).then((s) => {
                var {
                    result: {
                        avatar: i,
                        nickname: u,
                        remark: n,
                        actualCaptLevel: l,
                        tagList: c,
                        supplyIntroDataOption: h = [],
                        supplyRepuShowType: y,
                        supplyRepuInfo: v,
                        mainCategory: d,
                        activityFeeds: R
                    }
                } = s;
                this.cr(h);
                this.s({
                    avatar: i,
                    nickname: u,
                    remark: n,
                    actualCaptLevel: l,
                    tagList: r.d5
                        .call(this, c, {
                            curCaptLevel: l,
                            userNo: a
                        })
                        .concat(
                            2 === y && v && v.subType
                                ? [
                                      {
                                          imgUrl: (0, r.k)(r.cp, v.subType + '.icon'),
                                          style: 'height: 32rpx;width: 136rpx;'
                                      }
                                  ]
                                : []
                        ),
                    supplyRepuShowType: y,
                    supplyRepuInfo: p(v),
                    mainCategory: d,
                    activityFeeds: (R || []).map((a) => {
                        var { goodsPicList: s } = a;
                        var i = t(a, o);
                        return e(
                            {
                                cover: (0, r.k)(s, '0.picUrl') || (0, r.ed)()
                            },
                            (0, r.fX)(i)
                        );
                    })
                });
            });
        }
    }
});
</script>
<style>
.be5 {
    background-color: #f5f5f5;
    padding-bottom: 24rpx;
}
.dy {
    background-image: linear-gradient(180deg, #fff, #f5f5f5);
    display: flex;
    padding: 40rpx 32rpx 32rpx;
}
.dy .doe {
    border-radius: 8rpx;
    height: 80rpx;
    margin-right: 16rpx;
    width: 80rpx;
}
.dy .user-detail {
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: center;
    min-height: 80rpx;
    width: 100rpx;
}
.dy .coz {
    margin-top: 16rpx;
}
.dy .amt {
    color: #151516;
    display: flex;
    font-size: 32rpx;
    line-height: 48rpx;
    margin-bottom: -8rpx;
    margin-top: -8rpx;
    width: 100%;
}
.dy .amt .g4 {
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dy .amt .am1 {
    flex-shrink: 0;
}
.b9l {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    margin: 0 24rpx;
}
.b9l,
.b9l .b9m {
    font-size: 24rpx;
}
.b9l .b9m {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58595b;
    line-height: 1;
    margin-right: 8rpx;
    padding: 4rpx 8rpx;
}
.b9n {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    margin: 0 24rpx;
}
.b9n .b9o {
    height: 76rpx;
    justify-content: space-between;
    padding: 2rpx 24rpx 0;
}
.b9n .b9o,
.b9n .b9o .a81,
.b9n .b9o .a81 .b9p {
    align-items: center;
    display: flex;
}
.b9n .b9o .a81 .b9p {
    margin-right: 24rpx;
}
.b9n .b9o .a81 .b9p:last-child {
    margin-right: 0;
}
.b9n .b9o .a81 .b9p .gq {
    color: rgba(0, 0, 0, 0.66);
    font-size: 22rpx;
    line-height: 28rpx;
}
.b9n .b9o .a81 .b9p .gq text {
    color: #151516;
    font-family: ktt-number;
    font-size: 28rpx;
    line-height: 1;
}
.b9n .b9o .a81 .b9p .b9q {
    color: rgba(0, 0, 0, 0.66);
    font-size: 22rpx;
    line-height: 1;
}
.b9n.b9r {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/88da.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-bottom: none;
    border-radius: 16rpx;
    height: 162rpx;
    margin-top: 20rpx;
    width: 702rpx;
}
.b9n.b9r .a3s {
    height: 32rpx;
    width: auto;
}
.b9n.b9r .bww {
    align-items: center;
    display: flex;
    height: 86rpx;
    padding: 0 24rpx;
}
.b9n.b9r .bww .b9t {
    align-items: center;
    color: rgba(0, 0, 0, 0.66);
    display: flex;
    flex-grow: 1;
    font-size: 24rpx;
    line-height: 28rpx;
    margin-left: 12rpx;
}
.b9n.b9r .bww .b9t text {
    color: #151516;
    font-family: ktt-number;
    font-size: 28rpx;
}
.b9n.b9r .bww .b9t .q3 {
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.b9n.b9r .bww .a8z {
    flex-grow: 1;
    height: 28rpx;
}
.aiy {
    background-image: linear-gradient(180deg, #fff7e0, rgba(255, 251, 230, 0) 248rpx, #fff);
    border: 1px solid #fff;
    border-radius: 16rpx;
    margin: 20rpx 24rpx 0;
}
.aiy .esu {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 32rpx;
    padding: 24rpx 0 30rpx;
}
.aiy .esu::after,
.aiy .esu::before {
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 40rpx;
    margin: 0 8rpx 4rpx;
    width: 28rpx;
}
.aiy .esu::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aafb.png.slim.png');
}
.aiy .esu::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0e07.png.slim.png');
}
.aiy .p3 {
    padding: 36rpx 32rpx 32rpx;
}
.aiy .p3 .t:nth-child(1) {
    margin-top: 0;
}
.aiy .p3 .t {
    color: #151516;
    font-size: 28rpx;
    font-weight: 500;
    line-height: 28rpx;
    margin-top: 64rpx;
}
.aiy .p3 .b9a {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    line-height: 1;
    padding-top: 32rpx;
}
.aiy .p3 .b9a .b9b:nth-child(1),
.aiy .p3 .b9a .b9b:nth-child(2) {
    margin-top: 0;
}
.aiy .p3 .b9a .b9b:nth-child(3n) {
    flex: 1;
    margin-top: 0;
    width: 162rpx;
}
.aiy .p3 .b9a .b9b {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 48rpx;
    width: 250rpx;
}
.aiy .p3 .b9a .ll {
    color: #151516;
    font-family: ktt-number;
    font-size: 32rpx;
    margin-right: 4rpx;
}
.aiy .p3 .b9a .b9c {
    margin-bottom: 20rpx;
}
.esv {
    background: #fff;
    border-radius: 16rpx;
    margin: 20rpx 24rpx 0;
    padding: 30rpx 24rpx 24rpx;
}
.esv .cjy {
    align-items: center;
    display: flex;
    font-weight: 700;
    justify-content: center;
    margin-bottom: 38rpx;
}
.esv .cjy::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d7b9.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 36rpx;
    margin-right: 14rpx;
    width: 28rpx;
}
.esv .o8 {
    border-radius: 8rpx;
    height: 192rpx;
    width: 192rpx;
}
.esv .cj3 {
    align-items: center;
    display: flex;
    margin-top: 32rpx;
}
.esv .cj3 .esw {
    display: flex;
    flex-direction: column;
    height: 192rpx;
    justify-content: space-between;
    margin-left: 24rpx;
    width: 438rpx;
}
.esv .cj3 .t {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.esv .cj3 .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.esv .cj3 .ep {
    color: #ff6722;
    line-height: 1;
    margin-top: 28rpx;
}
.esv .cj3 .ep .ay4 {
    font-size: 28rpx;
    font-weight: 700;
    margin-right: 4rpx;
}
.esv .cj3 .abf {
    font-family: ktt-number;
    font-size: 44rpx;
}
</style>
