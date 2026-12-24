<template>
    <view>
        <movable-area
            class="ao"
            :style="
                'height: calc(100vh - ' +
                navBarHeight +
                'px - 368rpx - constant(safe-area-inset-bottom)); height: calc(100vh - ' +
                navBarHeight +
                'px - 368rpx - env(safe-area-inset-bottom));display:' +
                (visible ? 'block' : 'none') +
                ';'
            "
        >
            <movable-view
                :animation="false"
                @tap="aej"
                @touchstart="kQ"
                @change="kP"
                @touchend="kR"
                class="aq"
                direction="all"
                :style="'width:' + newW + 'rpx;height:' + newH + 'rpx;'"
                :x="movableX"
                :y="movableY"
            >
                <video
                    autoplay
                    loop
                    muted
                    @timeupdate="onTimeUpdate"
                    class="b4b"
                    :controls="false"
                    :enablePlayGesture="false"
                    :enableProgressGesture="false"
                    objectFit="cover"
                    :showBottomProgress="false"
                    :showCenterPlayBtn="false"
                    :showFullscreenBtn="false"
                    :showPlayBtn="false"
                    :src="videoInfo.url"
                    :style="'width:' + newW + 'rpx;height:' + newH + 'rpx;'"
                >
                    <g externalClass="s7" mode="aspectFill" :src="videoInfo.coverUrl" v-if="showCover"></g>
                    <v @tap.native.stop.prevent="aei" class="h_o"></v>
                    <e useNew @onImpr="aeh">
                        <v class="fe">商品讲解</v>
                    </e>
                </video>
            </movable-view>
        </movable-area>
    </view>
</template>

