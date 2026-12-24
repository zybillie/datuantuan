<template>
    <view>
        <r style="display: contents">
            <el usePlace title="直播工具"></el>
            <v class="b2a">
                <v class="b2p">
                    快团团电脑端支持专业设备直播，画面更高清
                    <v @tap.native="copyObsPushLink" class="b2q">复制网址</v>
                </v>
                <v class="b2b">
                    <v class="b2c">
                        <j externalClass="h" :src="userInfoVo.avatar"></j>
                        <v class="b2d">
                            <v class="j2">{{ userInfoVo.nickName }}</v>
                            <v class="ka">直播场数: {{ liveShowCnt }}</v>
                        </v>
                    </v>
                </v>
                <v class="b2e">
                    <v class="kx">
                        直播记录
                        <v class="b2f">可查看近20天的直播回放</v>
                    </v>
                    <s @loadMore="loadLiveList" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="200" v-if="liveList.length">
                        <v @tap.native="handleLiveItem($event, { index })" class="l7" :data-index="index" v-for="(item, index) in liveList" :key="index">
                            <v class="e9">
                                <j>
                                    <g class="fj" externalClass="fj" mode="aspectFill" resizeWidth="270" :src="item.cover"></g>
                                </j>
                                <v class="b2g" v-if="item.status === LIVE_STATUS.LIVING">
                                    <g externalClass="av" mode="widthFix" :src="imgUtil.getCDNImgURL('wx/3707.gif')"></g>
                                    <v class="aw">直播中</v>
                                </v>
                                <v class="by2 b2h" v-else-if="item.status === LIVE_STATUS.UN_START"></v>
                                <v class="by2 ahb" v-else-if="item.status === LIVE_STATUS.END"></v>
                            </v>

                            <v class="f6">
                                <v>
                                    <v class="t">{{ item.title }}</v>
                                    <v class="d1" v-if="item.status === LIVE_STATUS.END">
                                        <text class="b2o">{{ item.startAtTime }}开播</text>
                                        <text>直播时长:{{ item.videoDuration }}分钟</text>
                                    </v>
                                    <block v-if="item.liveShowStartTime && item.status === LIVE_STATUS.UN_START">
                                        <v :class="'b2i ' + (item.previewIsNotValid ? 'b2j' : '')">
                                            {{ item.liveShowStartTimeStr }}开播 {{ item.previewIsNotValid ? '未按时开播' : '' }}
                                        </v>
                                        <v class="b2k">{{ item.subscribeNum || 0 }}人预约</v>
                                    </block>
                                    <v class="b2l" v-else>
                                        <v class="a42">观看: {{ item.audienceCnt }}人次</v>
                                        <v class="h9"></v>
                                        <v class="g5">成交金额: ¥{{ item.gmvYuan }}</v>
                                    </v>
                                </v>
                                <v class="b2m">
                                    <v
                                        @tap.native.stop.prevent="handle2Statistic($event, { showId: item.kttShowId })"
                                        class="btn"
                                        :data-show-id="item.kttShowId"
                                        v-if="item.showAudienceEntry"
                                    >
                                        用户明细
                                    </v>
                                    <v @tap.native.stop.prevent="toBackPlay($event, { index })" class="btn" :data-index="index" v-if="item.replayInfoVo">查看回放</v>
                                    <v
                                        @tap.native.stop.prevent="handleShareLive($event, { index })"
                                        class="btn b2n"
                                        :data-index="index"
                                        v-if="
                                            (item.status === LIVE_STATUS.LIVING || item.status === LIVE_STATUS.UN_START) &&
                                            !item.previewIsNotValid &&
                                            item.pushType !== PUSH_TYPE_MAP.SELF
                                        "
                                    >
                                        分享直播
                                    </v>
                                </v>
                            </v>
                        </v>
                    </s>
                </v>
                <v class="s-">
                    <v @tap.native="handleCreate" class="btn">
                        <v>创建直播</v>
                    </v>
                    <t></t>
                </v>
                <t></t>
            </v>
            <v class="tt" v-if="!liveList.length && !isLoading">
                <bw hintText="暂无直播"></bw>
            </v>
            <eu
                canShowShortLink
                externalLink
                supportPreview
                @close="hideSharePanel"
                :externalLinkData="externalLinkData"
                :preLoad="false"
                :shareParams="shareParams"
                :show="showSharePanel"
            ></eu>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var r = require('../../c');
