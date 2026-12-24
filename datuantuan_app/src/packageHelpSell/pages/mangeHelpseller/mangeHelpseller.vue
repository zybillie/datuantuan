<template>
    <view>
        <r style="display: contents">
            <el title="帮卖团长管理"></el>
            <block v-if="helpSellerList.length || noHeleSellerList.length || helpSellSearchValue">
                <v class="ey1" :style="'padding-top: ' + navBarHeight + 'px'">
                    <oj @query="changeHelpData"></oj>
                    <v class="gk" v-if="helpSellerList.length">
                        <v class="t">
                            已有
                            <text>{{ helpSellerTotal }}人</text>
                            帮卖，帮卖金额
                            <text>¥{{ helpSellTotalOrderAmt }}</text>
                        </v>
                        <v class="ey2" v-if="activityCommentCount">
                            <v class="d4">
                                团长差评率：
                                <text class="ey3">{{ activityNegativeRate ? activityNegativeRate + '%' : '-' }}</text>
                                （共{{ activityCommentCount || '-' }}位帮卖团长评价）
                            </v>
                            <v @tap.native="gotoActivityComments" class="btn">去看看</v>
                        </v>
                        <v class="adi">
                            <block v-for="(item, index) in helpSellerList" :key="index">
                                <v class="h9" v-if="index !== 0"></v>

                                <v class="ey4">
                                    <v class="fo">
                                        <a
                                            @tap.native.stop.prevent="gotoCaptainPage($event, { userNo: item.userNo })"
                                            :data-user-no="item.userNo"
                                            :src="item.avatar"
                                            vClass="h"
                                            :webp="false"
                                        ></a>
                                        <v class="right">
                                            <v class="alk">
                                                <v class="dd">
                                                    <v class="ek9">
                                                        <text class="j2">{{ ownSellRecord.nickname }}</text>
                                                        <text v-if="item.remark">({{ item.remark }})</text>
                                                    </v>
                                                    <a
                                                        @tap.native.stop.prevent="goToChat($event, { userNo: item.userNo })"
                                                        :data-user-no="item.userNo"
                                                        src="/static/packageHelpSell/pages/mangeHelpseller/wx/100e.png"
                                                        vClass="adp"
                                                        :webp="false"
                                                    ></a>
                                                </v>
                                                <text class="kx" v-if="item.helpSellAt">{{ item.helpSellAt }} 发起帮卖</text>
                                            </v>
                                            <v @tap.native="goToCommision($event, { index })" class="a42" :data-index="index" v-if="!isSecondActivity">
                                                <v class="d"></v>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="agc">
                                        <v class="ai0">{{ item.helpSellActivityName }}</v>
                                        <v class="ey5">
                                            <v class="item">
                                                <v class="g5">¥{{ item.helpSellOrderAmt }}</v>
                                                <v class="j2">销售额</v>
                                            </v>
                                            <v class="item">
                                                <v class="g5">{{ item.helpSellOrderCnt }}</v>
                                                <v class="j2">订单数</v>
                                            </v>
                                            <v class="item">
                                                <v class="g5">¥{{ item.preHelpSellCommission }}</v>
                                                <v class="j2">待发佣金</v>
                                            </v>
                                            <v class="item">
                                                <v class="g5">¥{{ item.helpSellCommission }}</v>
                                                <v class="j2">已发佣金</v>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                            </block>
                            <block v-if="helpSellerListConfig.page > 2 || helpSellerListConfig.hasMore">
                                <v @tap.native="getHelpSellerList" class="ey6" v-if="helpSellerListConfig.hasMore">
                                    加载更多
                                    <v class="gp"></v>
                                </v>
                                <v class="ey6" v-else>到底啦</v>
                            </block>
                        </v>
                    </v>
                    <v class="gk" v-else>
                        <v class="t">暂时还没有帮卖团长</v>
                        <v class="tt">
                            <bw hintText="你暂时还没有帮卖团长"></bw>
                        </v>
                    </v>
                    <v class="gk epg" v-if="noHeleSellerList.length">
                        <v class="t">
                            还有
                            <text>{{ noHeleSellerTotal }}人</text>
                            尚未开始帮卖
                        </v>
                        <v class="ey7">
                            <s @loadMore="getUnHelpSellerList" :hasMore="noHelpSellerlistConfig.hasMore" :loading="noHelpSellerlistConfig.loading" noMoreBgColor="#FFFFFF">
                                <v
                                    :class="
                                        'aiy __' +
                                        ((($sceneUserNo && $sceneUserNo === item.userNo) || (!$sceneUserNo && userInfo.userNo === item.userNo) || $sceneUserNo === item.userNo) &&
                                            'hide')
                                    "
                                    v-for="(item, index) in noHeleSellerList"
                                    :key="index"
                                >
                                    <a
                                        @tap.native.stop.prevent="gotoCaptainPage($event, { userNo: item.userNo })"
                                        :data-user-no="item.userNo"
                                        :src="item.avatar"
                                        vClass="h"
                                        :webp="false"
                                    ></a>

                                    <v class="gn">
                                        <v class="d_a">
                                            <text>{{ ownSellRecord.nickname }}</text>
                                            <text v-if="item.remark">({{ item.remark }})</text>
                                        </v>
                                        <a
                                            @tap.native.stop.prevent="goToChat($event, { userNo: item.userNo })"
                                            :data-user-no="item.userNo"
                                            src="/static/packageHelpSell/pages/mangeHelpseller/wx/100e.png"
                                            vClass="adp"
                                            :webp="false"
                                        ></a>
                                    </v>

                                    <v @tap.native="openSharePanel($event, { shareType: helpShareType.INVITE_FRIENDS })" class="gx" :data-share-type="helpShareType.INVITE_FRIENDS">
                                        <text class="d4">邀TA帮卖</text>
                                    </v>
                                </v>
                            </s>
                        </v>
                    </v>
                    <t></t>
                </v>
                <v class="ha">
                    <v class="jr">
                        <button @tap="navToMessageGroupSend" class="btn pl ey_" v-if="showMessageGroupSendEntry">
                            <e @onImpr="handleGroupSendBtnImpr" observerClass="ca2"></e>
                            <v class="ey-" v-if="!groupSendHintShown"></v>
                            群发消息
                        </button>
                        <button @tap="openSharePanel" class="btn ey8" :data-share-type="helpShareType.INVITE_BOTTOM">邀请更多团长帮卖</button>
                    </v>
                    <t></t>
                </v>
            </block>
            <v class="ey9" :style="'padding-top: ' + navBarHeight + 'px'" v-else-if="!helpSellerListConfig.hasMore && !noHelpSellerlistConfig.hasMore">
                <v class="gp"></v>
                <v class="lj">你暂时还没有帮卖团长</v>
                <v @tap.native="goToMembers" class="cy0">从团成员中设置帮卖团长</v>
                <v @tap.native="openSharePanel($event, { shareType: helpShareType.INVITE_EMPTY })" class="cy0 aim" :data-share-type="helpShareType.INVITE_EMPTY">
                    <v class="ccn"></v>
                    <text>分享到微信，邀请团长帮卖</text>
                </v>
            </v>
            <eu
                showPreviewImg
                @close="closeSharePanel"
                :shareParams="shareConfig"
                :sharePosition="shareTrackingInfo.position"
                :shareTrackingInfo="shareTrackingInfo"
                :show="showShare"
            >
                <v class="fc">
                    <text>团长进入此链接即可帮卖，自动成为您的帮卖团长</text>
                    <text>本链接7天有效（{{ expireTime }}过期）</text>
                </v>
            </eu>
            <io @close="closeSecondConfirmDialog" @confirm="secondSubmit" v-if="showConfirmDialog"></io>
            <b0 @end="handleGuideStepsEnd" :imgList="guideImgList" :visible="needGuide"></b0>
            <an id="_wxModal"></an>
            <i overDialog wxModal @close="close($event, { tagId: 'messageDialog' })" id="messageDialog">
                <v class="eza">
                    <block v-for="(item, index) in messageDialog.contentList" :key="index">
                        <text class="ll" v-if="item.point">{{ item.text }}</text>

                        <block v-else>{{ item.text }}</block>
                    </block>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var i = require('../../c');
