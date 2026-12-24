<template>
    <view>
        <r style="display: contents">
            <v @touchmove.native.stop.prevent="parseEventDynamicCode($event, showSelectMask ? 'preventScroll' : '')">
                <el
                    customBackHandle
                    customHomeHandle
                    hiddenBorder
                    noHideTitleWithTop
                    @back="handleCustomBack"
                    @home="handleCustomBack"
                    @showHeaderChange="handleHeaderChange"
                    :showHeader="false"
                >
                    <v :class="'g0m ' + (headerSticky ? 'g0n' : '')">
                        <v class="rr">本地生活</v>
                        <v class="ly"></v>
                        <v @tap.native="selectCity" class="df3">{{ cityName }}</v>
                        <a :src="headerSticky ? 'wx/2c4f' : 'wx/35d6'" vClass="hy"></a>
                    </v>
                </el>
                <v class="ah5" :style="'background-image:url(' + backgroundImg + ')'"></v>
                <v class="h5">
                    <v class="b50">
                        <v class="left">
                            <a @tap.native="goToCaptain" :src="avatar" vClass="h"></a>
                            <v class="right">
                                <v class="j2">{{ nickName }}</v>
                                <v class="adb" v-if="saleGoodsNum !== null">共{{ saleGoodsNum }}件商品</v>
                            </v>
                        </v>
                        <v @tap.native="goToCOrderList" class="right">
                            <a src="wx/1d37" vClass="ch"></a>
                            订单
                        </v>
                    </v>
                    <v class="dd">
                        <v class="g0e" v-if="hasOnlineResource"></v>
                        <v class="fy7" v-else></v>
                        <v class="g0f" v-if="hasOnlineResource">
                            <e useNew :log="tracking.resourceBlock">
                                <vf
                                    :entranceImageUrl="entranceImageUrl"
                                    :goodsList="fmtTopGoodsList"
                                    :ownerUserNo="ownerUserNo"
                                    :resourceList="resourceList"
                                    :tracking="tracking"
                                    type="c"
                                ></vf>
                            </e>
                        </v>
                        <v :class="'da0 ' + (sticky ? 'b51' : '')" id="__tabs-wrap" :style="'top:' + (kttHeader.navBarHeight - 1) + 'px;'">
                            <ve
                                @loadSubTab="handleLoadSubTabFeeds($event, { tagId: 'localLivingCategoryTabs' })"
                                @loadWithParams="loadWithParams($event, { tagId: 'localLivingCategoryTabs' })"
                                @onLocationCity="handleCityLocation($event, { tagId: 'localLivingCategoryTabs' })"
                                @onStickyChange="handleStickyChange($event, { tagId: 'localLivingCategoryTabs' })"
                                @onToggleBackground="toggleMaskVisible($event, { tagId: 'localLivingCategoryTabs' })"
                                id="localLivingCategoryTabs"
                                :rootTopDiff="-32"
                            ></ve>
                        </v>
                        <v class="g0g">
                            <s
                                @loadMore="loadMore"
                                :hasMore="hasMore"
                                :loadMoreError="loadMoreError"
                                :loading="loading"
                                noMoreBgColor="transparent"
                                :noMoreText="listData.length > 0 && !loadMoreError ? '没有更多了' : ''"
                                :rootMargin="300"
                                styles="position: relative;"
                            >
                                <v class="g0i" id="__store-list">
                                    <block v-for="(item, storeIdx) in listData" :key="storeIdx">
                                        <v class="g0h" :id="'sub-category-' + item.subCategoryTabId" v-if="item.subCategoryTabId && item.isNewSubTabStart">
                                            <v class="g0o" v-if="item.subCategoryTabId === LOCAL_TRAVEL_CATEGORY_ID && storeIdx > 0">
                                                <a src="wx/4429" vClass="ia"></a>
                                                <v class="xz">周边好去处</v>
                                            </v>
                                        </v>

                                        <v class="item">
                                            <v class="b50">
                                                <v class="axz">
                                                    <a src="/static/packageToC/pages/captainLocalLivingGoods/wx/ec4c.png" vClass="g0j"></a>
                                                    <v class="g0k">{{ item.storeInfo.storeName }}</v>
                                                </v>
                                                <v class="bo4">{{ item.positionDesc }}</v>
                                            </v>
                                            <s
                                                @loadMore="loadMoreGoods($event, { idx: storeIdx })"
                                                :data-idx="storeIdx"
                                                :hasMore="item.fmtHasMore"
                                                :loadMoreError="item.loadMoreError"
                                                :loading="item.loading"
                                                noMoreBgColor="transparent"
                                                noMoreText=""
                                                :rootMargin="300"
                                            >
                                                <v class="abd">
                                                    <v class="item-wrap" v-for="(item, index) in item.topGoodsInfoList" :key="index">
                                                        <h0 :item="item" :ownerUserNo="ownerUserNo" :tracking="tracking"></h0>
                                                    </v>
                                                </v>
                                            </s>
                                            <v @tap.native="switchFoldGoods($event, { idx: storeIdx })" class="bn-" :data-idx="storeIdx" v-if="item.hasMore">
                                                {{ !item.expanded ? '展开' + item.goodsNum - 3 + '个商品' : '收起' }}
                                                <a :src="!item.expanded ? 'wx/d54a.png' : 'wx/3b4e'" vClass="dv7"></a>
                                            </v>
                                        </v>
                                    </block>
                                </v>
                            </s>
                            <v class="tt" v-if="listData.length === 0 && !hasMore && !loading">
                                <v class="acr">
                                    <a src="wx/9245" vClass="bl4"></a>
                                    <v class="acs">暂无商品</v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <v @tap.native="cancelRegionSelect" class="g0l" :style="'top: ' + ($appData.headerInfo.navBarHeight + 10) + 'px;'" v-if="showSelectMask"></v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var o = require('../../$/a5');
