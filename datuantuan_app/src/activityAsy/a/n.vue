<template>
    <view>
        <v class="dv">
            <v class="dw">
                <j externalClass="h" :src="item.userInfo.avatar"></j>
                <v class="dy">
                    <v class="dz">
                        <v class="j">{{ item.userInfo.nickName }}</v>
                        <v class="d1" v-if="item.commentTime">{{ item.commentTime }}</v>
                    </v>
                    <v class="d0" v-if="item.allGoodsName">购买商品：{{ item.allGoodsName }}</v>
                </v>
                <v :class="'d2 __stage-' + item.auditState" v-if="showState">{{ FILTER_STATUS_TEXT[item.auditState] }}</v>
            </v>
            <v class="d3">
                <v @tap.native="handleTap" class="d4" v-if="showExpendBtn">
                    <n showArrow :content="item.commentsInfo.doc" expendClass="d8"></n>
                </v>
                <v @tap.native="handleTap" :class="'d4 ' + (textCollapse ? 'd5' : '')" v-else>
                    {{ item.commentsInfo.doc }}
                    <v class="d6" v-if="textCollapse && showMoreTip">
                        查看全文
                        <v class="d7"></v>
                    </v>
                </v>
                <v
                    :class="'d9 ' + (item.newCommentsInfo.elementsInfo.length % 3 ? '' : 'd_')"
                    v-if="item.commentsInfo.elementsInfo && item.commentsInfo.elementsInfo.length && item.commentsInfo.elementsInfo.length === 1"
                >
                    <v
                        class="d-"
                        :style="'width:454rpx;margin-right:' + mediaGapRpx + 'rpx;max-height: 600rpx'"
                        v-for="(subItem, subIndex) in item.newCommentsInfo.elementsInfo"
                        :key="subIndex"
                    >
                        <block v-if="subItem.type === ELEMENTS_TYPE.AUDIO">
                            <k
                                @onPlayEnded="playEnded"
                                @onPlayVideo="playVideo"
                                :cover="subItem.coverUrl"
                                :playing="isFromVideoSwiper ? '' : videoPlaying"
                                :url="subItem.url"
                                v-if="canPreviewMedia && !(customPreview && canCustomPreview)"
                            ></k>
                            <block v-else>
                                <a
                                    lazyLoad
                                    @tap.native.stop.prevent="parseEventDynamicCode($event, customPreview && canCustomPreview ? 'k6' : '')"
                                    :data-media-idx="subIndex"
                                    externalStyle="width:454rpx"
                                    mode="widthFix"
                                    :src="subItem.coverUrl || DEFAULT_VIDEO_COVER"
                                    :webp="false"
                                ></a>
                                <v class="ea"></v>
                            </block>
                        </block>

                        <a
                            lazyLoad
                            @tap.native.stop.prevent="parseEventDynamicCode($event, customPreview && canCustomPreview ? 'k6' : 'handlePreviewImage')"
                            :data-elements-info="item.newCommentsInfo.elementsInfo"
                            :data-media-idx="subIndex"
                            :data-src="subItem.url"
                            externalStyle="width:454rpx"
                            mode="widthFix"
                            :src="subItem.url"
                            :webp="false"
                            v-else
                        ></a>
                    </v>
                </v>
                <v
                    :class="'d9 ' + (item.newCommentsInfo.elementsInfo.length % 3 ? '' : 'd_')"
                    v-if="item.commentsInfo.elementsInfo && item.commentsInfo.elementsInfo.length && item.commentsInfo.elementsInfo.length === 2"
                >
                    <v class="d-" style="width: 341rpx; height: 341rpx; margin-right: 8rpx" v-for="(subItem, subIndex) in item.newCommentsInfo.elementsInfo" :key="subIndex">
                        <block v-if="subItem.type === ELEMENTS_TYPE.AUDIO">
                            <k
                                @onPlayEnded="playEnded"
                                @onPlayVideo="playVideo"
                                :cover="subItem.coverUrl"
                                :playing="isFromVideoSwiper ? '' : videoPlaying"
                                :url="subItem.url"
                                v-if="canPreviewMedia && !(customPreview && canCustomPreview)"
                            ></k>
                            <block v-else>
                                <a
                                    lazyLoad
                                    @tap.native.stop.prevent="parseEventDynamicCode($event, customPreview && canCustomPreview ? 'k6' : '')"
                                    :data-media-idx="subIndex"
                                    externalStyle="width:341rpx;height:341rpx;"
                                    mode="aspectFill"
                                    :src="subItem.coverUrl || DEFAULT_VIDEO_COVER"
                                    :webp="false"
                                ></a>
                                <v class="ea"></v>
                            </block>
                        </block>

                        <a
                            lazyLoad
                            @tap.native.stop.prevent="parseEventDynamicCode($event, customPreview && canCustomPreview ? 'k6' : 'handlePreviewImage')"
                            :data-elements-info="item.newCommentsInfo.elementsInfo"
                            :data-media-idx="subIndex"
                            :data-src="subItem.url"
                            externalStyle="width:341rpx;height:341rpx;"
                            mode="aspectFill"
                            :src="subItem.url"
                            :webp="false"
                            v-else
                        ></a>
                    </v>
                </v>
                <v
                    :class="'d9 ' + (item.newCommentsInfo.elementsInfo.length % 3 ? '' : 'd_')"
                    v-if="item.commentsInfo.elementsInfo && item.commentsInfo.elementsInfo.length && item.commentsInfo.elementsInfo.length >= 3"
                >
                    <v class="d-" style="width: 456rpx; height: 456rpx; margin-right: 8rpx">
                        <block v-if="item.newCommentsInfo.elementsInfo[0].type === ELEMENTS_TYPE.AUDIO">
                            <k
                                @onPlayEnded="playEnded"
                                @onPlayVideo="playVideo"
                                :cover="item.newCommentsInfo.elementsInfo[0].coverUrl"
                                :playing="isFromVideoSwiper ? '' : videoPlaying"
                                :url="item.newCommentsInfo.elementsInfo[0].url"
                                v-if="canPreviewMedia && !(customPreview && canCustomPreview)"
                            ></k>
                            <block v-else>
                                <a
                                    lazyLoad
                                    @tap.native.stop.prevent="parseEventDynamicCode($event, customPreview && canCustomPreview ? 'k6' : '')"
                                    :data-media-idx="0"
                                    externalStyle="width:456rpx;height:456rpx;"
                                    mode="aspectFill"
                                    :src="item.newCommentsInfo.elementsInfo[0].coverUrl || DEFAULT_VIDEO_COVER"
                                    :webp="false"
                                ></a>
                                <v class="ea"></v>
                            </block>
                        </block>
                        <a
                            lazyLoad
                            @tap.native.stop.prevent="parseEventDynamicCode($event, customPreview && canCustomPreview ? 'k6' : 'handlePreviewImage')"
                            :data-elements-info="item.newCommentsInfo.elementsInfo"
                            :data-media-idx="0"
                            :data-src="item.newCommentsInfo.elementsInfo[0].url"
                            externalStyle="width:456rpx;height:456rpx;"
                            mode="aspectFill"
                            :src="item.newCommentsInfo.elementsInfo[0].url"
                            :webp="false"
                            v-else
                        ></a>
                    </v>
                    <v class="eb" style="width: 224rpx; height: 456rpx">
                        <block v-if="item.newCommentsInfo.elementsInfo[1].type === ELEMENTS_TYPE.AUDIO">
                            <k
                                @onPlayEnded="playEnded"
                                @onPlayVideo="playVideo"
                                :cover="item.newCommentsInfo.elementsInfo[1].coverUrl"
                                :playing="isFromVideoSwiper ? '' : videoPlaying"
                                :url="item.newCommentsInfo.elementsInfo[1].url"
                                v-if="canPreviewMedia && !(customPreview && canCustomPreview)"
                            ></k>
                            <block v-else>
                                <a
                                    lazyLoad
                                    @tap.native.stop.prevent="parseEventDynamicCode($event, customPreview && canCustomPreview ? 'k6' : '')"
                                    :data-media-idx="1"
                                    externalStyle="width:224rpx;height:224rpx;margin-bottom: 8rpx"
                                    mode="aspectFill"
                                    :src="item.newCommentsInfo.elementsInfo[1].coverUrl || DEFAULT_VIDEO_COVER"
                                    :webp="false"
                                ></a>
                                <v class="ea"></v>
                            </block>
                        </block>
                        <a
                            lazyLoad
                            @tap.native.stop.prevent="parseEventDynamicCode($event, customPreview && canCustomPreview ? 'k6' : 'handlePreviewImage')"
                            :data-elements-info="item.newCommentsInfo.elementsInfo"
                            :data-media-idx="1"
                            :data-src="item.newCommentsInfo.elementsInfo[1].url"
                            externalStyle="width:224rpx;height:224rpx;;margin-bottom: 8rpx"
                            mode="aspectFill"
                            :src="item.newCommentsInfo.elementsInfo[1].url"
                            :webp="false"
                            v-if="item.newCommentsInfo.elementsInfo[1].type !== ELEMENTS_TYPE.AUDIO"
                        ></a>
                        <block v-if="item.newCommentsInfo.elementsInfo[2].type === ELEMENTS_TYPE.AUDIO">
                            <k
                                @onPlayEnded="playEnded"
                                @onPlayVideo="playVideo"
                                :cover="item.newCommentsInfo.elementsInfo[2].coverUrl"
                                :playing="isFromVideoSwiper ? '' : videoPlaying"
                                :url="item.newCommentsInfo.elementsInfo[2].url"
                                v-if="canPreviewMedia && !(customPreview && canCustomPreview)"
                            ></k>
                            <block v-else>
                                <a
                                    lazyLoad
                                    @tap.native.stop.prevent="parseEventDynamicCode($event, customPreview && canCustomPreview ? 'k6' : '')"
                                    :data-media-idx="2"
                                    externalStyle="width:224rpx;height:224rpx;"
                                    mode="aspectFill"
                                    :src="item.newCommentsInfo.elementsInfo[2].coverUrl || DEFAULT_VIDEO_COVER"
                                    :webp="false"
                                ></a>
                                <v class="ea"></v>
                            </block>
                        </block>
                        <a
                            lazyLoad
                            @tap.native.stop.prevent="parseEventDynamicCode($event, customPreview && canCustomPreview ? 'k6' : 'handlePreviewImage')"
                            :data-elements-info="item.newCommentsInfo.elementsInfo"
                            :data-media-idx="2"
                            :data-src="item.newCommentsInfo.elementsInfo[2].url"
                            externalStyle="width:224rpx;height:224rpx;"
                            mode="aspectFill"
                            :src="item.newCommentsInfo.elementsInfo[2].url"
                            :webp="false"
                            v-if="item.newCommentsInfo.elementsInfo[2].type !== ELEMENTS_TYPE.AUDIO"
                        ></a>
                        <v class="ec" v-if="item.commentsInfo.elementsInfo.length > 3">{{ item.commentsInfo.elementsInfo.length }}图</v>
                    </v>
                </v>
            </v>
            <l
                :replyInfo="item.replyInfo"
                :useBubbleTheme="!(showActivityEntry && item.groupInfo && item.groupInfo.activityNo && item.groupInfo.activityTitle) && replyUseBubbleTheme"
                v-if="showReplyInfo && item.replyInfo && item.replyInfo.replyContent"
            ></l>
            <e
                useNew
                @onImpr="onImpr($event, { trackingSn: activityCardSn })"
                :data-tracking-sn="activityCardSn"
                v-if="showActivityEntry && item.groupInfo && item.groupInfo.activityNo && item.groupInfo.activityTitle"
            >
                <v @tap.native.stop.prevent="forwardActivity" :class="'ed ' + (showFollow ? '' : 'ee')">
                    <a mode="aspectFill" :src="item.groupInfo.hdImgUrl" vClass="eg"></a>
                    <v class="ef">
                        <v class="eh">
                            <v class="ek">{{ item.groupInfo.activityTitle }}</v>
                        </v>
                        <v>
                            <v class="er" v-if="showFollow && item.ownerInfo">
                                来自关注团长：
                                <a :src="item.ownerInfo.avatar" vClass="es"></a>
                                <v class="et">{{ item.ownerInfo.nickName }}</v>
                            </v>
                            <v class="eu">
                                <v class="el">
                                    <v class="em">
                                        <v class="en">
                                            <text class="eo">¥</text>
                                            <text class="ep">{{ item.groupInfo.goodsPriceYuanRange }}</text>
                                        </v>
                                        <v class="eq" v-if="item.groupInfo.participateCount">{{ item.groupInfo.participateCount }}人跟团</v>
                                    </v>
                                </v>
                                <v :class="'ei ' + (item.groupInfo.activityStatus === ActivityStatus.STOPPED ? 'ej' : '')">
                                    <text v-if="item.groupInfo.activityStatus === ActivityStatus.PREVIEW">未发布</text>
                                    <text v-else-if="item.groupInfo.activityStatus === ActivityStatus.STOPPED">已结束</text>
                                    <text v-else-if="item.groupInfo.activityStatus === ActivityStatus.NOT_STARTED">未开始</text>
                                    <text v-else>跟买</text>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </e>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import k from './z';
