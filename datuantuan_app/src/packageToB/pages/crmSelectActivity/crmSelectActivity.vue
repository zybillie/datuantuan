<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'选择' + (isTopicActivity ? '专题团' : '团购')"></el>
            <v class="b51" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx;'">
                <eg
                    @onSearch="handleSearchActivity"
                    exClsSearchClass="bys"
                    placeholder="搜索团购标题"
                    placeholderStyle="color: #9C9C9C"
                    :searchValue="searchKeyword"
                    v-if="!isTopicActivity"
                ></eg>
                <v class="tab-wrap" v-if="isHelpSellAct">
                    <v
                        @tap.native="changeTabType($event, { key: item.value })"
                        :class="'tab-item ' + (item.value === tabKey ? 'a0l' : '')"
                        :data-key="item.value"
                        v-for="(item, index) in tabList"
                        :key="index"
                    >
                        {{ item.name }}
                    </v>
                </v>
            </v>
            <s @loadMore="loadFeeds" :hasMore="hasMore" :loading="loading" noMoreText="没有更多了~" :rootMargin="500" v-if="activityFeeds.length">
                <v class="bah">
                    <v
                        @tap.native="handleSelectActivity($event, { index })"
                        :class="'tr ' + (isTopicActivity ? 'gk8' : '') + ' ' + (item.imageUrlList && item.imageUrlList.length > 0 ? 'gk9' : '')"
                        :data-index="index"
                        v-for="(item, index) in activityFeeds"
                        :key="index"
                    >
                        <v :class="'r8 ' + (item.isDisabled ? 'b' : item.isActive ? 'lz' : '')"></v>

                        <v @tap.native.stop.prevent="navToTopic($event, { index })" class="cml" :data-index="index" v-if="isTopicActivity">
                            <ny :item="item" size="small"></ny>
                        </v>

                        <v class="cml" v-else>
                            <v class="cln">{{ item.activityTitle }}</v>
                            <v class="gk7">
                                <v class="ep">
                                    <text class="eo">¥</text>
                                    <text class="g5">{{ item.fmtPrice }}</text>
                                </v>
                                <v class="a6l">{{ item.createTime }}</v>
                            </v>
                            <v class="clo">
                                <v class="a0i" v-for="(picItem, picIndex) in item.goodsPicList" :key="picIndex">
                                    <g externalClass="aco" :src="picItem.picUrl"></g>

                                    <g externalClass="ea" :src="ICON_PLAY" v-if="picItem.type === FEEDS_IMG_DISPLAY_TYPE.VIDEO_COVER_NO_ICON && picItem.picUrl"></g>
                                </v>
                            </v>
                            <v class="clp">
                                <v :class="item.activityStatus === ACTIVITY_STATUS.DOING ? 'cmm' : ''">{{ ACTIVITY_STATUS_MAP[item.activityStatus] || '' }}</v>
                            </v>
                        </v>
                    </v>
                </v>
            </s>
            <v class="tt" v-else>
                <bw hintText="暂无搜索结果" type="search" v-if="searchKeyword"></bw>
                <bw :hintText="isTopicActivity ? '暂无专题团' : '暂无团购'" type="goods" v-else></bw>
            </v>
            <t deltaHeight="164" v-if="activityFeeds.length"></t>
            <v class="ha" v-if="activityFeeds.length">
                <v class="m2" v-if="showOneOnlyHint">最多可选一个团购</v>
                <v class="cl5">
                    <button @tap="handleConfirm" :class="activeCount || canCancel ? '' : 'b'">确定</button>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../$/a5');
