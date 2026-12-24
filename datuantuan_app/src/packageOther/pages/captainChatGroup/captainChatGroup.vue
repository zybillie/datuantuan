<template>
    <view>
        <r style="display: contents">
            <el customBackHandle hiddenBorder usePlace @back="handleBack">
                <v class="dkz">
                    <v class="aiz">团长进阶基地</v>
                </v>
            </el>
            <v class="fh_" :style="'height:' + containerHeight + 'rpx'">
                <v class="fh9" v-if="showSubscribeBar">
                    <v class="left">小助手每日分享精品微课+潜力爆团</v>
                    <v class="right">
                        <v @tap.native="addToCalendar" class="btn">订阅提醒</v>
                        <a @tap.native="closeSubscibeBar" src="wx/e041" vClass="bq"></a>
                    </v>
                </v>
                <v @tap.native="gotoNoticeDetail" class="fh-">
                    <v class="notice-left">
                        <v class="fia">{{ currentCourse.name }}</v>
                        <v class="abi">
                            <v class="dl">经营技巧</v>
                            <v class="fib" v-if="showTodayClassTip">今日已更新</v>
                        </v>
                    </v>
                    <v class="fic">
                        <v class="fid">
                            <a :src="currentCourse.coverUrl" vClass="fie"></a>
                            <v class="k3"></v>
                            <a src="wx/c8a1" vClass="ea"></a>
                        </v>
                        <v class="ly" v-if="showTodayClassTip"></v>
                        <a src="wx/7549" vClass="ev"></a>
                    </v>
                </v>
                <v class="fif">
                    <v @tap.native="goToHistoryNewMsg" class="fig" v-if="firstScreenItemCount < historyUnReadCount">
                        <a src="/static/packageOther/pages/captainChatGroup/wx/2547.png" vClass="a_b"></a>
                        {{ historyUnReadCount }}条新消息
                    </v>
                    <scroll-view
                        enhanced
                        scrollY
                        @scroll="handleScroll"
                        @scrolltolower="loadLower"
                        @scrolltoupper="loadMoreUp"
                        :bounces="false"
                        class="message-scroll-view"
                        id="scroll-view"
                        :lowerThreshold="lowerThreshold"
                        :scrollIntoView="viewMsgId"
                        :scrollTop="scrollTop"
                        upperThreshold="200"
                    >
                        <v>
                            <v id="start-offset" :style="'height:' + startOffset + 'px;'"></v>
                            <v class="ac0" v-if="showUpLoading">正在加载中..</v>
                            <v class="message-item" :data-tindex="index + startIndex" :id="'msg' + item.id" v-for="(item, index) in renderedMsgList" :key="index">
                                <v class="record-is-left" :data-msgId="item.id" v-if="item.message">
                                    <g :errorSrc="imgUtil.getCDNImgURL('wx/6a87.jpeg')" externalClass="h" :src="item.avatar || imgUtil.getCDNImgURL('wx/6a87.jpeg')"></g>
                                    <v
                                        @tap.native="handleMsgItemTap($event, { idx: index })"
                                        class="msg-item-wrapper"
                                        :data-idx="index"
                                        v-if="item.message.type === MESSAGE_TYPE.TEXT"
                                    >
                                        <p4 csNicknameSet isLeft :messageItem="item.message" :selfRole="GROUP_MEMBER" :sourceUserInfo="item.sourceUserInfo"></p4>
                                    </v>
                                    <p5 :messageItem="item.message" :nickName="item.sourceUserInfo.name" v-else></p5>
                                </v>

                                <v class="b8e" v-else>{{ item.content }}</v>
                            </v>
                            <v style="height: 40rpx"></v>
                        </v>
                    </scroll-view>
                </v>
                <v class="ha">
                    <v class="fii">
                        <v @tap.native="go2LearningCenter" :class="'fij ' + (showGuideStepDialog && guideStep === 1 ? 'fik' : '')">
                            <a src="wx/438b" vClass="gp"></a>
                            <text class="lj">团团学堂</text>
                        </v>
                        <v @tap.native="go2ServiceChat" :class="'fij ' + (showGuideStepDialog && guideStep === 2 ? 'fik' : '')">
                            <a src="wx/13c4" vClass="gp"></a>
                            <text class="lj">专属客服</text>
                        </v>
                    </v>
                    <v class="fil">
                        <v class="fim">全员禁言中</v>
                        <t></t>
                    </v>
                </v>
            </v>
            <v class="fiu" v-if="showGuideStepDialog">
                <v class="fiv" v-if="guideStep === 1">
                    <v class="gr">
                        <a src="wx/4a28" vClass="fiy"></a>
                        <v class="d9x">
                            <v>开团、帮卖遇到问题？ 可前往团团学堂自助学习</v>
                            <v @tap.native="go2NextStep" class="fiz">我知道了</v>
                        </v>
                    </v>
                    <t></t>
                </v>
                <v class="fiw" v-if="guideStep === 2">
                    <v class="gr">
                        <a src="wx/4a28" vClass="fiy"></a>
                        <v class="d9x">
                            <v>自助学习未解决?专属客服在线指导</v>
                            <v @tap.native="go2NextStep" class="fiz">我知道了</v>
                        </v>
                    </v>
                    <t></t>
                </v>
                <v class="fi0" :style="'padding-top: ' + guideStepPaddingTop + 'rpx;'" v-if="guideStep === 3">
                    <a src="wx/18ce" vClass="fi1"></a>
                    <a src="wx/194a" vClass="fi2"></a>
                    <v class="d9x">小助手每日分享精品微课+潜力爆团，记得每天开团帮卖哦～</v>
                    <v class="jr">
                        <v @tap.native="closeGuideDialog" class="btn">我知道了</v>
                        <v @tap.native="addToCalendar" class="btn dn">订阅提醒</v>
                    </v>
                </v>
            </v>
            <c :showClose="false" v-if="showQuitTipPanel">
                <v class="v2">
                    <v class="cj">以后可从消息进入团长进阶基地</v>
                    <a src="wx/52da" vClass="fit"></a>
                    <v @tap.native="closeQuitPanel" class="d23">我知道了</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var s = require('../../../c');