import __wtu_imp_e from '../../e/b1/b';
import l from './r';
import m from '../../e/b4/c/a';
import n from '../../e/ee/a';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
var t = require('../$/a0');
require('../../n/bh/a');
var i = require('../$/h9');
var a = require('../$/ia');
var { store: r = {} } = getApp();
var {
    main: { systemInfo: s }
} = r.getState && r.getState();
(0, e.p)({
    p: {
        item: [3, {}],
        mediaWidthRpx: [1, 223],
        mediaGapRpx: [1, 12],
        canPreviewMedia: [2, true],
        showState: [2, false],
        showActivityEntry: [2, false],
        showExpendBtn: [2, false],
        showMoreTip: [2, false],
        textCollapse: [2, true],
        activityCardSn: [1, 0],
        showReplyInfo: [2, false],
        replyUseBubbleTheme: [2, true],
        customPreview: [2, false],
        isFromVideoSwiper: [2, false],
        showCheckbox: [2, false],
        isSelected: [2, false],
        showFollow: [2, true]
    },
    d: {
        ELEMENTS_TYPE: i.E,
        FILTER_STATUS_TEXT: a.F,
        DEFAULT_VIDEO_COVER: e.X,
        ActivityStatus: e.M,
        videoPlaying: false,
        canCustomPreview: false
    },
    lifetimes: {
        attached() {
            this.s({
                canCustomPreview: ['ios', 'android', 'devtools'].indexOf(s.platform) > -1 && !s.environment
            });
        }
    },
    m: {
        playVideo() {
            if (this.canPreviewMedia) {
                this.s({
                    videoPlaying: true
                });
            }
        },
        playEnded() {
            this.s({
                videoPlaying: false
            });
        },
        handlePreviewImage(t) {
            if (this.canPreviewMedia) {
                var { src: a, elementsInfo: r } = (0, e.g)(t);
                var s = (r || []).filter((e) => e.type !== i.E.AUDIO).map((e) => e.url);
                this.previewImage({
                    current: a,
                    urls: s
                });
            }
        },
        previewImage(i) {
            var { current: a, urls: r } = i;
            var { currentUrl: s, urlList: n } = (0, t.g)({
                current: a,
                urls: r
            });
            e.w.previewImage({
                current: s,
                urls: n
            });
        },
        k6(t) {
            var { mediaIdx: i } = (0, e.g)(t);
            if (this.canPreviewMedia) {
                this.t('preview', {
                    mediaIdx: i
                });
            } else {
                this.handleTap();
            }
        },
        delete() {
            this.t('delete');
        },
        forwardActivity() {
            var { item: e, activityCardSn: t } = this;
            if (t) {
                this.$click({
                    page_el_sn: t
                });
            }
            this.t('forwardActivity', {
                groupInfo: e.groupInfo
            });
        },
        onImpr(t) {
            var { trackingSn: i } = (0, e.g)(t);
            if (i) {
                this.$impr({
                    page_el_sn: i
                });
            }
        },
        handleTap() {
            this.t('onTap', {
                item: this.item
            });
        },
        handleSelect() {
            this.t('onSelect');
        }
    }
});
</script>
<style>
.dv {
    background: #fff;
    margin-top: 16rpx;
    padding: 32rpx;
    position: relative;
}
.dv,
.dw {
    overflow: hidden;
    width: 100%;
}
.dw {
    align-items: center;
    display: flex;
}
.dw .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 64rpx;
    margin-right: 16rpx;
    overflow: hidden;
    position: relative;
    width: 64rpx;
}
.dw .h > image {
    display: block;
    height: 100%;
    width: 100%;
}
.dw .dy {
    flex-direction: column;
    flex-grow: 1;
    height: 64rpx;
    overflow: hidden;
}
.dw .dy,
.dw .dy .dz {
    display: flex;
    justify-content: space-between;
}
.dw .dy .dz {
    height: 30rpx;
    width: 100%;
}
.dw .dy .dz .j {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    width: 360rpx;
}
.dw .dy .d0,
.dw .dy .dz .j {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dw .dy .d0 {
    color: #9c9c9c;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 24rpx;
    text-align: left;
}
.dw .dy .d1 {
    color: #9c9c9c;
    font-size: 22rpx;
    line-height: 1;
}
.dw .d2 {
    background-color: rgba(21, 21, 22, 0.08);
    border-radius: 200rpx;
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    margin-left: 114rpx;
    text-align: center;
    width: 144rpx;
}
.dw .d2.__state-0 {
    background-color: rgba(233, 165, 0, 0.08);
    color: #e9a500;
}
.dw .d2.__state-1 {
    background-color: rgba(7, 193, 96, 0.08);
    color: var(--theme-color-green, #07c160);
}
.dw .d2.__state-2 {
    background-color: rgba(21, 21, 22, 0.08);
    color: #9c9c9c;
}
.d3 {
    margin-top: 18rpx;
    width: 100%;
}
.d3 .d4 {
    color: #151516;
    font-size: 30rpx;
    line-height: 40rpx;
    position: relative;
    width: 100%;
}
.d3 .d4.d5 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.d3 .d4 .d6 {
    align-items: center;
    background-color: #fff;
    bottom: 0;
    color: #9c9c9c;
    display: flex;
    justify-content: flex-end;
    position: absolute;
    right: 0;
    width: 166rpx;
}
.d3 .d4 .d6:after {
    background: linear-gradient(90deg, hsla(0, 0%, 100%, 0), #fff);
    content: '';
    height: 100%;
    left: -64rpx;
    position: absolute;
    top: 0;
    width: 64rpx;
}
.d3 .d4 .d6 .d7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    margin: -2rpx 4rpx -2rpx 0;
    width: 22rpx;
}
.d3 .d4 .d8 {
    background-image: linear-gradient(90deg, hsla(0, 0%, 100%, 0), #fff 32rpx, #fff);
    bottom: 0;
    padding-left: 32rpx;
    position: absolute;
    right: 0;
}
.d3 .d9 {
    display: flex;
    flex-wrap: wrap;
    margin-top: 4rpx;
    width: 100%;
}
.d3 .d9.d_ .d- {
    margin-right: 0 !important;
}
.d3 .d9 .d- {
    border-radius: 8rpx;
    margin-right: 8rpx;
    margin-top: 12rpx;
    overflow: hidden;
    position: relative;
}
.d3 .d9 .d-:nth-child(2n) {
    margin-right: 0 !important;
}
.d3 .d9 .d- image {
    display: block;
}
.d3 .d9 .d- .ea {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/04dd.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 72rpx;
    left: 50%;
    pointer-events: none;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 72rpx;
}
.d3 .d9 .eb {
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    margin-bottom: 8rpx;
    margin-left: 8rpx;
    margin-top: 12rpx;
    overflow: hidden;
    position: relative;
}
.d3 .d9 .eb:nth-child(2n) {
    margin-bottom: 0 !important;
}
.d3 .d9 .eb image {
    border-radius: 8rpx;
    display: block;
}
.d3 .d9 .eb .ea {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/04dd.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 72rpx;
    left: 50%;
    pointer-events: none;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 72rpx;
}
.d3 .d9 .eb .ec {
    background: #000;
    border-radius: 8rpx 0 8rpx 0;
    bottom: 0;
    color: #fff;
    font-family: PingFangSC-Regular;
    font-size: 22rpx;
    font-weight: 400;
    line-height: 22rpx;
    opacity: 0.6;
    padding: 4rpx 6rpx;
    position: absolute;
    right: 0;
}
.ed {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    margin-top: 16rpx;
    overflow: hidden;
    width: 100%;
}
.ed.ee .ef {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 12rpx 0 10rpx;
}
.ed.ee .eg {
    height: 144rpx;
    width: 144rpx;
}
.ed.ee .eh {
    line-height: 42rpx;
}
.ed.ee .ei.ej {
    background-color: rgba(7, 193, 96, 0.3);
}
.ed .ef {
    line-height: 1;
    padding: 20rpx 0 12rpx;
    width: 100%;
}
.ed .eg {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx 0 0 8rpx;
    display: block;
    flex-shrink: 0;
    height: 184rpx;
    margin-right: 16rpx;
    width: 184rpx;
}
.ed .eh {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 16rpx;
    width: 100%;
}
.ed .eh .ek {
    color: #151516;
    flex-grow: 1;
    font-size: 30rpx;
    margin-right: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 404rpx;
}
.ed .el .em {
    align-items: center;
    display: flex;
    line-height: 1;
    padding: 12rpx 0;
}
.ed .el .em .en .eo {
    color: #ff6722;
    font-size: 28rpx;
    font-weight: 700;
}
.ed .el .em .en .ep {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 36rpx;
    font-weight: 700;
}
.ed .el .em .eq {
    border: 2rpx solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 24rpx;
    margin-left: 8rpx;
    padding: 4rpx 8rpx;
}
.ed .er {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-grow: 1;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 24rpx;
    margin-bottom: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ed .er .es {
    border-radius: 8rpx;
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.ed .er .et {
    flex-grow: 1;
    flex: 0 0 auto;
    overflow: hidden;
    padding-right: 14rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 286rpx;
}
.ed .eu {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.ed .ei {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    flex-shrink: 0;
    font-size: 26rpx;
    line-height: 1;
    margin-right: 18rpx;
    padding: 12rpx 16rpx;
}
</style>
