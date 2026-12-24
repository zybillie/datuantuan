<template>
    <view>
        <v class="br0" v-if="goodsInfo.goodsDesc || goodsInfo.videoList.length || goodsInfo.picUrlList.length || goodsinfo.goodsPropertyList.length">
            <v class="azl">
                <v class="r7">商品详情</v>
                <v @tap.native="showCertificationDialog" class="als" v-if="goodsInfo.imageMark && goodsInfo.imageMark.markId === STAR_GOODS_MARK_ID">
                    快团团认证商品
                    <a src="wx/25cf" vClass="azm"></a>
                </v>
            </v>
            <v class="br1" v-if="goodsInfo.goodsDesc">
                <v @longpress.native="mq" class="azn">
                    <text space="nbsp">{{ goodsInfo.goodsDesc }}</text>
                </v>
            </v>
            <v class="br1" v-if="goodsInfo.videoList && goodsInfo.videoList.length">
                <v @longpress.native="eL($event, { url: item.videoUrl })" :data-url="item.videoUrl" v-for="(item, index) in goodsInfo.videoList" :key="index">
                    <e
                        @onImpr="ms($event, { idx: index })"
                        @onLeave="mu($event, { idx: index })"
                        :data-idx="index"
                        intersectionRatio="1"
                        :longObserver="isActivityC"
                        :rootBottom="videoObserverBottom"
                        :rootTop="videoObserverTop"
                    >
                        <k
                            :aigcVideo="item.aigcVideo"
                            @onPlayEnded="mv($event, { idx: index })"
                            @onPlayVideo="playVideo($event, { idx: index })"
                            @onTimeUpdate="mw($event, { idx: index })"
                            :cover="item.cover"
                            :data-idx="index"
                            externalClass="azo"
                            :pause="videoPauseMap[index]"
                            :url="item.videoUrl"
                        ></k>
                    </e>
                </v>
            </v>
            <v class="br1 br2" v-if="goodsInfo.picUrlList.length">
                <e useNew @onImpr="mx($event, { index })" :data-index="index" v-for="(item, index) in goodsInfo.picUrlList" :key="index">
                    <a @tap.native="my($event, { index })" :data-index="index" mode="widthFix" :resizeMaxWidth="1053" :src="item" vClass="azq" :watermark="watermark"></a>
                </e>
            </v>
        </v>
        <d5 :goodsPropertyList="goodsInfo.goodsPropertyList" :watermark="watermark" v-if="goodsInfo.goodsPropertyList.length"></d5>
    </view>
</template>

