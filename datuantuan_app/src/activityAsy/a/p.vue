<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="bottomBar" v-if="false">
            <v class="fe">
                <v class="ff" v-if="showPostInfo && item.postInfo && item.postInfo.commentsId">
                    <v class="dy">
                        <j externalClass="h" mode="aspectFill" :src="item.postInfo.userInfo.avatar" style="flex-shrink: 0"></j>
                        <v class="fg">
                            <v class="j">{{ item.postInfo.userInfo.nickName }}</v>
                        </v>
                    </v>
                    <v class="fh" v-if="item.postInfo.commentsInfo.doc">
                        <o color="#fff" :content="item.postInfo.commentsInfo.doc" :showArrow="false"></o>
                    </v>
                </v>
                <e
                    useNew
                    @tap.native.stop.prevent="handleFollow($event, { activityNo: item.activityInfo.activityNo })"
                    :data-activity-no="item.activityInfo.activityNo"
                    :log="tracking.mediaPreviewActivityCard"
                    observerClass="fi"
                    v-if="showActivityCard && item.activityInfo.activityNo && item.activityInfo.activityTitle"
                >
                    <j externalClass="fj" mode="aspectFill" :src="item.activityInfo.hdImgUrl" style="flex-shrink: 0"></j>
                    <v class="fk">
                        <v class="ek">{{ item.activityInfo.activityTitle }}</v>
                        <v class="em">
                            <v>{{ item.activityInfo.participateCount || 0 }}人跟团</v>
                            <v class="fl"></v>
                            <v>{{ item.activityInfo.visitCount || 0 }}人看过</v>
                        </v>
                        <v class="fm">
                            <text>￥</text>
                            <text class="ep">{{ item.activityInfo.goodsPriceYuanRange }}</text>
                        </v>
                        <v class="fn">立即跟团</v>
                    </v>
                </e>
            </v>
        </block>
        <v class="e6" :style="'z-index: ' + zIndex" v-if="displayMediaList.length > 0">
            <swiper circular @change="k9" class="e7" :current="curSwiperIdx">
                <swiper-item v-for="(item, index) in displayMediaList" :key="index">
                    <v class="e8">
                        <video
                            controls
                            showCenterPlayBtn
                            showPlayBtn
                            @ended="handleEnd"
                            @error="la"
                            @pause="handlePause"
                            @play="kL"
                            class="e-"
                            :data-media-idx="item.mediaIdx"
                            :id="'video_' + item.mediaIdx"
                            playBtnPosition="center"
                            :poster="item.coverUrl || DEFAULT_VIDEO_COVER"
                            :showFullscreenBtn="false"
                            :src="item.url"
                            v-if="item.type === ELEMENTS_TYPE.AUDIO"
                        ></video>
                        <v @tap.native.stop.prevent="close" class="e9" v-else>
                            <a mode="aspectFit" :src="item.url" vClass="e_" :webp="false"></a>
                            <a showMenuByLongpress mode="aspectFit" :src="item.originUrl" vClass="e_" :webp="false"></a>
                        </v>
                    </v>

                    <v class="fa"></v>

                    <v class="fb"></v>

                    <v @tap.native.stop.prevent="handleShare($event, { postInfo: item.postInfo })" class="b-" :data-post-info="item.postInfo" v-if="showShareBtn">
                        <e useNew :log="tracking.shareBtn" observerClass="fc">
                            <v class="fd"></v>
                            <v>分享</v>
                        </e>
                    </v>

                    <!-- parse <template is="bottomBar" :data="{postInfo:item.postInfo,activityInfo:item.activityInfo,showPostInfo:showPostInfo,showActivityCard:showActivityCard,tracking:tracking}"></template> -->
                    <block name="bottomBar">
                        <v class="fe">
                            <v class="ff" v-if="showPostInfo && item.postInfo && item.postInfo.commentsId">
                                <v class="dy">
                                    <j externalClass="h" mode="aspectFill" :src="item.postInfo.userInfo.avatar" style="flex-shrink: 0"></j>
                                    <v class="fg">
                                        <v class="j">{{ item.postInfo.userInfo.nickName }}</v>
                                    </v>
                                </v>
                                <v class="fh" v-if="item.postInfo.commentsInfo.doc">
                                    <o color="#fff" :content="item.postInfo.commentsInfo.doc" :showArrow="false"></o>
                                </v>
                            </v>
                            <e
                                useNew
                                @tap.native.stop.prevent="handleFollow($event, { activityNo: item.activityInfo.activityNo })"
                                :data-activity-no="item.activityInfo.activityNo"
                                :log="tracking.mediaPreviewActivityCard"
                                observerClass="fi"
                                v-if="showActivityCard && item.activityInfo.activityNo && item.activityInfo.activityTitle"
                            >
                                <j externalClass="fj" mode="aspectFill" :src="item.activityInfo.hdImgUrl" style="flex-shrink: 0"></j>
                                <v class="fk">
                                    <v class="ek">{{ item.activityInfo.activityTitle }}</v>
                                    <v class="em">
                                        <v>{{ item.activityInfo.participateCount || 0 }}人跟团</v>
                                        <v class="fl"></v>
                                        <v>{{ item.activityInfo.visitCount || 0 }}人看过</v>
                                    </v>
                                    <v class="fm">
                                        <text>￥</text>
                                        <text class="ep">{{ item.activityInfo.goodsPriceYuanRange }}</text>
                                    </v>
                                    <v class="fn">立即跟团</v>
                                </v>
                            </e>
                        </v>
                    </block>
                </swiper-item>
            </swiper>
            <v class="fo" :style="'top: ' + kttHeader.statusBarHeight + 'px; height: ' + (kttHeader.navBarHeight - kttHeader.statusBarHeight) + 'px'">
                <v @tap.native="close" class="fp"></v>
                <v class="fq">{{ curIdx + 1 }}/{{ total }}</v>
            </v>
            <v @tap.native.stop.prevent="k_" class="fr" :style="'top: ' + (kttHeader.navBarHeightRpx + 48) + 'rpx'" v-if="showOnlyMediaEntry">
                <e useNew :log="tracking.mediaPreviewOnlyMediaEntry">
                    <v class="fs">
                        <a mode="aspectFill" :src="firstImg" vClass="ft"></a>
                        <v class="fu">{{ total }}</v>
                    </v>
                    <v class="d4">全部图片</v>
                </e>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import __wtu_imp_e from '../../e/b1/b';