var i = require('../../c');
var s = require('../../$/ld');
var r = require('../../$/jp');
var n = t(
    {
        goodsItem: 7661532,
        orderBtn: 7661516,
        captainAvatar: 7661493,
        addToIndexPanel: 8174885,
        addToIndexPanelCloseBtn: 8174887,
        addToIndexPanelConfirmBtn: 8174886
    },
    i.C
);
function d(e) {
    if (void 0 === e) {
        e = '';
    }
    var t = e.split('&');
    var a = t.indexOf('_j=1');
    return {
        sceneTokens: t,
        jumpIdentityIdx: a
    };
}
var c = t(
    {
        data: {
            needJumpActivity: true,
            isJumpingActivity: false
        }
    },
    {
        checkIsJump() {
            if (void 0 !== this._needJumpActivity) {
                return this._needJumpActivity;
            }
            var { goods_id: e, scene: t = '' } = this.$query;
            var { jumpIdentityIdx: a } = d(t);
            this._needJumpActivity = !(!e && -1 === a);
            return this._needJumpActivity;
        },
        checkJumpActivity(e) {
            if (!this.checkIsJump()) {
                this.setData({
                    needJumpActivity: false
                });
                return false;
            }
            this.setData({
                isJumpingActivity: true
            });
            var o = () => {
                if (!this._haveInvokeInitCB) {
                    this._haveInvokeInitCB = true;
                    this.clearActivityLoadedListener();
                    this.setData({
                        isJumpingActivity: false
                    });
                    try {
                        if (e) {
                            e();
                        }
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                    }
                }
            };
            this.$addNextShowCallback(() => {
                o();
            });
            this._cancelActivityLoadedListener = a.J.listenOnce(304, (e) => {
                var { referPageID: t } = e;
                if (t === this.$pageId) {
                    o();
                } else {
                    this.$info({
                        msg: 'localLifeActivityLoaded cb conflict',
                        data: {
                            referPageID: t,
                            pageID: this.$pageId
                        }
                    });
                }
            });
            var { scene: i = '' } = this.$query;
            var { sceneTokens: s, jumpIdentityIdx: r } = d(i);
            if (r > -1) {
                s.splice(r, 1);
                this.$query.scene = s.join('&');
            }
            (0, a.O)({
                url: a.L.localLivingActivity,
                params: t(
                    {
                        first_jump_from: this.$pageId,
                        _x_sub_universal_src: this.$query._x_sid ? 'sid' : 'share',
                        ticket: this.$sceneTicket
                    },
                    this.$query
                ),
                success: () => {
                    ['goods_id', 'scene'].forEach((e) => {
                        if (this.$query[e]) {
                            delete this.$query[e];
                        }
                    });
                }
            });
        },
        clearActivityLoadedListener() {
            if (this._cancelActivityLoadedListener) {
                this._cancelActivityLoadedListener();
            }
        }
    }
);
class l extends a.B {
    constructor() {
        super({
            requestConfig: {
                url: '/api/ktt_local_service/local_service_query/store_feeds_for_customer',
                method: 'POST',
                $c: true,
                $s: true
            },
            pageNumberKey: 'cursor',
            pageSize: 10,
            initialPageNumber: 0,
            key: 'storeInfo.storeNo',
            name: 'StoreFeedsListModel'
        });
    }
    formatList(e) {
        var t;
        this.onSaleGoodsNum = e.onSaleGoodsNum;
        this.cursor = e.cursor;
        return (
            (null === (t = e.storeList) || void 0 === t
                ? void 0
                : t.map((e) => {
                      var { topGoodsInfoList: t } = e;
                      var a = {};
                      if (e.hasMore) {
                          a = {
                              fmtHasMore: false,
                              loading: false,
                              loadMoreError: false
                          };
                      }
                      e.topGoodsInfoList = (t || []).map((e) => (0, i.j)(e));
                      Object.assign(e, a);
                      return e;
                  })) || []
        );
    }
}
class u extends a.B {
    constructor() {
        super({
            requestConfig: {
                url: '/api/ktt_local_service/local_service_query/store_goods_list_for_customer',
                method: 'POST',
                $c: true,
                $s: true
            },
            listIdKey: 'pageParam',
            useListId: true,
            pageSize: 20,
            key: 'goodsId',
            name: 'StoreGoodsFeedsListModel'
        });
    }
    formatList(e) {
        var t;
        var { pageParam: a = '' } = e;
        this.updateListId(a);
        return (null === (t = e.goodsInfoList) || void 0 === t ? void 0 : t.map((e) => (0, i.j)(e))) || [];
    }
}
var h = {
    FIRST_ACCEPT: 0,
    ACCEPTED: 1,
    AUTO_ACCEPTED: 2
};
var g = 20002;
var f = (0, a.u)('wx/f34b');
(0, o.p)({
    mixins: [a.gf, i.h, c],
    pageProperties: i.i,
    data: {
        tracking: n,
        loading: true,
        loadMoreError: false,
        listData: [],
        hasMore: true,
        saleGoodsNum: null,
        nickName: '',
        avatar: '',
        sticky: false,
        backgroundImg: '',
        ownerUserNo: '',
        showSelectMask: false,
        showFeedsTitile: false,
        headerSticky: false,
        resourceList: [],
        LOCAL_TRAVEL_CATEGORY_ID: g
    },
    storeFeedsListModel: null,
    loadMoreData: {},
    ownerUserNo: '',
    localInviteTicket: '',
    refShareChannel: '',
    initBindRelation: false,
    storeGoodsFeedsListModelMap: {},
    firstLoadedWithParams: false,
    withTicket: true,
    positionCityId: -1,
    isNewSubTabStart: false,
    hasLoadSubTabIdFeedsNumMap: {},
    onLoadNoLogin() {
        this.checkJumpActivity(() => {
            this.onSignInLogic();
        });
    },
    onSignIn() {
        this.checkIsJump() || this.onSignInLogic();
    },
    onSignInLogic: (0, a._)(function () {
        var e = false;
        var that = this;
        that.initConfig();
        if (that.initQuery()) {
            var o = that.getCategoryTabCompIns();
            return (0, a.d)(
                function () {
                    if (!o) {
                        return (0, a.f)(
                            (0, a.aj)({
                                title: '加载失败，请稍后重试'
                            }),
                            function () {
                                var t = (0, a.an)();
                                e = true;
                                return t;
                            }
                        );
                    }
                },
                function (a) {
                    if (e) {
                        return a;
                    }
                    o.initData();
                    that.initCaptainData();
                }
            );
        }
    }),
    initConfig: (0, a._)(function () {
        var that = this;
        return (0, a.f)((0, a.bg)().getConfig(), function (t) {
            var {
                localLifeBCConfig: { c: { backgroundImg: a = f } = {} }
            } = t || {};
            that.setData({
                backgroundImg: a
            });
        });
    }),
    initCaptainData: (0, a._)(function () {
        var that = this;
        if (that.ownerUserNo) {
            return (0, a.f)(
                that.$baseRequest(
                    t(
                        t({}, r.p),
                        {},
                        {
                            noErrorToast: true,
                            data: {
                                userNo: that.ownerUserNo
                            }
                        }
                    )
                ),
                function (t) {
                    var { result: { nickName: a = '', avatar: o = '' } = {} } = t;
                    that.setData({
                        nickName: a,
                        avatar: o
                    });
                }
            );
        }
    }),
    initQuery() {
        var { owner_user_no: e = '', ticket: t, ref_share_channel: a } = this.$query;
        this.ownerUserNo = decodeURIComponent(e);
        this.setData({
            ownerUserNo: this.ownerUserNo
        });
        this.refShareChannel = a;
        this.localInviteTicket = this.$sceneTicket ? this.$sceneTicket : t;
        return (
            !!this.ownerUserNo ||
            (this.$showToast({
                title: '缺少关键信息，请稍后重试'
            }),
            false)
        );
    },
    bindRelation: (0, a._)(function () {
        var that = this;
        var t = true;
        return (0, a.d)(
            function () {
                if (that.localInviteTicket) {
                    return (0, a.f)(that.acceptUserInvite(), function (e) {
                        t = e;
                    });
                }
            },
            function () {
                if (t) {
                    that.initResourceEntrance({
                        ownerUserNo: that.ownerUserNo
                    });
                }
                (t && that.ownerUserNo) ||
                    (0, a.bk)({
                        url: a.L.index
                    });
                that.initBindRelation = true;
            }
        );
    }),
    acceptUserInvite: (0, a._)(function () {
        var that = this;
        var t = false;
        return (0, a.o)(
            function () {
                return (0, a.f)(
                    that.$baseRequest({
                        url: '/api/ktt_gateway/user/local_life/accept_follow_invite',
                        $c: true,
                        $e: true,
                        data: {
                            ticket: that.localInviteTicket
                        }
                    }),
                    function (e) {
                        if (null == e ? void 0 : e.result) {
                            var { isAccepted: a } = e.result;
                            t = Object.values(h).includes(a);
                        }
                        return t;
                    }
                );
            },
            function (e) {
                var { errorCode: a } = e || {};
                return 400001 === a || t;
            }
        );
    }),
    getStoreFeedsListModel() {
        this.storeFeedsListModel || (this.storeFeedsListModel = new l());
        return this.storeFeedsListModel;
    },
    getStoreGoodsFeedsListModel(e) {
        this.storeGoodsFeedsListModelMap[e] || (this.storeGoodsFeedsListModelMap[e] = new u());
        return this.storeGoodsFeedsListModelMap[e];
    },
    handleLoadSubTabFeeds: (0, a._)(function (e) {
        var that = this;
        var o = (0, a.g)(e);
        var { categoryTabId: i } = o;
        var { listData: s } = that;
        var r = (s || []).some((e) => e.subCategoryTabId === g);
        return (0, a.D)(function () {
            if (r && i === g) {
                return (0, a.a8)(
                    (0, a.gi)(null, '#sub-category-' + i, {
                        skipNavBar: true,
                        offsetTop: -(0, a.I)(204)
                    })
                );
            }
            that.loadWithParams(e);
        });
    }),
    loadWithParams: (0, a._)(function (e) {
        var that = this;
        return (0, a.d)(
            function () {
                if (!that.initBindRelation) {
                    return (0, a.a8)(that.bindRelation());
                }
            },
            function () {
                var s = (0, a.g)(e);
                var r = s.isInit;
                if (r) {
                    delete s.isInit;
                }
                that.hasLoadSubTabIdFeedsNumMap = {};
                that.loadMoreData = t(t({}, that.loadMoreData), s);
                if (0 === that.loadMoreData.categoryId) {
                    delete that.loadMoreData.categoryId;
                }
                that.getStoreFeedsListModel().reset();
                that.setData(
                    {
                        listData: [],
                        loading: false,
                        hasMore: true,
                        loadMoreError: false
                    },
                    () => {
                        if (that.firstLoadedWithParams) {
                            i.t.call(that, '#__tabs-wrap', '#__store-list');
                        }
                        that.firstLoadedWithParams || (that.firstLoadedWithParams = true);
                    }
                );
                that.loadMore();
                if (r) {
                    var { positionCityId: n } = s;
                    that.positionCityId = n;
                }
            }
        );
    }),
    loadMore: (0, a._)(function () {
        var e;
        var that = this;
        if (!that.ownerUserNo) {
            return that.$showToast({
                title: '缺少关键信息，请稍后重试'
            });
        }
        var i = that.getStoreFeedsListModel();
        that.setData({
            loading: true,
            loadMoreError: false
        });
        var s = (null === (e = that.loadMoreData) || void 0 === e ? void 0 : e.categoryTabId) || '';
        return (0, a.f)(
            i
                .getNextPage({
                    data: t(
                        {
                            ownerUserNo: that.ownerUserNo
                        },
                        that.loadMoreData
                    )
                })
                .catch(
                    (0, a._)(function (e) {
                        var { errorCode: t } = e || {};
                        return (0, a.d)(
                            function () {
                                if (60002 === t) {
                                    return (0, a.A)(a.iC, function () {
                                        (0, a.dz)({
                                            url: a.L.localLivingGoodsLibrary
                                        });
                                    });
                                }
                                if (60001 === t) {
                                    (0, a.bk)({
                                        url: a.L.index
                                    });
                                }
                            },
                            function () {
                                that.setData({
                                    loading: false,
                                    hasMore: false,
                                    loadMoreError: true
                                });
                            }
                        );
                    })
                ),
            function (e) {
                var { list: t = [], abort: a, hasMore: r } = e || {};
                if (!a) {
                    that.saleGoodsNum ||
                        that.setData({
                            saleGoodsNum: i.onSaleGoodsNum || 0
                        });
                    i.pageNumber = i.cursor || 0;
                    if (s) {
                        that.hasLoadSubTabIdFeedsNumMap[s] || (that.hasLoadSubTabIdFeedsNumMap[s] = 0);
                        that.hasLoadSubTabIdFeedsNumMap[s] += t.length;
                        var { subCategoryTabId: n } = that.listData.slice(-1)[0] || {};
                        t.forEach((e, t) => ((e.subCategoryTabId = s), t || n === s || (e.isNewSubTabStart = true), e));
                    }
                    that.setData(
                        {
                            hasMore: r,
                            loading: false,
                            listData: that.listData.concat(t)
                        },
                        () => {
                            r || that.checkNeedLoadMoreNextTabGoods();
                        }
                    );
                }
            }
        );
    }),
    loadMoreGoods: (0, a._)(function (o) {
        var i;
        var s;
        var that = this;
        var { idx: n } = (0, a.g)(o);
        var { listData: d } = that;
        var { storeInfo: { storeNo: c = '' } = {} } = d[n];
        if (!that.ownerUserNo || !c) {
            return that.$showToast({
                title: '缺少关键信息，请稍后重试'
            });
        }
        var l = that.getStoreGoodsFeedsListModel(c);
        that.setData(e(e({}, 'listData[' + n + '].loading', true), 'listData[' + n + '].loadMoreError', false));
        return (0, a.f)(
            l
                .getNextPage({
                    data: t(
                        {
                            ownerUserNo: that.ownerUserNo,
                            storeNo: c
                        },
                        that.loadMoreData
                    )
                })
                .catch(() => {
                    that.setData(e(e(e({}, 'listData[' + n + '].loading', false), 'listData[' + n + '].hasMore', false), 'listData[' + n + '].loadMoreError', true));
                }),
            function (t) {
                var { list: a = [], abort: o, hasMore: c } = t || {};
                o ||
                    (3 === (null === (i = d[n].topGoodsInfoList) || void 0 === i ? void 0 : i.length) && a.splice(0, 3),
                    that.setData(
                        e(
                            e(
                                e({}, 'listData[' + n + '].topGoodsInfoList', null === (s = d[n].topGoodsInfoList) || void 0 === s ? void 0 : s.concat(a)),
                                'listData[' + n + '].loading',
                                false
                            ),
                            'listData[' + n + '].fmtHasMore',
                            c
                        )
                    ));
            }
        );
    }),
    checkNeedLoadMoreNextTabGoods: (0, a._)(function () {
        var e;
        var t;
        var that = this;
        that.categoryTabCompIns || (that.categoryTabCompIns = that.zpSelectComponent('#localLivingCategoryTabs'));
        return (0, a.D)(function () {
            if (that.categoryTabCompIns) {
                var i = null === (e = that.categoryTabCompIns) || void 0 === e ? void 0 : e.checkHasNextSubTab();
                return (0, a.d)(
                    function () {
                        if (i && i !== that.loadMoreData.categoryTabId) {
                            that.getStoreFeedsListModel().reset();
                            that.loadMoreData.categoryTabId = i;
                            that.setData({
                                hasMore: true
                            });
                            return (0, a.a8)(that.loadMore());
                        }
                    },
                    function () {
                        var e = Object.keys(that.hasLoadSubTabIdFeedsNumMap)
                            .map((e) => +e)
                            .filter((e) => !that.hasLoadSubTabIdFeedsNumMap[e]);
                        null === (t = that.categoryTabCompIns) || void 0 === t || t.checkValidSubTabList(e);
                    }
                );
            }
        });
    }),
    switchFoldGoods(t) {
        var o;
        var { idx: i } = (0, a.g)(t);
        var { listData: s } = this;
        var r = s[i];
        var { storeInfo: { storeNo: n } = {} } = r;
        var d = e({}, 'listData[' + i + '].expanded', !r.expanded);
        r.expanded
            ? ((d['listData[' + i + '].topGoodsInfoList'] = null === (o = s[i].topGoodsInfoList) || void 0 === o ? void 0 : o.slice(0, 3)),
              n && this.getStoreGoodsFeedsListModel(n).reset())
            : (d['listData[' + i + '].fmtHasMore'] = true);
        this.setData(d);
    },
    goToCOrderList() {
        (0, a.O)({
            url: a.L.myOrderList,
            params: {
                list_scene_to_c: 'local_life_server'
            }
        });
        this.$click({
            page_el_sn: n.orderBtn
        });
    },
    goToCaptain() {
        (0, s.n)({
            url: a.L.captain,
            params: {
                user_no: this.ownerUserNo
            }
        });
        this.$click({
            page_el_sn: n.captainAvatar
        });
    },
    handleStickyChange(e) {
        var { sticky: t } = (0, a.g)(e);
        this.setData({
            sticky: t
        });
    },
    preventScroll() {},
    toggleMaskVisible() {
        this.setData({
            showSelectMask: !this.showSelectMask
        });
    },
    cancelRegionSelect() {
        this.toggleMaskVisible();
        this.toggleRegionVisible();
    },
    handleHeaderChange(e) {
        var { show: t } = (0, a.g)(e);
        this.setData({
            headerSticky: t
        });
    },
    handleCustomBack() {
        (0, a.an)();
    }
});
</script>
<style>
.ah5 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 464rpx;
    width: 100%;
}
.h5 {
    margin-top: -256rpx;
}
.h5 > .b50 {
    justify-content: space-between;
    line-height: 1;
    margin-bottom: 33rpx;
    padding: 0 32rpx 0 29rpx;
}
.h5 > .b50,
.h5 > .b50 .left {
    align-items: center;
    display: flex;
}
.h5 > .b50 .left .h {
    border: 1px solid #fff;
    border-radius: 4px;
    display: block;
    flex-shrink: 0;
    height: 86rpx;
    margin-right: 17rpx;
    overflow: hidden;
    width: 86rpx;
}
.h5 > .b50 .left .right .j2 {
    color: #fff;
    font-size: 38rpx;
    font-weight: 500;
    margin-bottom: 18rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 304rpx;
}
.h5 > .b50 .left .right .adb {
    color: #fff;
    font-size: 24rpx;
    opacity: 0.8;
}
.h5 > .b50 > .right {
    align-items: center;
    background: hsla(0, 0%, 100%, 0.52);
    border: 1px solid hsla(0, 0%, 100%, 0.68);
    border-radius: 13px;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 52rpx;
    justify-content: center;
    width: 140rpx;
}
.h5 > .b50 > .right .ch {
    height: 40rpx;
    margin-right: 4rpx;
    width: 40rpx;
}
.dd {
    min-height: 100vh;
    position: relative;
}
.dd .fy7 {
    border-radius: 24rpx 24rpx 0 0;
}
.dd .fy7,
.dd .g0e {
    background-image: linear-gradient(180deg, #fff 42%, #f0f0f0 71%);
    height: 240rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
}
.dd .g0e {
    margin-top: 348rpx;
}
.dd .g0f {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    display: flex;
    justify-content: center;
    padding-top: 24rpx;
}
.dd .da0 {
    position: -webkit-sticky;
    position: sticky;
    z-index: 1000;
}
.dd .da0.b51 {
    background-color: #fff;
}
.dd .g0g {
    min-height: calc(100vh - 124rpx);
}
.dd .g0h {
    min-height: 1px;
}
.dd .g0i {
    line-height: 1;
    margin: 0 auto;
    position: relative;
    width: 702rpx;
    z-index: 1;
}
.dd .g0i > .item {
    background-color: #fff;
    border-radius: 8px;
    margin-bottom: 16rpx;
    padding: 24rpx 24rpx 32rpx;
}
.dd .g0i > .item > .b50 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.031);
    color: #58595b;
    font-size: 26rpx;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding-bottom: 20rpx;
}
.dd .g0i > .item > .b50,
.dd .g0i > .item > .b50 .axz {
    align-items: center;
    display: flex;
}
.dd .g0i > .item > .b50 .axz .g0j {
    height: 34rpx;
    margin-right: 12rpx;
    width: 34rpx;
}
.dd .g0i > .item > .b50 .axz .g0k {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 400rpx;
}
.dd .g0i > .item .abd > .item-wrap {
    margin-bottom: 32rpx;
}
.dd .g0i > .item .abd > .item-wrap:last-of-type {
    margin-bottom: 0;
}
.dd .g0i .bn- {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    padding-top: 40rpx;
    text-align: center;
}
.dd .g0i .bn- .dv7 {
    height: 12rpx;
    margin-left: 8rpx;
    width: 22rpx;
}
.tt {
    height: calc(100vh - 462rpx);
    justify-content: center;
    margin-top: -32rpx;
    position: relative;
}
.tt,
.tt .acr {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.tt .acr {
    position: absolute;
    top: 180rpx;
}
.tt .bl4 {
    height: 260rpx;
    width: 260rpx;
}
.tt .acs {
    color: #9c9c9c;
    font-size: 26rpx;
}
.g0l {
    background-color: rgba(0, 0, 0, 0.7);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    z-index: 2;
}
.g0m {
    align-items: center;
    color: #fff;
    display: inline-flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 1;
    width: 100%;
}
.g0m.g0n {
    color: #151516;
}
.g0m.g0n .ly {
    background-color: #151516;
}
.g0m .ly {
    background: #fff;
    border-radius: 50%;
    height: 6rpx;
    margin: 0 6rpx;
    width: 6rpx;
}
.g0m .df3 {
    max-width: 170rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.g0m .hy {
    height: 10rpx;
    margin-left: 8rpx;
    width: 18rpx;
}
.g0o {
    align-items: center;
    display: inline-flex;
    justify-content: center;
    margin: 32rpx auto;
    position: relative;
    width: 100%;
}
.g0o.g0n {
    margin: 32rpx 0;
}
.g0o .ia {
    height: 40rpx;
    margin-right: 12rpx;
    width: 40rpx;
}
.g0o .xz {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
</style>
