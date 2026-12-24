<template>
    <view>
        <r style="display: contents">
            <v class="dd">
                <v class="b17" :style="liveInfo.status === LIVE_STATUS.PLAYING ? liveInfo.coverStyle : ''"></v>
                <block v-if="isNotStart">
                    <el hideHeader immersiveBack :showHeader="false"></el>
                    <v class="b16">
                        <g4
                            :avatar="organizer.avatar"
                            @end="initLive"
                            :endTime="liveShowConfigVo.liveShowStartTime"
                            :externalSourceId="liveInfo.externalSourceId"
                            :liveShowStartTime="liveShowConfigVo.liveShowStartTime"
                            :nickName="organizer.nickName"
                            :ownerUserNo="organizer.userNo"
                            :reserveRedPacketVo="reserveRedPacketVo"
                            :showCustomSubscribe="showCustomSubscribe"
                            :showId="liveInfo.showId"
                            :subscribeAccept="isSubscribeNotify"
                            :title="liveShowConfigVo.title"
                        ></g4>
                    </v>
                </block>
                <block v-else>
                    <hm :display="toastInfo.displayToast" :toastMessage="toastInfo.toastMessage" :topValueInFixedPosition="toastInfo.topValueInFixedPosition"></hm>
                    <v :class="'b19 ' + (liveTip.visible ? 'aiq' : '')">
                        <g externalClass="aio" :src="liveTip.icon"></g>
                        <v class="aip">{{ liveTip.desc }}</v>
                    </v>
                    <view v-if="!isClearScreen">
                        <hl customeHome @onHome="handle2Captain">
                            <hn
                                :audienceCountTip="audienceCountTip"
                                @changeSubscribed="changeSubscribed"
                                @subscribeLive="triggerSubscribe"
                                :isSubscribed="isSubscribed"
                                :organizer="organizer"
                                slot="nav-item"
                                v-if="organizer.userNo"
                            ></hn>
                        </hl>
                    </view>
                    <block v-if="liveInfo.status === LIVE_STATUS.PLAYING">
                        <hk class="at" :liveInfo="liveInfo" :performance="performance" :playUrlList="playUrlList" v-if="canEnter"></hk>
                        <v
                            @tap.native="toggleClearScreen"
                            :class="'b1_ ' + (isClearScreen ? 'b1-' : '')"
                            :style="'top: ' + (isClearScreen ? 0 : $appData.headerInfo.navBarHeight + 20) + 'px;'"
                        ></v>
                        <view v-if="!isClearScreen">
                            <ho :chatList="liveInfo.chatMessageList" :live="liveInfo" :showId="liveInfo.showId" :userInfo="userInfo"></ho>
                        </view>
                        <hr
                            @showGoodsList="toggleGoodsList"
                            @showIntroDetail="showIntroGoods"
                            :goodsCount="goodsCount"
                            :goodsList="displayGoodsList"
                            :goodsStatusTipList="goodsStatusTipList"
                        />
                        <hs
                            @close="closeToast"
                            @subscribeLive="subscribeLive"
                            :isSubscribed="isSubscribed"
                            :needGoToMpSubscribe="needGoToMpSubscribe"
                            v-if="isNeedToast && canEnter"
                        ></hs>
                    </block>
                    <hp
                        @refreshLive="refreshLive"
                        :liveInfo="liveInfo"
                        :organizer="organizer"
                        v-else-if="liveInfo.status === LIVE_STATUS.END || liveInfo.status === LIVE_STATUS.NETWORKDOWN"
                    ></hp>
                    <v @tap.native="handleShowFansCardDialog" class="at6" v-if="fansCard.cardUrl"></v>
                </block>
                <block v-if="liveInfo.status === LIVE_STATUS.PLAYING || isNotStart">
                    <hh :showConfirmModal="showConfirmModal"></hh>
                    <hf
                        @hideGoodsListPanel="toggleGoodsList($event, { tagId: 'shopping-card' })"
                        id="shopping-card"
                        :introGoodsInfo="introGoodsInfo"
                        :isColoumTab="isColoumTab"
                        :isHelpCommander="isHelpSell"
                        :liveInfo="liveInfo"
                        :liveShowActivityVolist="liveShowActivityVolist"
                        :show="showGoodsListPanel"
                    ></hf>
                    <hg @onShowGoodsList="toggleGoodsList" :goodsCount="goodsCount" :trackInfo="redBoxTrackingInfo"></hg>
                    <view v-if="!isClearScreen">
                        <hq @showSharePanel="showSharePanel" :showTip="showShareTips" v-if="canShare && canEnter"></hq>
                    </view>
                </block>
            </v>
            <eu supportPreview @close="hideSharePanel" :preLoad="false" :shareParams="shareParams" :show="showSharePanel"></eu>
            <v
                class="b15"
                :style="'left: ' + (currentNotice.positionX + 16 > 582 ? 582 : currentNotice.positionX + 16) + 'rpx;top: ' + (currentNotice.positionY + 200) + 'rpx;'"
                v-if="currentNotice && liveInfo.status === LIVE_STATUS.PLAYING"
            >
                <hc :item="currentNotice"></hc>
            </v>
            <bp @onSubscribeChange="onSubscribeChange($event, { tagId: 'follow' })" id="follow" :locationSubscribeMessage="$gray.locationSubscribeMessage" useExternal="0"></bp>
            <f7 @close="closeFansCardDialog" :fansCard="fansCard" v-if="showFansCardDialog"></f7>
            <ht
                @changeSubscribed="changeSubscribed"
                @toggleGoodsList="toggleGoodsList"
                :isSubscribed="isSubscribed"
                :locationSubscribeMessage="$gray.locationSubscribeMessage"
                :ownerUserNo="organizer.userNo"
                :showId="liveInfo.showId"
                v-if="liveInfo.status === LIVE_STATUS.PLAYING"
            ></ht>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var o = require('../../$/a5');