import __wtu_imp_o from '../$/es';
import __wtu_imp_a from '../../e/bv/e';
var i = require('../../@babel/runtime/w');
var t = require('../../c');
require('../../n/bh/a');
var e = require('../$/h9');
var a = {
    mediaPreviewActivityCard: 8437229,
    mediaPreviewOnlyMediaEntry: 8437226,
    shareBtn: 8512618
};
var s = (i) => {
    if (!i) {
        return '';
    }
    var { type: a, coverUrl: s, url: d } = i;
    return a === e.E.AUDIO ? s || t.X : d;
};
var d = (i) => (0, t.$)((null == i ? void 0 : i.url) || '');
(0, t.p)({
    b: [t.Z],
    p: {
        initPostIdx: [1, 0],
        initMediaIdx: [1, 0],
        postList: [
            4,
            [],
            function () {
                if (this.inited) {
                    this.k8();
                }
            }
        ],
        activityInfo: [3, {}],
        showOnlyMediaEntry: [2, false],
        showPostInfo: [2, false],
        showActivityCard: [2, false],
        showShareBtn: [2, false],
        zIndex: [1, 130]
    },
    d: {
        ELEMENTS_TYPE: e.E,
        DEFAULT_VIDEO_COVER: t.X,
        tracking: a,
        displayMediaList: [],
        curSwiperIdx: 0,
        curIdx: 0,
        total: 0,
        firstImg: '',
        playingVideoIdx: -1
    },
    postMap: {},
    mediaList: [],
    inited: false,
    lifetimes: {
        attached() {
            this.init();
        }
    },
    m: {
        close() {
            this.t('close');
        },
        init() {
            var t;
            var { initPostIdx: e, initMediaIdx: a, postList: r } = this;
            var n = 0;
            this.postMap = {};
            this.mediaList = (r || [])
                .reduce((t, s, d) => {
                    var r;
                    var o = ((null === (r = s.commentsInfo) || void 0 === r ? void 0 : r.elementsInfo) || []).map((t) =>
                        i(
                            i({}, t),
                            {},
                            {
                                commentsId: s.commentsId
                            }
                        )
                    );
                    if (e === d && o.length > a) {
                        n = t.length + a;
                    }
                    this.postMap[s.commentsId] = s;
                    return t.concat(o);
                }, [])
                .map((t, e) =>
                    i(
                        i({}, t),
                        {},
                        {
                            mediaIdx: e,
                            originUrl: d(t)
                        }
                    )
                );
            this.s({
                displayMediaList: this.k7(n, 0),
                curSwiperIdx: 0,
                curIdx: n,
                total: this.mediaList.length,
                firstImg: s(null === (t = this.mediaList) || void 0 === t ? void 0 : t[0])
            });
            this.inited = true;
        },
        k7(t, e) {
            var a = this.mediaList || [];
            var s = Math.min(3, a.length);
            return Array.from(
                {
                    length: Math.min(3, a.length)
                },
                (d, r) => {
                    var n;
                    var o;
                    o = 0 === e && r === s - 1 ? t - 1 : e === s - 1 && 0 === r ? t + 1 : t - e + r;
                    o = (a.length + (o % a.length)) % a.length;
                    var h = a[o];
                    var l = this.postMap[h.commentsId];
                    return i(
                        i({}, h),
                        {},
                        {
                            postInfo: l,
                            activityInfo: (null === (n = this.activityInfo) || void 0 === n ? void 0 : n.activityNo) ? this.activityInfo : null == l ? void 0 : l.groupInfo
                        }
                    );
                }
            );
        },
        k8() {
            var { postList: t } = this;
            this.mediaList = (t || [])
                .reduce((t, e) => {
                    var a;
                    var s = ((null === (a = e.commentsInfo) || void 0 === a ? void 0 : a.elementsInfo) || []).map((t) =>
                        i(
                            i({}, t),
                            {},
                            {
                                commentsId: e.commentsId
                            }
                        )
                    );
                    this.postMap[e.commentsId] = e;
                    return t.concat(s);
                }, [])
                .map((t, e) =>
                    i(
                        i({}, t),
                        {},
                        {
                            mediaIdx: e,
                            originUrl: d(t)
                        }
                    )
                );
            this.s({
                total: this.mediaList.length,
                displayMediaList: this.k7(this.curIdx, this.curSwiperIdx)
            });
        },
        k9(i) {
            var { current: e } = (0, t.g)(i);
            var { mediaIdx: a } = this.displayMediaList[e];
            var s = a >= this.mediaList.length - 3;
            this.s({
                curIdx: a,
                curSwiperIdx: e,
                displayMediaList: this.k7(a, e)
            });
            if (s) {
                this.t('loadMore');
            }
        },
        k_() {
            this.$click({
                page_el_sn: a.mediaPreviewOnlyMediaEntry
            });
            this.close();
            this.t('switchOnlyMedia');
        },
        kL(i) {
            var { mediaIdx: e } = (0, t.g)(i);
            this.s({
                playingVideoIdx: e
            });
        },
        la(i) {
            var { mediaIdx: e } = (0, t.g)(i);
            this.$error({
                msg: 'post video error',
                data: {
                    mediaIdx: e,
                    mediaItem: this.mediaList[e]
                }
            });
        },
        handleFollow(i) {
            var { activityNo: e } = (0, t.g)(i);
            this.$click({
                page_el_sn: a.mediaPreviewActivityCard
            });
            this.t('follow', {
                activityNo: e
            });
        },
        handleShare(i) {
            var { commentsId: e } = (0, t.g)(i, 'postInfo') || {};
            this.$click({
                page_el_sn: a.shareBtn
            });
            if (e) {
                this.t('share', {
                    commentsId: e
                });
            }
        }
    }
});
</script>
<style>
.e6 {
    background-color: #000;
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
}
.e6 .e7,
.e6 .e7 .e8 {
    height: 100%;
    width: 100%;
}
.e6 .e7 .e8 {
    padding-bottom: 100rpx;
}
.e6 .e7 .e8 .e9 {
    height: 100%;
    position: relative;
    width: 100%;
}
.e6 .e7 .e8 .e9 .e_ {
    display: block;
    left: 0;
    position: absolute;
    top: 0;
}
.e6 .e7 .e8 .e-,
.e6 .e7 .e8 .e9 .e_ {
    height: 100%;
    width: 100%;
}
.e6 .e7 .fa {
    background-image: linear-gradient(180deg, rgba(0, 0, 0, 0.4), transparent);
    top: 0;
}
.e6 .e7 .fa,
.e6 .e7 .fb {
    height: 588rpx;
    left: 0;
    pointer-events: none;
    position: absolute;
    width: 100%;
}
.e6 .e7 .fb {
    background-image: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.5));
    bottom: 0;
}
.e6 .e7 .b- {
    bottom: 494rpx;
    position: fixed;
    right: 32rpx;
}
.e6 .e7 .b- .fc {
    align-items: center;
    color: #fff;
    display: flex;
    flex-direction: column;
    font-size: 26rpx;
    line-height: 36rpx;
}
.e6 .e7 .b- .fc .fd {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0efa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 43rpx;
    margin-bottom: 9rpx;
    width: 48rpx;
}
.e6 .e7 .fe {
    bottom: 100rpx;
    left: 0;
    padding: 0 24rpx;
    position: absolute;
    width: 100%;
}
.e6 .e7 .fe .ff {
    padding-bottom: 32rpx;
}
.e6 .e7 .fe .ff .dy {
    align-items: center;
    display: flex;
}
.e6 .e7 .fe .ff .dy .h {
    border-radius: 6rpx;
    height: 34rpx;
    width: 34rpx;
}
.e6 .e7 .fe .ff .dy .fg {
    flex-grow: 1;
    margin-left: 16rpx;
    overflow: hidden;
}
.e6 .e7 .fe .ff .dy .fg .j {
    color: #fff;
    font-size: 26rpx;
    line-height: 34rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.e6 .e7 .fe .ff .fh {
    margin-top: 24rpx;
    width: 100%;
}
.e6 .e7 .fe .fi {
    background-color: #fff;
    border-radius: 8rpx;
    display: flex;
    padding: 16rpx;
    width: 100%;
}
.e6 .e7 .fe .fi .fj {
    border-radius: 8rpx;
    height: 128rpx;
    width: 128rpx;
}
.e6 .e7 .fe .fi .fk {
    flex-grow: 1;
    height: 100%;
    margin-left: 16rpx;
    overflow: hidden;
    position: relative;
}
.e6 .e7 .fe .fi .fk .ek {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.e6 .e7 .fe .fi .fk .em {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 34rpx;
    margin-top: 4rpx;
}
.e6 .e7 .fe .fi .fk .em .fl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/57af.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin: 0 14rpx;
    width: 1px;
}
.e6 .e7 .fe .fi .fk .fm {
    color: #ff6722;
    font-size: 22rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 18rpx;
}
.e6 .e7 .fe .fi .fk .fm .ep {
    font-size: 32rpx;
    line-height: 30rpx;
}
.e6 .e7 .fe .fi .fk .fn {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    bottom: 0;
    color: #fff;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    position: absolute;
    right: 0;
    text-align: center;
    width: 144rpx;
}
.e6 .fo {
    align-items: center;
    display: flex;
    left: 0;
    padding: 0 32rpx;
    position: absolute;
    width: 100%;
}
.e6 .fo .fp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6de9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.e6 .fo .fq {
    color: #fff;
    flex-grow: 1;
    font-size: 30rpx;
    padding-right: 48rpx;
    pointer-events: none;
    text-align: center;
}
.e6 .fr {
    background-color: #fff;
    border-radius: 12rpx;
    padding: 4rpx 4rpx 0;
    position: absolute;
    right: 24rpx;
    top: 216rpx;
}
.e6 .fr .fs {
    height: 108rpx;
    position: relative;
    width: 108rpx;
}
.e6 .fr .fs .ft {
    border-radius: 8rpx;
    display: block;
    height: 100%;
    width: 100%;
}
.e6 .fr .fs .fu {
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 0 8rpx 0 8rpx;
    color: #fff;
    font-size: 20rpx;
    line-height: 1;
    max-width: 100%;
    overflow: hidden;
    padding: 6rpx;
    position: absolute;
    right: 0;
    text-overflow: ellipsis;
    top: 0;
    white-space: nowrap;
}
.e6 .fr .d4 {
    color: #58595b;
    font-size: 22rpx;
    line-height: 36rpx;
    text-align: center;
}
@import '@/activityAsy/a/p.css';
</style>
