<template>
    <view>
        <v class="gd0" v-if="hasActivity">
            <v class="gd1">
                <v class="gd2">
                    <e @onImpr="handleImpr">
                        <text>团长更多好货</text>
                    </e>
                </v>
                <v @tap.native="na" class="gd3">
                    查看更多
                    <v class="gd4"></v>
                </v>
            </v>
            <v @tap.native="navToGroupDetail" class="gd5">
                <v class="gd6">
                    <v class="gd7">
                        <v class="gd8">
                            <g :src="hotFeedsOrganizer.avatar"></g>
                            <g externalClass="gd9" :src="hotFeedsOrganizer.avatarFrame" v-if="hotFeedsOrganizer.avatarFrame"></g>
                        </v>
                        <v class="gd_">{{ hotFeedsOrganizer.userName }}</v>
                    </v>
                    <v class="group-header__right">
                        <v class="gd-">
                            {{ hotFeedsActivity.visitCount }}人查看
                            <v class="gea"></v>
                            {{ hotFeedsActivity.participateCount }}次跟团
                        </v>
                    </v>
                </v>
                <v class="geb">{{ hotFeedsActivity.activityTitle }}</v>
                <v class="gec">
                    <v class="ab3">¥</v>
                    <v class="ab4">{{ hotFeedsActivity.goodsPriceRange }}</v>
                </v>
                <v class="ged" v-if="hotFeedsActivity.discountInfoList.length || hotFeedsActivity.redPacketGroup">
                    <v class="j0">
                        <v class="ab7" v-if="hotFeedsActivity.redPacketGroup"></v>
                        <v :class="'dd ' + (coupon.isFirstRedPacket ? 'ab8' : '')" v-for="(coupon, index) in hotFeedsActivity.discountInfoList" :key="index">
                            {{ coupon.discountDesc }}
                        </v>
                    </v>
                </v>
                <v class="gee" v-if="hotFeedsActivity.goodsPicList && hotFeedsActivity.goodsPicList.length">
                    <v class="gef" v-for="(item, index) in hotFeedsActivity.goodsPicList" :key="index">
                        <g externalClass="geg" mode="aspectFill" :src="item.picUrl"></g>

                        <v class="aca" v-if="img.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON && img.picUrl"></v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_e from '../../../e/b1/b';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = {
    url: '/api/ktt_group/activity_feeds/query_hot_feeds',
    $c: true,
    $s: true
};
var e = (t) => {
    var { min: i, max: e } = t;
    return i === e ? a.N.price(i, 100) : a.N.price(i, 100) + '-' + a.N.price(e, 100);
};
(0, a.p)({
    p: {
        activityNo: String,
        trackingData: [3, {}]
    },
    d: {
        FEEDS_IMG_DISPLAY_TYPE: a.a0,
        hasActivity: false,
        hotFeedsOrganizer: {
            avatar: '',
            avatarFrame: '',
            userName: '',
            userNo: ''
        },
        hotFeedsActivity: {
            activityNo: '',
            activityStatus: a.M.DOING,
            visitCount: 0,
            participateCount: 0,
            activityTitle: '',
            goodsPriceRange: 0,
            redPacketGroup: false,
            discountInfoList: [],
            goodsPicList: []
        }
    },
    lifetimes: {
        attached() {
            this.loadHotFeeds();
        }
    },
    m: {
        loadHotFeeds: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, i),
                            {},
                            {
                                noErrorToast: true,
                                data: {
                                    currentActivityNo: that.activityNo
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (t) {
                    if (t && t.success) {
                        var { organizer: i, activity: o } = t.result || {};
                        var s = !!Object.keys(t.result || {}).length;
                        that.s({
                            hasActivity: s
                        });
                        if (s) {
                            var { avatar: c, avatarFrame: n, userName: v, userNo: u } = i || {};
                            var {
                                activityNo: d,
                                displayType: p,
                                activityStatus: y,
                                visitCount: l = 0,
                                participateCount: g = 0,
                                activityTitle: h,
                                goodsMinPrice: m = 0,
                                goodsMaxPrice: N = 0,
                                redPacketGroup: _,
                                promoInfo: k,
                                mallCouponEventVo: f,
                                goodsPicList: F = []
                            } = o || {};
                            that.s({
                                hotFeedsOrganizer: {
                                    avatar: c,
                                    avatarFrame: n,
                                    userName: v,
                                    userNo: u
                                },
                                hotFeedsActivity: {
                                    activityNo: d,
                                    displayType: p,
                                    activityStatus: y,
                                    visitCount: l,
                                    participateCount: g,
                                    activityTitle: h,
                                    goodsPriceRange: e({
                                        min: m,
                                        max: N
                                    }),
                                    redPacketGroup: _,
                                    discountInfoList: (0, a.jr)({
                                        promoInfo: k,
                                        mallCouponEventVo: f
                                    }),
                                    goodsPicList: F
                                }
                            });
                        }
                    }
                }
            );
        }),
        na() {
            var { trackingData: t } = this;
            this.$click({
                page_el_sn: t.captainBtn
            });
            var i = (0, a.k)(this.hotFeedsOrganizer, 'userNo');
            if (i) {
                (0, a.O)({
                    url: a.L.captain,
                    params: {
                        user_no: i
                    }
                });
            }
        },
        navToGroupDetail() {
            var { trackingData: t } = this;
            this.$click({
                page_el_sn: t.activityBlock
            });
            var { activityNo: i, displayType: e } = this.hotFeedsActivity || {};
            if (i) {
                (0, a.bK)(i, {
                    displayType: e
                });
            }
        },
        handleImpr() {
            var { trackingData: t } = this;
            this.$impr({
                page_el_sn: t.activityRecommendationBlock
            });
        }
    }
});
</script>
<style>
.gd0 {
    background-color: #fff;
}
.gd1 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx 24rpx;
}
.gd1 .gd2 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.gd1 .gd3 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    line-height: 28rpx;
}
.gd1 .gd3 .gd4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e8b1.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 6rpx;
    transform: translate(0, -2rpx);
    width: 24rpx;
}
.gd5 {
    padding: 24rpx 0;
}
.gd6 {
    justify-content: space-between;
    padding: 0 0 0 24rpx;
}
.gd6,
.gd6 .gd7 {
    align-items: center;
    display: flex;
}
.gd6 .gd8 {
    border-radius: 8rpx;
    height: 64rpx;
    overflow: hidden;
    position: relative;
    width: 64rpx;
}
.gd6 .gd8::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.gd6 .gd8 image {
    display: block;
    height: 100%;
    width: 100%;
}
.gd6 .gd8 .gd9 {
    bottom: 0;
    position: absolute;
    right: 0;
}
.gd6 .gd_ {
    color: #181818;
    font-size: 30rpx;
    margin-left: 16rpx;
    max-width: 240rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gd6 .gd- {
    align-items: center;
    background: rgba(255, 103, 34, 0.12);
    border-radius: 200rpx 0 0 200rpx;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    line-height: 24rpx;
    padding: 12rpx 24rpx;
}
.gd6 .gd- .gea {
    background-color: rgba(255, 103, 34, 0.3);
    height: 20rpx;
    margin: 0 12rpx;
    width: 2rpx;
}
.geb {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 48rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.geb,
.gec {
    padding: 16rpx 24rpx 0;
}
.gec {
    align-items: flex-end;
    display: flex;
}
.gec .ab3 {
    font-size: 28rpx;
    line-height: 28rpx;
    padding-right: 4rpx;
}
.gec .ab3,
.gec .ab4 {
    color: #ff6722;
    font-weight: 700;
}
.gec .ab4 {
    font-family: ktt-number;
    font-size: 44rpx;
    line-height: 44rpx;
}
.ged {
    display: flex;
    margin-bottom: -8rpx;
    padding: 16rpx 24rpx 0;
    position: relative;
}
.ged .ab7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/81ab.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 4rpx;
    height: 34rpx;
    margin: 0 8rpx 8rpx 0;
    width: 124rpx;
}
.ged .j0 {
    flex-wrap: wrap;
}
.ged .j0,
.ged .j0 .dd {
    align-items: center;
    display: flex;
}
.ged .j0 .dd {
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    box-sizing: border-box;
    color: #ff6722;
    font-size: 22rpx;
    height: 34rpx;
    justify-content: center;
    line-height: 1;
    margin: 0 8rpx 8rpx 0;
    padding: 0 8rpx;
}
.ged .j0 .ab8 {
    background: #ff6722;
    color: #fff;
}
.gee {
    display: flex;
    flex-wrap: wrap;
    padding: 16rpx 24rpx 0;
}
.gef {
    border-radius: 4rpx;
    border-radius: 8rpx;
    height: 212rpx;
    overflow: hidden;
    position: relative;
    width: 212rpx;
}
.gef::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.gef:not(:nth-child(3n-2)) {
    margin-left: 8rpx;
}
.gef .geg {
    display: block;
    height: 100%;
    width: 100%;
}
.gef .aca {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/59db.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
</style>
