<template>
    <view>
        <r style="display: contents">
            <v class="s7"></v>
            <block v-if="isFromObs">
                <hk class="at" :liveInfo="liveInfo" :performance="performance" :playUrlList="playUrlList" v-if="status === 'living'"></hk>
            </block>
            <g5
                :beginTime="beginTime"
                @alertback="alertBack($event, { tagId: 'pusher' })"
                @pushed="pushed($event, { tagId: 'pusher' })"
                id="pusher"
                :pushedFlag="pushedFlag"
                :pusherConfig="pusherConfig"
                :realLiving="realLiving"
                :start="start"
                v-else-if="(status === 'ready' || status === 'living') && (!isBackground || isAndroid)"
            ></g5>
            <er
                @back="back"
                @endlive="end"
                :isFromObs="isFromObs"
                :onlineCount="onlineCount"
                :organizer="organizer"
                :realtimeCount="realtimeCount"
                :roomId="start.roomId"
                :status="status"
            ></er>
            <block v-if="status === 'living' && realLiving">
                <v class="b12"></v>
                <v class="b13"></v>
                <hf
                    isB
                    @hideGoodsListPanel="toggleGoodsList"
                    @onEditSetting="handleEditActivity"
                    @onIntroGoods="handleIntroGoods"
                    :introGoodsInfo="introGoodsInfo"
                    :isColoumTab="isColoumTab"
                    :liveInfo="liveInfo"
                    :liveShowActivityVolist="liveShowActivityVolist"
                    :show="showGoodsListPanel"
                ></hf>
                <hg isB @onShowGoodsList="toggleGoodsList" :goodsCount="goodsCount" :showEditTips="showEditTips"></hg>
                <v @tap.native="handleShowFansCardDialog" class="at6" v-if="fansCard.cardUrl"></v>
                <g8 @showSharePanel="showSharePanel" :showShareTips="showShareTips" v-if="canShare"></g8>
                <g9
                    @closesummery="closeSummary"
                    @getonline="getOnline"
                    @showonline="showOnline"
                    :liveSummary="liveSummary"
                    :onlineCount="onlineCount"
                    :orderCount="orderCount"
                    :payed="payed"
                    :realtimeCount="realtimeCount"
                ></g9>
                <v @tap.native="handleShowPacketDetail" class="b14" v-if="liveCouponInfo.hadRedPacket && liveCouponInfo.eventNo"></v>
                <g6
                    @setLivePacket="handSetleLivePacket"
                    @changeconfig="changeConfig"
                    @closeconfig="closeConfig"
                    @openconfig="openConfig"
                    @showNotice="showNotice"
                    @showforbid="showForbid"
                    :isFromObs="isFromObs"
                    :pusherConfig="pusherConfig"
                    :status="status"
                ></g6>
                <block v-if="showShare">
                    <v @tap.native="closeShare" class="b1y"></v>
                    <v class="b1z">
                        <v @tap.native="closeShare" class="g0"></v>
                        <g externalClass="b10" :src="imgUtil.getCDNImgURL('wx/baf9')"></g>
                        <v class="b11">分享到微信群</v>
                        <v class="h1">快喊你的小伙伴来直播间互动吧</v>
                        <button @tap="showSharePanel" class="b-">立即分享</button>
                    </v>
                </block>
                <g7 isB @showuser="showUser" :showId="start.showId"></g7>
                <hi
                    @close="handleEditActivity"
                    @onRefresh="handleRefreshLiveConfig"
                    :fansCard="fansCard"
                    :kttShowId="liveInfo.showId"
                    :liveShowConfigVo="liveShowConfigVo"
                    :show="showActivityBindPanel"
                ></hi>
            </block>
            <hh :showConfirmModal="showConfirmModal"></hh>
            <g_ @close="closeUserCard" :showId="start.showId" :userCardInfo="userCardInfo"></g_>
            <ha @cancelforbid="cancelForbid" @close="closeForbid" @getforbid="getForbid" :forbidInfo="forbidInfo"></ha>
            <hb
                @closeNotice="closeNotice($event, { tagId: 'noticeContext' })"
                @editNoticeContext="editNoticeContext($event, { tagId: 'noticeContext' })"
                @showNotice="showNotice($event, { tagId: 'noticeContext' })"
                :chooseNoticeVisible="chooseNoticeVisible"
                id="noticeContext"
            ></hb>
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
            <hd
                @alterUserLiveShowBillboard="alterUserLiveShowBillboard"
                @close="closeEditNotice"
                @refreshNotice="refreshNotice"
                :currentEditeNotice="currentEditeNotice || currentNotice"
                :livingNoticeVisible="livingNoticeVisible"
                v-if="showEditeNotice"
            ></hd>
            <he @chooseLivingStatus="chooseLivingStatus" :show="showEditNoticeStatus"></he>
            <v :class="'b1p ' + (showDelete ? 'b1n' : '')" v-if="livingNoticeVisible && status === 'living'">
                <v class="b1q" :style="showDelete ? 'background:rgba(0, 0, 0, 0.7)' : 'opacity:0'">
                    <v class="b1r" :style="willDelete ? 'color:rgba(255, 255, 255, 0.7)' : ''">
                        <g :src="imgUtil.getCDNImgURL('wx/e6f5')"></g>
                        拖到此区域删除
                    </v>
                    <v class="b1s"></v>
                </v>
                <movable-area class="b1t">
                    <movable-view
                        outOfBounds
                        @tap="showEditNoticeStatus"
                        @change="changeNoticePosition"
                        @touchend="moveViewTouchEnd"
                        @touchstart="moveViewTouchStart"
                        :class="'b1u ' + (willDelete ? 'b1o' : '')"
                        direction="all"
                        :x="noticeX"
                        :y="noticeY"
                    >
                        <hc :item="currentNotice"></hc>
                    </movable-view>
                </movable-area>
                <v class="b1v" :style="showDelete ? 'background:rgba(0, 0, 0, 0.7)' : 'opacity:0'"></v>
            </v>
            <an id="_wxModal"></an>
            <f7 @close="handleShowFansCardDialog" :fansCard="fansCard" v-if="showFansCardDialog"></f7>
            <g2 @close="handleShowPacketDetail" :eventNo="liveCouponInfo.eventNo" :showPacketDetailPanel="showPacketDetailPanel"></g2>
            <hj
                @changeRedPacketRecord="changeRedPacketRecord"
                @close="closeRedPacketRecordPanel"
                @handleCreateNew="handleCreateNewPacket"
                :kttShowId="liveInfo.showId"
                :showRecordPanel="showRecordPanel"
            ></hj>
            <g1 @closeSetPanel="closeSetPanel" @createNewSuccss="createNewPacketSuccess" :kttShowId="liveInfo.showId" v-if="showRedPacketSet"></g1>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var o = require('../../c');