var a = require('../../$/la');
var s = require('../../$/g1');
var r = require('../../$/g0');
var n = require('../../$/g2');
var d = require('../../c');
var l = require('../../$/h8');
var u = require('../../$/jq');
var h = require('../../$/k9');
var c = require('../../$/k6');
var v = require('../../$/k8');
var p = require('../../$/n');
var m = require('../../$/k');
(0, o.p)({
    pageProperties: d.H,
    mixins: [d.o, i.g0, p.l, m.a],
    activityNoList: [],
    pageStartTime: 0,
    redPageNum: 0,
    options: {},
    loaded: false,
    cancelKttLivingMessage: null,
    hasShowGoodsTips: false,
    hasShowShareTips: false,
    msgHandler: null,
    msgUniHandler: null,
    toastId: null,
    shareMessage: false,
    isShareInvited: false,
    hasOpenRedBox: false,
    enterLiveRoomTime: null,
    maxSeqNo: '',
    shareRquesting: false,
    shoppingCartComp: null,
    data: {
        LIVE_STATUS: s.L,
        liveInfo: {},
        userInfo: {},
        toastInfo: null,
        liveTip: null,
        performance: null,
        goodsCount: 0,
        audienceCountTip: '',
        playUrlList: [],
        displayGoodsList: [],
        showShareTips: false,
        showGoodsTips: false,
        showSharePanel: false,
        shareParams: {},
        isNeedToast: false,
        isSubscribed: false,
        needGoToMpSubscribe: false,
        mpArticleUrl: '',
        organizer: {},
        submitButtonText: '跟团购买',
        showGoodsListPanel: false,
        liveShowConfigVo: {},
        liveShowActivityVolist: [],
        isColoumTab: true,
        isHelpSell: false,
        canShare: true,
        canEnter: true,
        showConfirmModal: false,
        pushType: d.t.ALL,
        $gray: {
            locationSubscribeMessage: false
        },
        isNotStart: false,
        showCustomSubscribe: true,
        introGoodsInfo: {},
        isClearScreen: false,
        fansCard: {},
        showFansCardDialog: false,
        reserveRedPacketVo: {}
    },
    onLoad: (0, i._)(function (e) {
        var o;
        var that = this;
        if (uni.onError) {
            uni.onError(that.errorHandler);
        }
        var s = (0, i.g5)();
        if (s) {
            that.$switchUserNo(s);
        }
        that.pageStartTime = Date.now();
        that.redPageNum = 1;
        that.cancelKttLivingMessage = i.J.listen(190, (e) => {
            that.bw(e);
        });
        var r = {};
        var n = e.scene || '';
        n = decodeURIComponent(n);
        return (0, i.d)(
            function () {
                if (n) {
                    return (0, i.D)(function () {
                        if ('t=' === n.slice(0, 2)) {
                            var e = n.slice(2);
                            return (0, i.f)(that.queryTicketInfo(e), function (e) {
                                r = e;
                                (0, i.K)({
                                    type: 'live_audience',
                                    tags: {
                                        liveAudience: 'poster'
                                    }
                                });
                            });
                        }
                        r = {
                            roomId: n
                        };
                    });
                }
            },
            function () {
                var {
                    activityNoInfo: s = '',
                    roomId: n = '',
                    redEnvelopeEncrypt: d = '',
                    live_show_id: l,
                    live_extra_id: u,
                    external_source_id: h,
                    ref_share_channel: c,
                    _x_sid: v
                } = e || {};
                that.options = t(
                    {
                        roomId: n || '',
                        redEnvelopeEncrypt: decodeURIComponent(d || ''),
                        liveShowId: l || '',
                        liveExtraId: decodeURIComponent(u || h || ''),
                        activityNoInfo: s
                    },
                    r
                );
                var p = that.getCaptianUserNo();
                return (0, i.d)(
                    function () {
                        if (p) {
                            return (0, i.f)(that.queryLiveShowAvalibleRoom(p), function (e) {
                                if (e) {
                                    var { roomId: t, kttShowId: i } = e;
                                    that.options.roomId = t;
                                    that.options.liveShowId = i;
                                }
                            });
                        }
                    },
                    function () {
                        var t = false;
                        return (0, i.d)(
                            function () {
                                if (!(null === (o = that.options) || void 0 === o ? void 0 : o.roomId)) {
                                    return (0, i.f)(
                                        (0, i.aj)({
                                            title: '直播已结束',
                                            icon: 'none',
                                            mask: true
                                        }),
                                        function () {
                                            (getCurrentPages() || []).length > 1
                                                ? (0, i.dy)()
                                                : (0, i.dz)({
                                                      url: i.L.index
                                                  });
                                            t = true;
                                        }
                                    );
                                }
                            },
                            function (o) {
                                return t
                                    ? o
                                    : (that.$setBizSn(that.options.liveShowId),
                                      that.i({
                                          _x_group_user_no: (0, i.k)(e, '_x_group_user_no') || (0, i.k)(r, 'transparentParams._x_group_user_no')
                                      }),
                                      (0, i.g2)(),
                                      (0, i.f)(that.initLive(), function () {
                                          that.loaded = true;
                                          c
                                              ? (0, i.K)({
                                                    type: 'live_audience',
                                                    tags: {
                                                        liveAudience: c
                                                    }
                                                })
                                              : 'service_live' === v &&
                                                (0, i.K)({
                                                    type: 'live_audience',
                                                    tags: {
                                                        liveAudience: 'officialAccount'
                                                    }
                                                });
                                      }));
                            }
                        );
                    }
                );
            }
        );
    }),
    initLive: (0, i._)(function () {
        var that = this;
        return (0, i.f)(that.checkLiveStatusAndConfigInfo(), function () {
            var { isNotStart: t } = that;
            return (0, i.D)(function () {
                if (!t) {
                    return (0, i.a8)(that.loadPage());
                }
                that.initCustomeAuth();
            });
        });
    }),
    queryTicketInfo: (0, i._)(function (e) {
        return (0, i.f)(
            (0, i.b)(
                t(
                    t({}, u.q),
                    {},
                    {
                        data: {
                            ticket: e
                        }
                    }
                )
            ).catch(i.e),
            function (e) {
                if (e) {
                    var { extra: t = {}, transparentParams: i } = e;
                    return {
                        roomId: t.roomId || i.roomId || '',
                        liveExtraId: i.liveExtraId || '',
                        liveShowId: i.liveShowId || ''
                    };
                }
                return {};
            }
        );
    }),
    onReady() {
        this.setData({
            performance: {
                pageStartTime: this.pageStartTime,
                pageReadyTime: Date.now()
            }
        });
    },
    errorHandler(e) {
        this.$error({
            name: 'wx.onError',
            msg: e || ''
        });
    },
    getGoodsCount: (0, i._)(function () {
        var that = this;
        var t = {};
        var o = that.activityNoList[0];
        if (o) {
            return (0, i.G)(
                (0, i.o)(function () {
                    return (0, i.f)((0, d.I)(o), function (o) {
                        t = o;
                        var { shareParams: a, userInfo: s } = that;
                        var {
                            goodsInfoWithSkuVoList: r = [],
                            activityType: n,
                            canMultiLevelHelpSell: d,
                            helpSellCopyActivity: l = {},
                            organizer: u
                        } = (0, i.k)(t || {}, 'result') || {};
                        if ((n === i.cm.SHRAE_HELP_SELL || (d && n === i.cm.DISTRIBUTION_HELPER)) && l && l.status) {
                            a.params._x_group_user_no = s.userNo;
                        }
                        var h = (r || []).filter((e) => e.desensitizedQuantity > 0);
                        var v = h.length;
                        var { showShareTips: p } = that;
                        var m = [];
                        if (v && !that.hasShowGoodsTips) {
                            p = false;
                            that.hasShowGoodsTips = true;
                            m = (h || []).slice(0, 3).map((e) => {
                                var { price: t = 0 } = e;
                                return {
                                    imgUrl: (0, c.g)(e),
                                    fmtPrice: i.N.price(t, 100)
                                };
                            });
                        } else {
                            var { displayGoodsList: f, goodsStatusTipList: g } = that;
                            that.hasShowShareTips || f.length || g.length || ((p = true), (that.hasShowShareTips = true));
                        }
                        that.setData({
                            goodsCount: 1 === that.activityNoList.length ? v : '',
                            displayGoodsList: m,
                            showShareTips: p,
                            shareParams: a,
                            isSubscribed: u.subscribed
                        });
                    });
                }, i.q)
            );
        }
    }),
    loadPage: (0, i._)(function (e) {
        if (void 0 === e) {
            e = false;
        }
        var that = this;
        var o = {
            video_format: 0,
            live_external_type: 'kuaituantuan',
            page_from: v.P
        };
        if (that.options.roomId || that.options.scene) {
            o.room_id = that.options.roomId || that.options.scene;
        }
        return (0, i.f)(
            (0, i.b)(
                {
                    url: '/api/sprite/live/info',
                    method: 'GET',
                    $e: true
                },
                o
            ).catch(
                (0, i._)(function (e) {
                    var { errorMsg: o, errorCode: a } = e;
                    return (0, i.d)(
                        function () {
                            if (54001 !== a) {
                                return (0, i.f)(
                                    (0, i.aj)({
                                        title: o
                                    }),
                                    function () {
                                        var e = that.getCaptianUserNo();
                                        (0, i.dz)(
                                            e
                                                ? {
                                                      url: i.L.captain,
                                                      params: {
                                                          user_no: e
                                                      }
                                                  }
                                                : {
                                                      url: i.L.index
                                                  }
                                        );
                                    }
                                );
                            }
                        },
                        function () {
                            return {};
                        }
                    );
                })
            ),
            function (o) {
                var a = that.formatLiveInfo((o && o.result) || {});
                if (o.success && !o.result) {
                    that.setData({
                        'liveInfo.status': s.L.END
                    });
                }
                var { status: r } = a || {};
                if (e) {
                    var n = {};
                    if (r === s.L.END) {
                        n['liveInfo.status'] = s.L.END;
                    }
                    return void that.setData(n);
                }
                return (0, i.D)(function () {
                    if (a && a.roomId) {
                        var { orderMsgList: o = [], shareMsgList: n = [] } = (0, v.f)(a.chatExtMessageList || []);
                        a.chatMessageList = [...(a.chatMessageList || []), ...o, ...n].sort((e, t) => e.timestamp - t.timestamp);
                        var { image: d, showId: l, externalSourceId: u, playUrlList: c, audienceCountTip: p, roomId: m } = a || {};
                        h.c.bindRoom(l);
                        that.initMessage(l);
                        that.$setBizSn(l);
                        var f = {
                            shareScene: 18,
                            mainImgUrl: d || i.et,
                            roomId: m,
                            path: i.L.liveRoom,
                            params: {
                                roomId: m,
                                live_show_id: a.showId,
                                live_extra_id: a.externalSourceId
                            }
                        };
                        that.setData({
                            liveInfo: a,
                            audienceCountTip: p,
                            playUrlList: c,
                            shareParams: f
                        });
                        return (0, i.f)(
                            that.loadLiveBindActivityList({
                                roomId: m,
                                showId: l,
                                externalSourceId: u,
                                isInit: !e
                            }),
                            function () {
                                that.commonTracking('impr', 2671301);
                                that.enterRoom();
                                that.initCustomeAuth();
                                that.getSubscribe();
                            }
                        );
                    }
                    if (r === s.L.END) {
                        that.setData({
                            'liveInfo.status': r
                        });
                    }
                });
            }
        );
    }),
    loadShareCard: (0, i._)(function () {
        var that = this;
        var { shareParams: a, liveInfo: r, isNotStart: n } = that;
        var { status: d } = r || {};
        return (0, i.D)(function () {
            if (d === s.L.PLAYING || n) {
                return (0, i.f)(
                    that.$prepareShare(
                        {
                            cardMsgFromServer: a,
                            posterMsgFromServer: a
                        },
                        a.shareScene
                    ),
                    function (i) {
                        var { nextMessage: s, nextPoster: r } = i;
                        s.imageUrls = (s.shareImages || []).map((e) => e.url);
                        r.imageUrls = (r.shareImages || []).map((e) => e.url);
                        that.setData(
                            e(
                                e(
                                    {
                                        'shareParams.multiShareParams.shareCard': t({}, s),
                                        'shareParams.multiShareParams.sharePoster': t({}, r)
                                    },
                                    '$shareInfoMessageMap.' + a.shareScene,
                                    s
                                ),
                                '$shareInfoPosterMap.' + a.shareScene,
                                r
                            )
                        );
                    }
                );
            }
        });
    }),
    formatLiveInfo(e) {
        var { anchorType: t, sourceId: i, image: o } = e;
        if (0 === t && i) {
            e.mallId = i;
        }
        if (o) {
            var s = (0, a.c)({
                imgUrl: o,
                width: '750',
                quality: '50'
            });
            e.coverStyle = 'filter:blur(5px);background-image:url(' + s + ');';
        }
        return e;
    },
    checkLiveStatusAndConfigInfo: function () {
        var that = this;
        return (0, i.f)(
            (0, i.o)(function () {
                var o = that.options.liveShowId;
                var a = that.options.liveExtraId;
                if (o && a) {
                    return (0, i.f)(
                        (0, d.B)({
                            data: {
                                ktt_show_id: o,
                                need_billboard: false,
                                external_source_id: a,
                                need_check_enter_and_share: true
                            }
                        }),
                        function (s) {
                            if (s.result) {
                                var {
                                    userInfoVo: r,
                                    liveShowConfigVo: n,
                                    canShare: l = true,
                                    canEnter: u = true,
                                    isHelpSell: h,
                                    status: c,
                                    isSubscribed: v,
                                    fansCard: p,
                                    reserveRedPacketVo: m
                                } = s.result;
                                var { liveShowActivityVolist: f, listStyle: g, pushType: S = d.t.ALL } = n || {};
                                that.activityNoList = (f || []).map((e) => e.activityNo);
                                var I = c === d.K.NOT_START;
                                var _ = I && !!(null == n ? void 0 : n.liveShowStartTime);
                                that.setData({
                                    organizer: r,
                                    liveShowConfigVo: n,
                                    liveShowActivityVolist: f,
                                    isColoumTab: !g,
                                    isHelpSell: h,
                                    pushType: S,
                                    canEnter: u,
                                    canShare: l,
                                    isNotStart: I,
                                    liveInfo: {
                                        showId: o,
                                        externalSourceId: a
                                    },
                                    shareParams: {
                                        shareScene: _ ? 10005 : 18,
                                        mainImgUrl: n.cover || i.et,
                                        roomId: that.options.roomId,
                                        path: i.L.liveRoom,
                                        params: {
                                            roomId: that.options.roomId,
                                            live_show_id: that.options.liveShowId,
                                            live_extra_id: that.options.liveExtraId
                                        }
                                    },
                                    isSubscribeNotify: v,
                                    showCustomSubscribe: (null == r ? void 0 : r.userNo) !== that.$getCurrentUserNo(),
                                    fansCard: p,
                                    reserveRedPacketVo: t(
                                        t({}, m),
                                        {},
                                        {
                                            isUsing: (null == m ? void 0 : m.eventNo) && 0 === (null == m ? void 0 : m.status)
                                        }
                                    )
                                });
                            }
                        }
                    );
                }
            }, i.q)
        );
    },
    loadLiveBindActivityList: function (e) {
        var { roomId: o = '', showId: a = '', externalSourceId: s = '', needClickLog: r = false, isInit: n = false } = e;
        var that = this;
        return (0, i.f)(
            (0, i.o)(function () {
                var e = a || that.options.liveShowId;
                var u = s || that.options.liveExtraId;
                if (e && u) {
                    return (0, i.f)(
                        (0, d.B)({
                            data: {
                                ktt_show_id: e,
                                need_billboard: true,
                                external_source_id: u,
                                need_check_enter_and_share: true
                            }
                        }),
                        function (a) {
                            return (0, i.D)(function () {
                                if (a.result) {
                                    var { userInfoVo: s, liveShowConfigVo: u, billboardVo: h, canShare: c = true, canEnter: v = true, isHelpSell: p } = a.result;
                                    if (h) {
                                        var m = (h && h.billboardInfoVo) || {};
                                        var f = d.r[h.billboardId - 1];
                                        (m = t(t({}, m), f)).positionX = h.positionX;
                                        m.positionY = h.positionY;
                                        that.setData({
                                            currentNotice: m
                                        });
                                    }
                                    var { liveShowActivityVolist: g, listStyle: S, pushType: I = d.t.ALL } = u || {};
                                    that.activityNoList = (g || []).map((e) => e.activityNo);
                                    var _ = {};
                                    var w = {
                                        room_id: o || that.options.roomId,
                                        show_id: e || that.options.kttShowId,
                                        activity_no_list: JSON.stringify(that.activityNoList)
                                    };
                                    return (0, i.d)(
                                        function () {
                                            if (n) {
                                                _ = {
                                                    canEnter: v,
                                                    canShare: c
                                                };
                                                return (0, i.f)(that.getGoodsCount(), function () {
                                                    that.$impr({
                                                        page_el_sn: 5745916,
                                                        extParams: w
                                                    });
                                                });
                                            }
                                        },
                                        function () {
                                            that.setData(
                                                t(
                                                    {
                                                        organizer: s,
                                                        liveShowConfigVo: u,
                                                        liveShowActivityVolist: g,
                                                        isColoumTab: !S,
                                                        isHelpSell: p,
                                                        pushType: I
                                                    },
                                                    _
                                                )
                                            );
                                            if (r) {
                                                that.$click({
                                                    page_el_sn: 5745916,
                                                    extParams: w
                                                });
                                            }
                                        }
                                    );
                                }
                            });
                        }
                    );
                }
            }, i.q)
        );
    },
    hideShareConfirmDialg() {
        this.setData({
            showConfirmModal: false
        });
    },
    initCustomeAuth() {
        var { pushType: e, canEnter: t, canShare: o } = this;
        if (t) {
            switch (e) {
                case d.t.ALL:
                case d.t.NORMAL_CUSTOME:
                case d.t.HELP_SELL:
                    if (o) {
                        (0, i.g4)();
                        var a = e === d.t.HELP_SELL;
                        (0, i.g3)(a);
                    }
                    break;
                case d.t.SELF:
                    (0, i.g2)();
            }
        } else {
            this.noPermissionAndJump2Captain();
        }
    },
    noPermissionAndJump2Captain: (0, i._)(function () {
        var { liveInfo: e, organizer: t } = this;
        var o = (getCurrentPages() || []).length > 1;
        return (0, i.D)(function () {
            if (e.status === s.L.PLAYING) {
                return (0, i.f)(
                    (0, i.aj)({
                        title: '抱歉，当前直播暂不可观看',
                        icon: 'none',
                        mask: true
                    }),
                    function () {
                        o
                            ? (0, i.dy)()
                            : t.userNo
                            ? (0, i.dz)({
                                  url: i.L.captain,
                                  params: {
                                      user_no: t.userNo
                                  }
                              })
                            : (0, i.dz)({
                                  url: i.L.index
                              });
                    }
                );
            }
        });
    }),
    setGoodsCount(e) {
        var { detail: t = {} } = e;
        this.setData({
            goodsCount: t.count
        });
    },
    initMessage(e) {
        this.msgHandler = (e) => {
            Array.isArray(e)
                ? e.forEach((e) => {
                      this.onMessageRecieved({
                          type: e.message_type,
                          data: e.message_data
                      });
                  })
                : this.$error({
                      e: e,
                      msg: 'receive unavaliable msgHanler data'
                  });
        };
        this.msgUniHandler = (e) => {
            var t = e.payload || [];
            Array.isArray(t)
                ? t.forEach((e) => {
                      this.onUniMsgReceived({
                          type: e.message_type,
                          data: e.message_data
                      });
                  })
                : this.$error({
                      data: e,
                      msg: 'receive unavaliable msgUniHandler data'
                  });
        };
        h.c.onMulticast(
            {
                groupId: e
            },
            this.msgHandler
        );
        h.c.onUnicast(this.msgUniHandler);
    },
    onUniMsgReceived(e) {
        var { type: t, data: o } = e;
        if ('red_envelope_helped' === t && o.detail_message_line2 && o.detail_message_line2.length) {
            var a = (o.detail_message_line2 || []).map((e) => e.text).join('');
            (0, i.h)({
                title: a,
                icon: 'none'
            });
        }
    },
    onMessageRecieved(e) {
        var { type: t, data: i } = e;
        switch (t) {
            case 'live_audience_num':
                this.setData({
                    audienceCountTip: i.live_audience_num_desc
                });
                break;
            case 'live_popup':
                'end_show' === i.popup_type
                    ? (this.setData({
                          'liveInfo.status': s.L.END
                      }),
                      this.hideTip())
                    : 'disconnect_show' === i.popup_type
                    ? this.tip('主播暂时离开，请稍候', true)
                    : 'resume_show' === i.popup_type && (this.refreshLive(), this.hideTip());
        }
    },
    refreshLive: (0, i._)(function () {
        var that = this;
        var { liveInfo: t } = that;
        return (0, i.f)(
            (0, i.b)(
                {
                    url: '/api/sprite/live/play',
                    method: 'GET',
                    $e: true
                },
                {
                    video_format: 0,
                    room_id: (t || that.options).roomId
                }
            ),
            function (t) {
                var i = (0, a.t)(() => t.result.playUrlList);
                if (i) {
                    that.setData({
                        playUrlList: i
                    });
                }
            }
        );
    }),
    toast(e) {
        var { msg: t, config: i } = e;
        var { topValueInFixedPosition: o, duration: a } = i || {};
        if (t) {
            if (this.toastId) {
                clearTimeout(this.toastId), (this.toastId = null);
            }
            this.setData({
                toastInfo: {
                    displayToast: true,
                    toastMessage: t,
                    topValueInFixedPosition: o
                }
            });
            this.toastId = setTimeout(() => {
                this.setData({
                    toastInfo: {
                        displayToast: false
                    }
                });
            }, a || 2000);
        }
    },
    tip(e, t) {
        this.setData({
            'liveTip.visible': true,
            'liveTip.desc': e,
            'liveTip.icon': t ? r.L : n.S
        });
        t ||
            setTimeout(() => {
                this.setData({
                    'liveTip.visible': false
                });
            }, 3000);
    },
    hideTip() {
        this.setData({
            'liveTip.visible': false
        });
    },
    onShareAppMessage(e) {
        var { type: o, currentIndex: a } = (0, i.g)(e);
        this.commonTracking('click', 2675147);
        var { organizer: s, liveShowConfigVo: r, isNotStart: n } = this;
        var d = n && !!(null == r ? void 0 : r.liveShowStartTime);
        var u = {
            title: '快来看我的直播吧！',
            path: i.L.liveRoom,
            params: {
                roomId: this.options.roomId,
                live_show_id: this.options.liveShowId,
                live_extra_id: this.options.liveExtraId
            },
            imageUrl: (null == r ? void 0 : r.cover) || (null == s ? void 0 : s.avatar) || i.g1.imageUrl
        };
        var h = d ? 10005 : 18;
        this.shareMessage = true;
        var c = this.$shareInfoMessageMap[h];
        if ('menu' === e.from && !(null == c ? void 0 : c.imageUrl)) {
            return t(
                t(
                    {},
                    this.v({
                        defaultShareInfo: u
                    })
                ),
                {},
                {
                    promise: this.loadShareCard().then(() =>
                        this.$share({
                            type: h,
                            defaultShareInfo: u
                        })
                    )
                }
            );
        }
        var v = this.$share({
            type: h,
            currentIndex: a,
            defaultShareInfo: u
        });
        if ('invite' === o) {
            v.title = '直播间发红包啦～帮我助力一起领！';
            v.imageUrl = l.L;
        }
        return v;
    },
    goToDetail() {
        var { organizer: e } = this;
        e.userNo
            ? (0, i.dz)({
                  url: i.L.captain,
                  params: {
                      user_no: e.userNo
                  }
              })
            : (0, i.dz)({
                  url: i.L.index
              });
    },
    commonTracking(e, o, a) {
        var s;
        var r;
        if (void 0 === a) {
            a = {};
        }
        var n = t(
            {
                show_id: null === (s = this.liveInfo) || void 0 === s ? void 0 : s.showId,
                room_id: null === (r = this.liveInfo) || void 0 === r ? void 0 : r.roomId
            },
            a
        );
        'click' === e
            ? (0, i.y)({
                  page_el_sn: o,
                  extParams: n
              })
            : 'impr' === e
            ? (0, i.aq)({
                  page_el_sn: o,
                  extParams: n
              })
            : (0, i.g6)(
                  t(
                      t({}, n),
                      {},
                      {
                          op: e,
                          page_el_sn: o,
                          time: new Date().getTime()
                      }
                  )
              );
    },
    onShow() {
        var { isNotStart: e } = this;
        if (this.loaded && !e) {
            this.loadPage(true);
            this.enterRoom();
            if (this.isShareInvited) {
                (0, i.h)({
                    title: '分享成功，记得提醒好友助力',
                    icon: 'none'
                }),
                    (this.isShareInvited = false);
            }
            if (this.shareMessage) {
                this.pushCustomMessage(d.J.SHARE);
            }
            if (this.hasShow) {
                this.ax && this.ax(), this.getSubscribe(true);
            }
        }
    },
    onHide() {
        var { isNotStart: e } = this;
        if (e) {
            this.leaveRoom();
        }
    },
    enterRoom() {
        var { roomId: e, showId: t, status: o } = this.liveInfo || {};
        if (o === s.L.PLAYING) {
            this.enterLiveRoomTime = Date.now();
            (0, i.b)(
                {
                    url: '/api/sprite/live/enter',
                    method: 'GET',
                    $e: true
                },
                {
                    room_id: e,
                    show_id: t
                }
            );
            (0, i.K)({
                type: 'live_audience',
                tags: {
                    liveAudience: 'total'
                },
                fields: {
                    roomId: e,
                    showId: t
                }
            });
        }
    },
    leaveRoom() {
        var { roomId: e, showId: t, status: o } = this.liveInfo || {};
        if (o === s.L.PLAYING) {
            (0, i.b)(
                {
                    url: '/api/sprite/live/leave',
                    method: 'GET',
                    $e: true
                },
                {
                    room_id: e,
                    show_id: t
                }
            );
        }
    },
    onUnload() {
        this.leaveRoom();
        this.hideTip();
        if (this.cancelKttLivingMessage) {
            this.cancelKttLivingMessage();
        }
        if (uni.offError) {
            uni.offError(this.errorHandler);
        }
        var { showId: e } = this.liveInfo || {};
        if (this.msgHandler) {
            h.c.offMulticast(
                {
                    groupId: e
                },
                this.msgHandler
            );
        }
        if (this.msgUniHandler) {
            h.c.offUnicast(this.msgUniHandler);
        }
        h.c.unbindRoom(e);
        (0, i.g3)(false);
        if (this.enterLiveRoomTime) {
            var t = Math.ceil((Date.now() - this.enterLiveRoomTime) / 60000);
            var o = (0, v.g)(t, v.L);
            (0, i.K)({
                type: 'live_audience',
                tags: {
                    liveRoomStayTime: o
                },
                fields: {
                    showId: e
                }
            });
        }
    },
    closeCreateDialog() {
        this.setData({
            isShowCreateDialog: false
        });
    },
    hideShoppingPanel() {
        var { showShareTips: e } = this;
        this.toggleGoodsList();
        e ||
            (this.setData({
                showShareTips: true
            }),
            setTimeout(() => {
                this.setData({
                    showShareTips: false
                });
            }, 5000));
    },
    toggleGoodsList: (0, i._)(function () {
        var that = this;
        var { showGoodsListPanel: t, liveInfo: o, currentIntroGoodsInfo: a } = that;
        return (0, i.d)(
            function () {
                if (!t) {
                    (0, i.i)({
                        title: '加载中...'
                    });
                    return (0, i.f)(
                        that.loadLiveBindActivityList({
                            roomId: o.roomId,
                            showId: o.showId,
                            externalSourceId: o.externalSourceId,
                            needClickLog: !t
                        }),
                        function () {
                            (0, i.j)();
                            that.hasOpenRedBox ||
                                ((0, i.K)({
                                    type: 'order_filter',
                                    tags: {
                                        orderFilter: 'redBoxClick'
                                    }
                                }),
                                (that.hasOpenRedBox = true));
                            that.setData({
                                displayGoodsList: [],
                                goodsStatusTipList: []
                            });
                        }
                    );
                }
                that.getGoodsCount();
            },
            function () {
                that.setData({
                    showGoodsListPanel: !that.showGoodsListPanel,
                    introGoodsInfo: a
                });
            }
        );
    }),
    showSharePanel: (0, i._)(function () {
        var that = this;
        var { pushType: t } = that;
        var o = {
            showShareTips: false
        };
        t === d.t.HELP_SELL ? (o.showConfirmModal = true) : (o.showSharePanel = true);
        that.$showLoading();
        return (0, i.f)(that.loadShareCard().catch(i.e), function () {
            that.$hideLoading();
            that.setData(o);
        });
    }),
    hideSharePanel() {
        this.setData({
            showSharePanel: false
        });
    },
    getSubscribe: (0, i._)(function (e) {
        if (void 0 === e) {
            e = false;
        }
        var that = this;
        var { userInfo: o, organizer: a, liveInfo: s, liveShowActivityVolist: r } = that;
        var { mallId: n } = s || {};
        var l = (0, i.k)(r || [], '0.activityNo');
        if (o.userNo && a.userNo && o.userNo !== a.userNo && l && n) {
            return (0, i.f)((0, d.O)(n, l), function (o) {
                var { isNeedToast: s, isSubscribed: r } = o || {};
                if (!e) {
                    return (0, i.f)(that.checkMpSubscribe(), function (e) {
                        var { needGoToMpSubscribe: o, mpArticleUrl: n } = e;
                        var l = true;
                        return (0, i.d)(
                            function () {
                                if (s) {
                                    l = that.checkIsNeedShowSubscribeModal();
                                    return (0, i.a8)(
                                        (0, d.N)({
                                            data: {
                                                userNo: a.userNo
                                            }
                                        }).catch(i.e)
                                    );
                                }
                            },
                            function () {
                                that.setData({
                                    isNeedToast: (l && s) || o,
                                    isSubscribed: r,
                                    needGoToMpSubscribe: o,
                                    mpArticleUrl: o ? n : ''
                                });
                            }
                        );
                    });
                }
                that.setData({
                    isSubscribed: r
                });
            });
        }
        that.setData({
            isSubscribed: true,
            needGoToMpSubscribe: false
        });
    }),
    subscribeLive: (0, i._)(function () {
        var e = false;
        var that = this;
        var { isSubscribed: a, organizer: s, needGoToMpSubscribe: r, mpArticleUrl: n } = that;
        var l = {};
        return (0, i.d)(
            function () {
                if (!a) {
                    var n = s.userNo;
                    return n
                        ? (0, i.f)(
                              (0, i.b)(
                                  t(
                                      t({}, i.z),
                                      {},
                                      {
                                          data: {
                                              type: 1,
                                              user_no: n
                                          }
                                      }
                                  )
                              ).catch(i.e),
                              function (t) {
                                  t
                                      ? (that.pushCustomMessage(d.J.SUBSCIRBE),
                                        (l.isSubscribed = true),
                                        r ||
                                            (that.closeToast(),
                                            that.setData(l),
                                            (0, i.h)({
                                                title: '订阅成功',
                                                icon: 'none'
                                            }),
                                            (e = true)))
                                      : r ||
                                        ((0, i.h)({
                                            title: '订阅失败，请重试~',
                                            icon: 'none'
                                        }),
                                        (e = true));
                              }
                          )
                        : (that.closeToast(),
                          (0, i.h)({
                              title: '订阅失败',
                              icon: 'none'
                          }),
                          void (e = true));
                }
            },
            function (a) {
                if (e) {
                    return a;
                }
                if (r) {
                    that.closeToast();
                    that.setData(
                        t(
                            t({}, l),
                            {},
                            {
                                needGoToMpSubscribe: false
                            }
                        )
                    );
                    (0, i.O)({
                        url: i.L.web,
                        params: {
                            src: n
                        }
                    });
                }
            }
        );
    }),
    triggerSubscribe() {
        var {
            organizer: { userNo: e },
            isSubscribed: t
        } = this;
        this.triggerFollowSubscribe(e, t);
    },
    onSubscribeChange(e) {
        var { isFollow: t } = (0, i.g)(e);
        if (t) {
            this.pushCustomMessage(d.J.SUBSCIRBE);
            this.closeToast();
            this.setData({
                isSubscribed: t
            });
            (0, i.h)({
                title: '订阅成功',
                icon: 'none'
            });
        }
    },
    closeToast() {
        if (this.isNeedToast) {
            this.setData({
                isNeedToast: false
            });
        }
    },
    pushCustomMessage(e) {
        var { liveInfo: t } = this;
        (0, d.Q)({
            data: {
                kttShowId: t.showId,
                externalSourceId: t.externalSourceId,
                msgType: e
            }
        })
            .then(() => {
                this.shareMessage = false;
            })
            .catch(() => {
                this.shareMessage = false;
            });
    },
    checkIsNeedShowSubscribeModal() {
        var { roomId: o } = this.liveInfo || {};
        var s = i.N.formatTime(Date.now() / 1000, 'YYYY-MM-dd');
        var r = i.w.getStorageSync('46') || {};
        var n = r[o] || '';
        return !(
            (n && n === s) ||
            ((0, a.t)(() => {
                var i = t(t({}, r), {}, e({}, o, s));
                uni.setStorage({
                    key: '46',
                    data: i
                });
            }),
            0)
        );
    },
    checkMpSubscribe: (0, i._)(function () {
        var e = i.N.formatTime(Date.now() / 1000, 'YYYY-MM-dd');
        var o = i.w.getStorageSync('32') || '';
        return o && o === e
            ? {
                  needGoToMpSubscribe: false,
                  mpArticleUrl: ''
              }
            : (0, i.f)((0, i.b)(t({}, i.ai)).catch(i.e), function (t) {
                  t = t || {};
                  var { subscribeStatus: i, mpArticleUrl: o } = t.result || {};
                  var s = 0 === i && o;
                  if (s) {
                      (0, a.t)(() => {
                          uni.setStorage({
                              key: '32',
                              data: e
                          });
                      });
                  }
                  return {
                      needGoToMpSubscribe: s,
                      mpArticleUrl: s ? o : ''
                  };
              });
    }),
    queryLiveShowAvalibleRoom: function (e) {
        var o;
        var that = this;
        return e
            ? (0, i.f)(
                  (0, i.o)(
                      function () {
                          return (0, i.f)(
                              that.$baseRequest(
                                  t(
                                      t({}, d.R),
                                      {},
                                      {
                                          data: {
                                              user_no: e,
                                              exclude_play_url: true
                                          }
                                      }
                                  )
                              ),
                              function (e) {
                                  if (null == e ? void 0 : e.result) {
                                      var { liveInfoV2Vo: t } = e.result;
                                      var { roomId: i, kttShowId: a } = t || {};
                                      if (i && a) {
                                          o = {
                                              roomId: i,
                                              kttShowId: a
                                          };
                                      }
                                  }
                                  return o;
                              }
                          );
                      },
                      function () {
                          return o;
                      }
                  )
              )
            : (0, i.f)();
    },
    changeSubscribed(e) {
        var { isSubscribed: t } = (0, i.g)(e);
        this.setData({
            isSubscribed: t
        });
    },
    handle2Captain() {
        var { organizer: e, liveInfo: t } = this;
        var o = {
            url: i.L.captain,
            params: {
                user_no: e.userNo
            }
        };
        (null == t ? void 0 : t.status) === s.L.PLAYING ? ((o.params.enable_nv_home = '1'), (0, i.O)(o)) : (0, i.dz)(o);
    },
    getCaptianUserNo() {
        var e;
        var t = this.options.liveExtraId || this.options.activityNoInfo || '';
        if (t.startsWith('live:')) {
            e = t.slice(5);
        }
        return e;
    },
    checkNeedShowIntroEndTips() {
        var { showGoodsListPanel: e } = this;
        if (e) {
            this.$showToast({
                title: '商品讲解结束'
            });
        }
    },
    showIntroGoods() {
        var { currentIntroGoodsInfo: e } = this;
        this.shoppingCartComp || (this.shoppingCartComp = this.zpSelectComponent('#shopping-card'));
        this.setData({
            goodsStatusTipList: []
        });
        if (this.shoppingCartComp) {
            this.shoppingCartComp.showCurIntroGoods(e.goodsId, e.activityNo);
        }
    },
    handleShowFansCardDialog: (0, i._)(function () {
        var that = this;
        var { liveShowId: t, liveExtraId: o } = that.options || {};
        that.$showLoading();
        return (0, i.f)(
            (0, d.B)({
                data: {
                    ktt_show_id: t,
                    need_billboard: false,
                    external_source_id: o,
                    need_check_enter_and_share: true
                }
            }).catch(i.e),
            function (t) {
                that.$hideLoading();
                var o = (0, i.k)(t, 'result.fansCard');
                that.setData({
                    showFansCardDialog: true,
                    fansCard: o
                });
            }
        );
    }),
    closeFansCardDialog() {
        this.setData({
            showFansCardDialog: false
        });
    },
    toggleClearScreen() {
        this.setData({
            isClearScreen: !this.isClearScreen
        });
    }
});
</script>
<style>
.at {
    height: 100%;
    left: 0;
    overflow: hidden;
    top: 0;
    width: 100%;
}
.at,
.b15 {
    position: absolute;
}
.b15 {
    z-index: 100;
}
.b16 {
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    z-index: 3;
}
.b16,
.b17 {
    position: absolute;
}
.b17 {
    background-color: #fff;
    background-image: url('data:image/jpg;base64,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RQQASgQAiiAECwAEBAACUAIBQtlAKAUJQAUAIKAAQAAgAABAooCAUARQCgoAEAAoRAAsBAQKIAQEABBQLAAQUPq5oBQChBQAChAAAABAAAQABQAQUAogUAoBQIABRIAgUQEBFAgBACAEoFgAAofVzQCgAoCUAAoCACAAAgACggigCgJQCgRQCgFEAogEQKBAQLACAgBACWgQAAVAD7uRQUAFAQUAABAAABAACBQQFAAFQCgFgUAoAgFAEgFEBARQICAgBALYACACgB93IoBQAUIKAABQIAIACAAKEAAAACoKBFAKACwCiAQCwEBAsAICAgFsAIABUAAOlyKACgAqAACgUCCAAEAACwQAAKAAlBRAoBQBAKAEQKICAigQEBAQWwAAgFAADpcgUAoFBJQBQAAIABAACAAKEAACgIKCgQKAUQCgCAkoEBAsBAQAlCKBABUAAAOtyBQAUUEgoFAAAgEAAIAAQKEAAUAJQUAsAUAQCgAQSwAgIogICAlCKAIBQAAA66yAKACgAIKCAoCQAAgAIAAAoAQBQCoBRFCgCgQAICSgQECwEFQEBACUBAoAAUO1yABQAUAIAAACACAAgABAAoARQCgIKCwC0AAQABBLACAiiEFQEBACUAIoAoFDtcgACgAoCAAAACIABAAQKAICgARQCgFBRAFAEAQALAQEBCKICAgJQEAAFAADvYAAKAAUIAABAAgEABAAsAAAALAoBQCgRQABAAgCiEAIQLAQEICUAIABQAoO9AgAoAAKAgAEABAgEACwAAAAAFECgFBRAAoECAKICAgICLAQVAQEAAJQAFANFAgAFAABQkAABAAggAIoAEAABQBFBQCgQKABAAigQEBAQiiAlCEAIABQAAFO9UAIBQAAAAgAgAAIAQAEAAAABRAoBQUQAAAEAogICAhAQlCAiiAUIAAAUA0UKAgAoAAACACAAEAIACAAEABQBFAKCgQKAABAiiAgBCAhBUBAsBBQgAKAAU0UBQgAFAAACCAAEABAAQAEAAAKACwBQCgQAAChEBAQEFQgIQEBBQgAAFAtANIBQgAFAAACCAAEAIACAEAAAAAKBFABQCwAACwQICAhBUBCAgICUBAABVCgU0gJQoIAKCFAIAgAEBAAQAgAAAAABRAFABRAAAKICAgICAhAQlCAgABBQoBQDUoJQoIAKCAAAIAIAQAgBAAQAAAoALAAFAECgECgQEBAQEICEFQEBAABQAoKDUAUKCAAAAAAgAgIACAEAIAAAACgQBQCgQAACwAgICAhAQlCAgIgVAoAoBQU1AFCggAAAAAIBACAEAIAQAAgBQACwAKACwBAAogBAQgIQEFQEIAkFAoAAoKDWAUAAAQAAAFAkBAAQEABACAAAFEAUKBQBIAAIoEAIkBCAlCEBACUIAACgFC01gFAAAEAAABQJAQAEBAAQAgAAAEUALQACyCAAKICAiCEBBUICAgJQAAAFBQtNYBQAABAAAAAEBAglAQAECiICgABAFABQABAAgBAkBCAlCEBAQVAQAAFABSg2KBQAABAAAAAgBAglCAAgCwICgABAAoABQBAgAICIICEFQgICAlCAAAAoBQU2KBRAAKAACAACAEAIAQUIAQAAQAAAAKAABAAgBAkBCUICEBBUCQAAAKBQUA2qBRAAKAACAACAEAIAQUIAQAAQAAAAAKABAEAICIIQVAQEICUIgAAAKAKCg2S0FACgCgSBUEABUBACAgAIAQAAAAAAAAAQAAIAQJBUICAhAQWQEAAABQCgqjZLQCgKBQBIFCQAFQEAICAEAIAAAAAAAAABAAEAICIJUBAQgICWAQAAAAoBQtNktBQBKKAAAggABAQAVAQAgIAAQAAAFAAEACAAECQEFQEICIIQUIACAFAKAUFNk1QUAS0AAAIBAAQEAFQEAICAAEAAAABQBAgAAICIICUICECQEFQAEAAKAUFBTZNURQCgKAAAIAAkAICAEFQKIACAAAIAEAAAACAAgIglQEBCIIBUABAAUAFBQU2TVECgoCgAACAAJACAEBBUCiAAgAACABAAAEAABAQJBUBCAiCAVACAAoAKAUFNmdUAoEtAAAABABUBAAQEBACAAgAAAAAACCAAAgICIICUIggICAVAAAUIKoFBTZnVBQCygAAAAQAVACAEBAQAgBAAAQAAAAIAABACECCAlQJAQAgJQAAoCCqKAU2Z1QUQKAooBAACAAgIBUBAQAgAIAACAAAAAIAIAQECQAlQJAQAgFggKAACqKCg2Z1QUQKAtAAIACAAgIBUBACAgAIAACAAAAAIBAAQECQEFQJAQAgFgAAAoCigoNmNUFAKCwCgAQAEFCAgBAQAgIBQgAIAAAAAAggAICIIAQlgEBACIAFAAUAFBQo2Y1QUFALAKAAIAQUICAEBACAgFAQAEAAAAACQAEAIggICWCAEACQAUAKACgFCjZi0LRFAKAAoAEAICAVBAlCAigQAEABAgAAAAVACIAICIICAlgEACQAoAABRQoBTXjVC0RQUAAKABACAEFQQJQgIogABAAQIAAAAFQECAQECCEAJYBAAgAAAAoFUFANeNUS0FBQAAoAEAIAQEAICKJQgABAAQAAAIABAQWAQECCECCAVAAgAAAoBQAUVTVjVLKKAUAAKABAQAEBAQAiiUIAAQAgAAACACAEFggIAkBAggFCAIABQACgFALQ1c9UoKooEAAABbACAEBAQAiiAgAJQAgAAACAQAgCCUIAkBAggAJQIBQACgFABQDVjVKCqKBAAAAWiAgBAQEBAogIACUAIAAAAggAIAglQAJAQIBABQIAAKACgFAKDTjVKCwKoAAAAAgIolCAEBAsBAACAEAFAAAkABAAkBBQJAQIAIAgAAVQAUAoBQDTjVKCwKoAAAAEAIolCAEIAsBACAAEAFAACIABAAkBBQiAQIAIAgAFFAUFABQCg0YtKosCgAKAABACAiiUICALAQEAAIAAACUCACAIBAQWCAECAAAgAAFAKBVAKADRi0qiwKAAoAAEBACKJUAICKBAQAgAAAAJQIBAAggIBYIAQIAACAAUAoBRQoAKDvi0qiwKAAAAoEBAQVAsBAQAiiAEAAAAIAgUBAAggJQJAAkAACAACgFAKgFALQA741QtLAFAAACiAEBCUCwgIAQLAAQAAAgACBQgACQAlAkACQAAIABQCgoCUAoFUA7Y1QURQtAAABAQKICVACECiAgAIAoEAACABUAAIgEFCIAIgAAIAKAUJQCgFALQFOuNClEUKBQAQAECwEFQgBAsBAQAALAAAAggFAAQIIBQiAQIAACAUAoCUFAKAUUKDpjVKCwKAAAoEAJQhAsBACECiAEAAAAIABQAECAQAWQAJAAAgAoBQUIKAUFAFUA6Y1QURQUAAKICAlCAiiAgICKBAAAQAAAAUBAAggAJYAIgAAIAKAUFCCgoKAUUBT6xaUoUUAAAAgIFgICAgWEAIAKglCgAAAIAAEAgoEgAIEAABABQUBKCgoKAUChQfWKKULQCgAgBACLAQEBAsBACAUEolAAAAAAAkAFCIBAAgEBQgAoKAlBQUFAKBVALm0RSgFACgQAgICEFsBAQEACwAAAAKACACAAUIgEACAQAWBFAKAlBQUFBQUAtAC5osCgoACgCAgICEFsBAQAgCiAAAAKACAACAUCQAAiAABYECgoCUFBQUoBQC0AGaKUAsAAAQUICKIQEBAQKIAACKAAAKAQUAACQAAiBQJACgAqACwKUFBQUFFCgAmbQUFEAAAQUICLAQEBAQKIAAQKKAAAABQAECACAIJQIAAKAlALAoKUFBQC0BQD5yoWgFAABACAgIKgICEUAQABQICgAAAAAAAgQKgAQAAEAFBQCgpQUFBQUAFB8ZULQCgAEAICAEJQgIAsBAAAoAAAAAoBAAACIFACIAACCgFAKClBQUFBQCgA+IoKAAUgABAQEBARRASgIAFAACAAUAUACwQAAAgQAAEAAoBQClBQUFBQUBBaHPNFBQAAAQAgICAgWAgoQABQAAgAFFAAAsAAgABEAABABQCgFKCgoKCgoASihzzRQCgAAEBAShAQEAICABRACgBQBQAAAAACBAABKBABQAUCSgoKUFUVAKKoAByzaCgAAAAgBKEICAEAIAFEAKAFAAoAAAAAAQQAChEFAABQWQUFBQVRUFAqgAHKWgAoAQCAEBACCoCAEUCAAABaACgCAAAoAAAQBAAAAQCgoBQUFKCgFAKAAcpRQACkQACAgBAShACBQIAAAVQABQIAACgAAAASAAABKACgoKCgoKCgAoAByABYCgAIAQAgICAEAqCAAUAUAAFUAAAAAEAAAgoAJAKKFgCgoKCgFBQCigBxigCAoAACAEBAQAgAqCAAUACgAoUAAUAABIAAAKEAkFAoWBQCgoKCgFAKKAHGBQAAACBAIKgBAQAAgUAAAUABaAAWAoAACABAAAIUAAoAKCgoBQUAoBQEHGUCgAAgAQQEoCAEAIAFAAAFAAWgACKKAAAAgQAAAAAUAFAKAUFAKCgAFQcVCAsAAAAgBACAgAIKAACAKFAFAAKAAAAAACAABAAKAAUAoKAUAoBQAKpxlCAsAAAEAIAQAgABKAACKAFAoABQAAAAAAAQABAKAAAUAoBQCgoAKAKHKAAAAAIACCwQAgAAIAFAoAAKFFAAgAAKAABAAAAAAAKAIoBQCgFoAAUHGKAAAACAAgsEAIAAAAFAAAoAUUACBQAKAgAQAAAAAAUAFgAUAoAqgAAHIoAgKAEQAQAgABAAAAAAFFABQAACgAAAAAgAAAABUAAoAKACgBRQAEHNQAgKAEQAQAEAAIAAAAUBQAKAAUAAAAAAAEAAAAKEAAoAKACgBRQAEHNQAQAAQAAgAIKAAEABQAACiUAUAAAAAAAAABAAAAABQACgAoABQKAHOUAEAAAgABAAKgAAAAABQAJRQAACgAAAAgAAQAAAAUAAAoAKAAAWgBzigEAAAAIKAEAQAAFAAAAAoAKAAJQAAAQKAAAAgABQAACgAAoAAAKAfEAAAACAAUIAAgEACgCgAAAFAABRKAAACBQgAAAAAAAKAAAUAAAFAAPmAABKAAEAAQAAQAAAAAoUAAAUAAoAABAAACAAAAoQAACgAAAAoAABJQBAKAAEAAQAAQAAAAoAUAAACgAAAAAAAEAAABQEAAAAoAAAAAABFAAAAEAQAAAQAAAAAFAAAAUAAUAAAAgAAAQAAAAAUAAAAoAAAABFAAAAgAQAAACAAAAAoAAAAUCgAAAAAAEAAQAAAAAAUAAAAAAoABFAAAAEQAAAACAAAAAoAAAABQAAAAAAAAQAAAAAAAACgBQAAACgElAAAABAIAAACAAAAFAAAAKAAAAAAAAAAAAQAAAAAAooAAAAAAAWUAAQBAAAAIAAAAAAAAAUAAAAAAAAAAAAAAAAAACwAAAAAAAAAWaAAABAABAAAAAAAAAAAAAUAAAAAAAAAgAAAAAAAsAAAFAAAAABZoAEAAAgAAABAAEAChZQAoIAAAAAAAAAAAAABAoAAAAAAAAAAAAAfU0ACQAAAAEAAAACABQSgBQsAAAAAAAAAAAACAIFAAAAAAACgAAAAA+pQAABAAAAAQBAAAAAoWAAtCAAAAAAAAAAsAAAAAgAAAABQAAAAAAfUoAAAgAAAAACAAAABQQAFoQAAAAAAAAAFgAAEAAAAAAAAAAAAAAPuUAAACAAAABAAAAAAoAIACgAlAAACgQAAAAACAAAAoIAAAAAAAAAfcoAAAAAAgACAAAAABQAQKBQASgAABQIAIAAAAAAAAAAAAAAAAAAD7lAAEAAAAAQAAKAAAAAACAAoAAAAAAAAACAAAAAAAAAAAAAAAAHSUCAAAAAABAIAKAAAAAAogAKAAAAAAAEAAAAAAAAAAAAAAAAAAB0lgAAAAAQAASgAAAAAAAAKAAAAAAAAQAAAAAAAAAAABAAAAAAAB9zQAAAAAIAIBQAAAAAAAAAAFAAAAIAAAAAAAAAAAAAAgAAAAAAA+5oAAAEAAAEoAAAAAAAAAAAAAUAEAAAAAAAAAAQAAAAAAAAAAAAfc0AAACAAACUAAAAAAAAAAAAKAAAQAAAAAAAAAIAAAAAAAAAAAAOk0ACAAQAUAAIAAAAAACgAAAAAAAAAAAAgAACAAAAAAAAAAAAAADpNAAgAEAFAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAA+5QAAAoQAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAB//xAAfEAEAAgIDAQADAAAAAAAAAAARABAgMEBQYHCgsMD/2gAIAQEAAQIAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVViqqqqrkqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqxVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVWKqq0sVVVVVVVVVVVV0KqsVVVVVVVVVVVVVVVVVVVVVVVVVbVVirk0xVVVVbVaVpVpVVVVXNVVbVaVttVVVVVVVaVwY2rSrgrmqqtqrSuCrFVpbWMWK4qtK6ldqrgrguxp+hrFYq2qqq4sWK00qqqqtuhYup/UbAUfNT5WaTSeGMTih44MTI8ScUPGmgCBR4M4BQGgoPCAGJZtO2NBmAUENAFHYlmRgAAAQoohqDvSw3ENB3ZRkWFAZEId2cAIQO5MzExCAAGAQAMjuyiGgKKMg8IZBgUeRDWdEYh3Jyjszqztz4IHzw/vknF+Uvn3N9I6l71pdDS4vknW63t3Ft1LqXvlVjTarxHvXQ5uK5Oh6pVVVVi2xwVxXwiqqq2q2uL26qqqqtsWnU5PRri06VtVVVwbY+AWLFVpViqrueE9I0qxVVVi28x4rasWLGlVVVVVjHBpe8claVfEtsWOCqrFY7V7NcWLS4Lseudyqqrbbbm8p4LwXJp820/M3Jcnp3nscH8BI4YAAAZhwQ5p9BAKCgAgAAAAAEAAAAAAACwDA5AQAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8QAFBABAAAAAAAAAAAAAAAAAAAA4P/aAAgBAQADPwAVFf/EABQRAQAAAAAAAAAAAAAAAAAAAOD/2gAIAQIBAT8AFRX/xAAUEQEAAAAAAAAAAAAAAAAAAADg/9oACAEDAQE/ABUV/9k=);background-position:50%;background-repeat:no-repeat;background-size:cover;height:110vh;left:-5vw;top:-5vh;width:110vw;z-index:1}.b19{align-items:center;background:rgba(0,0,0,.5);border-radius:12rpx;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;left:50%;margin-left:-100rpx;min-height:200rpx;opacity:0;padding:10rpx 0;pointer-events:none;position:absolute;top:536rpx;transition:opacity .5s ease-out;width:200rpx;z-index:1002}.b19 .aio{height:68rpx;margin-bottom:20rpx;width:68rpx}.b19 .aip{color:#fff;font-size:30rpx;line-height:36rpx;text-align:center;width:172rpx}.b19.aiq{opacity:1}.b1_{bottom:660rpx;position:absolute;top:200rpx;z-index:3}.b1_,.b1_.b1-{left:0;right:0}.b1_.b1-{bottom:0;top:0}.at6{background-image:url(https://promotion.pddpic.com/promo/ktt/wx/780f.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 108rpx;
    position: fixed;
    right: 24rpx;
    top: 269rpx;
    width: 108rpx;
    z-index: 10;
}
</style>
