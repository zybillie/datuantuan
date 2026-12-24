<template>
    <view>
        <r style="display: contents">
            <el hideHome usePlace :hideBack="false">
                <v class="fn2">
                    <v class="l4">{{ convInfo.nickname }}</v>
                    <a @tap.native="goToSettings" :src="iconPath.getIconPath(convInfo.noDisturb)" vClass="fn3"></a>
                </v>
            </el>
            <v class="header-warning" v-if="ACCOUNT_ID_TO_WARNING[accountId]">{{ ACCOUNT_ID_TO_WARNING[accountId] }}</v>
            <v class="fn4" v-if="asLeaf">
                <v
                    @tap.native="handleChatItemClick($event, { accountId: item.accountId, idx: index, path: item.noticeAccount.jumpPath })"
                    class="ewy"
                    :data-account-id="item.accountId"
                    :data-idx="index"
                    :data-path="item.noticeAccount.jumpPath"
                    v-for="(item, index) in noticeList"
                    :key="index"
                >
                    <v class="e9">
                        <j externalClass="h">
                            <a lazyLoad externalStyle="width:100%;height:100%;" :src="item.convInfo.avatar"></a>
                        </j>
                        <v class="fn5" v-if="item.noDisturb && item.unreadCount > 0"></v>
                        <v class="nl" v-else-if="item.unreadCount > 0">{{ item.unreadCount > 99 ? '99+' : item.unreadCount || 1 }}</v>
                    </v>

                    <v class="fn6 e4r">
                        <v class="ew2">
                            <v class="fn7">
                                <text class="g4">{{ item.convInfo.name }}</text>
                            </v>
                            <v class="cl_">{{ item.message.content }}</v>
                        </v>
                        <v class="k4">
                            <text class="d1" v-if="item.message.time">{{ item.message.time }}</text>
                            <a src="/static/packageOther/pages/systemChatDetail/wx/770c.png" vClass="fn8" v-if="item.noDisturb"></a>
                        </v>
                    </v>
                </v>
            </v>
            <s topLoadMore @loadMore="getNoticeInfo" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="transparent" noMoreText="" :rootMargin="0" v-else>
                <v class="fn9" id="base-page-chat-system">
                    <v :class="item.innerNoticeTag.tagIconUrl ? 'bvb' : 'fom'" v-for="(item, index) in noticeList" :key="index">
                        <e useNew @onImpr="onItemImpr($event, { item })" :data-item="item">
                            <v
                                @tap.native="handleChatItemClick($event, { idx: index, path: item.path })"
                                class="foh"
                                :data-idx="index"
                                :data-path="item.path"
                                v-if="item.styleName === 'card5' || item.styleName === 'card5_share'"
                            >
                                <v class="foi">
                                    <a :src="convInfo.avatar" vClass="e5"></a>
                                    <v class="foa">{{ convInfo.nickname }}</v>
                                    <v class="fob">{{ item.time }}</v>
                                </v>
                                <v class="foc">
                                    <v class="ni">
                                        <j>
                                            <a lazyLoad mode="aspectFill" resizeMaxWidth="570" :src="item.imageUrl" vClass="fod"></a>
                                        </j>
                                    </v>
                                    <v class="foj">{{ item.title }}</v>
                                    <v class="fok">{{ item.text }}</v>
                                </v>
                            </v>
                            <v @tap.native="handleChatItemClick($event, { idx: index, path: item.path })" class="fn_" :data-idx="index" :data-path="item.path" v-else>
                                <v class="fn-">
                                    <v class="foa">{{ item.title }}</v>
                                    <v class="fob">{{ item.time }}</v>
                                </v>
                                <v class="foc">
                                    <v class="ni">
                                        <j>
                                            <a lazyLoad mode="aspectFill" resizeWidth="570" :src="item.imageUrl" vClass="fod"></a>
                                        </j>
                                    </v>
                                    <v :class="'foe ' + (!item.buttonText ? 'a6c' : '')">
                                        <v class="fof">{{ item.text }}</v>
                                        <v class="fog" :style="BUTTON_COLOR_STYLE[item.innerNoticeTag.buttonColorType]" v-if="item.buttonText">{{ item.buttonText }}</v>
                                    </v>
                                </v>
                            </v>
                        </e>

                        <v class="fon" :style="'background-image: url(' + item.innerNoticeTag.tagIconUrl + ')'"></v>
                    </v>
                </v>
                <v class="fol"></v>
            </s>
            <qy :activityNo="activityNo" @close="toggleChangeDetail" :modifyRecordObject="curentSelectObj" :show="showChangeDetail"></qy>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../@babel/runtime/a');