require('../../../n/bh/a');
var s = require('../../$/k9');
var r = require('../../$/k8');
var n = t(
    {
        data: {
            pusherConfig: o.D
        }
    },
    {
        openConfig() {
            this.setData({
                'pusherConfig.visible': true
            });
        },
        closeConfig() {
            this.setData({
                'pusherConfig.visible': false,
                'pusherConfig.visibleBeauty': false
            });
        },
        changeConfig(e) {
            switch (e.detail.op) {
                case 'togglePosition':
                    this.setData({
                        'pusherConfig.config.devicePosition': 'front' === this.pusherConfig.config.devicePosition ? 'back' : 'front',
                        'pusherConfig.visibleBeauty': false
                    });
                    if (this.liveRoomComponent && this.liveRoomComponent) {
                        this.liveRoomComponent.switchCamera();
                    }
                    break;
                case 'toggleMirror':
                    (0, a.h)({
                        title: '观众看到的跟你看到的手机画面' + (this.pusherConfig.config.mirror ? '相反' : '相同'),
                        icon: 'none',
                        duration: 1500
                    });
                    this.setData({
                        'pusherConfig.config.mirror': !this.pusherConfig.config.mirror,
                        'pusherConfig.visibleBeauty': false
                    });
                    break;
                case 'toggleMic':
                    this.setData({
                        'pusherConfig.config.enableMic': !this.pusherConfig.config.enableMic,
                        'pusherConfig.visibleBeauty': false
                    });
                    break;
                case 'toggleBeauty':
                    this.setData({
                        'pusherConfig.visibleBeauty': true
                    });
                    break;
                case 'toLivingConfig':
                    var { start: t = {}, externalSourceId: i } = this;
                    this.go2LiveEdit = true;
                    this.closeConfig();
                    this.$addNextShowCallback(() => {
                        this.handleRefreshLiveConfig();
                    });
                    (0, a.O)({
                        url: a.L.createAndModifyLive,
                        params: {
                            ktt_show_id: t.showId || '',
                            external_source_id: i || '',
                            is_from_live_push_page: '1'
                        }
                    });
                    break;
                case 'setOrigin':
                    this.setData({
                        'pusherConfig.config.beauty': 0,
                        'pusherConfig.config.whiteness': 0
                    });
                    break;
                case 'changeBeauty':
                    this.setData({
                        'pusherConfig.config.beauty': e.detail.value
                    });
                    break;
                case 'changeWhiteness':
                    this.setData({
                        'pusherConfig.config.whiteness': e.detail.value
                    });
                    break;
                case 'changeFilter':
                    this.setData({
                        'pusherConfig.config.filter': e.detail.value
                    });
            }
        }
    }
);
var h = t(
    {
        data: {
            userCardInfo: {
                visible: false
            }
        }
    },
    {
        showUser: (0, a._)(function (e) {
            var that = this;
            var { uin: o, uid: s } = e.detail;
            var r = {
                targetType: 1
            };
            o ? (r.targetUin = o) : (r.targetUid = s);
            return (0, a.o)(
                function () {
                    return (0, a.f)(
                        (0, a.b)(
                            {
                                url: '/api/sprite/live/user/card',
                                $e: true,
                                auth: false,
                                $c: true
                            },
                            r
                        ),
                        function (e) {
                            if (e && e.success && e.result) {
                                var a = t(
                                    {
                                        visible: true
                                    },
                                    e.result
                                );
                                that.setData({
                                    userCardInfo: a
                                });
                            }
                        }
                    );
                },
                function () {
                    return {};
                }
            );
        }),
        closeUserCard() {
            this.setData({
                userCardInfo: {
                    visible: false
                }
            });
        }
    }
);
var d = t(
    {
        data: {
            liveSummary: {
                visible: false,
                online: {
                    hasMore: true,
                    list: [],
                    loading: false,
                    pageNo: 1
                },
                buyer: {
                    hasMore: true,
                    list: [],
                    loading: false,
                    pageNo: 1
                },
                current: 0
            }
        }
    },
    {
        showOnline() {
            this.setData({
                liveSummary: t(
                    t({}, this.liveSummary),
                    {},
                    {
                        current: 0,
                        visible: true,
                        online: {
                            hasMore: true,
                            list: [],
                            loading: true,
                            pageNo: 1
                        },
                        buyer: {
                            hasMore: true,
                            list: [],
                            loading: true,
                            pageNo: 1
                        }
                    }
                )
            });
        },
        closeSummary() {
            this.setData({
                liveSummary: t(
                    t({}, this.liveSummary),
                    {},
                    {
                        visible: false
                    }
                )
            });
        },
        getOnline: (0, a._)(function () {
            var that = this;
            var t = that.start.showId;
            that.setData({
                'liveSummary.online.loading': true
            });
            return (0, a.f)(
                (0, o.k)({
                    show_id: t,
                    pageNo: 0
                }),
                function (t) {
                    var { result: a } = t;
                    that.setData({
                        'liveSummary.online': {
                            list: a.audiences || [],
                            loading: false
                        }
                    });
                }
            );
        })
    }
);
var l = t(
    {
        data: {
            forbidInfo: {
                visible: false,
                hasMore: true,
                list: [],
                loading: false,
                pageNo: 1,
                total: 0
            }
        }
    },
    {
        showForbid() {
            this.setData({
                forbidInfo: t(
                    t({}, this.forbidInfo),
                    {},
                    {
                        visible: true,
                        pageNo: 1,
                        loading: false,
                        hasMore: true
                    }
                )
            });
        },
        closeForbid() {
            this.setData({
                forbidInfo: t(
                    t({}, this.forbidInfo),
                    {},
                    {
                        visible: false,
                        total: this.forbidInfo.total
                    }
                )
            });
        },
        getForbid: (0, a._)(function () {
            var that = this;
            if (that.forbidInfo.hasMore) {
                that.setData({
                    'forbidInfo.loading': true
                });
                return (0, a.f)(
                    (0, o.l)({
                        pageSize: 10,
                        pageNo: that.forbidInfo.pageNo
                    }),
                    function (a) {
                        var { model: i, page: o, pageSize: s, total: r } = a;
                        that.setData({
                            forbidInfo: t(
                                t({}, that.forbidInfo),
                                {},
                                {
                                    list: [...(that.forbidInfo.list || []), ...(i || [])],
                                    loading: false,
                                    total: r,
                                    pageNo: that.forbidInfo.pageNo + 1,
                                    hasMore: r / s > o
                                }
                            )
                        });
                    }
                );
            }
        }),
        cancelForbid: (0, a._)(function (e) {
            var that = this;
            if (e.detail && e.detail.uin) {
                return (0, a.f)(
                    (0, o.n)({
                        forbidUin: e.detail.uin
                    }),
                    function (o) {
                        if (o.success) {
                            (0, a.h)({
                                title: '已取消对"' + e.detail.nickName + '"的禁言',
                                icon: 'none'
                            });
                            var s = that.forbidInfo.total - 1;
                            that.setData(
                                {
                                    forbidInfo: t(
                                        t({}, that.forbidInfo),
                                        {},
                                        {
                                            list: that.forbidInfo.list.filter((t) => t.uin !== e.detail.uin),
                                            total: s >= 0 ? s : 0
                                        }
                                    )
                                },
                                () => {
                                    if (that.forbidInfo.list.length <= 6 && that.forbidInfo.hasMore) {
                                        that.getForbid();
                                    }
                                }
                            );
                        }
                    }
                );
            }
        })
    }
);
var { platform: u } = (0, a.b4)();
var c = 'android' === u;
var v = 'devtools' === u;
(0, i.p)({
    withTicket: true,
    mixins: [n, a.g0, o.o, h, d, l],
    pageProperties: o.p,
    lastAudienceSampleCnt: 0,
    lastLiveDurationSampleValue: 0,
    show: false,
    heartBeatId: null,
    go2LiveEdit: false,
    isContinue: false,
    liveRoomComponent: null,
    detached: false,
    retryTimeOutOfRecharge: null,
    pushedFlag: false,
    startPushedTime: 0,
    livingDuration: 0,
    msgHandler: null,
    showShareDialog: false,
    heartError: 0,
    intervalOut: 0,
    data: {
        start: void 0,
        liveInfo: void 0,
        res: void 0,
        mainOrderId: '',
        externalSourceId: '',
        showActivityBindPanel: false,
        onlineCount: 0,
        orderCount: 0,
        payed: 0,
        organizer: {},
        status: '',
        animate: 0,
        realtimeCount: 0,
        info: {
            newImage: (0, a.u)('wx/31b5')
        },
        showShare: false,
        realLiving: false,
        beginTime: 0,
        showSharePanel: false,
        shareParams: {},
        externalLinkData: {
            scene: 15,
            params: {}
        },
        isBackground: false,
        pushedFlag: false,
        isAndroid: c,
        isDevTools: v,
        pageSize: 50,
        maxSeqNo: null,
        submitButtonText: '跟团购买',
        showGoodsListPanel: false,
        isColoumTab: true,
        liveShowActivityVolist: [],
        ShareScene: {
            LIVE_SHARE: 18
        },
        userInfo: {},
        canShare: true,
        showConfirmModal: false,
        pushType: o.t.ALL,
        showEditTips: false,
        showShareTips: false,
        introGoodsInfo: {},
        isSelfCreate: false,
        liveShowConfigVo: {},
        isFromObs: false,
        liveStatus: null,
        roomId: '',
        fansCard: {},
        showFansCardDialog: false,
        liveCouponInfo: {},
        showPacketDetailPanel: false,
        hasRedPacketRecord: false
    },
    onShareAppMessage(e) {
        var { currentIndex: t = 0 } = (0, a.g)(e);
        var { start: i, res: o } = this;
        return this.$share({
            type: 18,
            currentIndex: t,
            defaultShareInfo: {
                title: '快来看我的直播吧！',
                path: a.L.liveRoom,
                params: {
                    roomId: i.roomId
                },
                imageUrl: o.liveImage || a.g1.imageUrl
            }
        });
    },
    onShow: (0, a._)(function () {
        var that = this;
        uni.setKeepScreenOn({
            keepScreenOn: true
        });
        that.show = true;
        that.setData({
            isBackground: false
        });
        return (0, a.d)(
            function () {
                if ('living' === that.status && that.start && that.start.showId) {
                    var { showId: t } = that.start;
                    return (0, a.f)(Promise.all([(0, o.y)(t), (0, o.z)(t)]), function () {
                        clearTimeout(that.heartBeatId);
                        that.heartBeat(t);
                        that.$infoByBatch({
                            msg: 'ktt_live_push',
                            data: {
                                operate: 'resume',
                                showId: t
                            }
                        });
                    });
                }
            },
            function () {
                return (0, a.d)(
                    function () {
                        if (that.go2LiveEdit) {
                            var { liveInfo: t } = that;
                            return (0, a.f)(
                                that.loadLiveBindActivityList({
                                    showId: t.showId,
                                    externalSourceId: t.externalSourceId
                                }),
                                function () {
                                    that.setShareConfig();
                                    that.go2LiveEdit = false;
                                }
                            );
                        }
                    },
                    function () {
                        if (that.hasShow && that.settingBackCaptainSubscribeTrack) {
                            that.settingBackCaptainSubscribeTrack();
                        }
                    }
                );
            }
        );
    }),
    onHide() {
        this.setData({
            isBackground: true
        });
        this.show = false;
        var { isFromObs: e, start: t } = this;
        if ('living' === this.status && !e && (null == t ? void 0 : t.showId)) {
            var { showId: a } = t;
            (0, o.v)({
                showId: a,
                type: 0
            });
            this.$infoByBatch({
                msg: 'ktt_live_push',
                data: {
                    operate: 'hide',
                    showId: a
                }
            });
        }
    },
    onLoad() {
        var that = this;
        var { publish_type: i, ktt_show_id: r, external_source_id: n } = this.$query;
        (0, a.g2)();
        i
            ? +i === o.P.OBS
                ? (this.setData({
                      isFromObs: true
                  }),
                  this.initObsLiveInfo())
                : (0, a.dz)({
                      url: a.L.liveRoom,
                      params: {
                          live_show_id: r,
                          live_extra_id: n
                      }
                  })
            : a.J.listen(
                  71,
                  (0, a._)(function (i) {
                      var { showInfo: o, externalSourceId: r, isContinue: n, liveImage: h, title: d } = i || {};
                      var { userInfo: l } = that;
                      var { roomId: u, showId: c } = o;
                      s.b.bindRoom(c);
                      that.isContinue = n;
                      return (0, a.f)(
                          that.$setDataAsync({
                              start: o,
                              status: 'living',
                              res: i,
                              externalSourceId: r,
                              liveInfo: t(
                                  t({}, o),
                                  {},
                                  {
                                      externalSourceId: r
                                  }
                              ),
                              shareParams: {
                                  shareScene: 18,
                                  mainImgUrl: h || l.avatar || a.et,
                                  roomId: u,
                                  path: a.L.liveRoom,
                                  params: {
                                      roomId: u,
                                      live_show_id: c,
                                      live_extra_id: r
                                  }
                              },
                              externalLinkData: {
                                  scene: 15,
                                  params: {
                                      roomId: u,
                                      live_show_id: c,
                                      live_extra_id: r,
                                      live_title: (0, a.eK)(d || '', 30) || ''
                                  }
                              }
                          }),
                          function () {
                              that.liveRoomComponent = a.w.createLivePusherContext();
                              that.liveRoomComponent.start();
                              return (0, a.f)(
                                  Promise.all([
                                      that.loadLiveBindActivityList({
                                          showId: c,
                                          externalSourceId: r
                                      }),
                                      that.loadShareCard()
                                  ]),
                                  function () {
                                      that.checkShowGuideTips();
                                      that.setShareConfig();
                                      that.intervalLiveCouponInfo();
                                      if (['dev', 'hutaojie', 'test'].indexOf(a.aC.env) > -1) {
                                          that.pushed();
                                      }
                                  }
                              );
                          }
                      );
                  })
              );
    },
    onUnload() {
        var { status: e, start: t } = this;
        if ('living' === e && (null == t ? void 0 : t.showId)) {
            this.logCurrentLiveShowBaseInfo();
            this.$infoByBatch({
                msg: 'ktt_live_push',
                data: {
                    operate: 'unload',
                    showId: (this.start || {}).showId || 0,
                    status: this.status
                }
            });
        }
        if (this.intervalOut) {
            clearInterval(this.intervalOut);
        }
        this.offListener();
        clearTimeout(this.heartBeatId);
        clearTimeout(this.retryTimeOutOfRecharge);
        this.$hideLoading();
        (0, a.g3)(false);
        this.detached = true;
    },
    alertBack() {
        var that = this;
        uni.showModal({
            title: '提示',
            content: '系统繁忙，请稍后尝试重新开播',
            showCancel: false,
            success() {
                that.back();
            }
        });
    },
    pushed() {
        this.pushedFlag ||
            ((this.startPushedTime = Date.now()),
            (this.livingDuration = 0),
            (this.pushedFlag = true),
            this.setData({
                pushedFlag: true
            }),
            this.started(this.res.showInfo));
    },
    started(e) {
        var { showId: t } = e || {};
        this.heartBeat(t);
        this.initListener();
        this.setData({
            status: 'living',
            start: e,
            realLiving: true,
            beginTime: +new Date()
        });
        if (this.isContinue) {
            this.enterRoom();
        }
        this.$impr({
            page_el_sn: 2681332
        });
    },
    initListener() {
        this.msgHandler ||
            ((this.msgHandler = (e) => {
                e.forEach((e) => {
                    var { message_type: a } = e;
                    if ('live_realtime_statistic' === a) {
                        var i = (e.message_data || {}).live_realtime_statistic_list || [];
                        var s = {};
                        var r = i.find((e) => '累计观看' === e.statistic_name);
                        if (r && r.statistic_value) {
                            s.realtimeCount = r.statistic_value;
                        }
                        var n = i.find((e) => 4 === e.statistic_id);
                        if (n && n.statistic_value) {
                            s.onlineCount = n.statistic_value;
                        }
                        var h = i.find((e) => 6 === e.statistic_id);
                        if (h && h.statistic_value) {
                            s.orderCount = h.statistic_value;
                        }
                        var d = i.find((e) => 3 === e.statistic_id);
                        if (d && d.statistic_value) {
                            s.payed = d.statistic_value;
                        }
                        this.setData(t({}, s));
                        var l = s.realtimeCount || 0;
                        var u = (0, o.w)(l, o.A);
                        if (l >= u && u > this.lastAudienceSampleCnt) {
                            this.logCurrentLiveShowBaseInfo(true);
                            this.lastAudienceSampleCnt = u;
                        }
                    }
                });
            }),
            s.b.onMulticast(
                {
                    groupId: (this.start || {}).showId
                },
                this.msgHandler
            ));
    },
    setShareConfig() {
        var { pushType: e } = this;
        switch (e) {
            case o.t.ALL:
            case o.t.NORMAL_CUSTOME:
            case o.t.HELP_SELL:
                (0, a.g4)();
                var t = e === o.t.HELP_SELL;
                (0, a.g3)(t);
                this.showShareGuideDialog();
                break;
            case o.t.SELF:
                (0, a.g2)();
        }
    },
    showShareGuideDialog() {
        this.showShareDialog ||
            (this.setData({
                showShare: true
            }),
            (this.showShareDialog = true));
    },
    offListener() {
        if (this.msgHandler) {
            s.b.offMulticast(
                {
                    groupId: (this.start || {}).showId
                },
                this.msgHandler
            );
        }
        s.b.unbindRoom((this.start || {}).showId);
    },
    loadShareCard: (0, a._)(function () {
        var that = this;
        var { shareParams: i } = that;
        return (0, a.f)(
            that.$prepareShare(
                {
                    cardMsgFromServer: i,
                    posterMsgFromServer: i
                },
                18
            ),
            function (a) {
                var { nextMessage: i, nextPoster: o } = a;
                i.imageUrls = (i.shareImages || []).map((e) => e.url);
                o.imageUrls = (o.shareImages || []).map((e) => e.url);
                that.setData({
                    'shareParams.multiShareParams.shareCard': t({}, i),
                    'shareParams.multiShareParams.sharePoster': t({}, o),
                    '$shareInfoMessageMap.18': i,
                    '$shareInfoPosterMap.18': o
                });
            }
        );
    }),
    heartBeat(e) {
        var that = this;
        if (!this.detached) {
            var i = this;
            clearTimeout(this.heartBeatId);
            this.heartBeatId = setTimeout(
                (0, a._)(function () {
                    var s = false;
                    var r = {};
                    that.livingDuration = Math.ceil((Date.now() - that.startPushedTime) / 60000);
                    return (0, a.n)(
                        (0, a.o)(
                            function () {
                                return (0, a.f)((0, o.z)(e), function (e) {
                                    r = e;
                                });
                            },
                            function () {
                                that.detached
                                    ? (s = true)
                                    : (that.$showToast({
                                          title: '网络异常',
                                          icon: 'none'
                                      }),
                                      (that.heartError = that.heartError || 0),
                                      (that.heartError += 1),
                                      that.heartError <= 5
                                          ? (that.heartBeat(e), (s = true))
                                          : (r = {
                                                stage: 2,
                                                reason: 'netdown'
                                            }));
                            }
                        ),
                        function (a) {
                            if (s) {
                                return a;
                            }
                            that.heartError = 0;
                            if (!that.detached) {
                                if (r && 1 === r.stage) {
                                    that.heartBeat(e);
                                    var n = (0, o.w)(that.livingDuration, o.E);
                                    if (that.livingDuration >= n && n > that.lastLiveDurationSampleValue) {
                                        that.logCurrentLiveShowBaseInfo(true);
                                        that.lastLiveDurationSampleValue = n;
                                    }
                                } else {
                                    r && 2 === r.stage
                                        ? (that.$infoByBatch({
                                              msg: 'ktt_live_push',
                                              data: {
                                                  operate: 'closed_by_heartBeat',
                                                  showId: that.start.showId,
                                                  reason: r.reason || 'normal'
                                              }
                                          }),
                                          that.logCurrentLiveShowBaseInfo(),
                                          that.$showToast({
                                              title: '直播已关闭',
                                              icon: 'none'
                                          }),
                                          that.setData({
                                              status: 'end'
                                          }),
                                          i.offListener())
                                        : that.$infoByBatch({
                                              msg: 'ktt_live_push',
                                              data: {
                                                  operate: 'unexcept_heartBeat',
                                                  showId: that.start.showId,
                                                  heartbeat_code: r ? r.stage : -999
                                              }
                                          });
                                }
                            }
                        }
                    );
                }),
                10000
            );
        }
    },
    enterRoom() {
        var { roomId: e, showId: t } = this.start || {};
        this.$baseRequest({
            url: '/api/sprite/live/enter',
            method: 'GET',
            $e: true,
            data: {
                room_id: e,
                show_id: t
            }
        }).catch(a.e);
    },
    end() {
        var that = this;
        uni.showModal({
            content: '确定关闭直播吗？',
            confirmColor: '#07C160',
            success(t) {
                if (t.confirm) {
                    that.liveRoomComponent.stop();
                    clearTimeout(that.heartBeatId);
                    that.logCurrentLiveShowBaseInfo();
                    that.setData({
                        prepare: {},
                        status: 'end'
                    });
                    (0, o.x)({
                        showId: that.start.showId
                    });
                    that.offListener();
                    that.$infoByBatch({
                        msg: 'ktt_live_push',
                        data: {
                            operate: 'closed_by_tap_end',
                            showId: (that.start || {}).showId
                        }
                    });
                }
            }
        });
    },
    back() {
        if (!this.detached && this.show) {
            (0, a.dy)();
        }
    },
    loadLiveBindActivityList: (0, a._)(function (e) {
        var { showId: i = '', externalSourceId: s = '' } = e;
        var that = this;
        return (0, a.f)(
            (0, o.B)({
                data: {
                    ktt_show_id: i,
                    need_billboard: true,
                    external_source_id: s,
                    need_check_enter_and_share: true
                }
            }).catch(a.e),
            function (e) {
                if (e && e.result) {
                    var { userInfoVo: i, liveShowConfigVo: s, canShare: n = true, billboardVo: h, isSelfCreate: d, status: l, roomId: u, fansCard: c } = e.result || {};
                    var { liveShowActivityVolist: v, listStyle: f, pushType: g = o.t.ALL } = s || {};
                    var m = null;
                    if (h) {
                        m = {};
                        var p = o.r[h.billboardId - 1];
                        m = t(t(t({}, h), p), h.billboardInfoVo);
                    }
                    that.setData({
                        organizer: i,
                        liveShowConfigVo: s,
                        liveShowActivityVolist: v,
                        isColoumTab: !f,
                        pushType: g,
                        currentNotice: m,
                        canShare: n,
                        isSelfCreate: d,
                        liveStatus: l,
                        roomId: u,
                        fansCard: c
                    });
                    (0, a.aE)(that.currentNotice) ||
                        that.setData({
                            livingNoticeVisible: true
                        });
                }
            }
        );
    }),
    showSharePanel() {
        var { showShare: e, pushType: t } = this;
        if (e) {
            this.closeShare();
        }
        var a = {};
        t === o.t.HELP_SELL ? (a.showConfirmModal = true) : (a.showSharePanel = true);
        this.setData(a);
        this.$click({
            page_el_sn: 2681332
        });
    },
    hideSharePanel() {
        this.setData({
            showSharePanel: false
        });
    },
    closeShare() {
        this.setData({
            showShare: false
        });
    },
    toggleGoodsList: (0, a._)(function () {
        var that = this;
        var { showGoodsListPanel: t, externalSourceId: i, start: o, showEditTips: s, introGoodsInfo: r } = that;
        return (0, a.d)(
            function () {
                if (!t) {
                    (0, a.i)({
                        title: '加载中...'
                    });
                    return (0, a.f)(
                        that.loadLiveBindActivityList({
                            showId: null == o ? void 0 : o.showId,
                            externalSourceId: i
                        }),
                        function () {
                            (0, a.j)();
                        }
                    );
                }
            },
            function () {
                if (s) {
                    a.w.setStorage({
                        key: '119',
                        data: true
                    });
                }
                that.setData({
                    showGoodsListPanel: !that.showGoodsListPanel,
                    showEditTips: false,
                    introGoodsInfo: r
                });
            }
        );
    }),
    handleEditActivity() {
        this.setData({
            showActivityBindPanel: !this.showActivityBindPanel
        });
    },
    handleRefreshLiveConfig() {
        var { liveInfo: e } = this;
        this.loadLiveBindActivityList({
            showId: null == e ? void 0 : e.showId,
            externalSourceId: null == e ? void 0 : e.externalSourceId
        });
        this.loadShareCard();
    },
    logCurrentLiveShowBaseInfo(t) {
        if (void 0 === t) {
            t = false;
        }
        var { start: i, realtimeCount: s, onlineCount: r, orderCount: n, payed: h } = this;
        var d = t ? '_' : '';
        (0, a.K)({
            type: 'live_show_base_info',
            tags: e(e({}, d + 'liveDuration', (0, o.w)(this.livingDuration, o.E)), d + 'liveAudienceDistribution', (0, o.w)(s, o.A)),
            fields: {
                accurateLiveDuration: this.livingDuration,
                accurateAudienceCnt: s,
                showId: null == i ? void 0 : i.showId,
                onlineCount: r,
                orderCount: n,
                payed: h
            }
        });
    },
    checkShowGuideTips() {
        var e = (0, a.aF)(() => a.w.getStorageSync('119'), null);
        this.setData({
            showEditTips: !e,
            showShareTips: !!e
        });
    },
    handleIntroGoods(e) {
        var { introGoodsInfo: t } = (0, a.g)(e);
        this.setData({
            introGoodsInfo: t
        });
    },
    nvBackOr2Index() {
        var { organizer: e } = this;
        (getCurrentPages() || []).length > 1
            ? (0, a.dy)()
            : e.userNo
            ? (0, a.dz)({
                  url: a.L.captain,
                  params: {
                      user_no: e.userNo
                  }
              })
            : (0, a.dz)({
                  url: a.L.index
              });
    },
    initObsLiveInfo: (0, a._)(function () {
        var that = this;
        return (0, a.o)(
            function () {
                var { ktt_show_id: t, external_source_id: i } = that.$query;
                return (0, a.f)(
                    that.loadLiveBindActivityList({
                        showId: t,
                        externalSourceId: i
                    }),
                    function () {
                        var r = false;
                        var { liveShowConfigVo: n, userInfo: h, liveStatus: d, isSelfCreate: l, roomId: u } = that;
                        return (0, a.d)(
                            function () {
                                if (d !== o.b.LIVING) {
                                    return (0, a.f)(
                                        (0, a.aj)({
                                            title: '当前直播已结束',
                                            icon: 'none',
                                            mask: true
                                        }),
                                        function () {
                                            that.nvBackOr2Index();
                                            r = true;
                                        }
                                    );
                                }
                            },
                            function (o) {
                                return r
                                    ? o
                                    : l
                                    ? (that.checkNeedSwitchProxyNo(),
                                      (0, a.f)(that.queryLivePlayInfo(u), function () {
                                          var o = {
                                              roomId: u,
                                              showId: t,
                                              externalSourceId: i
                                          };
                                          that.setData({
                                              start: o,
                                              status: 'living',
                                              realLiving: true,
                                              externalSourceId: i,
                                              performance: {
                                                  pageStartTime: Date.now(),
                                                  pageReadyTime: Date.now()
                                              },
                                              res: {
                                                  liveImage: n.cover
                                              },
                                              liveInfo: {
                                                  roomId: u,
                                                  showId: t,
                                                  externalSourceId: i
                                              },
                                              shareParams: {
                                                  shareScene: 18,
                                                  mainImgUrl: n.cover || h.avatar || a.et,
                                                  roomId: u,
                                                  path: a.L.liveRoom,
                                                  params: {
                                                      roomId: u,
                                                      live_show_id: t,
                                                      live_extra_id: i
                                                  }
                                              },
                                              externalLinkData: {
                                                  scene: 15,
                                                  params: {
                                                      roomId: u,
                                                      live_show_id: t,
                                                      live_extra_id: i,
                                                      live_title: (0, a.eK)(n.title || '', 30) || ''
                                                  }
                                              }
                                          });
                                          s.b.bindRoom(t);
                                          that.heartBeat(t);
                                          that.initListener();
                                          that.loadShareCard();
                                          that.checkShowGuideTips();
                                          that.setShareConfig();
                                          that.intervalLiveCouponInfo();
                                      }))
                                    : void (0, a.dz)({
                                          url: a.L.liveRoom,
                                          params: {
                                              live_show_id: t,
                                              live_extra_id: i
                                          }
                                      });
                            }
                        );
                    }
                );
            },
            function (t) {
                return (0, a.f)(
                    (0, a.aj)({
                        title: t.errorMsg || '请稍后重试',
                        icon: 'none',
                        mask: true
                    }),
                    function () {
                        that.nvBackOr2Index();
                    }
                );
            }
        );
    }),
    queryLivePlayInfo: (0, a._)(function (e) {
        var that = this;
        return (0, a.G)(
            (0, a.o)(
                function () {
                    var i = {
                        video_format: 0,
                        live_external_type: 'kuaituantuan',
                        page_from: r.P,
                        room_id: e
                    };
                    return (0, a.f)(
                        that.$baseRequest(
                            {
                                url: '/api/sprite/live/info',
                                method: 'GET',
                                $e: true
                            },
                            i
                        ),
                        function (e) {
                            if (e.result) {
                                var { playUrlList: a } = e.result;
                                that.setData({
                                    playUrlList: a
                                });
                            }
                        }
                    );
                },
                function (e) {
                    var { errorMsg: i, errorCode: o } = e;
                    return (0, a.D)(function () {
                        if (54001 !== o) {
                            return (0, a.f)(
                                (0, a.aj)({
                                    title: i
                                }),
                                function () {
                                    that.nvBackOr2Index();
                                }
                            );
                        }
                    });
                }
            )
        );
    }),
    checkNeedSwitchProxyNo() {
        var { organizer: e } = this;
        var { userNo: t, nickName: i } = e;
        var o = this.$getCurrentUserNo();
        var s = (0, a.ae)();
        if (t !== o) {
            this.$showToast({
                title: s === t ? '身份切换回自己' : '身份切换到' + i + '(管理员)'
            });
            this.$switchUserNo(t);
        }
    },
    handleShowFansCardDialog() {
        this.setData({
            showFansCardDialog: !this.showFansCardDialog
        });
    },
    intervalLiveCouponInfo: (0, a._)(function () {
        var that = this;
        if (that.intervalOut) {
            clearInterval(that.intervalOut);
        }
        return (0, a.f)(that.queryLiveCouponInfo(), function () {
            that.intervalOut = setInterval(() => {
                that.liveCouponInfo.eventNo ? that.queryLiveCouponInfo() : that.intervalOut && clearInterval(that.intervalOut);
            }, 3000);
        });
    }),
    queryLiveCouponInfo() {
        var { liveInfo: e } = this;
        var t = this.$getCurrentUserNo();
        return this.$baseRequest({
            url: '/api/ktt_group/live_show/red_packet/query_coupon_info',
            $c: true,
            $e: true,
            data: {
                ktt_show_id: null == e ? void 0 : e.showId,
                owner_user_no: t
            }
        })
            .then((e) => {
                var { result: t } = e;
                var { hadRedPacket: a, eventNo: i } = t || {};
                this.setData({
                    liveCouponInfo: {
                        hadRedPacket: a,
                        eventNo: i
                    }
                });
            })
            .catch(a.e);
    },
    handleShowPacketDetail() {
        this.setData({
            showPacketDetailPanel: !this.showPacketDetailPanel
        });
    },
    handSetleLivePacket() {
        var { hasRedPacketRecord: e, liveCouponInfo: t } = this;
        e || (null == t ? void 0 : t.eventNo)
            ? this.setData({
                  showRecordPanel: true
              })
            : this.setData({
                  showRedPacketSet: true
              });
    },
    closeRedPacketRecordPanel() {
        this.setData({
            showRecordPanel: false
        });
    },
    changeRedPacketRecord(e) {
        var { hasRedPacketRecord: t } = (0, a.g)(e);
        this.setData({
            hasRedPacketRecord: t
        });
    },
    handleCreateNewPacket() {
        this.setData({
            showRecordPanel: false,
            showRedPacketSet: true
        });
    },
    closeSetPanel() {
        this.setData({
            showRedPacketSet: false
        });
    },
    createNewPacketSuccess() {
        this.setData({
            showRedPacketSet: false,
            hasRedPacketRecord: true
        });
        this.intervalLiveCouponInfo();
    }
});
</script>
<style>
.b1n {
    z-index: 50;
}
.b1n .b1o {
    opacity: 0.7;
}
.b1p {
    bottom: 0;
    height: 100%;
    justify-content: flex-start;
    position: absolute;
    top: 0;
}
.b1p,
.b1p .b1q {
    align-items: stretch;
    display: flex;
    flex-direction: column;
    width: 100%;
}
.b1p .b1q {
    height: 400rpx;
    justify-content: flex-end;
    margin-bottom: -100rpx;
}
.b1p .b1q .b1r {
    align-items: center;
    color: #fff;
    display: flex;
    flex-direction: row;
    font-size: 24rpx;
    font-weight: 400;
    justify-content: center;
    line-height: 24rpx;
    margin-bottom: 32rpx;
    text-align: center;
    width: 100%;
}
.b1p .b1q .b1r image {
    height: 40rpx;
    margin-right: 8rpx;
    width: 40rpx;
}
.b1p .b1q .b1s {
    border-bottom: 4rpx dashed #fff;
    height: 4rpx;
    position: absolute;
    width: 100%;
}
.b1p .b1t {
    height: 765rpx;
    width: 750rpx;
}
.b1p .b1t .b1u {
    height: 220rpx;
    width: 168rpx;
    z-index: 100;
}
.b1p .b1v {
    border-top: 4rpx dashed #fff;
    height: 600rpx;
    width: 100%;
}
.s7 {
    background-color: #fff;
    background-image: url('data:image/jpg;base64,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RQQASgQAiiAECwAEBAACUAIBQtlAKAUJQAUAIKAAQAAgAABAooCAUARQCgoAEAAoRAAsBAQKIAQEABBQLAAQUPq5oBQChBQAChAAAABAAAQABQAQUAogUAoBQIABRIAgUQEBFAgBACAEoFgAAofVzQCgAoCUAAoCACAAAgACggigCgJQCgRQCgFEAogEQKBAQLACAgBACWgQAAVAD7uRQUAFAQUAABAAABAACBQQFAAFQCgFgUAoAgFAEgFEBARQICAgBALYACACgB93IoBQAUIKAABQIAIACAAKEAAAACoKBFAKACwCiAQCwEBAsAICAgFsAIABUAAOlyKACgAqAACgUCCAAEAACwQAAKAAlBRAoBQBAKAEQKICAigQEBAQWwAAgFAADpcgUAoFBJQBQAAIABAACAAKEAACgIKCgQKAUQCgCAkoEBAsBAQAlCKBABUAAAOtyBQAUUEgoFAAAgEAAIAAQKEAAUAJQUAsAUAQCgAQSwAgIogICAlCKAIBQAAA66yAKACgAIKCAoCQAAgAIAAAoAQBQCoBRFCgCgQAICSgQECwEFQEBACUBAoAAUO1yABQAUAIAAACACAAgABAAoARQCgIKCwC0AAQABBLACAiiEFQEBACUAIoAoFDtcgACgAoCAAAACIABAAQKAICgARQCgFBRAFAEAQALAQEBCKICAgJQEAAFAADvYAAKAAUIAABAAgEABAAsAAAALAoBQCgRQABAAgCiEAIQLAQEICUAIABQAoO9AgAoAAKAgAEABAgEACwAAAAAFECgFBRAAoECAKICAgICLAQVAQEAAJQAFANFAgAFAABQkAABAAggAIoAEAABQBFBQCgQKABAAigQEBAQiiAlCEAIABQAAFO9UAIBQAAAAgAgAAIAQAEAAAABRAoBQUQAAAEAogICAhAQlCAiiAUIAAAUA0UKAgAoAAACACAAEAIACAAEABQBFAKCgQKAABAiiAgBCAhBUBAsBBQgAKAAU0UBQgAFAAACCAAEABAAQAEAAAKACwBQCgQAAChEBAQEFQgIQEBBQgAAFAtANIBQgAFAAACCAAEAIACAEAAAAAKBFABQCwAACwQICAhBUBCAgICUBAABVCgU0gJQoIAKCFAIAgAEBAAQAgAAAAABRAFABRAAAKICAgICAhAQlCAgABBQoBQDUoJQoIAKCAAAIAIAQAgBAAQAAAoALAAFAECgECgQEBAQEICEFQEBAABQAoKDUAUKCAAAAAAgAgIACAEAIAAAACgQBQCgQAACwAgICAhAQlCAgIgVAoAoBQU1AFCggAAAAAIBACAEAIAQAAgBQACwAKACwBAAogBAQgIQEFQEIAkFAoAAoKDWAUAAAQAAAFAkBAAQEABACAAAFEAUKBQBIAAIoEAIkBCAlCEBACUIAACgFC01gFAAAEAAABQJAQAEBAAQAgAAAEUALQACyCAAKICAiCEBBUICAgJQAAAFBQtNYBQAABAAAAAEBAglAQAECiICgABAFABQABAAgBAkBCAlCEBAQVAQAAFABSg2KBQAABAAAAAgBAglCAAgCwICgABAAoABQBAgAICIICEFQgICAlCAAAAoBQU2KBRAAKAACAACAEAIAQUIAQAAQAAAAKAABAAgBAkBCUICEBBUCQAAAKBQUA2qBRAAKAACAACAEAIAQUIAQAAQAAAAAKABAEAICIIQVAQEICUIgAAAKAKCg2S0FACgCgSBUEABUBACAgAIAQAAAAAAAAAQAAIAQJBUICAhAQWQEAAABQCgqjZLQCgKBQBIFCQAFQEAICAEAIAAAAAAAAABAAEAICIJUBAQgICWAQAAAAoBQtNktBQBKKAAAggABAQAVAQAgIAAQAAAFAAEACAAECQEFQEICIIQUIACAFAKAUFNk1QUAS0AAAIBAAQEAFQEAICAAEAAAABQBAgAAICIICUICECQEFQAEAAKAUFBTZNURQCgKAAAIAAkAICAEFQKIACAAAIAEAAAACAAgIglQEBCIIBUABAAUAFBQU2TVECgoCgAACAAJACAEBBUCiAAgAACABAAAEAABAQJBUBCAiCAVACAAoAKAUFNmdUAoEtAAAABABUBAAQEBACAAgAAAAAACCAAAgICIICUIggICAVAAAUIKoFBTZnVBQCygAAAAQAVACAEBAQAgBAAAQAAAAIAABACECCAlQJAQAgJQAAoCCqKAU2Z1QUQKAooBAACAAgIBUBAQAgAIAACAAAAAIAIAQECQAlQJAQAgFggKAACqKCg2Z1QUQKAtAAIACAAgIBUBACAgAIAACAAAAAIBAAQECQEFQJAQAgFgAAAoCigoNmNUFAKCwCgAQAEFCAgBAQAgIBQgAIAAAAAAggAICIIAQlgEBACIAFAAUAFBQo2Y1QUFALAKAAIAQUICAEBACAgFAQAEAAAAACQAEAIggICWCAEACQAUAKACgFCjZi0LRFAKAAoAEAICAVBAlCAigQAEABAgAAAAVACIAICIICAlgEACQAoAABRQoBTXjVC0RQUAAKABACAEFQQJQgIogABAAQIAAAAFQECAQECCEAJYBAAgAAAAoFUFANeNUS0FBQAAoAEAIAQEAICKJQgABAAQAAAIABAQWAQECCECCAVAAgAAAoBQAUVTVjVLKKAUAAKABAQAEBAQAiiUIAAQAgAAACACAEFggIAkBAggFCAIABQACgFALQ1c9UoKooEAAABbACAEBAQAiiAgAJQAgAAACAQAgCCUIAkBAggAJQIBQACgFABQDVjVKCqKBAAAAWiAgBAQEBAogIACUAIAAAAggAIAglQAJAQIBABQIAAKACgFAKDTjVKCwKoAAAAAgIolCAEBAsBAACAEAFAAAkABAAkBBQJAQIAIAgAAVQAUAoBQDTjVKCwKoAAAAEAIolCAEIAsBACAAEAFAACIABAAkBBQiAQIAIAgAFFAUFABQCg0YtKosCgAKAABACAiiUICALAQEAAIAAACUCACAIBAQWCAECAAAgAAFAKBVAKADRi0qiwKAAoAAEBACKJUAICKBAQAgAAAAJQIBAAggIBYIAQIAACAAUAoBRQoAKDvi0qiwKAAAAoEBAQVAsBAQAiiAEAAAAIAgUBAAggJQJAAkAACAACgFAKgFALQA741QtLAFAAACiAEBCUCwgIAQLAAQAAAgACBQgACQAlAkACQAAIABQCgoCUAoFUA7Y1QURQtAAABAQKICVACECiAgAIAoEAACABUAAIgEFCIAIgAAIAKAUJQCgFALQFOuNClEUKBQAQAECwEFQgBAsBAQAALAAAAggFAAQIIBQiAQIAACAUAoCUFAKAUUKDpjVKCwKAAAoEAJQhAsBACECiAEAAAAIABQAECAQAWQAJAAAgAoBQUIKAUFAFUA6Y1QURQUAAKICAlCAiiAgICKBAAAQAAAAUBAAggAJYAIgAAIAKAUFCCgoKAUUBT6xaUoUUAAAAgIFgICAgWEAIAKglCgAAAIAAEAgoEgAIEAABABQUBKCgoKAUChQfWKKULQCgAgBACLAQEBAsBACAUEolAAAAAAAkAFCIBAAgEBQgAoKAlBQUFAKBVALm0RSgFACgQAgICEFsBAQEACwAAAAKACACAAUIgEACAQAWBFAKAlBQUFBQUAtAC5osCgoACgCAgICEFsBAQAgCiAAAAKACAACAUCQAAiAABYECgoCUFBQUoBQC0AGaKUAsAAAQUICKIQEBAQKIAACKAAAKAQUAACQAAiBQJACgAqACwKUFBQUFFCgAmbQUFEAAAQUICLAQEBAQKIAAQKKAAAABQAECACAIJQIAAKAlALAoKUFBQC0BQD5yoWgFAABACAgIKgICEUAQABQICgAAAAAAAgQKgAQAAEAFBQCgpQUFBQUAFB8ZULQCgAEAICAEJQgIAsBAAAoAAAAAoBAAACIFACIAACCgFAKClBQUFBQCgA+IoKAAUgABAQEBARRASgIAFAACAAUAUACwQAAAgQAAEAAoBQClBQUFBQUBBaHPNFBQAAAQAgICAgWAgoQABQAAgAFFAAAsAAgABEAABABQCgFKCgoKCgoASihzzRQCgAAEBAShAQEAICABRACgBQBQAAAAACBAABKBABQAUCSgoKUFUVAKKoAByzaCgAAAAgBKEICAEAIAFEAKAFAAoAAAAAAQQAChEFAABQWQUFBQVRUFAqgAHKWgAoAQCAEBACCoCAEUCAAABaACgCAAAoAAAQBAAAAQCgoBQUFKCgFAKAAcpRQACkQACAgBAShACBQIAAAVQABQIAACgAAAASAAABKACgoKCgoKCgAoAByABYCgAIAQAgICAEAqCAAUAUAAFUAAAAAEAAAgoAJAKKFgCgoKCgFBQCigBxigCAoAACAEBAQAgAqCAAUACgAoUAAUAABIAAAKEAkFAoWBQCgoKCgFAKKAHGBQAAACBAIKgBAQAAgUAAAUABaAAWAoAACABAAAIUAAoAKCgoBQUAoBQEHGUCgAAgAQQEoCAEAIAFAAAFAAWgACKKAAAAgQAAAAAUAFAKAUFAKCgAFQcVCAsAAAAgBACAgAIKAACAKFAFAAKAAAAAACAABAAKAAUAoKAUAoBQAKpxlCAsAAAEAIAQAgABKAACKAFAoABQAAAAAAAQABAKAAAUAoBQCgoAKAKHKAAAAAIACCwQAgAAIAFAoAAKFFAAgAAKAABAAAAAAAKAIoBQCgFoAAUHGKAAAACAAgsEAIAAAAFAAAoAUUACBQAKAgAQAAAAAAUAFgAUAoAqgAAHIoAgKAEQAQAgABAAAAAAFFABQAACgAAAAAgAAAABUAAoAKACgBRQAEHNQAgKAEQAQAEAAIAAAAUBQAKAAUAAAAAAAEAAAAKEAAoAKACgBRQAEHNQAQAAQAAgAIKAAEABQAACiUAUAAAAAAAAABAAAAABQACgAoABQKAHOUAEAAAgABAAKgAAAAABQAJRQAACgAAAAgAAQAAAAUAAAoAKAAAWgBzigEAAAAIKAEAQAAFAAAAAoAKAAJQAAAQKAAAAgABQAACgAAoAAAKAfEAAAACAAUIAAgEACgCgAAAFAABRKAAACBQgAAAAAAAKAAAUAAAFAAPmAABKAAEAAQAAQAAAAAoUAAAUAAoAABAAACAAAAoQAACgAAAAoAABJQBAKAAEAAQAAQAAAAoAUAAACgAAAAAAAEAAABQEAAAAoAAAAAABFAAAAEAQAAAQAAAAAFAAAAUAAUAAAAgAAAQAAAAAUAAAAoAAAABFAAAAgAQAAACAAAAAoAAAAUCgAAAAAAEAAQAAAAAAUAAAAAAoABFAAAAEQAAAACAAAAAoAAAABQAAAAAAAAQAAAAAAAACgBQAAACgElAAAABAIAAACAAAAFAAAAKAAAAAAAAAAAAQAAAAAAooAAAAAAAWUAAQBAAAAIAAAAAAAAAUAAAAAAAAAAAAAAAAAACwAAAAAAAAAWaAAABAABAAAAAAAAAAAAAUAAAAAAAAAgAAAAAAAsAAAFAAAAABZoAEAAAgAAABAAEAChZQAoIAAAAAAAAAAAAABAoAAAAAAAAAAAAAfU0ACQAAAAEAAAACABQSgBQsAAAAAAAAAAAACAIFAAAAAAACgAAAAA+pQAABAAAAAQBAAAAAoWAAtCAAAAAAAAAAsAAAAAgAAAABQAAAAAAfUoAAAgAAAAACAAAABQQAFoQAAAAAAAAAFgAAEAAAAAAAAAAAAAAPuUAAACAAAABAAAAAAoAIACgAlAAACgQAAAAACAAAAoIAAAAAAAAAfcoAAAAAAgACAAAAABQAQKBQASgAABQIAIAAAAAAAAAAAAAAAAAAD7lAAEAAAAAQAAKAAAAAACAAoAAAAAAAAACAAAAAAAAAAAAAAAAHSUCAAAAAABAIAKAAAAAAogAKAAAAAAAEAAAAAAAAAAAAAAAAAAB0lgAAAAAQAASgAAAAAAAAKAAAAAAAAQAAAAAAAAAAABAAAAAAAB9zQAAAAAIAIBQAAAAAAAAAAFAAAAIAAAAAAAAAAAAAAgAAAAAAA+5oAAAEAAAEoAAAAAAAAAAAAAUAEAAAAAAAAAAQAAAAAAAAAAAAfc0AAACAAACUAAAAAAAAAAAAKAAAQAAAAAAAAAIAAAAAAAAAAAAOk0ACAAQAUAAIAAAAAACgAAAAAAAAAAAAgAACAAAAAAAAAAAAAADpNAAgAEAFAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAA+5QAAAoQAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAB//xAAfEAEAAgIDAQADAAAAAAAAAAARABAgMEBQYHCgsMD/2gAIAQEAAQIAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVViqqqqrkqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqxVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVWKqq0sVVVVVVVVVVVV0KqsVVVVVVVVVVVVVVVVVVVVVVVVVbVVirk0xVVVVbVaVpVpVVVVXNVVbVaVttVVVVVVVaVwY2rSrgrmqqtqrSuCrFVpbWMWK4qtK6ldqrgrguxp+hrFYq2qqq4sWK00qqqqtuhYup/UbAUfNT5WaTSeGMTih44MTI8ScUPGmgCBR4M4BQGgoPCAGJZtO2NBmAUENAFHYlmRgAAAQoohqDvSw3ENB3ZRkWFAZEId2cAIQO5MzExCAAGAQAMjuyiGgKKMg8IZBgUeRDWdEYh3Jyjszqztz4IHzw/vknF+Uvn3N9I6l71pdDS4vknW63t3Ft1LqXvlVjTarxHvXQ5uK5Oh6pVVVVi2xwVxXwiqqq2q2uL26qqqqtsWnU5PRri06VtVVVwbY+AWLFVpViqrueE9I0qxVVVi28x4rasWLGlVVVVVjHBpe8claVfEtsWOCqrFY7V7NcWLS4Lseudyqqrbbbm8p4LwXJp820/M3Jcnp3nscH8BI4YAAAZhwQ5p9BAKCgAgAAAAAEAAAAAAACwDA5AQAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8QAFBABAAAAAAAAAAAAAAAAAAAA4P/aAAgBAQADPwAVFf/EABQRAQAAAAAAAAAAAAAAAAAAAOD/2gAIAQIBAT8AFRX/xAAUEQEAAAAAAAAAAAAAAAAAAADg/9oACAEDAQE/ABUV/9k=);background-position:50%;background-repeat:no-repeat;background-size:cover;height:110vh;left:-5vw;position:absolute;top:-5vh;width:110vw}.b1y{background-color:rgba(0,0,0,.4);bottom:0;left:0;right:0;top:0;z-index:29999}.b1y,.b1z{position:fixed}.b1z{background:#fff;border-radius:16rpx;height:536rpx;left:50%;top:50%;transform:translate(-50%,-50%);width:580rpx;z-index:30000}.b1z .b10{height:148rpx;margin-left:216rpx;margin-top:80rpx;width:148rpx}.b1z .b11{color:#151516;font-size:34rpx;font-weight:600}.b1z .b11,.b1z .h1{margin-top:24rpx;text-align:center}.b1z .h1{color:#58595b;font-size:26rpx}.b1z .b-{background-color:#07c160;border-radius:8rpx;color:#fff;font-size:34rpx;line-height:90rpx;margin-left:40rpx;margin-top:42rpx;text-align:center;width:500rpx}.b1z .b-,.b1z .b-::after{border:none}.g0{background:url(https://promotion.pddpic.com/promo/ktt/wx/f8f8.png.slim.png')
        50%no-repeat;
    background-size: 30rpx;
    height: 96rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 96rpx;
}
.b12 {
    background: linear-gradient(#000, hsla(0, 0%, 100%, 0));
    top: 0;
}
.b12,
.b13 {
    height: 588rpx;
    left: 0;
    opacity: 0.4;
    position: absolute;
    width: 100%;
}
.b13 {
    background: linear-gradient(hsla(0, 0%, 100%, 0), #000);
    bottom: 0;
}
.at {
    height: 100%;
    left: 0;
    overflow: hidden;
    position: absolute;
    top: 0;
    width: 100%;
    z-index: 2;
}
.at6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/780f.png.slim.png');
    background-size: cover;
    position: fixed;
    right: 24rpx;
    top: 269rpx;
    z-index: 101;
}
.at6,
.b14 {
    background-repeat: no-repeat;
    height: 108rpx;
    width: 108rpx;
}
.b14 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6f68.png.slim.png');
    background-position: 50%;
    background-size: contain;
    margin: 24rpx 0 0 24rpx;
    z-index: 99;
}
</style>