<script>
import k from '../../activityAsy/a/z';
import __wtu_imp_e from '../../e/b1/b';
import d5 from './mr';
import __wtu_imp_a from '../../e/bv/e';
var i = require('../../@babel/runtime/a');
var t = require('../../c');
require('../../n/bh/a');
var e = require('./a0.js');
var a = require('./e5.js');
var { screenHeight: r } = (0, t.b4)();
var o = Math.ceil((0, t.I)(470));
(0, t.p)({
    p: {
        goodsInfo: [3, {}],
        collectionActivityNo: [0, ''],
        isActivityC: [2, false],
        watermark: [3, {}],
        groupVideoDownloadMod: [2, false],
        participateCount: [1, 0]
    },
    d: {
        videoPauseMap: {},
        videoObserverTop: -Math.ceil(0.3 * r),
        videoObserverBottom: o,
        STAR_GOODS_MARK_ID: a.S
    },
    _videoPlayTimeMap: {},
    lifetimes: {
        attached() {
            this._videoPlayTimeMap = {};
        }
    },
    m: {
        showCertificationDialog() {
            this.t('onShowCertificationDialog');
        },
        mq() {
            var { goodsInfo: i } = this;
            (0, t.P)({
                data: i.goodsDesc
            });
        },
        mr(i) {
            var { goodsInfo: t, collectionActivityNo: e } = this;
            return {
                video_url: (t.videoList[i] || {}).videoUrl || '',
                activity_no: e,
                goods_id: t.goodsId
            };
        },
        ms(i) {
            var { idx: e } = (0, t.g)(i);
            var { isActivityC: a } = this;
            if (a) {
                this.$impr({
                    page_el_sn: 7448064,
                    extParams: this.mr(e)
                });
            }
        },
        playVideo(i) {
            var { idx: e } = (0, t.g)(i);
            var { isActivityC: a } = this;
            this.s({
                currentPlayVideoIndex: e
            });
            if (a) {
                this.$click({
                    page_el_sn: 7448064,
                    extParams: this.mr(e)
                });
            }
        },
        mt(i) {
            var { collectionActivityNo: t, isActivityC: e, goodsInfo: a } = this;
            if (e && !(i < 0)) {
                var { videoList: r, goodsId: o } = a || {};
                var s = (r || [])[i] || {};
                if (this._videoPlayTimeMap[i]) {
                    var { playedtime: d = 0, duration: v = 0 } = this._videoPlayTimeMap[i] || {};
                    this.$click({
                        page_el_sn: 7448065,
                        extParams: {
                            video_url: (null == s ? void 0 : s.videoUrl) || '',
                            real_watch_time: Math.min(d, v),
                            activity_no: t,
                            goods_id: o || ''
                        }
                    });
                }
            }
        },
        mu(e) {
            var { idx: a } = (0, t.g)(e);
            this.s(i({}, 'videoPauseMap[' + a + ']', true));
            this.mt(a);
        },
        mv(i) {
            var { idx: e } = (0, t.g)(i);
            this.mt(e);
        },
        mw(e) {
            var { playedtime: a, idx: r, duration: o } = (0, t.g)(e);
            this._videoPlayTimeMap[r] = {
                playedtime: a,
                idx: r,
                duration: o
            };
            this.s(i({}, 'videoPauseMap[' + r + ']', false));
        },
        mx(i) {
            var { index: e } = (0, t.g)(i);
            var { isActivityC: a } = this;
            a ||
                this.$impr({
                    page_el_sn: 9317941,
                    extParams: {
                        picture_idx: e,
                        picture_type: 1
                    }
                });
        },
        my(i) {
            var e = (0, t.g)(i, 'index');
            var { goodsInfo: a, isActivityC: r } = this;
            if (!r) {
                this.$click({
                    page_el_sn: 9317941,
                    extParams: {
                        picture_idx: e,
                        picture_type: 1
                    }
                });
            }
            this.previewImage({
                current: a.picUrlList[e],
                urls: a.picUrlList
            });
        },
        previewImage(i) {
            var { current: t, urls: a } = i;
            var { watermark: r } = this;
            var { currentUrl: o, urlList: s } = (0, e.g)({
                current: t,
                urls: a,
                watermark: r
            });
            uni.previewImage({
                current: o,
                urls: s
            });
        },
        eL(i) {
            var { url: e } = (0, t.g)(i);
            this.t('downloadVideo', {
                url: e
            });
        }
    }
});
</script>
<style>
.br0 {
    background: #fff;
    margin-top: 16rpx;
    padding: 32rpx;
    width: 100%;
}
.azl {
    color: #151516;
    justify-content: space-between;
    line-height: 1;
}
.azl,
.azl .als {
    align-items: center;
    display: flex;
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
}
.azl .als {
    color: #9c9c9c;
    line-height: calc(28rpx * var(--ktt-font-scale, 1));
}
.azl .als .azm {
    height: 28rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.br1 {
    margin-top: 16rpx;
}
.br1 .azn {
    color: #58595b;
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    line-height: calc(38rpx * var(--ktt-font-scale, 1));
}
.br1 .azn text {
    word-break: break-all;
}
.br1 .azo {
    height: 470rpx;
    width: 100%;
}
.br2 {
    margin-bottom: -16rpx;
}
.br2 .azq {
    margin-bottom: 16rpx;
    width: 100%;
}
</style>
