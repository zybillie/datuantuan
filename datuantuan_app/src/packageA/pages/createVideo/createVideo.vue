<template>
    <view>
        <r style="display: contents">
            <el usePlace title=""></el>
            <v class="b0z">
                <g
                    @tap.native="bindCreateVideoTap($event, { type: 'camera' })"
                    data-type="camera"
                    externalClass="b00"
                    src="https://promotion.pddpic.com/promo/ktt/wx/22a9.png.slim.png"
                ></g>
                <g
                    @tap.native="bindCreateVideoTap($event, { type: 'album' })"
                    data-type="album"
                    externalClass="b01"
                    src="https://promotion.pddpic.com/promo/ktt/wx/2941.png.slim.png"
                ></g>
            </v>
            <v :class="'b02 ' + (videoList.length ? '' : 'a9p')">
                <v class="b04">我的视频</v>
                <v class="b05" v-if="videoList.length">
                    <s reload @loadMore="loadVideoList" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="isLoading" noMoreText="没有更多了" :rootMargin="200">
                        <v @tap.native="openVideo($event, { item })" class="iw" :data-item="item" v-for="(item, index) in videoList" :key="index">
                            <g externalClass="b08" mode="aspectFill" :src="item.videoCover"></g>

                            <g
                                externalClass="b09"
                                mode="aspectFill"
                                src="https://promotion.pddpic.com/promo/ktt/wx/1d46.png.slim.png"
                                v-if="item.auditStatus === AUDIT_STATUS.pass"
                            ></g>

                            <v class="b0_" v-if="item.durationDisplay">{{ item.durationDisplay }}</v>

                            <v class="b06" v-if="item.auditStatus === AUDIT_STATUS.pending || item.auditStatus === AUDIT_STATUS.refuse">
                                <v class="b07" :style="item.auditStatus === AUDIT_STATUS.refuse ? 'padding: 20rpx' : ''">
                                    {{ item.auditStatus === AUDIT_STATUS.pending ? '审核中' : item.auditStatus === AUDIT_STATUS.refuse ? '审核失败' : '' }}
                                </v>
                            </v>

                            <v class="b0-">
                                <v class="h-">
                                    <v class="b1a">{{ item.contentDesc }}</v>
                                    <v class="b1b">
                                        <v v-if="item.formatVideoPv">{{ item.formatVideoPv }}人观看</v>
                                        <v class="b1c" v-if="item.formatVideoPv && item.formatThumbUpCount"></v>
                                        <v v-if="item.formatThumbUpCount">{{ item.formatThumbUpCount }}人点赞</v>
                                    </v>
                                </v>
                                <v class="b1d">
                                    <v class="b1e"></v>
                                    <v class="b1h">
                                        <v @tap.native.stop.prevent="handleDelete($event, { idx: index })" class="b1i" :data-idx="index">删除</v>
                                        <v @tap.native.stop.prevent="handleEdit($event, { idx: index })" class="b1j" :data-idx="index">编辑</v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </s>
                </v>
                <v class="tt" v-else-if="loadingFinish">
                    <g externalClass="bl4" src="https://promotion.pddpic.com/promo/ktt/wx/8825.png.slim.png"></g>
                    <v class="qu">暂无视频作品</v>
                </v>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../c');