var o = (0, a.bW)('2023/08/07').getTime();
function s(e) {
    var { createdAt: i, startAt: s, endAt: n, gmv: l, liveShowConfigVo: h, audienceCnt: d, status: u } = e;
    var { liveShowStartTime: v } = h;
    return t(
        t({}, e),
        {},
        {
            startAtTime: a.N.formatTime(s / 1000, 'YYYY/MM/dd hh:mm'),
            gmvYuan: a.N.price(l || 0, 100),
            videoDuration: ((n - s) / 60000).toFixed(0) || 1,
            showAudienceEntry: d && i > o,
            liveShowStartTimeStr: v ? a.N.formatTime(v / 1000, 'YYYY/MM/dd hh:mm') : '',
            previewIsNotValid: !!(u === r.b.UN_START && v && Date.now() - v > r.i)
        },
        h
    );
}
class n extends a.B {
    constructor(e) {
        super({
            requestConfig: t(t({}, r.U), e),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'kttShowId',
            name: 'LiveModel'
        });
    }
    formatList(e) {
        var { liveShowInfoVolist: t } = e;
        return t.map(s);
    }
}
(0, i.p)({
    pageProperties: r.S,
    liveModel: void 0,
    data: {
        liveList: [],
        isLoading: true,
        hasMore: false,
        LIVE_STATUS: r.b,
        PUSH_TYPE_MAP: r.t,
        userInfoVo: {
            userNo: ''
        },
        liveShowCnt: 0,
        showSharePanel: false,
        liveShowConfig: {},
        shareParams: {},
        externalLinkData: {
            scene: 15,
            params: {}
        }
    },
    onLoad() {
        (0, a.g2)();
        this.queryCanOpenLive();
        this.loadLiveList();
        this.loadLiveSummary();
    },
    getModel() {
        this.liveModel || (this.liveModel = new n());
        return this.liveModel;
    },
    loadLiveList() {
        var e = this.getModel();
        var t = e.listId || '';
        this.setData({
            isLoading: true
        });
        e.getNextPage({
            data: {
                list_id: t
            }
        })
            .then((t) => {
                var { list: a = [], pageNumber: i, abort: r } = t;
                if (!r) {
                    var o = e.hasMore;
                    this.setData({
                        hasMore: o,
                        isLoading: false,
                        liveList: 1 === i ? a : this.liveList.concat(a)
                    });
                }
            })
            .catch(() => {
                this.setData({
                    isLoading: false,
                    hasMore: false
                });
            });
    },
    initList() {
        var e = this.getModel();
        e.reset();
        e.listId = '';
        this.loadLiveList();
    },
    loadLiveSummary: (0, a._)(function () {
        var that = this;
        return (0, a.f)(that.$baseRequest(r.T).catch(a.e), function (t) {
            if (t && t.result) {
                var { userInfoVo: a, liveShowCnt: i } = t.result;
                that.setData({
                    userInfoVo: a,
                    liveShowCnt: i
                });
            }
        });
    }),
    handleCreate() {
        this.$click({
            page_el_sn: 5690157
        });
        this.$eventChannel.cancel(253);
        this.$eventChannel.once(253, () => {
            this.initList();
            this.loadLiveSummary();
        });
        (0, a.O)({
            url: a.L.createAndModifyLive
        });
    },
    toBackPlay(e) {
        var { index: t } = (0, a.g)(e);
        var { liveList: i, userInfoVo: r } = this;
        var { kttShowId: o, externalSourceId: s } = i[t] || {};
        (0, a.O)({
            url: a.L.videoBackPlay,
            params: {
                ktt_show_id: o || '',
                userno: null == r ? void 0 : r.userNo,
                external_source_id: s || ''
            }
        });
    },
    handleLiveItem(e) {
        var { index: t } = (0, a.g)(e);
        var { liveList: i } = this;
        var { kttShowId: r, externalSourceId: o, previewIsNotValid: s } = i[t] || {};
        s
            ? this.$showToast({
                  title: '未按时开播，本场直播已失效'
              })
            : (this.$addNextShowCallback(() => {
                  this.queryLiveInfo({
                      kttShowId: r,
                      externalSourceId: o,
                      index: t
                  });
              }),
              (0, a.O)({
                  url: a.L.createAndModifyLive,
                  params: {
                      ktt_show_id: r || '',
                      external_source_id: o || ''
                  }
              }));
    },
    queryLiveInfo: (0, a._)(function (i) {
        var { kttShowId: o = '', externalSourceId: s = '', index: n = 0 } = void 0 === i ? {} : i;
        var that = this;
        return (0, a.f)(
            that
                .$baseRequest(
                    t(
                        t({}, r.c),
                        {},
                        {
                            data: {
                                ktt_show_id: o,
                                external_source_id: s
                            }
                        }
                    )
                )
                .catch(a.e),
            function (i) {
                if (i && i.result) {
                    var { liveShowConfigVo: r, subscribeNum: o } = i.result;
                    var { liveList: s } = that;
                    var { liveShowStartTime: h } = r;
                    that.setData(
                        e(
                            {},
                            'liveList[' + n + ']',
                            t(
                                t(
                                    t({}, s[n]),
                                    {},
                                    {
                                        liveShowConfigVo: r
                                    },
                                    r
                                ),
                                {},
                                {
                                    liveShowStartTimeStr: h ? a.N.formatTime(h / 1000, 'YYYY/MM/dd hh:mm') : '',
                                    subscribeNum: o
                                }
                            )
                        )
                    );
                }
            }
        );
    }),
    onPullDownRefresh() {
        this.initList();
        this.loadLiveSummary();
        setTimeout(uni.stopPullDownRefresh);
    },
    handle2Statistic(e) {
        var { showId: t } = (0, a.g)(e);
        (0, a.O)({
            url: a.L.liveAudienceStat,
            params: {
                ktt_show_id: t
            }
        });
    },
    copyObsPushLink() {
        (0, a.P)({
            data: 'https://ktt.pinduoduo.com/live/list'
        }).catch(a.e);
    },
    queryCanOpenLive: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_group/live_show/query_can_open_live',
                    $e: true
                })
                .catch(a.e),
            function (t) {
                if (false === (0, a.k)(t, 'result.can_live')) {
                    that.$showToast({
                        title: '暂无直播权限，请联系官方客服',
                        duration: 800
                    });
                    setTimeout(() => {
                        (0, a.O)({
                            url: a.L.personal
                        });
                    }, 800);
                }
            }
        );
    }),
    onShareAppMessage(e) {
        var t;
        var i;
        var o;
        var { currentIndex: s = 0 } = (0, a.g)(e);
        var { liveShowConfig: n } = this;
        var l = (null == n ? void 0 : n.status) === r.b.UN_START && !!(null === (t = null == n ? void 0 : n.liveShowConfigVo) || void 0 === t ? void 0 : t.liveShowStartTime);
        return this.$share({
            type: l ? 10005 : 18,
            currentIndex: s,
            defaultShareInfo: {
                title: '快来看我的直播吧！',
                path: a.L.liveRoom,
                params: {
                    roomId: n.roomId,
                    live_show_id: n.kttShowId,
                    live_extra_id: n.externalSourceId
                },
                imageUrl: (null === (i = n.liveShowConfigVo) || void 0 === i ? void 0 : i.cover) || (null === (o = n.userInfoVo) || void 0 === o ? void 0 : o.avatar)
            }
        });
    },
    handleShareLive: (0, a._)(function (i) {
        var that = this;
        var { index: s } = (0, a.g)(i);
        var { liveList: n } = that;
        var { kttShowId: l, externalSourceId: h } = n[s] || {};
        that.$showLoading();
        return (0, a.f)(
            that
                .$baseRequest(
                    t(
                        t({}, r.c),
                        {},
                        {
                            data: {
                                ktt_show_id: l,
                                external_source_id: h
                            }
                        }
                    )
                )
                .catch(a.e),
            function (t) {
                return (0, a.d)(
                    function () {
                        if (t && t.result) {
                            var { externalSourceId: i, kttShowId: s, liveShowConfigVo: n, roomId: l, userInfoVo: h, status: d } = t.result;
                            var { cover: u, title: v } = n;
                            var c = {
                                shareScene: d === r.b.UN_START && (null == n ? void 0 : n.liveShowStartTime) ? 10005 : 18,
                                mainImgUrl: u || h.avatar,
                                roomId: l,
                                path: a.L.liveRoom,
                                params: {
                                    roomId: l,
                                    live_show_id: s,
                                    live_extra_id: i
                                }
                            };
                            var m = {
                                scene: 15,
                                params: {
                                    roomId: l,
                                    live_show_id: s,
                                    live_extra_id: i,
                                    live_title: (0, a.eK)(v || '', 30) || ''
                                }
                            };
                            that.setData({
                                liveShowConfig: t.result,
                                shareParams: c,
                                externalLinkData: m,
                                $shareInfoMessageMap: {},
                                $shareInfoPosterMap: {}
                            });
                            return (0, a.f)(
                                that.$prepareShare(
                                    {
                                        cardMsgFromServer: c,
                                        posterMsgFromServer: c
                                    },
                                    c.shareScene
                                ),
                                function (t) {
                                    var { nextMessage: a, nextPoster: i } = t;
                                    a.imageUrls = (a.shareImages || []).map((e) => e.url);
                                    i.imageUrls = (i.shareImages || []).map((e) => e.url);
                                    c.multiShareParams = {
                                        shareCard: a,
                                        sharePoster: i
                                    };
                                    that.setData(
                                        e(
                                            e(
                                                {
                                                    showSharePanel: true,
                                                    shareParams: c,
                                                    externalLinkData: m
                                                },
                                                '$shareInfoMessageMap.' + c.shareScene,
                                                a
                                            ),
                                            '$shareInfoPosterMap.' + c.shareScene,
                                            i
                                        )
                                    );
                                }
                            );
                        }
                        that.$showToast({
                            title: '直播查询失败'
                        });
                        that.setData({
                            liveShowConfig: {},
                            shareParams: {},
                            externalLinkData: {
                                scene: 15,
                                params: {}
                            },
                            $shareInfoMessageMap: {},
                            $shareInfoPosterMap: {}
                        });
                    },
                    function () {
                        that.$hideLoading();
                    }
                );
            }
        );
    }),
    hideSharePanel() {
        this.setData({
            showSharePanel: false
        });
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.b2a {
    padding-bottom: 138rpx;
}
.b2a .b2b {
    background: #fff;
}
.b2a .b2b .b2c {
    align-items: center;
    display: flex;
    height: 120rpx;
    padding-left: 32rpx;
}
.b2a .b2b .b2c .h {
    border-radius: 8rpx;
    height: 86rpx;
    width: 86rpx;
}
.b2a .b2b .b2c .b2d {
    margin-left: 16rpx;
}
.b2a .b2b .b2c .j2 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    max-width: 584rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.b2a .b2b .b2c .ka {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 10rpx;
}
.b2a .b2e {
    background: #fff;
    margin-top: 24rpx;
}
.b2a .b2e .kx {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 24rpx 0 32rpx;
}
.b2a .b2e .kx .b2f {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 1;
}
.b2a .b2e .l7 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx 32rpx;
}
.b2a .b2e .l7 .e9 {
    border-radius: 8rpx;
    height: 180rpx;
    position: relative;
    width: 180rpx;
}
.b2a .b2e .l7 .e9 .b2g {
    align-items: center;
    background-color: rgba(255, 103, 34, 0.8);
    border-radius: 0 0 8rpx 8rpx;
    bottom: 0;
    display: flex;
    height: 30rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    width: 180rpx;
}
.b2a .b2e .l7 .e9 .b2g .av {
    height: 20rpx;
    margin-right: 4rpx;
    width: 20rpx;
}
.b2a .b2e .l7 .e9 .b2g .aw {
    color: #fff;
    font-size: 20rpx;
    line-height: 1;
}
.b2a .b2e .l7 .e9 .by2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e339.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    background-size: cover;
    border-radius: 0 0 8rpx 8rpx;
    bottom: 0;
    height: 30rpx;
    left: 0;
    position: absolute;
    width: 180rpx;
}
.b2a .b2e .l7 .e9 .by2.b2h {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6e26.png.slim.png');
}
.b2a .b2e .l7 .e9 .by2.ahb {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/74f8.png.slim.png');
}
.b2a .b2e .l7 .e9 .fj {
    border-radius: 8rpx;
    height: 180rpx;
    width: 180rpx;
}
.b2a .b2e .l7 .f6 {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
    margin-left: 16rpx;
}
.b2a .b2e .l7 .f6 .t {
    color: #151516;
    font-size: 26rpx;
    line-height: 40rpx;
    max-width: 500rpx;
    overflow: hidden;
    position: relative;
    text-overflow: ellipsis;
    top: -6rpx;
    white-space: nowrap;
}
.b2a .b2e .l7 .f6 .b2i {
    color: #ff6722;
    font-size: 24rpx;
}
.b2a .b2e .l7 .f6 .b2i.b2j {
    color: #9c9c9c;
}
.b2a .b2e .l7 .f6 .b2k {
    line-height: 24rpx;
}
.b2a .b2e .l7 .f6 .b2k,
.b2a .b2e .l7 .f6 .b2l {
    color: #58595b;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.b2a .b2e .l7 .f6 .b2l {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    line-height: 1;
}
.b2a .b2e .l7 .f6 .b2l .h9 {
    background: rgba(0, 0, 0, 0.08);
    height: 20rpx;
    margin: 0 10rpx;
    width: 2rpx;
}
.b2a .b2e .l7 .f6 .b2m {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 24rpx;
    justify-content: flex-end;
    line-height: 1;
}
.b2a .b2e .l7 .f6 .b2m .btn {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    height: 50rpx;
    justify-content: center;
    text-align: center;
    width: 128rpx;
}
.b2a .b2e .l7 .f6 .b2m .btn:last-child {
    margin-left: 16rpx;
}
.b2a .b2e .l7 .f6 .b2m .btn.b2n {
    border: 1px solid rgba(7, 193, 96, 0.4);
    color: #07c160;
}
.b2a .b2e .l7 .f6 .d1 {
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 4rpx;
}
.b2a .b2e .l7 .f6 .d1 .b2o {
    margin-right: 22rpx;
}
.b2a .s- {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx 32rpx;
    position: fixed;
    width: 100%;
    z-index: 11;
}
.b2a .s- .btn {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    position: relative;
    width: 100%;
}
.b2a .s- .btn,
.b2p {
    align-items: center;
    display: flex;
}
.b2p {
    background: #fff9e4;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.b2p,
.b2p .b2q {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
}
.b2p .b2q {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    padding: 8rpx 12rpx;
}
</style>