var l = require('../../$/am');
var r = require('../../$/h4');
var o = require('../../$/ji');
var s = 2712686;
var n = 3137851;
var { navBarHeight: h } = (0, t.H)();
var c = {
    INVITE_EMPTY: 1,
    INVITE_BOTTOM: 2,
    INVITE_FRIENDS: 3
};
var p = 4507814;
(0, a.p)({
    pageProperties: i.bp,
    helpSellerlistMap: {},
    noHelpSellerlistMap: {},
    queryHelpSellData: {
        helpActiveTab: i.aL.amountDown,
        searchValue: ''
    },
    data: {
        navBarHeight: h,
        showShare: false,
        helpSellerList: [],
        helpSellerTotal: 0,
        helpSellTotalOrderAmt: 0,
        helpSellerListConfig: {
            hasMore: true,
            loading: false,
            page: 1
        },
        showConfirmDialog: false,
        noHeleSellerList: [],
        noHeleSellerTotal: 0,
        noHelpSellerlistConfig: {
            hasMore: true,
            loading: false,
            page: 1
        },
        shareInfo: {},
        imageUrl: '',
        shareText: '',
        shareTrackingInfo: {
            poster: n,
            share: s
        },
        helpShareType: c,
        shareConfig: {
            shareScene: 5,
            shareType: 1,
            collectionActivityNo: ''
        },
        userInfo: {
            userNo: ''
        },
        expireTime: '',
        ticket: '',
        captainName: '',
        activityNegativeRate: '',
        activityCommentCount: 0,
        $sceneUserNo: '',
        isDesignateHelpSell: false,
        needGuide: false,
        guideImgList: [
            {
                url: (0, t.u)('wx/f556'),
                bottom: 0,
                height: 460
            }
        ],
        messageDialog: {
            contentList: [
                {
                    text: '每天可以给已帮卖和未帮卖团长'
                },
                {
                    text: '各发1次',
                    point: true
                },
                {
                    text: '群发消息'
                }
            ]
        },
        groupSendHintShown: false,
        showMessageGroupSendEntry: false,
        helpSellSearchValue: '',
        selectedCountLimit: 0
    },
    onLoad() {
        var { collection_activity_no: a, need_guide: i, activity_type: l } = this.$query;
        this.setData({
            expireTime: t.N.formatTime(new Date().getTime() / 1000 + 604800, 'MM月dd日'),
            'shareConfig.collectionActivityNo': a,
            'shareConfig.transparentParams': {
                _x_group_user_no: this.$getCurrentProxyUserNo() || (0, t.ae)() || ''
            },
            isSecondActivity: +l === t.cm.DISTRIBUTION_HELPER,
            $sceneUserNo: this.$getCurrentProxyUserNo() || '',
            shareTrackingInfo: e(
                e({}, this.shareTrackingInfo),
                {},
                {
                    activityNo: a
                }
            ),
            needGuide: !!i,
            activityType: l
        });
        this.queryMessageGroupSendAuth().then((e) => {
            if (e) {
                this.initGroupSendHint();
            }
        });
        this.getShareImg();
        this.getCaptainName();
        this.$showLoading({
            title: '加载中'
        });
        Promise.all([this.getHelpSellerList(), this.getUnHelpSellerList()]).then(() => {
            this.$hideLoading();
        });
        this.loadCommentStatistics();
    },
    initGroupSendHint() {
        var e;
        try {
            e = uni.getStorageSync('57');
        } catch (e) {
            console.log('CatchClause', e);
            console.log('CatchClause', e);
            this.$error({
                e: e,
                msg: 'initGroupSendHint StorageKeys.groupSendHintShown error'
            });
        }
        if (e) {
            this.setData({
                groupSendHintShown: e
            });
        } else {
            uni.setStorage({
                key: '57',
                data: true
            });
        }
    },
    getHelpSellerList: (0, t._)(function () {
        var that = this;
        var {
            helpSellerList: l,
            helpSellerListConfig: { page: r, loading: o, hasMore: s }
        } = that;
        var { collection_activity_no: n } = that.$query;
        if (!o && s) {
            that.setData({
                'helpSellerListConfig.loading': true
            });
            var { helpActiveTab: h, searchValue: c } = that.queryHelpSellData;
            var p = {
                nickname: c,
                sort_column: h === i.aL.amountUp || h === i.aL.amountDown ? 1 : 2,
                sort_type: h === i.aL.amountUp || h === i.aL.orderUp ? 1 : 2
            };
            return (0, t.f)(
                (0, t.b)(
                    e(
                        e({}, i.bq),
                        {},
                        {
                            data: e(
                                {
                                    size: 20,
                                    page: r,
                                    type: 1,
                                    activity_no: n
                                },
                                p
                            )
                        }
                    )
                ).catch((e) => {}),
                function (i) {
                    var { list: o, helpSellTotalOrderAmt: s, total: n, isDesignateHelpSell: h } = i || {};
                    if (o) {
                        var c = o.reduce(
                            (i, l) => (
                                that.helpSellerlistMap[l.userNo] ||
                                    (i.push(
                                        e(
                                            e({}, l),
                                            {},
                                            {
                                                helpSellAt: l.helpSellAt ? t.N.timeSpan(l.helpSellAt / 1000, new Date().getTime() / 1000) : '',
                                                helpSellOrderAmt: t.N.price(l.helpSellOrderAmt, 100),
                                                helpSellCommission: t.N.price(l.helpSellCommission, 100),
                                                preHelpSellCommission: t.N.price(l.preHelpSellCommission, 100)
                                            }
                                        )
                                    ),
                                    (that.helpSellerlistMap[l.userNo] = true)),
                                i
                            ),
                            []
                        );
                        var p = 1 === r ? c : l.concat(c);
                        that.setData({
                            'helpSellerListConfig.loading': false,
                            'helpSellerListConfig.page': r + 1,
                            'helpSellerListConfig.hasMore': c.length > 0,
                            helpSellerList: p,
                            helpSellerTotal: n,
                            helpSellTotalOrderAmt: t.N.price(s, 100),
                            isDesignateHelpSell: h
                        });
                    } else {
                        var g = {};
                        if (1 === r) {
                            g = {
                                helpSellerTotal: 0,
                                helpSellTotalOrderAmt: ''
                            };
                        }
                        that.setData(
                            e(
                                {
                                    'helpSellerListConfig.loading': false,
                                    'helpSellerListConfig.hasMore': false,
                                    helpSellerList: 1 === r ? [] : l
                                },
                                g
                            )
                        );
                    }
                }
            );
        }
    }),
    getUnHelpSellerList: (0, t._)(function () {
        var that = this;
        var {
            noHeleSellerList: l,
            noHelpSellerlistConfig: { page: r, loading: o, hasMore: s }
        } = that;
        var { collection_activity_no: n } = that.$query;
        if (!o && s) {
            that.setData({
                'noHelpSellerlistConfig.loading': true
            });
            return (0, t.f)(
                (0, t.b)(
                    e(
                        e({}, i.br),
                        {},
                        {
                            data: {
                                size: 20,
                                page: r,
                                activity_no: n
                            }
                        }
                    )
                ).catch(t.e),
                function (e) {
                    e = e || {};
                    var { list: t, total: i } = e.result || {};
                    if (t) {
                        var o = l.concat(t.reduce((e, t) => (that.noHelpSellerlistMap[t.userNo] || (e.push(t), (that.noHelpSellerlistMap[t.userNo] = true)), e), []));
                        that.setData({
                            'noHelpSellerlistConfig.loading': false,
                            'noHelpSellerlistConfig.page': r + 1,
                            'noHelpSellerlistConfig.hasMore': t.length > 0,
                            noHeleSellerList: o,
                            noHeleSellerTotal: i
                        });
                    } else {
                        that.setData({
                            'noHelpSellerlistConfig.loading': false,
                            'noHelpSellerlistConfig.hasMore': false
                        });
                    }
                }
            );
        }
    }),
    getShareImg: function () {
        var that = this;
        return (0, t.f)(
            (0, t.o)(function () {
                return (0, t.f)(
                    that.$generalShareTicket(
                        {
                            data: {
                                shareScene: 5,
                                collectionActivityNo: that.$query.collection_activity_no,
                                params: {
                                    _x_group_user_no: that.$getCurrentProxyUserNo() || (0, t.ae)() || ''
                                }
                            }
                        },
                        false
                    ),
                    function (a) {
                        var { result: i } = a || {};
                        that.scene = 5;
                        if (i) {
                            var l = (0, t.k)(i, 'imageUrl');
                            (0, t.eF)(l).then((t) => {
                                that.setData({
                                    imageUrl: t.tempFilePath
                                });
                            });
                            var { ticket: r, imageUrl: o, shareText: s } = i;
                            that.setData({
                                imageUrl: o,
                                ticket: r,
                                shareText: s
                            });
                        }
                    }
                );
            }, t.q)
        );
    },
    onShareAppMessage(e) {
        var { ticket: a, imageUrl: i, captainName: l, shareText: o, shareTrackingInfo: s = {} } = this;
        var { commission_rate_range: n, collection_activity_no: h, commission_count_range: c } = this.$query;
        var { sharePosition: p = '' } = (0, t.g)(e);
        p = (null == s ? void 0 : s.position) || p || (null == e ? void 0 : e.from);
        c = 0 === c ? 0 : c + '元';
        var g = n || c;
        var u = g ? l + '邀请你参与帮卖，每件赚' + g : l + '邀请你参与帮卖';
        var S = (0, t.k)(this, '$currentPage.pageProperties.page_sn') + '_' + p + '_card';
        return t.gk.call(
            this,
            {},
            {
                scene: this.scene || 5,
                shareinfo: {
                    imageUrl: i || r.D,
                    title: o || u,
                    path: t.L.activity,
                    params: {
                        ticket: a,
                        collectionActivityNo: h,
                        _x_ref_share_src: S
                    }
                }
            }
        );
    },
    openSharePanel(e) {
        var { shareType: a } = (0, t.g)(e);
        this.showSharePanel(a);
    },
    showSharePanel(e) {
        var { shareTrackingInfo: t } = this;
        e === c.INVITE_EMPTY
            ? ((t.poster = n), (t.share = s), (t.position = 'sharepanel1'))
            : e === c.INVITE_BOTTOM
            ? ((t.poster = 2712910), (t.share = 2712911), (t.position = 'sharepanel2'))
            : ((t.poster = 3137850), (t.share = 3137849), (t.position = 'sharepanel3'));
        this.setData({
            shareTrackingInfo: t,
            showShare: true
        });
    },
    closeSharePanel() {
        this.setData({
            showShare: false
        });
    },
    goToCommision(e) {
        var { index: a } = (0, t.g)(e);
        var { helpSellerList: l } = this;
        var r = l[a] || {};
        (0, t.O)({
            url: t.L.commissionDetail,
            params: {
                user_no: r.userNo,
                sense_type: i.j.COPY_HELP_SELL,
                collection_activity_no: this.$query.collection_activity_no
            }
        });
    },
    goToMembers() {
        (0, t.O)({
            url: t.L.myGroupMember,
            params: {
                show_guide: 1,
                guide_type: 'help_sell'
            }
        });
    },
    getCaptainName: (0, t._)(function () {
        var that = this;
        var a = (0, t.c7)().nickName;
        return !that.$getCurrentProxyUserNo() && a
            ? that.setData({
                  captainName: a
              })
            : (0, t.A)(l.g, function (t) {
                  var { result: a } = t;
                  that.setData({
                      captainName: (a && a.nickName) || ''
                  });
              });
    }),
    disablePressShareInGroupChat() {
        uni.showShareMenu({
            withShareTicket: true
        });
    },
    changeHelpData(t) {
        var { setParams: a } = t.detail;
        this.page = 1;
        this.queryHelpSellData = e(e({}, this.queryHelpSellData), a);
        this.helpSellerlistMap = {};
        this.setData(
            {
                helpSellerListConfig: {
                    hasMore: true,
                    loading: false,
                    page: 1
                },
                helpSellSearchValue: a.searchValue || ''
            },
            () => {
                this.getHelpSellerList();
            }
        );
    },
    handleGuideStepsEnd() {
        this.showSharePanel(c.INVITE_BOTTOM);
        this.setData({
            needGuide: false
        });
    },
    gotoCaptainPage(e) {
        var { userNo: a } = (0, t.g)(e);
        (0, t.O)({
            url: t.L.captain,
            params: {
                user_no: a
            }
        });
    },
    queryMessageGroupSendAuth: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            (0, t.b)(
                e(
                    e({}, o.g),
                    {},
                    {
                        data: {}
                    }
                )
            ).catch(t.e),
            function (e) {
                if (e && e.success) {
                    var t = e.result || {};
                    that.setData({
                        showMessageGroupSendEntry: t.showEntry
                    });
                    return t.showEntry;
                }
            }
        );
    }),
    closeSecondConfirmDialog() {
        this.setData({
            showConfirmDialog: false
        });
    },
    secondSubmit() {
        this.closeSecondConfirmDialog();
        (0, t.O)({
            url: t.L.messageGroupSend,
            params: {
                collection_activity_no: this.$query.collection_activity_no
            }
        });
    },
    navToMessageGroupSend: (0, t._)(function () {
        var that = this;
        that.$click({
            page_el_sn: p
        });
        return (0, t.f)(
            Promise.all([
                that
                    .$baseRequest(
                        e(
                            e({}, o.g),
                            {},
                            {
                                data: {
                                    scene: 1001,
                                    activityNo: that.$query.collection_activity_no
                                }
                            }
                        )
                    )
                    .catch(() => ({})),
                that
                    .$baseRequest(
                        e(
                            e({}, o.g),
                            {},
                            {
                                data: {
                                    scene: 1002,
                                    activityNo: that.$query.collection_activity_no
                                }
                            }
                        )
                    )
                    .catch(() => ({}))
            ]).then((t) => {
                var [{ result: a = {} }, { result: i = {} }] = t;
                return e(
                    e(e({}, a), i),
                    {},
                    {
                        restChance: (a.restChance || 0) + (i.restChance || 0)
                    }
                );
            }),
            function (e) {
                e.activityStatus === t.M.DELETE
                    ? that.$showModal({
                          content: '当前团购已被删除，暂不支持群发',
                          showCancel: false,
                          confirmText: '确定'
                      })
                    : e.restChance
                    ? e.activityStatus === t.M.STOPPED
                        ? that.setData({
                              showConfirmDialog: true
                          })
                        : (0, t.O)({
                              url: t.L.messageGroupSend,
                              params: {
                                  collection_activity_no: that.$query.collection_activity_no
                              }
                          })
                    : (that.setData({
                          messageDialog: {
                              contentList: [
                                  {
                                      text: '每天可以给已帮卖和未帮卖团长'
                                  },
                                  {
                                      text: '各发1次',
                                      point: true
                                  },
                                  {
                                      text: '群发消息'
                                  }
                              ]
                          }
                      }),
                      that.$showModal({
                          id: 'messageDialog',
                          title: '您今天的群发次数已用完',
                          showCancel: false,
                          confirmText: '我知道了'
                      }));
            }
        );
    }),
    handleGroupSendBtnImpr() {
        this.$impr({
            page_el_sn: p
        });
    },
    goToChat(e) {
        var { userNo: a } = (0, t.g)(e);
        (0, t.Y)({
            toUserNo: a
        });
    },
    loadCommentStatistics() {
        this.$baseRequest({
            url: '/api/supplier/activity_no_comment_negative_info',
            $c: true,
            $s: true,
            $e: true,
            data: {
                supplierActNo: this.$query.collection_activity_no
            }
        })
            .then((e) => {
                var { negativeRate: t, activityCount: a } = e.result || {};
                this.setData({
                    activityNegativeRate: t || '',
                    activityCommentCount: +a || 0
                });
            })
            .catch(t.e);
    },
    gotoActivityComments() {
        (0, t.O)({
            url: t.L.hsActivityComments,
            params: {
                collection_activity_no: this.$query.collection_activity_no
            }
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
button,
button::after {
    border: none;
    margin: 0;
}
.ey1 {
    padding-bottom: 164rpx;
}
.ey1 .gk {
    background: #fff;
    padding-top: 48rpx;
}
.ey1 .gk.epg {
    margin-top: 24rpx;
}
.ey1 .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    height: 32rpx;
    line-height: 32rpx;
    text-align: center;
}
.ey1 .t::before {
    margin-right: 20rpx;
}
.ey1 .t::after,
.ey1 .t::before {
    background: #e0e0e0;
    content: '';
    display: inline-block;
    height: 2rpx;
    margin-bottom: 14rpx;
    width: 32rpx;
}
.ey1 .t::after {
    margin-left: 20rpx;
}
.ey1 .ey2,
.ey1 .t text {
    color: #ff6722;
}
.ey1 .ey2 {
    align-items: center;
    background-color: #fff9e4;
    border-radius: 8rpx;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    margin: 32rpx 32rpx 0;
    padding: 18rpx 32rpx;
}
.ey1 .ey2 .d4 {
    flex-grow: 1;
    margin-right: 12rpx;
}
.ey1 .ey2 .ey3 {
    font-weight: 700;
}
.ey1 .ey2 .btn {
    color: #9c9c9c;
    flex-direction: 0;
    position: relative;
}
.ey1 .ey2 .btn::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.ey1 .adi {
    padding: 48rpx 32rpx 0;
}
.ey1 .adi .h9 {
    background: #f4f4f4;
    height: 2rpx;
    margin: 0 auto 32rpx;
    width: 686rpx;
}
.ey1 .adi .ey4 {
    padding-bottom: 32rpx;
}
.ey1 .adi .ey4 .fo {
    align-items: center;
    display: flex;
    margin-bottom: 20rpx;
}
.ey1 .adi .ey4 .fo .h {
    border-radius: 8rpx;
    height: 76rpx;
    width: 76rpx;
}
.ey1 .adi .ey4 .fo .right {
    display: flex;
    justify-content: space-between;
    margin-left: 16rpx;
    width: 598rpx;
}
.ey1 .adi .ey4 .fo .right .alk {
    width: 550rpx;
}
.ey1 .adi .ey4 .fo .right .dd {
    align-items: center;
    display: flex;
    height: 28rpx;
}
.ey1 .adi .ey4 .fo .right .dd text {
    color: #151516;
    font-size: 26rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
}
.ey1 .adi .ey4 .fo .right .dd .ek9 {
    align-items: center;
    display: flex;
    max-width: 300rpx;
    overflow: hidden;
}
.ey1 .adi .ey4 .fo .right .dd .ek9 .j2 {
    flex-shrink: 1;
}
.ey1 .adi .ey4 .fo .right .kx {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
    margin-top: 14rpx;
    position: relative;
    width: 598rpx;
}
.ey1 .adi .ey4 .fo .right .kx .a42 {
    align-items: center;
    display: flex;
}
.ey1 .adi .ey4 .fo .right .kx .a42 .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d0c3.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 8rpx;
    position: relative;
    width: 12rpx;
}
.ey1 .adi .ey4 .agc {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-left: 88rpx;
    margin-top: 8rpx;
    padding: 24rpx 0;
    width: 598rpx;
}
.ey1 .adi .ey4 .agc .ai0 {
    color: #151516;
    font-size: 26rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    overflow: hidden;
    padding: 0 16rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ey1 .adi .ey4 .agc .ey5 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 0 30rpx;
}
.ey1 .adi .ey4 .agc .ey5 .item {
    text-align: center;
}
.ey1 .adi .ey4 .agc .ey5 .item .g5 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    height: 32rpx;
    line-height: 32rpx;
}
.ey1 .adi .ey4 .agc .ey5 .item .j2 {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
    height: 24rpx;
    line-height: 24rpx;
    margin-top: 14rpx;
}
.ey1 .adi .ey6 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    padding-bottom: 32rpx;
}
.ey1 .adi .ey6 .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d0c3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 8rpx;
    position: relative;
    transform: rotateZ(90deg);
    width: 12rpx;
}
.ey1 .ey7 {
    padding: 48rpx 32rpx 32rpx;
}
.ey1 .ey7 .aiy {
    align-items: center;
    display: flex;
    position: relative;
}
.ey1 .ey7 .aiy:not(:first-child) {
    margin-top: 36rpx;
}
.ey1 .ey7 .aiy .h {
    border-radius: 8rpx;
    height: 84rpx;
    width: 84rpx;
}
.ey1 .ey7 .aiy .gn {
    align-items: center;
    display: flex;
    margin-left: 16rpx;
}
.ey1 .ey7 .aiy .d_a {
    align-items: center;
    color: #181818;
    display: flex;
    font-size: 26rpx;
    height: 26rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 302rpx;
}
.ey1 .ey7 .gx {
    align-items: center;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    display: flex;
    height: 60rpx;
    justify-content: center;
    position: absolute;
    right: 0;
    top: 12rpx;
    width: 152rpx;
}
.ey1 .ey7 .gx .d4 {
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 28rpx;
    line-height: 28rpx;
    margin-left: 6rpx;
}
.ha {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
}
.ha .jr {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.ha .jr .btn {
    border-radius: 8rpx;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
}
.ha .jr .btn:not(:first-child) {
    margin-left: 22rpx;
}
.ha .jr .btn.pl {
    background-color: initial;
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.ha .jr .btn.ey8 {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.fc {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 68rpx 36rpx;
}
.fc text {
    color: #58595b;
    font-size: 24rpx;
    font-weight: 400;
    height: 32rpx;
    line-height: 32rpx;
}
.ey9 {
    background: #fff;
    height: 100vh;
    text-align: center;
    width: 100%;
}
.ey9 .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7e1a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 216rpx;
    margin: 236rpx auto 0;
    width: 284rpx;
}
.ey9 .lj {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    height: 20px;
    line-height: 40rpx;
}
.ey9 .cy0 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    margin-left: 40rpx;
    margin-top: 100rpx;
    width: 670rpx;
}
.ey9 .aim {
    margin-top: 32rpx;
}
.ey9 .aim .ccn {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7727.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 42rpx;
    margin-right: 12rpx;
    width: 50rpx;
}
.__hide {
    display: none !important;
}
.ey_ {
    overflow: initial;
    position: relative;
}
.ey_ > .ey- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f846.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    right: -12rpx;
    top: -20rpx;
    width: 208rpx;
}
.ca2,
.ey_ > .ey- {
    position: absolute;
}
.ca2 {
    opacity: 0;
}
.adp {
    height: 40rpx;
    margin-left: 32rpx;
    width: 40rpx;
}
.eza {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin: auto;
    text-align: center;
    width: 430rpx;
}
.eza .ll {
    color: #ff6722;
    font-weight: 500;
}
</style>