var a = require('../../../c');
require('../../../n/bh/a');
var i = require('../../$/a5');
var s = require('../../c');
var n = ['ktt_help_sell_recall', 'ktt_help_sell_recall2'];
var o = (0, a.H)().navBarHeight - (0, a.H)().statusBarHeight;
var r = e(
    e(e({}, 0, 'color: #07C160;border: 2rpx solid rgba(7,193,96,0.5);'), 1, 'color: #07C160;border: 2rpx solid rgba(7,193,96,0.5);'),
    2,
    'color: #58595B;border: 2rpx solid rgba(0,0,0,0.24);'
);
var c = 6265117;
var l = 6851355;
var h = 'card_default_share';
var u = {
    IMAGE: (0, a.u)('wx/126b'),
    TITLE: '快团团功能更新'
};
(0, i.p)({
    mixins: [a.hQ],
    pageProperties: {
        page_sn: 76806,
        page_name: 'ktt_chat_system_detail'
    },
    data: {
        noticeList: [],
        currentPage: 1,
        noticeTagMap: {},
        isLoading: false,
        hasMore: false,
        convInfo: null,
        MESSAGE_ITEM: l,
        curentSelectObj: {},
        showChangeDetail: false,
        BUTTON_COLOR_STYLE: r,
        asLeaf: false
    },
    onLoad() {
        this.onSystemMsg();
        this.i({
            _x_rec_universal_src: '44'
        });
        var { asLeaf: t, accountId: e } = this.$query;
        this.setData({
            asLeaf: 'true' === t,
            accountId: e
        });
        if ('true' === t) {
            a.J.listenOnce(346, this.getLeafNoticeInfo.bind(this));
        } else {
            this.getNoticeInfo();
        }
    },
    onUnload() {
        a.J.cancel(189);
        a.J.cancel(278);
        a.J.cancel(346);
    },
    getNoticeInfo: (0, a._)(function () {
        var that = this;
        var { accountId: i, noDisturb: n } = that.$query;
        var { convInfo: o, currentPage: r } = that;
        that.setData({
            isLoading: true
        });
        return (0, a.G)(
            (0, a.o)(
                function () {
                    return (0, a.f)(
                        (0, a.b)(
                            t(
                                t({}, s.bM),
                                {},
                                {
                                    data: {
                                        account_id: i,
                                        size: 20,
                                        page: r || 1
                                    }
                                }
                            )
                        ),
                        function (a) {
                            if (a) {
                                var { accountInfo: i, noticeList: s, totalCount: c } = a.result;
                                s.forEach((t) => {
                                    var e = (null == t ? void 0 : t.imageUrl) || '';
                                    if (e.includes('.gif')) {
                                        e.includes('?imageMogr2') ? (t.imageUrl = e + '/format/png') : (t.imageUrl = e + '?imageMogr2/format/png');
                                    }
                                });
                                o ||
                                    that.setData({
                                        convInfo: t(
                                            t({}, i),
                                            {},
                                            {
                                                noDisturb: 'true' === n
                                            }
                                        )
                                    });
                                s.length
                                    ? that.handleNewData(s, c)
                                    : that.setData({
                                          hasMore: false
                                      });
                                that.setData({
                                    currentPage: r + 1
                                });
                            }
                        }
                    );
                },
                function () {
                    that.setData({
                        isLoading: false,
                        hasMore: false
                    });
                }
            )
        );
    }),
    getLeafNoticeInfo(t) {
        if (t) {
            var { convInfo: e, noticeList: a } = t;
            this.setData({
                convInfo: e,
                noticeList: a
            });
        }
    },
    toggleChangeDetail() {
        this.setData({
            showChangeDetail: false
        });
    },
    handleNewData(t, e) {
        if (void 0 === e) {
            e = 0;
        }
        var { noticeList: i } = this;
        t.reverse();
        t.forEach((t) => {
            t.time = s.t.formateDate(t.pushTime / 1000);
        });
        if ('weekly_update_inform' === (0, a.k)(this.$query, 'accountId')) {
            t.forEach((t) => {
                var { shareImgUrl: e, shareTitle: a } = t;
                a || e || t.styleName === h || (t.styleName = h);
            });
        }
        var n = [...t, ...i];
        var r = 0;
        var c = uni.createSelectorQuery();
        c.select('#base-page-chat-system').boundingClientRect();
        c.selectViewport().scrollOffset();
        c.exec((t) => {
            var e = (0, a.k)(t || {}, '0.height') || 0;
            r = e || 0;
        });
        this.setData(
            {
                noticeList: n || []
            },
            () => {
                c.select('#base-page-chat-system').boundingClientRect();
                c.selectViewport().scrollOffset();
                c.exec((t) => {
                    var e = (0, a.k)(t || {}, '0.height');
                    if (e) {
                        uni.pageScrollTo({
                            scrollTop: e - r + o,
                            duration: 0
                        });
                    }
                    setTimeout(() => {
                        this.setData({
                            isLoading: false
                        });
                    }, 100);
                });
            }
        );
        n.length >= e
            ? this.setData({
                  hasMore: false
              })
            : this.setData({
                  hasMore: true
              });
    },
    onItemImpr(t) {
        var { item: e } = (0, a.g)(t);
        if (null == e ? void 0 : e.noticeName) {
            this.$impr({
                page_el_sn: l,
                extParams: {
                    notice_name: null == e ? void 0 : e.noticeName
                }
            });
        }
        var { marketing_plan_id: i } = (0, a.bB)((null == e ? void 0 : e.path) || '');
        if (i) {
            this.$impr({
                page_el_sn: c,
                extParams: {
                    marketing_plan_id: i
                }
            });
        }
    },
    jumpToRichContentPage(e) {
        var { path: i, idx: s } = (0, a.g)(e);
        if (i) {
            var { noticeList: n } = this;
            var o = n[s] || {};
            var { styleName: r, shareImgUrl: c, shareTitle: l, title: d } = o;
            var g = {};
            (r !== h && 'card5_share' !== r) ||
                (g = {
                    set_share: 1,
                    share_title: l || d || u.TITLE,
                    share_img: c || u.IMAGE
                });
            (0, a.O)({
                url: a.L.web,
                params: t(
                    {
                        src: i
                    },
                    g
                )
            });
        }
    },
    handleChatItemClick(i) {
        var { path: o, idx: r, accountId: h } = (0, a.g)(i);
        if (h) {
            (0, a.b)(
                t(
                    t({}, s.bM),
                    {},
                    {
                        noErrorToast: true,
                        data: {
                            account_id: h,
                            size: 1,
                            page: 1
                        }
                    }
                )
            ).then((t) => {
                if (null == t ? void 0 : t.success) {
                    var a = this.noticeList.findIndex((t) => t.accountId === h);
                    if (a > -1) {
                        this.setData(e({}, 'noticeList[' + a + '].unreadCount', 0));
                    }
                }
            });
        }
        if (o) {
            var { scene_user_no: u, marketing_plan_id: d, plan_id: g, type: m } = (0, a.bB)(o);
            if (o.startsWith('customNoticeAction') || o.startsWith('/customNoticeAction')) {
                this.handleCustomNoticeAction(m);
            } else {
                if (d) {
                    this.$click({
                        page_el_sn: c,
                        extParams: {
                            marketing_plan_id: d
                        }
                    });
                }
                var _ = this.noticeList[r];
                var p = {
                    notice_name: null == _ ? void 0 : _.noticeName
                };
                this.i({
                    _x_sub_chain_src: void 0
                });
                if (n.includes(null == _ ? void 0 : _.noticeName)) {
                    p.plan_id = g;
                    this.i({
                        _x_sub_chain_src: g
                    });
                }
                this.$click({
                    page_el_sn: l,
                    extParams: p
                });
                if ('ktt_group_change' === (null == _ ? void 0 : _.noticeName)) {
                    var f = _.transparentValue;
                    try {
                        (f = JSON.parse(f)).path = this.noticeList[r].path;
                    } catch (i) {
                        console.log('CatchClause', i);
                        console.log('CatchClause', i);
                    }
                    this.setData({
                        curentSelectObj: f,
                        showChangeDetail: true
                    });
                } else if (0 === o.indexOf('https://')) {
                    this.jumpToRichContentPage(i);
                } else {
                    var v = {};
                    if (u) {
                        v.scene_user_no = u;
                    }
                    (0, a.O)({
                        url: o,
                        params: t({}, v)
                    });
                }
            }
        }
    },
    handleCustomNoticeAction(t) {
        if ('helpSellProtocol' === t) {
            this.signHelpSellProtocol(() => {
                this.$showToast({
                    title: '已签署'
                });
            });
        }
    },
    onSystemMsg() {
        a.J.listen(189, (t) => {
            var { noticeList: e } = this;
            if (t) {
                t.time = s.t.formateDate(t.pushTime / 1000);
                e.some((e) => e.noticeId === t.noticeId) ||
                    (e.push(t),
                    this.setData({
                        noticeList: e
                    }));
            }
        });
        a.J.listen(278, (a) => {
            var { convInfo: i, asLeaf: s, noticeList: n } = this;
            var { accountId: o, noDisturbActive: r } = a;
            if (s) {
                var c = n.findIndex((t) => t.accountId === o);
                if (c > -1) {
                    this.setData(e({}, 'noticeList[' + c + '].noDisturb', r));
                }
            } else {
                this.setData({
                    convInfo: t(
                        t({}, i),
                        {},
                        {
                            noDisturb: r
                        }
                    )
                });
            }
        });
    },
    goToSettings() {
        var { convInfo: t, asLeaf: e, noticeList: i } = this;
        var { noDisturb: s } = t;
        if (e) {
            a.J.trigger(347, {
                noDisturbList: i.map((t) => {
                    var {
                        accountId: e,
                        noDisturb: a,
                        convInfo: { name: i }
                    } = t;
                    return {
                        name: i,
                        accountId: e,
                        noDisturb: a
                    };
                })
            });
        }
        (0, a.O)({
            url: a.L.chatSetting,
            params: {
                accountId: this.$query.accountId,
                noDisturbActive: s,
                isS: 1,
                fromLeaf: e
            }
        });
    }
});
</script>
<style>
.fn2 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 40px;
    justify-content: center;
    width: 100%;
}
.fn2 .l4 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
}
.fn2 .fn3 {
    height: 34rpx;
    margin-left: 6rpx;
    width: 32rpx;
}
.fn4 .ewy {
    background: #fff;
    display: flex;
    justify-content: space-between;
    padding: 24rpx 32rpx;
}
.fn4 .ewy:not(:first-child) {
    border-top: 2rpx solid rgba(0, 0, 0, 0.04);
}
.fn4 .ewy .e9 {
    height: 96rpx;
    position: relative;
}
.fn4 .ewy .e9 .fn5 {
    background: #ff6722;
    border: 1px solid #fff;
    border-radius: 50%;
    height: 20rpx;
    position: absolute;
    right: -8rpx;
    top: -8rpx;
    width: 20rpx;
}
.fn4 .ewy .e9 .nl {
    align-items: center;
    background: #ff6722;
    border-radius: 18rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    min-width: 36rpx;
    padding: 0 4rpx;
    position: absolute;
    right: -10rpx;
    top: -10rpx;
}
.fn4 .ewy .e9 .h {
    border-radius: 8rpx;
    height: 96rpx;
    width: 96rpx;
}
.fn4 .ewy .fn6 {
    display: flex;
    flex-direction: row;
    width: 562rpx;
}
.fn4 .ewy .fn6 .ew2 {
    align-items: stretch;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    flex-shrink: 1;
    height: 96rpx;
    justify-content: space-between;
    margin-top: 2rpx;
    overflow: hidden;
}
.fn4 .ewy .fn6 .ew2 .fn7 {
    align-items: center;
    display: flex;
    height: 40rpx;
    line-height: 40rpx;
}
.fn4 .ewy .fn6 .ew2 .fn7 .g4 {
    color: #151516;
    flex-grow: 0;
    font-size: 34rpx;
}
.fn4 .ewy .fn6 .ew2 .cl_,
.fn4 .ewy .fn6 .ew2 .fn7 .g4 {
    overflow: hidden;
    padding-right: 10rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fn4 .ewy .fn6 .ew2 .cl_ {
    color: #9c9c9c;
    flex-grow: 1;
    flex-shrink: 1;
    font-size: 30rpx;
    height: 40rpx;
    line-height: 40rpx;
    margin-top: 14rpx;
}
.fn4 .ewy .fn6 .k4 {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    flex-shrink: 0;
    height: 96rpx;
    justify-content: space-between;
    position: relative;
}
.fn4 .ewy .fn6 .k4 .d1 {
    color: #b2b2b2;
    flex-grow: 0;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 8rpx;
}
.fn4 .ewy .fn6 .k4 .fn8 {
    height: 40rpx;
    width: 40rpx;
}
.fn9 {
    background-color: #f0f0f0;
    padding-bottom: 80rpx;
}
.fn9 .fn_ {
    background: #fff;
    border-radius: 16rpx;
    min-height: 304rpx;
    padding: 24rpx;
    width: 702rpx;
}
.fn9 .fn_ .fn- {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    margin-bottom: 32rpx;
}
.fn9 .fn_ .fn- .foa {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    height: 32rpx;
    line-height: 32rpx;
    margin-right: 10rpx;
    max-width: 600rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fn9 .fn_ .fn- .fob {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 24rpx;
    font-weight: 400;
    height: 24rpx;
    line-height: 24rpx;
}
.fn9 .fn_ .foc {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
}
.fn9 .fn_ .foc .ni {
    height: 192rpx;
    margin-right: 24rpx;
    width: 192rpx;
}
.fn9 .fn_ .foc .fod {
    background: rgba(0, 0, 0, 0.04);
    border-radius: 8rpx;
    height: 192rpx;
    width: 192rpx;
}
.fn9 .fn_ .foc .foe {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.fn9 .fn_ .foc .foe.a6c {
    justify-content: center !important;
}
.fn9 .fn_ .foc .foe .fof {
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    color: #58595b;
    display: -webkit-box;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 36rpx;
    margin-top: -4rpx;
    max-height: 142rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 438rpx;
    word-break: break-all;
}
.fn9 .fn_ .foc .foe .fog {
    border: 2rpx solid #07c160;
    border-radius: 8rpx;
    color: #07c160;
    display: inline-block;
    font-size: 26rpx;
    height: 50rpx;
    line-height: 46rpx;
    margin-top: 32rpx;
    text-align: center;
    width: 128rpx;
}
.fn9 .foh {
    background: #fff;
    border-radius: 16rpx;
    min-height: 304rpx;
    padding: 24rpx 0;
    width: 702rpx;
}
.fn9 .foh .foi {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    margin-bottom: 24rpx;
    padding: 0rpx 24rpx;
}
.fn9 .foh .foi .e5 {
    border-radius: 8rpx;
    flex-grow: 0;
    flex-shrink: 0;
    height: 56rpx;
    margin-right: 16rpx;
    width: 56rpx;
}
.fn9 .foh .foi .foa {
    color: #151516;
    flex-grow: 1;
    flex-shrink: 1;
    font-size: 32rpx;
    font-weight: 500;
    height: 32rpx;
    line-height: 32rpx;
    margin-right: 10rpx;
    max-width: 550rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fn9 .foh .foi .fob {
    color: #9c9c9c;
    flex-grow: 0;
    flex-shrink: 0;
    font-size: 24rpx;
    font-weight: 400;
    height: 24rpx;
    line-height: 24rpx;
    text-align: right;
    width: 140rpx;
}
.fn9 .foh .foc {
    display: flex;
    flex-direction: column;
}
.fn9 .foh .foc .fod {
    background: rgba(0, 0, 0, 0.04);
    height: 280rpx;
    margin-right: 24rpx;
    width: 100%;
}
.fn9 .foh .foc .foj {
    color: #151516;
    font-size: 32rpx;
    line-height: 36rpx;
    margin-top: 24rpx;
    white-space: nowrap;
}
.fn9 .foh .foc .foj,
.fn9 .foh .foc .fok {
    font-weight: 400;
    overflow: hidden;
    padding: 0 24rpx;
    text-overflow: ellipsis;
    width: 654rpx;
}
.fn9 .foh .foc .fok {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #58595b;
    display: -webkit-box;
    font-size: 26rpx;
    margin-top: 16rpx;
    white-space: normal;
    word-break: break-all;
}
.fol {
    height: 50rpx;
    width: 100vw;
}
.bvb,
.fom {
    margin-left: 24rpx;
    margin-top: 16rpx;
}
.bvb:first-child,
.fom:first-child {
    margin-top: 24rpx;
}
.bvb {
    height: 304rpx;
    position: relative;
}
.bvb text,
.bvb v,
.bvb view {
    border-color: rgba(0, 0, 0, 0.16) !important;
    color: #9c9c9c !important;
}
.bvb .fon {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    bottom: 0;
    height: 126rpx;
    position: absolute;
    right: 48rpx;
    width: 148rpx;
}
</style>