var s = require('../../c');
class c extends i.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_group/activity_topic/query_topic_list',
                    auth: false,
                    $e: true,
                    $c: true,
                    $s: true
                },
                t
            ),
            pageSize: 10,
            key: 'activityTopicNo',
            name: 'TopicActListModel'
        });
    }
    formatList(t) {
        return t.activityTopicVolist.map((t) =>
            e(
                e({}, t),
                {},
                {
                    fmtUpdatedAt: (0, i.ao)(t.updatedAt || 0),
                    activityNo: t.activityTopicNo
                }
            )
        );
    }
}
class o extends i.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_group/activity_feeds/query_for_allowed_show_in_group',
                    auth: false,
                    $e: true,
                    $c: true,
                    $s: true
                },
                t
            ),
            pageSize: 5,
            key: 'activityNo',
            name: 'AllowedShowInGroupModel'
        });
        this.activityNoList = [];
    }
    formatList(t) {
        return (t.activityFeeds || []).map((t) =>
            e(
                e({}, (0, i.fX)(t)),
                {},
                {
                    createTime: i.N.formatTime(t.createdAt, 'MM月dd日')
                }
            )
        );
    }
}
class r extends i.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gateway/crm/query/feeds/activity',
                    auth: false,
                    $e: true,
                    $c: true,
                    $s: true
                },
                t
            ),
            pageNumberKey: 'page',
            pageSizeKey: 'size',
            pageSize: 10,
            key: 'activityNo',
            name: 'HelpSellActListModel'
        });
    }
    formatList(t) {
        return (t.activityBaseFeedsList || []).map((t) =>
            e(
                e({}, (0, i.fX)(t)),
                {},
                {
                    createTime: i.N.formatTime(t.createdAt, 'MM月dd日')
                }
            )
        );
    }
}
(0, a.p)({
    pageProperties: s.ay,
    mixins: [i.gf],
    data: {
        FEEDS_IMG_DISPLAY_TYPE: i.a0,
        ACTIVITY_STATUS: i.M,
        ACTIVITY_STATUS_MAP: t(t(t({}, i.M.NOT_STARTED, '未开始'), i.M.DOING, '正在跟团中'), i.M.STOPPED, '已结束'),
        ICON_PLAY: (0, i.u)('wx/3138'),
        searchKeyword: '',
        loading: false,
        hasMore: true,
        activityFeeds: [],
        activityNoList: [],
        showOneOnlyHint: false,
        activeCount: 0,
        isTopicActivity: false,
        tabList: [
            {
                name: '全部',
                value: 0
            },
            {
                name: '高转化率',
                value: 2
            },
            {
                name: '今日上新',
                value: 1
            }
        ],
        tabKey: 0,
        isHelpSellAct: false,
        canCancel: false
    },
    onSelect: null,
    onLoad() {
        this.$eventChannel.once(263, (t) => {
            var { activityNoList: e = [], isTopicActivity: i = false, ListModel: a, showOneOnlyHint: s = false, isHelpSellAct: c = false, canCancel: o = false, onSelect: r } = t;
            this.setData({
                activityNoList: e,
                showOneOnlyHint: s,
                isTopicActivity: i,
                isHelpSellAct: c,
                canCancel: o
            });
            if (a) {
                this.listModel = new a();
            }
            if (r) {
                this.onSelect = r;
            }
        });
        this.loadFeedsFirstPage();
    },
    onUnload() {
        this.$eventChannel.cancel(264);
    },
    loadFeedsFirstPage: (0, i._)(function () {
        var that = this;
        that.getModel().then((e) => {
            var { isHelpSellAct: i, searchKeyword: a, tabKey: s } = that;
            var c = {
                keyword: a || null
            };
            if (i) {
                c = {
                    keyWord: a,
                    queryType: s
                };
            }
            e.reset().updateRequestParams({
                data: c
            });
            that.loadFeeds();
        });
        return (0, i.f)();
    }),
    getModel: (0, i._)(function () {
        var that = this;
        return (0, i.d)(
            function () {
                if (!that.listModel) {
                    var { searchKeyword: e, isTopicActivity: a, isHelpSellAct: s, tabKey: n } = that;
                    return (0, i.D)(function () {
                        if (a) {
                            return (0, i.f)(that.h(), function (i) {
                                var { userNo: a } = i;
                                that.listModel = new c({
                                    data: {
                                        userNo: a,
                                        keyword: e || null
                                    }
                                });
                            });
                        }
                        that.listModel = s
                            ? new r({
                                  data: {
                                      keyWord: e,
                                      queryType: n
                                  }
                              })
                            : new o({
                                  data: {
                                      keyword: e
                                  }
                              });
                    });
                }
            },
            function () {
                return that.listModel;
            }
        );
    }),
    loadFeeds: (0, i._)(function () {
        var that = this;
        that.setData({
            loading: true
        });
        that.getModel().then((i) => {
            i.getNextPage()
                .then((i) => {
                    var { abort: a, isFirstPage: s, list: c, originList: o } = i;
                    if (!a) {
                        var { activityFeeds: r, activityNoList: n } = that;
                        var l = c.map((t) =>
                            e(
                                e({}, t),
                                {},
                                {
                                    isActive: n.includes(t.activityNo)
                                }
                            )
                        );
                        that.setData({
                            hasMore: o.length,
                            loading: false,
                            activityFeeds: s ? l : r.concat(l)
                        });
                    }
                })
                .catch(() => {
                    that.setData({
                        loading: false
                    });
                });
        });
        that.handleUpdateActiveCount();
        return (0, i.f)();
    }),
    handleSearchActivity(t) {
        var { value: e } = (0, i.g)(t);
        this.setData({
            searchKeyword: e,
            tabKey: 0
        });
        this.loadFeedsFirstPage();
    },
    changeTabType(t) {
        var { key: e } = (0, i.g)(t);
        this.setData({
            tabKey: e
        });
        this.loadFeedsFirstPage();
    },
    handleSelectActivity(e) {
        var { index: a } = (0, i.g)(e);
        var { activityFeeds: s = [], canCancel: c } = this;
        s[a].isDisabled ||
            (c && s[a].isActive
                ? this.setData(t({}, 'activityFeeds[' + a + '].isActive', false))
                : this.setData({
                      activityFeeds: s.map((t, e) => ((t.isActive = a === e), t))
                  }),
            this.handleUpdateActiveCount());
    },
    navToTopic(t) {
        var { index: e } = (0, i.g)(t);
        var { activityTopicNo: a } = this.activityFeeds[e] || {};
        (0, i.O)({
            url: i.L.topicActivity,
            params: {
                activityTopicNo: a
            }
        });
    },
    handleUpdateActiveCount() {
        var { activityFeeds: t = [] } = this;
        this.setData({
            activeCount: t.filter((t) => t.isActive).length
        });
    },
    handleConfirm() {
        var { activityFeeds: t = [], activeCount: e, isTopicActivity: a, canCancel: s } = this;
        if (e || s) {
            var c = t.filter((t) => t.isActive);
            if (this.onSelect) {
                return this.onSelect(c);
            }
            this.$eventChannel.emit(264, {
                activityList: c
            });
            setTimeout(() => {
                (0, i.dy)();
            }, 250);
        } else {
            this.$showToast({
                title: a ? '请先勾选专题团' : '请先勾选团购活动'
            });
        }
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
}
.b51 {
    position: -webkit-sticky;
    position: sticky;
    z-index: 99;
}
.b51,
.tab-wrap {
    background: #fff;
}
.tab-wrap {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 18rpx 32rpx;
}
.tab-wrap .tab-item {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    width: 218rpx;
}
.tab-wrap .tab-item.a0l {
    background: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.bah {
    background-color: #fff;
}
.bah .tr {
    align-items: center;
    display: flex;
    overflow: hidden;
    padding: 32rpx;
}
.bah .tr:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.bah .tr .r8 {
    flex: none;
    position: relative;
}
.bah .tr .r8::after {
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
.bah .tr .r8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4a4f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.bah .tr .r8.b,
.bah .tr .r8.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4df6.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.bah .tr .r8.b {
    opacity: 0.3;
}
.bah .tr .cml {
    flex-grow: 1;
    margin-left: 24rpx;
}
.bah .tr .cml .cln {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 48rpx;
    line-height: 1.5;
    margin: -12rpx 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 626rpx;
}
.bah .tr .cml .gk7 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    line-height: 1;
    padding: 16rpx 0;
}
.bah .tr .cml .ep {
    color: #ff6722;
    font-family: ktt-number;
}
.bah .tr .cml .ep .eo {
    font-weight: 28rpx;
}
.bah .tr .cml .ep .g5 {
    font-size: 40rpx;
    line-height: 32rpx;
}
.bah .tr .cml .a6l {
    color: #9c9c9c;
    font-size: 26rpx;
}
.bah .tr .cml .clo {
    align-items: center;
    display: flex;
}
.bah .tr .cml .a0i {
    height: 200rpx;
    width: 200rpx;
}
.bah .tr .cml .a0i:not(:first-child) {
    margin-left: 12rpx;
}
.bah .tr .cml .a0i {
    border-radius: 8rpx;
    overflow: hidden;
    position: relative;
}
.bah .tr .cml .a0i::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.bah .tr .cml .a0i .aco {
    display: block;
    height: 100%;
    width: 100%;
}
.bah .tr .cml .a0i .ea {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
.bah .tr .cml .clp {
    align-items: center;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    line-height: 1;
    padding-top: 28rpx;
    width: 100%;
}
.bah .tr .cml .clp .cmm {
    color: var(--theme-color-green, #07c160);
}
.bah .tr.gk8 {
    position: relative;
}
.bah .tr.gk8:not(:first-child) {
    border-top: none;
}
.bah .tr.gk8:not(:first-child):after {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    height: 1px;
    left: 92rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.bah .tr.gk8.gk9 {
    align-items: flex-start;
}
.bah .tr.gk8.gk9 .r8 {
    margin-top: 124rpx;
}
.ha .m2 {
    background: #fff9e4;
    color: #58595b;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 34rpx;
    padding: 18rpx;
    text-align: center;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
}
.ha .cl5 {
    padding: 24rpx;
}
.ha .cl5 button {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
}
.ha .cl5 .b {
    opacity: 0.3;
}
.bys {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 16rpx 32rpx !important;
}
</style>