var i = require('../../$/a5');
var o = require('../../c');
(0, i.p)({
    pageProperties: o.e,
    pageNum: 1,
    data: {
        hasMore: true,
        videoList: [],
        loading: false,
        AUDIT_STATUS: {
            pass: 0,
            pending: 1,
            refuse: 2
        },
        loadingFinish: true
    },
    onLoad() {
        this.loadVideoList();
    },
    bindCreateVideoTap: (0, e._)(function (t) {
        var that = this;
        var { type: n = 'album' } = (0, e.g)(t);
        var a = 10;
        if ('album' === n) {
            a = 60;
        }
        return (0, e.f)(
            (0, e.eZ)({
                sourceType: [n],
                size: 131072000,
                customizeDuration: a
            }),
            function (t) {
                if (t.tempFilePath) {
                    var r = 7555869;
                    var s = 1;
                    if ('album' === n) {
                        s = 3;
                        r = 7555870;
                    }
                    that.$click({
                        page_el_sn: r
                    });
                    if (!(t.duration > s * a)) {
                        return (0, e.f)(
                            (0, o.u)({
                                path: t.tempFilePath,
                                thumbPath: t.thumbTempFilePath,
                                loadingText: '上传中...'
                            }),
                            function (o) {
                                var { url: n, cover: a } = o;
                                if (n) {
                                    that.transVideoInfo({
                                        videoCover: a || '',
                                        videoUrl: n,
                                        width: t.width,
                                        height: t.height
                                    });
                                    that.$addNextShowCallback(() => {
                                        that.initFresh();
                                    });
                                    (0, e.O)({
                                        url: e.L.videoEditor
                                    });
                                }
                            }
                        );
                    }
                    (0, e.h)({
                        title: '请上传' + s + '分钟之内的视频'
                    });
                }
            }
        );
    }),
    onPullDownRefresh: (0, e._)(function () {
        var that = this;
        that.pageNum = 1;
        that.setData({
            hasMore: true
        });
        return (0, e.f)(that.loadVideoList(), function () {
            uni.stopPullDownRefresh();
        });
    }),
    loadVideoList: (0, e._)(function () {
        var that = this;
        var { hasMore: i, loading: o, videoList: n } = that;
        if (i && !o) {
            that.setData({
                loading: true
            });
            return (0, e.G)(
                (0, e.o)(
                    function () {
                        return (0, e.f)(
                            that.$baseRequest({
                                url: '/api/ktt_group/creation_content/query_creation_content_list',
                                $e: true,
                                $c: true,
                                $s: true,
                                data: {
                                    pageNumber: that.pageNum,
                                    pageSize: 20
                                }
                            }),
                            function (i) {
                                if (null == i ? void 0 : i.result) {
                                    var { contentInfoList: o } = i.result || {};
                                    (null == o ? void 0 : o.length)
                                        ? (o.forEach((t) => {
                                              t.durationDisplay = t.duration ? e.N.formatTime(null == t ? void 0 : t.duration, 'mm:ss') : '';
                                              t.formatThumbUpCount = t.thumbUpCount ? e.N.sales(t.thumbUpCount) : '';
                                              t.formatVideoPv = e.N.sales(t.videoPv);
                                          }),
                                          that.setData({
                                              videoList: 1 === that.pageNum ? o : n.concat(o),
                                              loading: false,
                                              loadingFinish: true
                                          }),
                                          (that.pageNum += 1))
                                        : that.setData({
                                              loading: false,
                                              hasMore: false,
                                              loadingFinish: true
                                          });
                                } else {
                                    that.setData({
                                        loading: false,
                                        hasMore: false,
                                        loadingFinish: true
                                    });
                                }
                            }
                        );
                    },
                    function () {
                        that.setData({
                            loading: false,
                            loadingFinish: true
                        });
                    }
                )
            );
        }
    }),
    transVideoInfo(t) {
        this.$eventChannel.emitPromise('videoEditorInfo', t);
    },
    initFresh() {
        this.pageNum = 1;
        this.setData({
            hasMore: true,
            loading: false
        });
        this.loadVideoList();
    },
    handleEdit(t) {
        var { idx: i } = (0, e.g)(t);
        var o = this.videoList[i];
        this.transVideoInfo(o);
        this.$addNextShowCallback(() => {
            this.initFresh();
        });
        this.$click({
            page_el_sn: 7555873
        });
        (0, e.O)({
            url: e.L.videoEditor
        });
    },
    openVideo: (0, e._)(function (i) {
        var o;
        var n;
        var a;
        var r;
        var that = this;
        var { item: u } = (0, e.g)(i);
        return (0, e.f)(that.h(), function (i) {
            var { userNo: d, nickName: l, avatar: c } = i;
            var {
                relatedActivityNo: h,
                videoUrl: v,
                videoCover: f,
                poiInfo: g,
                contentDesc: p,
                contentNo: m,
                width: b,
                height: $,
                thumbUpCount: N,
                thumbUpStatus: _,
                contentCreateTime: P,
                auditStatus: L,
                videoPv: T
            } = u;
            if (L !== that.AUDIT_STATUS.refuse) {
                var y = {
                    type: 4,
                    activityInfo: {},
                    noLoadMore: true,
                    ownerInfo: {
                        isSubscribe: 0,
                        ownerUserNo: d,
                        ownerNickName: l,
                        ownerAvatar: c
                    },
                    videoInfo: {
                        videoUrl: v,
                        videoCover: f,
                        width: b,
                        height: $
                    },
                    contentInfo: {
                        poiInfo: g,
                        contentDesc: p,
                        contentNo: m,
                        relatedActivityNo: h,
                        contentCreateTime: P,
                        auditStatus: L
                    },
                    userOperationInfo: {
                        thumbUpCount: N,
                        thumbUpStatus: _
                    },
                    statisticInfo: {
                        videoPv: T
                    }
                };
                return (0, e.d)(
                    function () {
                        if (h) {
                            return (0, e.f)(that.querySingleActivityInfo(h), function (t) {
                                Object.assign(y.activityInfo, t);
                            });
                        }
                    },
                    function () {
                        null === (o = that.$currentPage) || void 0 === o || o.$eventChannel.cancel(317);
                        null === (n = that.$currentPage) || void 0 === n || n.$eventChannel.emitPromise(317, y, false);
                        null === (a = that.$currentPage) || void 0 === a || a.$eventChannel.cancel(330);
                        null === (r = that.$currentPage) ||
                            void 0 === r ||
                            r.$eventChannel.on(330, (i) => {
                                var { operateType: o, item: n } = i;
                                var { videoList: a } = that;
                                var { contentNo: r, thumbUpCount: u, thumbUpStatus: d } = n;
                                var l = a.findIndex((t) => {
                                    if (r === t.contentNo) {
                                        return true;
                                    }
                                });
                                if (-1 !== l) {
                                    'update' === o
                                        ? that.setData(
                                              t(
                                                  t(t({}, 'videoList[' + l + '].thumbUpCount', u), 'videoList[' + l + '].formatThumbUpCount', u ? e.N.sales(u) : ''),
                                                  'videoList[' + l + '].thumbUpStatus',
                                                  d
                                              )
                                          )
                                        : 'delete' === o &&
                                          (a.splice(l, 1),
                                          that.setData({
                                              videoList: a
                                          }));
                                }
                            });
                        (0, e.O)({
                            url: e.L.videoSwiper
                        });
                    }
                );
            }
        });
    }),
    querySingleActivityInfo: (0, e._)(function (t) {
        return (0, e.f)(
            this.$baseRequest({
                url: '/api/ktt_group/activity_feeds/query_single_feed',
                $c: true,
                $s: true,
                useGlobalProxy: true,
                data: {
                    activityNo: t
                }
            }).catch(e.e),
            function (e) {
                e = e || {};
                var { activityFeed: i = {} } = e.result || {};
                var { activityTitle: o, goodsMinPrice: n, goodsMaxPrice: a, goodsPicList: r } = i;
                return {
                    activityNo: t,
                    goodsMaxPrice: a,
                    goodsMinPrice: n,
                    goodsPicList: r,
                    title: o
                };
            }
        );
    }),
    handleDelete: (0, e._)(function (t) {
        var that = this;
        var { idx: o } = (0, e.g)(t);
        var { videoList: n } = that;
        var a = n[o];
        that.$click({
            page_el_sn: 7555874
        });
        return (0, e.f)(
            that.$showModal({
                title: '确定删除该视频吗？',
                cancelText: '取消',
                confirmText: '确定'
            }),
            function (t) {
                if (t.confirm) {
                    that.$baseRequest({
                        url: '/api/ktt_group/creation_content/delete_creation_content',
                        $e: true,
                        $c: true,
                        $s: true,
                        data: {
                            contentNo: a.contentNo
                        }
                    })
                        .then((t) => {
                            t.success
                                ? (that.$showToast({
                                      title: '删除成功'
                                  }),
                                  n.splice(o, 1),
                                  that.setData({
                                      videoList: n
                                  }))
                                : that.$showToast({
                                      title: '删除失败'
                                  });
                        })
                        .catch((t) => {
                            that.$showToast({
                                title: t.errorMsg || '删除失败'
                            });
                        });
                }
            }
        );
    })
});
</script>
<style>
.b0z {
    background-color: #fff;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 40rpx 24rpx 48rpx;
    width: 100%;
}
.b0z .b00,
.b0z .b01 {
    height: 230rpx;
    width: 340rpx;
}
.b02 {
    background-image: linear-gradient(180deg, #fff, #f0f0f0 13%);
    display: flex;
    flex-direction: column;
}
.b02.a9p {
    background-image: linear-gradient(180deg, #fff, #f0f0f0 40%);
}
.b02 .b04 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 30rpx;
    padding: 0 24rpx 8rpx;
}
.b02 .b05 {
    padding-left: 24rpx;
}
.b02 .b05 .iw {
    background: #fff;
    border-radius: 12rpx;
    display: flex;
    height: 226rpx;
    margin-top: 16rpx;
    padding: 16rpx;
    position: relative;
    width: 702rpx;
}
.b02 .b05 .iw .b06 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6660.png');
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 8rpx;
    height: 194rpx;
    position: absolute;
    top: 16rpx;
    width: 194rpx;
}
.b02 .b05 .iw .b06,
.b02 .b05 .iw .b06 .b07 {
    align-items: center;
    display: flex;
    justify-content: center;
}
.b02 .b05 .iw .b06 .b07 {
    border-radius: 50rpx;
    color: #fff;
    font-size: 24rpx;
    font-weight: 400;
    height: 100rpx;
    text-align: center;
    width: 100rpx;
}
.b02 .b05 .iw .b08 {
    flex-shrink: 0;
    margin-right: 16rpx;
}
.b02 .b05 .iw .b08,
.b02 .b05 .iw .b09 {
    border-radius: 8rpx;
    height: 194rpx;
    width: 194rpx;
}
.b02 .b05 .iw .b09 {
    position: absolute;
}
.b02 .b05 .iw .b0_ {
    bottom: 28rpx;
    color: #fff;
    font-size: 28rpx;
    font-weight: 400;
    height: 30rpx;
    left: 28rpx;
    line-height: 28rpx;
    position: absolute;
    width: 91px;
}
.b02 .b05 .iw .b0- {
    align-items: stretch;
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: space-between;
}
.b02 .b05 .iw .b0- .b1a {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 26rpx;
    font-weight: 400;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 460rpx;
    word-break: break-all;
}
.b02 .b05 .iw .b0- .b1b {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-direction: row;
    font-size: 24rpx;
    font-weight: 400;
    margin-top: 8rpx;
}
.b02 .b05 .iw .b0- .b1b .b1c {
    background: #f1f1f1;
    height: 24rpx;
    margin: 0 16rpx;
    width: 1px;
}
.b02 .b05 .iw .b0- .b1d {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
}
.b02 .b05 .iw .b0- .b1d .b1e {
    align-items: center;
    display: flex;
}
.b02 .b05 .iw .b0- .b1d .b1h {
    display: flex;
}
.b02 .b05 .iw .b0- .b1d .b1h .b1i {
    line-height: 42rpx;
    margin-right: 16rpx;
}
.b02 .b05 .iw .b0- .b1d .b1h .b1i,
.b02 .b05 .iw .b0- .b1d .b1h .b1j {
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    box-sizing: border-box;
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
    height: 42rpx;
    text-align: center;
    width: 76rpx;
}
.tt {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.tt .bl4 {
    height: 260rpx;
    margin-top: 180rpx;
    width: 260rpx;
}
.tt .qu {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 24rpx;
    text-align: center;
}
</style>
