<template>
    <view>
        <v @tap.native="handleTap" class="dv">
            <v class="dw">
                <v @tap.native.stop.prevent="handleSelect" class="dx" v-if="showCheckbox">
                    <m :select="isSelected"></m>
                </v>
                <j externalClass="h" :src="item.userInfo.avatar"></j>
                <v class="dy">
                    <v class="dz">
                        <v class="j">{{ item.userInfo.nickName }}</v>
                        <a @tap.native.stop.prevent="goChat" src="wx/2bb9" vClass="e5" v-if="!!showChatEntry"></a>
                    </v>
                    <v class="d1" v-if="item.commentTime">{{ item.commentTime }}</v>
                </v>
                <v :class="'d2 __stage-' + item.auditState" v-if="showState">{{ FILTER_STATUS_TEXT[item.auditState] }}</v>
            </v>
            <v class="d3">
                <v class="d4" v-if="showExpendBtn">
                    <n showArrow :content="item.commentsInfo.doc" expendClass="d8"></n>
                </v>
                <v :class="'d4 ' + (textCollapse ? 'd5' : '')" v-else>
                    {{ item.commentsInfo.doc }}
                    <v class="d6" v-if="textCollapse && showMoreTip">
                        查看全文
                        <v class="d7"></v>
                    </v>
                </v>
                <v :class="'d9 ' + (item.commentsInfo.elementsInfo.length % 3 ? '' : 'd_')" v-if="item.commentsInfo.elementsInfo && item.commentsInfo.elementsInfo.length">
                    <v
                        class="d-"
                        :style="'width:' + mediaWidthRpx + 'rpx;height:' + mediaWidthRpx + 'rpx;margin-right:' + mediaGapRpx + 'rpx;'"
                        v-for="(subItem, subIndex) in item.commentsInfo.elementsInfo"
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
                                    :externalStyle="'width:' + mediaWidthRpx + 'rpx;height:' + mediaWidthRpx + 'rpx;'"
                                    mode="aspectFill"
                                    resizeWidth="372"
                                    :src="subItem.coverUrl || DEFAULT_VIDEO_COVER"
                                    :webp="false"
                                ></a>
                                <v class="ea"></v>
                            </block>
                        </block>

                        <a
                            lazyLoad
                            @tap.native.stop.prevent="parseEventDynamicCode($event, customPreview && canCustomPreview ? 'k6' : 'handlePreviewImage')"
                            :data-elements-info="item.commentsInfo.elementsInfo"
                            :data-media-idx="subIndex"
                            :data-src="subItem.url"
                            :externalStyle="'width:' + mediaWidthRpx + 'rpx;height:' + mediaWidthRpx + 'rpx;'"
                            mode="aspectFill"
                            resizeWidth="372"
                            :src="subItem.url"
                            :webp="false"
                            v-else
                        ></a>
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
                <v @tap.native.stop.prevent="forwardActivity" class="ed">
                    <a mode="aspectFill" :src="item.groupInfo.hdImgUrl" vClass="eg"></a>
                    <v class="eh">
                        <v class="ek">{{ item.groupInfo.activityTitle }}</v>
                        <v class="em">
                            <text class="eo">¥</text>
                            <text class="ep">{{ item.groupInfo.goodsPriceYuanRange }}</text>
                            <text class="eq" v-if="item.groupInfo.participateCount">已团{{ item.groupInfo.participateCount }}</text>
                        </v>
                    </v>
                    <v class="ei">
                        <text class="e2" v-if="item.groupInfo.activityStatus === ActivityStatus.PREVIEW">未发布</text>
                        <text class="e3" v-else-if="item.groupInfo.activityStatus === ActivityStatus.STOPPED">已结束</text>
                        <text class="e4" v-else-if="item.groupInfo.activityStatus === ActivityStatus.NOT_STARTED">未开始</text>
                        <text v-else>正在跟团中</text>
                    </v>
                    <v class="ev"></v>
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
import a from '../../e/bv/e';
var e = require('../../c');
var t = require('../$/a0');
require('../../n/bh/a');
var i = require('../$/h9');
var r = require('../$/ia');
var { store: a = {} } = getApp();
var {
    main: { systemInfo: s }
} = a.getState && a.getState();
(0, e.p)({
    p: {
        item: [3, {}],
        mediaWidthRpx: [1, 223],
        mediaGapRpx: [1, 8],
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
        showChatEntry: [2, false]
    },
    d: {
        ELEMENTS_TYPE: i.E,
        FILTER_STATUS_TEXT: r.F,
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
                var { src: r, elementsInfo: a } = (0, e.g)(t);
                var s = (a || []).filter((e) => e.type !== i.E.AUDIO).map((e) => e.url);
                this.previewImage({
                    current: r,
                    urls: s
                });
            }
        },
        previewImage(i) {
            var { current: r, urls: a } = i;
            var { currentUrl: s, urlList: n } = (0, t.g)({
                current: r,
                urls: a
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
        },
        goChat() {
            var { item: t } = this;
            var i = (0, e.k)(t, 'userInfo.userNo');
            e.J.trigger(181, {
                orderItem: t
            });
            (0, e.Y)({
                toUserNo: i,
                convId: ''
            });
        }
    }
});
</script>
<style>
.dv {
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
.dw .dx {
    padding: 12rpx 24rpx 12rpx 0;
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
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    height: 64rpx;
    justify-content: space-between;
    overflow: hidden;
}
.dw .dy .dz {
    align-items: flex-end;
    display: flex;
    width: 100%;
}
.dw .dy .dz .j {
    color: #151516;
    font-size: 30rpx;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    transform: translateY(-5rpx);
    white-space: nowrap;
}
.dw .dy .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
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
    margin-top: 16rpx;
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
.d3 .d9.d_ {
    justify-content: space-between;
}
.d3 .d9.d_ .d- {
    margin-right: 0 !important;
}
.d3 .d9 .d- {
    border-radius: 8rpx;
    margin-top: 12rpx;
    overflow: hidden;
    position: relative;
}
.d3 .d9 .d-:nth-child(3n) {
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
.ed {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    margin-top: 16rpx;
    overflow: hidden;
    padding: 12rpx;
    width: 100%;
}
.ed .eg {
    border-radius: 4rpx;
    display: block;
    flex-shrink: 0;
    height: 100rpx;
    margin-right: 12rpx;
    width: 100rpx;
}
.ed .eh {
    flex-grow: 1;
    margin-right: 24rpx;
    overflow: hidden;
}
.ed .eh .ek {
    color: #58595b;
    font-size: 30rpx;
    line-height: 50rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ed .eh .em {
    line-height: 1;
    padding: 12rpx 0;
}
.ed .eh .em .eo {
    color: #ff6722;
    font-size: 24rpx;
    font-weight: 700;
}
.ed .eh .em .ep {
    color: #ff6722;
    font-size: 30rpx;
    font-weight: 700;
}
.ed .eh .em .eq {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-left: 6rpx;
}
.ed .ei {
    color: var(--theme-color-green, #07c160);
    flex-shrink: 0;
    font-size: 30rpx;
}
.ed .ei .e2 {
    color: #ff6722;
}
.ed .ei .e3 {
    color: #9c9c9c;
}
.ed .ei .e4 {
    color: #ff6722;
}
.ed .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.e5,
.ed .ev {
    flex-shrink: 0;
}
.e5 {
    height: 44rpx;
    margin-left: 10rpx;
    width: 44rpx;
}
</style>
