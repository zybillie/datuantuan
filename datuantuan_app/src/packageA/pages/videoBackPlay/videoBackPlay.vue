<template>
    <view>
        <r style="display: contents">
            <video autoplay class="e-" :src="baseInfo.replayInfoVo.videoUrl"></video>
            <hl>
                <hn
                    :audienceCountTip="baseInfo.audienceCnt + '人观看'"
                    @subscribeLive="triggerSubscribe"
                    :isSubscribed="baseInfo.isSubscribed || isSelf"
                    :organizer="baseInfo.userInfoVo"
                    slot="nav-item"
                    :track="tracking"
                    v-if="baseInfo.userInfoVo"
                ></hn>
            </hl>
            <v class="b31">
                <v class="ll"></v>
                <v class="b32">回放中</v>
            </v>
            <v class="b33">
                <v @tap.native="sharePanelTap($event, { type: 'share-video' })" class="b-" data-type="share-video" openType="share"></v>
                <v @tap.native="deleteVideo" class="b34" v-if="isSelf"></v>
            </v>
            <eu newVersion @close="hideSharePanel" :shareParams="shareParams" :show="showSharePanel" :type="shareType"></eu>
            <an id="_wxModal"></an>
            <v class="b35" v-if="showEndUp">
                <v class="b36">
                    <g :src="baseInfo.userInfoVo.avatar || avatar"></g>
                </v>
                <v class="b37">
                    <v class="b38">{{ baseInfo.userInfoVo.nickName || nickName }}</v>
                    <v class="b39">{{ errorMsg || '直播回放已过期' }}</v>
                    <v @tap.native="back" class="b3_">返回团长主页 {{ exitTime > 0 ? exitTime + '(秒)' : '' }}</v>
                </v>
            </v>
            <bp @onSubscribeChange="onSubscribeChange($event, { tagId: 'follow' })" id="follow" :locationSubscribeMessage="$gray.locationSubscribeMessage" useExternal="0"></bp>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = require('../../$/a5');