<script>
import __wtu_imp_e from '../../../../e/b1/b';
import g from '../../../../e/bz/d';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../c');
require('../../../../n/bh/a');
var e = require('../..');
var { setBottomWidgetState: i } = e.x;
var { store: o = {} } = getApp();
var {
    main: { systemInfo: a }
} = o.getState && o.getState();
var { navBarHeight: s } = (0, t.H)();
var { windowWidth: r } = a;
var n = {
    block: 8357844,
    goToVideo: 8357846,
    closeBtn: 8357845
};
(0, t.p)({
    b: [
        (0, t.bI)({
            mapPageState: (t) => ({
                maxPrice: (0, e.T)(t),
                minPrice: (0, e.U)(t),
                goodsPicList: (0, e.V)(t)
            }),
            mapDispatch: {
                setBottomWidgetState: i
            }
        })
    ],
    p: {
        videoInfo: [
            3,
            {},
            function (e) {
                if (!(0, t.aE)(e)) {
                    var i;
                    var o;
                    var { width: a, height: s } = e;
                    if (s >= a) {
                        i = 156;
                        o = 280;
                    } else {
                        o = 160;
                        i = 240;
                        this.t('onWidthVideoWindow');
                    }
                    this.s({
                        newH: o,
                        newW: i
                    });
                }
            }
        ],
        collectionActivityNo: [0, ''],
        participateCount: [1, 0],
        visible: [2, true],
        pageViewCount: [1, 0],
        title: [0, ''],
        status: [1, 1],
        createTime: [1, 0],
        captainData: [3, {}],
        isAdmin: [2, false],
        isFollow: [2, false],
        aggregateInfoList: [
            4,
            [],
            function (t) {
                if (t && Array.isArray(t) && t.length > 0) {
                    this.aeg(t);
                }
            }
        ],
        bubbleList: [4, []],
        hotSaleCnt: [1, 0],
        isBookmarked: [2, false],
        aigcVideo: [2, false]
    },
    d: {
        showCover: true,
        movableX: r,
        movableY: 10000,
        navBarHeight: s,
        tracking: n
    },
    promoInfo: {},
    quantityDiscountInfo: {},
    mallCouponEventVo: {},
    redPacketGroupEventVo: {},
    mX: 0,
    mY: 0,
    m: {
        aeg(e) {
            if (void 0 === e) {
                e = [];
            }
            var i = (e || []).filter((t) => !!t);
            var o = i.find((e) => e.type === t.ak.FULL_REDUCTION);
            if (o) {
                this.promoInfo = o.aggregateResult;
            }
            var a = i.find((e) => e.type === t.ak.QUANTITY_DISCOUNT);
            if (a) {
                this.quantityDiscountInfo = a.aggregateResult;
            }
            var s = i.find((e) => e.type === t.ak.NEW_COMMER);
            if (s) {
                this.mallCouponEventVo = s.aggregateResult;
            }
            var r = i.find((e) => e.type === t.ak.SUPERISE_COUPON);
            if (r) {
                this.redPacketGroupEventVo = r.aggregateResult;
            }
        },
        aeh() {
            this.setBottomWidgetState({
                videoWindowShowed: true
            });
            this.$impr({
                page_el_sn: n.block
            });
        },
        aei() {
            this.$click({
                page_el_sn: n.closeBtn
            });
            this.setBottomWidgetState({
                showVideoWidget: false
            });
        },
        onTimeUpdate() {
            if (this.showCover) {
                this.s({
                    showCover: false
                });
            }
        },
        kQ() {
            if ('ios' === a.platform) {
                this.s({
                    hideStatus: true
                });
            }
        },
        kP(t) {
            if (t && t.detail) {
                this.mX = t.detail.x;
                this.mY = t.detail.y;
            }
        },
        kR(t) {
            var e = {
                hideStatus: false
            };
            if (this.mY >= 0 && this.mX > 0 && t && t.changedTouches && t.changedTouches[0]) {
                var i = t.changedTouches[0];
                var o = i.clientX;
                var a = i.clientY;
                if (o > 0 || a > 0) {
                    e.movableX = this.mX > r / 2 ? r : 0;
                    e.movableY = this.mY;
                }
            }
            this.s(e);
        },
        aej() {
            var e;
            var i;
            var {
                videoInfo: { coverUrl: o, width: a, height: s, url: r },
                collectionActivityNo: c,
                pageViewCount: d,
                participateCount: h,
                title: l,
                status: u,
                minPrice: v,
                maxPrice: g,
                goodsPicList: m,
                createTime: p,
                captainData: k,
                isAdmin: f,
                isFollow: w,
                bubbleList: b,
                hotSaleCnt: C,
                isBookmarked: P,
                aigcVideo: y
            } = this;
            var S = {
                type: 1,
                videoInfo: {
                    videoCover: o,
                    width: a,
                    height: s,
                    videoUrl: r,
                    title: l,
                    aigcVideo: y
                },
                activityInfo: {
                    activityNo: c,
                    visitCount: d,
                    participateCount: h,
                    status: u,
                    goodsMaxPrice: g,
                    goodsMinPrice: v,
                    goodsPicList: m,
                    createdAt: p,
                    mallCouponEventVo: this.mallCouponEventVo,
                    promoInfo: this.promoInfo,
                    quantityDiscountInfo: this.quantityDiscountInfo,
                    redPacketGroupEventVo: this.redPacketGroupEventVo,
                    bubbleList: b,
                    activityHotSale: C,
                    isBookmarked: P
                },
                ownerInfo: {
                    isAdmin: f,
                    isSubscribe: w,
                    ownerAvatar: k.avatar,
                    ownerNickName: k.userName,
                    ownerUserNo: k.userNo
                }
            };
            null === (e = this.$currentPage) || void 0 === e || e.$eventChannel.cancel(317);
            null === (i = this.$currentPage) || void 0 === i || i.$eventChannel.emitPromise(317, S);
            this.t('onRefresSelectSku');
            this.$addNextShowCallback(() => {
                var e;
                try {
                    var i = t.jU[c];
                    if (i) {
                        var { isBookmarked: o } = i;
                        if ((0, t.k)(this, '$currentPage.data.isBookmarked') !== o && 'boolean' == typeof o) {
                            null === (e = this.$currentPage) ||
                                void 0 === e ||
                                e.s({
                                    isBookmarked: o
                                });
                        }
                    }
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    this.$error({
                        e: e,
                        msg: 'update isBookMarked error'
                    });
                }
            });
            (0, t.O)({
                url: t.L.videoSwiper,
                params: {
                    video_swiper_from: 'activity',
                    _x_rec_universal_src: '95'
                }
            });
            this.$click({
                page_el_sn: n.goToVideo
            });
        }
    }
});
</script>
<style>
.ao {
    background: transparent;
    bottom: 0;
    left: 0;
    margin: 0 auto;
    pointer-events: none;
    position: absolute;
    right: 0;
    top: -206rpx;
    transform: translateY(-100%);
    width: 702rpx;
    z-index: 200;
}
.aq {
    overflow: hidden;
    pointer-events: auto;
}
.aq,
.b4b {
    position: relative;
}
.b4b {
    border-radius: 4px;
}
.b4b .h_o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3ab7.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    top: 0;
    width: 32rpx;
}
.b4b .fe,
.b4b .h_o {
    height: 32rpx;
    position: absolute;
    right: 0;
    z-index: 1;
}
.b4b .fe {
    background-color: #07c160;
    bottom: 0;
    color: #fff;
    font-size: 22rpx;
    left: 0;
    line-height: 32rpx;
    text-align: center;
}
.b4b .s7 {
    height: 100%;
    position: absolute;
    width: 100%;
}
</style>