var i = require('../../$/a5');
var a = require('../../c');
var r = (0, s.b4)();
var o = {
    WINDOW_HEIGHT: r.screenHeight,
    WINDOW_WIDTH: r.windowWidth,
    NAV_BAR_HEIGHT: (0, s.H)().navBarHeight,
    NAV_BAR_HEIGHT_RPX: (0, s.H)().navBarHeight * (750 / r.windowWidth),
    INPUT_TOOL_BAR_HEIGHT: 106,
    GROUP_NOTICE_BAR: 68
};
var n = (0, s.I)(270);
var l = (0, s.I)(280);
var { WINDOW_HEIGHT: d, NAV_BAR_HEIGHT_RPX: c } = o;
var g = (0, s.ab)(d) - c;
(0, i.p)({
    pageProperties: a.d,
    mixins: [s.gm],
    data: {
        GROUP_MEMBER: a.G,
        MESSAGE_TYPE: a.M,
        renderedMsgList: [],
        containerHeight: g,
        unReadCount: 0,
        lastReadId: 0,
        lastMsgCreateTime: 0,
        captionChatroomNoticeVo: {},
        msgVolist: [],
        showUpLoading: false,
        showDownLoading: false,
        scrollTop: 0,
        historyNewMsgCount: 10,
        firstScreenItemCount: 99999,
        historyUnReadCount: 0,
        showedQuitTipPanel: false,
        showQuitTipPanel: false,
        showGuideStepDialog: false,
        isLoadlower: false,
        lowerThreshold: 50,
        viewMsgId: '',
        startOffset: 0,
        endOffset: 0,
        startIndex: 0,
        endIndex: 0,
        period: 16,
        close: false,
        showTodayClassTip: false,
        guideStep: 1,
        loadingFinish: false,
        guideStepPaddingTop: c + 184,
        intoChatroomTime: 0,
        showSubscribeBar: false
    },
    msgListObj: {},
    messageList: [],
    upHasMore: true,
    downHasMore: true,
    isScrollLoading: false,
    msgQueue: [],
    firstLastReadId: 0,
    firstLastMsgCreateTime: 0,
    lastMsgCreateTime: 0,
    firstScrollHeight: 0,
    firstRecentMsg: {},
    goToHistoryNewMsgTimer: 0,
    pollingRecentListTimer: 0,
    scrollClientHeight: 0,
    loadBeforeHeight: 0,
    loadAfterHeight: 0,
    stayingTime: 0,
    scrollTop: 0,
    anchorItem: {
        position: {
            top: 0,
            height: 0
        }
    },
    upFmtMsgList: [],
    downFmtMsgList: [],
    startOffsetObserver: null,
    lastReadMsgObserver: null,
    isScrollToHistoryNewMsg: false,
    pageNum: 0,
    isRendering: false,
    parseEmoji: null,
    courseInfoList: [],
    onLoad: (0, s._)(function () {
        var that = this;
        that.initStorage();
        return (0, s.f)(that.initMsgListAndNotice(), function () {
            that.initCloudeStorageData();
            that.getCourseList();
            that.calcFirstScreenMsgCount();
            that.updateRecentMsgIdRead();
            that.scrollToBottom();
            that.pollingFetchRecentList();
            that.initStartOffsetObserver();
            that.setData({
                isLoadlower: true
            });
        });
    }),
    initCloudeStorageData() {
        this.getCloudStorageData(84, 'showedQuitTipPanel');
        this.getCloudStorageData(85, 'showGuideStepDialog');
    },
    onHide() {
        if (this.pollingRecentListTimer) {
            clearTimeout(this.pollingRecentListTimer);
        }
        this.pollingRecentListTimer = null;
    },
    onShow() {
        this.pollingRecentListTimer || this.pollingFetchRecentList();
    },
    initStorage() {
        try {
            var t = s.w.getStorageSync('121') || {};
            var { lastShowTodayClassTip: e } = t;
            this.setData({
                showTodayClassTip: !e || Date.now() > e
            });
        } catch (t) {
            console.log('CatchClause', t);
            console.log('CatchClause', t);
        }
    },
    calcFirstScreenMsgCount() {
        var t = uni.createSelectorQuery().in(this);
        t.select('.message-scroll-view').scrollOffset();
        t.selectAll('.record-is-left').boundingClientRect();
        t.exec((t) => {
            var [e, i] = t;
            var { containerHeight: a } = this;
            var r = (0, s.I)(a) - (0, s.I)(68) - (0, s.I)(106);
            this.scrollClientHeight = r;
            var o = e.scrollHeight;
            this.firstScrollHeight = o;
            var n = o - r;
            var l = i.length;
            var d = 0;
            if (l) {
                for (; l > 0 && i[l - 1].top > n; ) {
                    l--;
                    d++;
                }
                this.setData({
                    firstScreenItemCount: d
                });
            }
        });
    },
    initStartOffsetObserver() {
        this.startOffsetObserver = this.createIntersectionObserver({});
        this.startOffsetObserver
            .relativeTo('.message-scroll-view', {
                top: 0
            })
            .observe('#start-offset', (t) => {
                var { intersectionRatio: e } = t || {};
                if (e > 0 && !this.showUpLoading) {
                    this.setData({
                        scrollTop: 1
                    });
                }
            });
    },
    initMsgListAndNotice: (0, s._)(function () {
        var that = this;
        that.msgQueue = [];
        return (0, s.f)(that.loadMsgListAndNotice(), function () {
            return (0, s.f)(
                that.calcScrollList({
                    scrollTop: -3
                }),
                function () {
                    return (0, s.f)(that.updatePositions(), function () {
                        var { unReadCount: e, lastReadId: s, lastMsgCreateTime: i } = that;
                        that.firstRecentMsg = that.findRecentMsg();
                        that.firstLastReadId = s;
                        that.firstLastMsgCreateTime = i;
                        that.setData({
                            historyUnReadCount: e
                        });
                        if (that.msgListObj[that.firstLastReadId]) {
                            that.lastReadMsgObserver = that.createIntersectionObserver({});
                            that.lastReadMsgObserver
                                .relativeTo('.message-scroll-view', {
                                    top: 0
                                })
                                .observe('#msg' + that.firstLastReadId, (e) => {
                                    if (that.historyUnReadCount) {
                                        var { intersectionRatio: s } = e || {};
                                        if (s > 0) {
                                            that.setData({
                                                historyUnReadCount: 0
                                            });
                                        }
                                    }
                                });
                        }
                    });
                }
            );
        });
    }),
    updateRecentMsgIdRead: (0, s._)(function () {
        var that = this;
        var e = that.messageList.length;
        return (0, s.D)(function () {
            if (e) {
                var i = that.messageList[e - 1].id;
                return (0, s.a8)(that.fetchUpdateLastReadMsgId(i));
            }
        });
    }),
    scrollToBottom() {
        this.setData({
            scrollTop: 999999999
        });
    },
    loadMsgListAndNotice: (0, s._)(function (t) {
        var { scrollTag: i, nextPullId: r, createTime: o, pageSize: n, concatScrollTag: l = i, isGoToNewMsg: d } = void 0 === t ? {} : t;
        var that = this;
        return (0, s.f)(
            that
                .$baseRequest(
                    e(
                        e({}, a.f),
                        {},
                        {
                            data: {
                                page_size: n || 20,
                                scroll_tag: i,
                                next_pull_id: r,
                                create_time: o
                            }
                        }
                    )
                )
                .catch(s.e),
            function (t) {
                var {
                    result: { unReadCount: e, lastReadId: a, captionChatroomNoticeVo: o, msgVolist: n, lastMsgCreateTime: g, period: h, close: u, intoChatroomTime: f } = {},
                    success: m
                } = t || {};
                if (!n || n.length < 20) {
                    1 === i ? (that.upHasMore = false) : 0 === i && (that.downHasMore = false);
                }
                if (m) {
                    var p = {
                        unReadCount: e,
                        period: h,
                        lastReadId: a,
                        captionChatroomNoticeVo: o,
                        msgVolist: n,
                        lastMsgCreateTime: g,
                        close: u,
                        intoChatroomTime: f
                    };
                    var L = [];
                    if (n) {
                        var T = n;
                        T = T.reverse();
                        that.lastMsgCreateTime = T[T.length - 1].createTime;
                        var v = that.filterDuplicateMsg(T);
                        L = that.formatMsgList(v);
                        that.updateHistoryRead(L);
                        if (L.length) {
                            0 === i ? (that.downFmtMsgList = L) : (that.upFmtMsgList = L);
                            that.messageList = that.cancatMsgList({
                                messageList: that.messageList,
                                fmtMsgList: L,
                                direction: l,
                                msgId: r
                            });
                        }
                    }
                    that.setData(p);
                    return (0, s.D)(function () {
                        if (L.length) {
                            return (0, s.f)(
                                that.calcScrollList({
                                    scrollTop: d ? -2 : -1,
                                    concatScrollTag: l,
                                    nextPullId: r,
                                    fmtMsgList: L
                                }),
                                function () {
                                    that.updatePositions();
                                }
                            );
                        }
                    });
                }
            }
        );
    }),
    updatePositions() {
        return new Promise((t) => {
            var e = uni.createSelectorQuery().in(this);
            e.selectAll('.message-item').boundingClientRect();
            e.select('.message-scroll-view').scrollOffset();
            e.exec((e) => {
                if (e && e.length > 0) {
                    var [s, i] = e;
                    var a = this.messageList;
                    if (s.length > 0) {
                        var { scrollTop: r } = i;
                        s.forEach((t, e) => {
                            var {
                                height: i,
                                dataset: { tindex: o }
                            } = t;
                            var { top: n } = t;
                            n += r;
                            if (a[o]) {
                                var { id: l } = a[o];
                                if (l === this.anchorItem.id) {
                                    this.anchorItem.position = {
                                        top: n,
                                        height: i
                                    };
                                }
                                if (s.length - 1 === e) {
                                    var { position: { top: d = 0 } = {} } = a[o];
                                    var c = 0;
                                    if (d !== n) {
                                        c = n - d;
                                    }
                                    for (var g = o + 1; g < a.length; g++) {
                                        var { position: { top: h = 0 } = {} } = a[g];
                                        if (a[g].position && 0 !== h) {
                                            a[g].position.top = h + c;
                                        }
                                    }
                                }
                                a[o].position = {
                                    top: n,
                                    height: i
                                };
                            }
                        });
                    }
                }
                t();
            });
        });
    },
    calcScrollList: (0, s._)(function (t) {
        var i;
        var a;
        var r;
        var { scrollTop: o = 0, concatScrollTag: n = 0, nextPullId: l = 0, fmtMsgList: d = [] } = void 0 === t ? {} : t;
        var that = this;
        return (0, s.d)(
            function () {
                if (-3 === o) {
                    return (0, s.a8)(
                        that.$setDataAsync({
                            renderedMsgList: that.messageList.map((t, s) =>
                                e(
                                    e({}, t),
                                    {},
                                    {
                                        tIndex: s
                                    }
                                )
                            )
                        })
                    );
                }
                var { position: { top: t = 0 } = {} } = that.anchorItem;
                return (0, s.D)(function () {
                    return o < that.scrollTop
                        ? (0, s.D)(function () {
                              if (-1 === o) {
                                  var { renderedMsgList: e = [] } = that;
                                  var i = that.cancatMsgList({
                                      messageList: e,
                                      fmtMsgList: d,
                                      direction: n,
                                      msgId: l
                                  });
                                  return (0, s.a8)(
                                      that.$setDataAsync({
                                          renderedMsgList: i
                                      })
                                  );
                              }
                              return (0, s.D)(function () {
                                  return -2 === o
                                      ? (that.setData({
                                            startIndex: 0,
                                            endIndex: that.messageList.length
                                        }),
                                        (0, s.f)(that.updateRenderedList(), function () {
                                            that.setData({
                                                scrollTop: 0
                                            });
                                        }))
                                      : (0, s.D)(function () {
                                            if (o < t || !t) {
                                                that.updateBoundaryIndex(o);
                                                return (0, s.a8)(that.updateRenderedList());
                                            }
                                        });
                              });
                          })
                        : (0, s.D)(function () {
                              if (o > that.scrollTop) {
                                  var { endIndex: e } = that;
                                  return (0, s.D)(function () {
                                      if (o > t && e < that.messageList.length) {
                                          that.updateBoundaryIndex(o);
                                          return (0, s.f)(that.updateRenderedList(), function () {
                                              var { renderedMsgList: t } = that;
                                              ((null === (i = t[t.length - 1]) || void 0 === i ? void 0 : i.position) &&
                                                  (null === (r = null === (a = t[t.length - 1]) || void 0 === a ? void 0 : a.position) || void 0 === r ? void 0 : r.top)) ||
                                                  that.updatePositions();
                                          });
                                      }
                                  });
                              }
                          });
                });
            },
            function () {
                that.scrollTop = o;
            }
        );
    }),
    updateRenderedList: (0, s._)(function () {
        var that = this;
        var { startIndex: e, endIndex: i } = that;
        var a = that.messageList.slice(e, i);
        var r = e;
        var {
            position: o = {
                top: 0
            }
        } = that.messageList[e];
        r = 0 !== r && o && o.top ? o.top : 1;
        return (0, s.D)(function () {
            if (that.checkNeedRerender(a)) {
                return (0, s.a8)(
                    that.$setDataAsync({
                        startOffset: r,
                        renderedMsgList: a
                    })
                );
            }
        });
    }),
    checkNeedRerender(t) {
        var { renderedMsgList: e } = this;
        var s = e.map((t) => t.id);
        var i = t.map((t) => t.id);
        return s.length !== i.length || !i.every((t) => s.includes(t));
    },
    updateBoundaryIndex(t) {
        if (void 0 === t) {
            t = 0;
        }
        var e = this.messageList.findIndex((e) => {
            var { position: { top: s = 0, height: i = 0 } = {} } = e;
            return !!s && s + i >= t;
        });
        if (e > -1) {
            var s = e - 20;
            s = s > 0 ? s : 0;
            this.anchorItem = this.messageList[e];
            var i = e + 20;
            i = i > this.messageList.length ? this.messageList.length : i;
            this.setData({
                startIndex: s,
                endIndex: i
            });
        }
    },
    filterDuplicateMsg(t) {
        if (void 0 === t) {
            t = [];
        }
        return t.filter((t) => {
            var { id: e } = t;
            return !this.msgListObj[e];
        });
    },
    updateHistoryRead(t) {
        if (void 0 === t) {
            t = [];
        }
        var { historyUnReadCount: e } = this;
        if (e && t.length) {
            var s = t[0].id;
            var i = t[t.length - 1].id;
            if ((s <= this.firstLastReadId && this.firstLastReadId <= i) || i <= this.firstLastReadId) {
                this.setData({
                    historyUnReadCount: 0,
                    scrollTop: 0
                });
            }
        }
    },
    formatMessage(t) {
        var s;
        var i;
        var r;
        var { imgSrc: o, cardMsgVo: n, text: l, type: d, createTime: c = 0, isBig: g, id: h, width: u, height: f, cardMsgList: m } = void 0 === t ? {} : t;
        var { width: p, height: L } = this.calcImageWidthHeight({
            width: u,
            height: f
        });
        var T = {};
        switch (d) {
            case 1:
                s = a.M.TEXT;
                i = l;
                r = (0, a.p)(l || '');
                break;
            case 47:
            case 3:
                s = a.M.IMAGE;
                if (!o) {
                    return false;
                }
                i = o;
                T.isBig = g;
                T.msgId = h;
                if (p && L) {
                    T.adjustWidth = p;
                    T.adjustHeight = L;
                }
                break;
            case 49:
                s = a.M.CARD;
                if (!n) {
                    return false;
                }
                T = e(e({}, n), T);
                break;
            case 4949:
                s = d;
                T.cardMsgList = m;
        }
        T.type = s || a.M.TEXT;
        T.content = i || '';
        T.ts = c / 1000;
        T.parsedComment = r;
        return T;
    },
    calcImageWidthHeight(t) {
        var { width: e = 0, height: s = 0 } = t;
        var i = {
            width: 0,
            height: 0
        };
        if (!e || !s) {
            return i;
        }
        var a = (n / s) * e;
        if (a > l) {
            var r = (l / e) * s;
            i.height = r;
            i.width = l;
        } else {
            i.height = n;
            if (a < 30) {
                a = 60;
            }
            i.width = a;
        }
        return i;
    },
    cancatMsgList(t) {
        var { messageList: e = [], fmtMsgList: s = [], direction: i = 0, msgId: r = -1 } = void 0 === t ? {} : t;
        var o = [];
        s = a.t.getTimeStamp(s, this.msgQueue);
        if (0 === i) {
            if (r > -1) {
                var n = e.findIndex((t) => t.id === r);
                e.splice(n + 1, 0, ...s);
                o = e;
            } else {
                o = e.concat(s);
            }
        } else {
            if (1 === i) {
                o = s.concat(e);
            }
        }
        return o;
    },
    formatMsgList(t) {
        if (void 0 === t) {
            t = [];
        }
        return t
            .map((t) => {
                var { senderNick: e = '快团团用户', avatar: s, id: i, createTime: a } = t;
                var r = {
                    id: i,
                    createTime: a,
                    avatar: s,
                    sourceUserInfo: {
                        name: e
                    },
                    message: this.formatMessage(t),
                    position: {
                        height: 100
                    }
                };
                this.msgListObj[i] = true;
                return r;
            })
            .filter((t) => t.message);
    },
    getMessageListScrollHeight: () =>
        new Promise((t, e) => {
            var i = s.w.createSelectorQuery();
            i.select('#scroll-view').scrollOffset();
            i.exec((s) => {
                if (!s || !s[0]) {
                    return e(0);
                }
                t(s[0].scrollHeight);
            });
        }),
    loadMoreUp: (0, s._)(function (t) {
        var that = this;
        t = Number.isInteger(t) ? t : void 0;
        if (that.upHasMore && !that.isScrollLoading && !that.isScrollToHistoryNewMsg) {
            that.setData({
                showUpLoading: true
            });
            that.isScrollLoading = true;
            return (0, s.f)(that.getMessageListScrollHeight(), function (i) {
                var a;
                var r;
                for (var o of ((that.loadBeforeHeight = i), that.messageList)) {
                    if (o.id && o.message) {
                        a = o.id;
                        r = o.createTime;
                        break;
                    }
                }
                return (0, s.f)(
                    that.loadMsgListAndNotice({
                        scrollTag: 1,
                        nextPullId: a,
                        pageSize: t,
                        createTime: r
                    }),
                    function () {
                        return (0, s.f)(that.getMessageListScrollHeight(), function (t) {
                            that.loadAfterHeight = t;
                            that.setData(
                                {
                                    showUpLoading: false,
                                    scrollTop: that.loadAfterHeight - that.loadBeforeHeight - 80
                                },
                                () => {
                                    that.isScrollLoading = false;
                                }
                            );
                        });
                    }
                );
            });
        }
    }),
    loadMoreDown() {},
    gotoNoticeDetail() {
        this.$click({
            page_el_sn: 7908328
        });
        this.setData({
            showTodayClassTip: false
        });
        var { intoChatroomTime: t } = this;
        (0, s.O)({
            url: s.L.captainCourseCenter,
            params: {
                enter_group_time_stamp: t
            }
        });
        this.setChatCaptainGroup('lastShowTodayClassTip', (0, s.gD)());
    },
    pollingFetchRecentList() {
        var that = this;
        if (this.pollingRecentListTimer) {
            clearTimeout(this.pollingRecentListTimer);
        }
        this.pollingRecentListTimer = setTimeout(
            (0, s._)(function () {
                var e;
                var i;
                if (that.messageList.length) {
                    var a = that.messageList[that.messageList.length - 1];
                    e = a.id;
                    i = a.createTime;
                }
                return (0, s.f)(
                    that.loadMsgListAndNotice({
                        scrollTag: 0,
                        nextPullId: e,
                        createTime: i
                    }),
                    function () {
                        return (0, s.d)(
                            function () {
                                if (that.msgVolist && that.msgVolist.length > 0) {
                                    var { isLoadlower: e, lowerThreshold: i } = that;
                                    return (0, s.f)(that.updateRecentMsgIdRead(), function () {
                                        return (0, s.D)(function () {
                                            if (e && 50 === i) {
                                                that.setData({
                                                    endIndex: that.messageList.length
                                                });
                                                return (0, s.f)(that.updateRenderedList(), function () {
                                                    that.scrollToBottom();
                                                });
                                            }
                                        });
                                    });
                                }
                            },
                            function () {
                                that.pollingFetchRecentList();
                            }
                        );
                    }
                );
            }),
            10000
        );
    },
    onUnload() {
        if (this.pollingRecentListTimer) {
            clearTimeout(this.pollingRecentListTimer);
        }
        if (this.startOffsetObserver) {
            this.startOffsetObserver.disconnect();
        }
        this.startOffsetObserver = null;
        if (this.lastReadMsgObserver) {
            this.lastReadMsgObserver.disconnect();
        }
        this.lastReadMsgObserver = null;
    },
    fetchUpdateLastReadMsgId: (0, s._)(function (t, i) {
        var that = this;
        return (0, s.f)(
            that
                .$baseRequest(
                    e(
                        e({}, a.u),
                        {},
                        {
                            data: {
                                last_read_id: t
                            }
                        }
                    )
                )
                .catch(s.e),
            function (e) {
                var { success: s } = e || {};
                if (s) {
                    var a = {
                        lastReadId: t
                    };
                    if (i) {
                        a.unReadCount = i;
                    }
                    that.setData(a);
                } else {
                    that.$showToast({
                        title: '更新已读消息失败',
                        icon: 'none'
                    });
                }
            }
        );
    }),
    findRecentMsg() {
        if (this.messageList.length > 0) {
            for (var t of this.messageList) {
                if (t.id && t.message) {
                    return t;
                }
            }
        }
        return -1;
    },
    goToHistoryNewMsg: (0, s._)(function () {
        var that = this;
        return (0, s.D)(function () {
            if (!that.msgListObj[that.firstLastReadId]) {
                that.isScrollToHistoryNewMsg = true;
                return (0, s.f)(
                    that.loadMsgListAndNotice({
                        scrollTag: 0,
                        nextPullId: that.firstLastReadId - 1,
                        pageSize: 20,
                        createTime: that.firstLastMsgCreateTime,
                        concatScrollTag: 1,
                        isGoToNewMsg: true
                    }),
                    function () {
                        that.isScrollToHistoryNewMsg = false;
                        that.setData({
                            lowerThreshold: that.firstScrollHeight + 50
                        });
                    }
                );
            }
            that.setData({
                viewMsgId: 'msg' + that.firstLastReadId,
                historyUnReadCount: 0
            });
        });
    }),
    setChatCaptainGroup(i, a) {
        var r = e(e({}, s.w.getStorageSync('121')), {}, t({}, i, a));
        s.w.setStorageSync('121', r);
    },
    handleBack() {
        this.showedQuitTipPanel
            ? this.setData({
                  showQuitTipPanel: true
              })
            : (0, s.dy)();
    },
    closeQuitPanel() {
        (0, s.dy)();
        this.setCloudStorage({
            scene: 84,
            data: true
        });
    },
    handleScroll: (0, s.t)(function (t) {
        var { scrollTop: e, scrollHeight: i } = (0, s.g)(t);
        this.isScrollLoading ||
            e <= 0 ||
            (this.isLoadlower &&
                e + this.scrollClientHeight < i - 5 &&
                this.setData({
                    isLoadlower: false
                }),
            this.calcScrollList({
                scrollTop: e
            }));
    }, 50),
    loadLower: (0, s._)(function () {
        var that = this;
        var { lowerThreshold: e } = that;
        return (0, s.D)(function () {
            if (50 !== e) {
                return (0, s.D)(function () {
                    if (that.downFmtMsgList.length > 0) {
                        var e = that.downFmtMsgList[that.downFmtMsgList.length - 1];
                        return (0, s.f)(
                            that.loadMsgListAndNotice({
                                scrollTag: 0,
                                nextPullId: e.id,
                                pageSize: 20,
                                createTime: e.createTime
                            }),
                            function () {
                                if (-1 !== that.firstRecentMsg && that.firstRecentMsg.createTime <= that.lastMsgCreateTime) {
                                    that.setData({
                                        lowerThreshold: 50
                                    });
                                }
                            }
                        );
                    }
                });
            }
            that.setData({
                isLoadlower: true
            });
        });
    }),
    handleMsgItemTap(t) {
        var { idx: e } = (0, s.g)(t);
        var i = this.messageList[e].message;
        var { content: a = '' } = i;
        var r = a.match(/https?:\/\/(.*?)\.mp4/);
        if (r) {
            var o = r[0];
            (0, s.O)({
                url: s.L.videoPlay,
                params: {
                    video_url: o
                }
            });
        }
    },
    go2LearningCenter() {
        this.showGuideStepDialog ||
            (this.$click({
                page_el_sn: 7908333
            }),
            (0, s.T)({
                pageName: 'ktt_learning_center'
            }));
    },
    go2ServiceChat() {
        this.showGuideStepDialog ||
            (this.$click({
                page_el_sn: 7908334
            }),
            (0, s.es)());
    },
    go2NextStep() {
        this.setData({
            guideStep: this.guideStep + 1
        });
    },
    closeGuideDialog() {
        this.setData({
            showGuideStepDialog: false
        });
        this.setCloudStorage({
            scene: 85,
            data: true
        });
    },
    addToCalendar() {
        this.$click({
            page_el_sn: 7908270
        });
        this.setData({
            showGuideStepDialog: false
        });
        var t = (0, s.fE)() / 1000 + 37800;
        (0, s.f9)({
            startTime: t,
            endTime: t,
            title: '今日爆团已上新，打开“快团团-消息-团长进阶基地群聊',
            repeatEndTime: t + 2592000,
            repeatInterval: 'day',
            success: () => {
                this.closeSubscibeBar();
            },
            fail: () => {
                this.setCloudStorage({
                    scene: 85,
                    data: 2
                });
            }
        });
    },
    getCourseList: (0, s._)(function () {
        var that = this;
        return (0, s.G)(
            (0, s.o)(function () {
                return (0, s.f)(
                    that.$baseRequest({
                        url: '/api/ktt_gateway/ams/captain_learn/training_course_list',
                        $c: true,
                        data: {
                            cat_id: 5
                        }
                    }),
                    function (e) {
                        if (e.result) {
                            var i;
                            var { courseInfoList: a } = e.result;
                            var { intoChatroomTime: r } = that;
                            var o = (0, s.fE)(new Date(r));
                            var n = Math.ceil((Date.now() - o) / 86400000);
                            i = n > (null == a ? void 0 : a.length) ? a.slice(-1)[0] : a[n - 1];
                            that.setData({
                                currentCourse: i
                            });
                        }
                    }
                );
            }, s.q)
        );
    }),
    formatTimeSpan(t) {
        t = parseInt(t, 10);
        var e = Date.now() / 1000;
        return Math.floor((e - t) / 86400);
    },
    getCloudStorageData(e, s) {
        this.getCloudStorage(e)
            .then((e) => {
                e
                    ? 'showGuideStepDialog' === s &&
                      1 !== e &&
                      this.setData({
                          showSubscribeBar: true
                      })
                    : this.setData(t({}, s, true));
            })
            .catch(() => {
                this.setData(t({}, s, true));
            });
    },
    closeSubscibeBar() {
        this.$click({
            page_el_sn: 7908271
        });
        this.setCloudStorage({
            scene: 85,
            data: 1
        });
        this.setData({
            showSubscribeBar: false
        });
    }
});
</script>
<style>
.dkz {
    padding-left: 140rpx;
    width: 100%;
}
.dkz .aiz {
    color: #151516;
    font-size: 36rpx;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 400rpx;
}
.fh9 {
    align-items: center;
    background: #fff9e4;
    display: flex;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.fh9 .left {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
}
.fh9 .btn,
.fh9 .right {
    align-items: center;
    display: flex;
}
.fh9 .btn {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    width: 128rpx;
}
.fh9 .bq {
    height: 26rpx;
    margin-left: 24rpx;
    width: 26rpx;
}
.fh_ {
    background-color: #ededed;
    display: flex;
    flex-direction: column;
}
.fh_ .fh- {
    align-items: center;
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    margin-bottom: 0;
    padding: 16rpx 24rpx;
}
.fh_ .fh- .fia {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    max-width: 480rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.fh_ .fh- .abi {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.fh_ .fh- .fib {
    color: #ff6722;
}
.fh_ .fh- .fic {
    align-items: center;
    display: flex;
}
.fh_ .fh- .fid {
    position: relative;
}
.fh_ .fh- .fie {
    border-radius: 8rpx;
    display: block;
    height: 88rpx;
    overflow: hidden;
    width: 88rpx;
}
.fh_ .fh- .ea {
    height: 48rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 48rpx;
}
.fh_ .fh- .k3 {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.fh_ .fh- .ly {
    background: #ff6722;
    border-radius: 50%;
    height: 18rpx;
    margin-left: 8rpx;
    width: 18rpx;
}
.fh_ .fh- .ev {
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.fh_ .fif {
    display: flex;
    flex: 1;
    min-height: 1px;
    position: relative;
}
.fh_ .fif .fig {
    align-items: center;
    background-color: #fff;
    border-radius: 100px 0 0 100px;
    color: #07c160;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    padding: 22rpx 0 22rpx 32rpx;
    position: absolute;
    right: 0;
    top: 40rpx;
    width: 222rpx;
    z-index: 1;
}
.fh_ .fif .fig .a_b {
    height: 26rpx;
    margin-right: 8rpx;
    width: 26rpx;
}
.fh_ .fif .message-scroll-view {
    display: flex;
    flex-direction: column;
}
.fh_ .fif .message-scroll-view .message-item {
    padding-top: 40rpx;
}
.fh_ .fif .message-scroll-view .message-item .record-is-left {
    display: flex;
    margin: 0 24rpx;
}
.fh_ .fif .message-scroll-view .message-item .record-is-left .h {
    border-radius: 10rpx;
    display: inline-block;
    height: 80rpx;
    width: 80rpx;
}
.fh_ .fif .message-scroll-view .message-item .b8e {
    align-items: center;
    border-radius: 8rpx;
    color: #acacac;
    display: flex;
    flex-wrap: wrap;
    font-size: 26rpx;
    justify-content: center;
    line-height: 32rpx;
    padding: 0 32rpx;
    text-align: center;
    word-break: break-all;
}
.fh_ .fif .message-scroll-view .ac0 {
    align-items: center;
    color: #acacac;
    display: flex;
    font-size: 26rpx;
    height: 80rpx;
    justify-content: center;
    width: 100%;
}
.fh_ .ha .fii {
    padding: 16rpx 20rpx;
}
.fh_ .ha .fii,
.fh_ .ha .fij {
    align-items: center;
    display: flex;
}
.fh_ .ha .fij {
    background-color: #fff;
    border-radius: 30rpx;
    margin-right: 16rpx;
    padding: 12rpx 16rpx;
}
.fh_ .ha .fij.fik {
    z-index: 9999;
}
.fh_ .ha .fij .gp {
    height: 36rpx;
    width: 36rpx;
}
.fh_ .ha .fij .lj {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.fh_ .fil {
    background-color: #f6f6f6;
    padding: 16rpx 24rpx;
}
.fh_ .fil .fim {
    align-items: center;
    background-color: #e8e8e8;
    border-radius: 5px;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    height: 78rpx;
    justify-content: center;
}
.fh_ .mp-emoji {
    height: 0;
}
::-webkit-scrollbar {
    display: inline-block;
    width: 4px;
}
::-webkit-scrollbar-thumb {
    background-color: initial;
    border-radius: 1px;
    box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
}
.v2 {
    background: #fff;
    border-radius: 16rpx;
    padding: 48rpx 32rpx;
}
.v2 .cj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    text-align: center;
}
.v2 .fit {
    display: block;
    height: 346rpx;
    margin: 48rpx auto;
    width: 536rpx;
}
.v2 .d23 {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.fiu {
    background-color: rgba(0, 0, 0, 0.6);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    z-index: 999;
}
.fiu .fiv,
.fiu .fiw {
    bottom: 0;
    left: 0;
    padding-bottom: 188rpx;
    position: absolute;
}
.fiu .fiv .gr,
.fiu .fiw .gr {
    align-items: flex-start;
    display: flex;
    margin-left: 112rpx;
}
.fiu .fiv .fiy,
.fiu .fiw .fiy {
    height: 274rpx;
    margin-right: 32rpx;
    width: 49rpx;
}
.fiu .fiv .d9x,
.fiu .fiw .d9x {
    color: #fff;
    font-size: 36rpx;
    line-height: 52rpx;
    position: relative;
    top: -8rpx;
    width: 396rpx;
}
.fiu .fiv .fiz,
.fiu .fiw .fiz {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    margin-top: 36rpx;
    width: 144rpx;
}
.fiu .fiw {
    padding-left: 200rpx;
}
.fiu .fiw .d9x {
    width: 288rpx;
}
.fiu .fi0 .fi1 {
    display: block;
    height: 272rpx;
    margin: 0 auto;
    width: 702rpx;
}
.fiu .fi0 .fi2 {
    display: block;
    height: 111rpx;
    margin: 12rpx auto 24rpx;
    width: 22rpx;
}
.fiu .fi0 .d9x {
    color: #fff;
    font-size: 36rpx;
    line-height: 52rpx;
    margin: 0 auto;
    text-align: center;
    width: 492rpx;
}
.fiu .fi0 .jr {
    font-size: 28rpx;
    line-height: 1;
    margin-top: 32rpx;
}
.fiu .fi0 .btn,
.fiu .fi0 .jr {
    align-items: center;
    color: #07c160;
    display: flex;
    justify-content: center;
}
.fiu .fi0 .btn {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    height: 60rpx;
    width: 144rpx;
}
.fiu .fi0 .dn {
    background-color: #07c160;
    color: #fff;
    margin-left: 16rpx;
}
</style>