var r = require('../../c');
require('../../../n/bh/a');
var s = require('../../$/k');
(0, t.p)({
    mixins: [s.a, a.g0],
    pageProperties: r.W,
    withTicket: true,
    data: {
        showSharePanel: false,
        shareParams: {},
        exitTime: 3,
        showEndUp: false,
        shareType: 97,
        baseInfo: {},
        $gray: {
            locationSubscribeMessage: false
        }
    },
    onLoad() {
        this.queryBaseInfo();
        this.setSharePanelParams();
    },
    liveEndCountDownTimer: 0,
    detached() {
        if (this.liveEndCountDownTimer) {
            clearInterval(this.liveEndCountDownTimer);
        }
    },
    onShow() {
        if (this.hasShow) {
            this.ax();
        }
    },
    queryBaseInfo: (0, a._)(function () {
        var that = this;
        var { ktt_show_id: t, avatar: r, userno: s, nickname: i, external_source_id: o } = that.$query;
        var n = (0, a.cf)(s);
        that.setData({
            avatar: r,
            nickName: i,
            isSelf: n
        });
        return (0, a.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_group/live_show/query_live_replay_info',
                    $c: true,
                    $e: true,
                    $s: true,
                    data: {
                        externalSourceId: o,
                        kttShowId: t
                    }
                })
                .catch((a) => {
                    that.setData({
                        showEndUp: true,
                        errorMsg: a.errorMsg
                    });
                    that.handleLiveEndCountDown();
                }),
            function (a) {
                var t = (null == a ? void 0 : a.result) || that.baseInfo;
                that.setData({
                    baseInfo: t
                });
                that.setSharePanelParams();
            }
        );
    }),
    handleLiveEndCountDown() {
        var { exitTime: e } = this;
        this.liveEndCountDownTimer = setTimeout(() => {
            var t;
            var r;
            if (e > 0) {
                this.setData({
                    exitTime: e - 1
                });
                this.handleLiveEndCountDown();
            } else {
                var { userno: s } = this.$query;
                var { baseInfo: i } = this;
                s || (null === (t = null == i ? void 0 : i.userInfoVo) || void 0 === t ? void 0 : t.userNo)
                    ? (0, a.dz)({
                          url: a.L.captain,
                          params: {
                              user_no: s || (null === (r = null == i ? void 0 : i.userInfoVo) || void 0 === r ? void 0 : r.userNo)
                          }
                      })
                    : (0, a.dz)({
                          url: a.L.index
                      });
            }
        }, 1000);
    },
    sharePanelTap() {
        this.setData({
            showSharePanel: true
        });
    },
    hideSharePanel() {
        this.setData({
            showSharePanel: false
        });
    },
    setSharePanelParams() {
        var e;
        var t;
        var r;
        var { baseInfo: s } = this;
        var { ktt_show_id: i, external_source_id: o } = this.$query;
        var n = {
            shareScene: 97,
            path: 'packageA/pages/videoBackPlay/videoBackPlay',
            params: {
                ktt_show_id: i,
                live_show_id: i,
                live_extra_id: o,
                userno: null === (e = null == s ? void 0 : s.userInfoVo) || void 0 === e ? void 0 : e.userNo,
                avatar: null === (t = null == s ? void 0 : s.userInfoVo) || void 0 === t ? void 0 : t.avatar,
                nickname: null === (r = null == s ? void 0 : s.userInfoVo) || void 0 === r ? void 0 : r.nickName,
                external_source_id: o,
                video_url: (0, a.k)(this.baseInfo, 'replayInfoVo.playUrl')
            }
        };
        this.setData({
            shareParams: n
        });
    },
    back() {
        (0, a.dy)();
    },
    deleteVideo: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            that.$showModal({
                title: '',
                content: '直播回放视频删除后无法恢复，确定要删除吗？',
                cancelText: '取消',
                confirmText: '确定'
            }),
            function (t) {
                if ((t || {}).confirm) {
                    var { ktt_show_id: r } = that.$query;
                    return (0, a.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/live_show/delete_live_replay',
                                $c: true,
                                $s: true,
                                data: {
                                    kttShowId: r
                                }
                            })
                            .catch(() => {}),
                        function (e) {
                            return (0, a.D)(function () {
                                if (null == e ? void 0 : e.success) {
                                    return (0, a.f)(
                                        (0, a.aj)({
                                            title: '删除成功'
                                        }),
                                        function () {
                                            (0, a.dy)();
                                        }
                                    );
                                }
                            });
                        }
                    );
                }
            }
        );
    }),
    subscribeLive: (0, a._)(function () {
        var that = this;
        var { isSubscribed: r, userInfoVo: s } = that.baseInfo;
        return (0, a.D)(function () {
            if (!r) {
                var i = null == s ? void 0 : s.userNo;
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, a.z),
                                {},
                                {
                                    data: {
                                        type: 1,
                                        user_no: i
                                    }
                                }
                            )
                        )
                        .catch(() => {}),
                    function (a) {
                        if (a) {
                            that.setData({
                                baseInfo: e(
                                    e({}, that.baseInfo),
                                    {},
                                    {
                                        isSubscribed: !r
                                    }
                                )
                            });
                            that.$showToast({
                                title: '订阅成功',
                                icon: 'none'
                            });
                        }
                    }
                );
            }
        });
    }),
    triggerSubscribe() {
        var { baseInfo: { userInfoVo: { userNo: e = '' } = {}, isSubscribed: a } = {} } = this;
        if (e) {
            this.triggerFollowSubscribe(e, a);
        }
    },
    onSubscribeChange(t) {
        var { isFollow: r } = (0, a.g)(t);
        this.setData({
            baseInfo: e(
                e({}, this.baseInfo),
                {},
                {
                    isSubscribed: r
                }
            )
        });
    },
    onShareAppMessage(e) {
        var t;
        var { baseInfo: r } = this;
        var { type: s = 97 } = (0, a.g)(e);
        return this.$share({
            type: s,
            extUrlParams: {
                userno: null === (t = null == r ? void 0 : r.userInfoVo) || void 0 === t ? void 0 : t.userNo
            }
        });
    }
});
</script>
<style>
page {
    background-color: #000;
}
.e- {
    height: calc(100vh - 68rpx);
    position: absolute;
    width: 100vw;
}
.b31 {
    align-items: center;
    background: rgba(0, 0, 0, 0.24);
    border-radius: 24rpx;
    display: flex;
    flex-direction: row;
    height: 48rpx;
    justify-content: center;
    left: 24rpx;
    position: relative;
    top: 28rpx;
    width: 132rpx;
}
.b31 .ll {
    background-color: #fff;
    border-radius: 5rpx;
    height: 10rpx;
    margin-right: 8rpx;
    width: 10rpx;
}
.b31 .b32 {
    color: #fff;
    font-size: 28rpx;
    line-height: 28rpx;
}
.b33 {
    align-items: center;
    bottom: 228rpx;
    display: flex;
    flex-direction: column;
    height: 202rpx;
    justify-content: flex-start;
    position: absolute;
    right: 24rpx;
    width: 104rpx;
}
.b33 .b- {
    background: transparent;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/291d.png.slim.png');
}
.b33 .b-,
.b33 .b34 {
    background-repeat: no-repeat;
    background-size: contain;
    height: 80rpx;
    width: 80rpx;
}
.b33 .b34 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/19bb.png.slim.png');
    margin-top: 42rpx;
}
.b35 {
    height: calc(100vh - 596rpx);
    margin-top: 296rpx;
    position: relative;
    width: 100vw;
    z-index: 100;
}
.b35 .b36 {
    text-align: center;
}
.b35 .b36 image {
    border-radius: 50%;
    height: 128rpx;
    width: 128rpx;
}
.b35 .b37 {
    color: #fff;
    margin-top: 16rpx;
    text-align: center;
}
.b35 .b37 .b38 {
    font-size: 30rpx;
}
.b35 .b37 .b39 {
    font-size: 46rpx;
    font-weight: 600;
    margin-top: 60rpx;
}
.b35 .b37 .b3_ {
    border: 1rpx solid hsla(0, 0%, 100%, 0.5);
    border-radius: 45rpx;
    display: inline-block;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 88rpx;
    margin-top: 100rpx;
    padding: 0 56rpx;
    text-align: center;
}
</style>
