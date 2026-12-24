<template>
    <view>
        <r style="display: contents">
            <el title="店铺商品"></el>
            <v class="feq" :style="'padding-top: ' + kttHeader.navBarHeight + 'px;'">
                <v class="fer" :style="'top: ' + kttHeader.navBarHeight + 'px;'">
                    <v class="search-title">
                        <eg @onSearch="handleSearch" exClsSearchClass="du4" inputClass="search-input" placeholder="搜索商品名称" placeholderStyle="color: #9C9C9C"></eg>
                    </v>
                    <v @tap.native="Oh" class="fes">
                        <v class="fet" :data-type="GOODS_STATUS.SOLDING">
                            <v :class="'feu ' + (selectTab === GOODS_STATUS.SOLDING ? 'h7' : '')" :data-type="GOODS_STATUS.SOLDING">销售中</v>
                        </v>
                        <v class="fet" :data-type="GOODS_STATUS.SOLDOUT">
                            <v :class="'feu ' + (selectTab === GOODS_STATUS.SOLDOUT ? 'h7' : '')" :data-type="GOODS_STATUS.SOLDOUT">已下架</v>
                        </v>
                    </v>
                    <v @tap.native="Oi" class="fev" v-if="showMallHelpSellTab">
                        <v :class="'feu ' + (helpSellTabType === HELP_SELL_STATUS.ALL ? 'h7' : '')" :data-type="HELP_SELL_STATUS.ALL">全部</v>
                        <v :class="'feu ' + (helpSellTabType === HELP_SELL_STATUS.PUBLISHED ? 'h7' : '')" :data-type="HELP_SELL_STATUS.PUBLISHED">我发布的</v>
                        <v :class="'feu ' + (helpSellTabType === HELP_SELL_STATUS.HELP_SELL ? 'h7' : '')" :data-type="HELP_SELL_STATUS.HELP_SELL">我帮卖的</v>
                    </v>
                </v>
                <v
                    class="list-container"
                    v-if="isSearch ? searchTabBarList[helpSellTabType][tabsBarMap[selectTab]].isInit : tabBarList[helpSellTabType][tabsBarMap[selectTab]].isInit"
                >
                    <bw
                        :content="selectTab === GOODS_STATUS.SOLDING ? '快去添加吧' : ''"
                        :hintText="selectTab === GOODS_STATUS.SOLDING ? '' : '还没有下架的商品'"
                        :title="selectTab === GOODS_STATUS.SOLDING ? '还没有销售中的商品哦' : ''"
                        type="goods"
                        v-if="
                            (isSearch
                                ? searchTabBarList[helpSellTabType][tabsBarMap[selectTab]].tabs.length === 1
                                : tabBarList[helpSellTabType][tabsBarMap[selectTab]].tabs.length === 1) &&
                            !(isSearch
                                ? searchTabBarList[helpSellTabType][tabsBarMap[selectTab]].tabs[0].list.length
                                : tabBarList[helpSellTabType][tabsBarMap[selectTab]].tabs[0].list.length)
                        "
                    ></bw>
                    <block v-else>
                        <mk
                            :activityNo="activityNo"
                            :allTabsList="isSearch ? searchTabBarList[helpSellTabType][tabsBarMap[selectTab]].tabs : tabBarList[helpSellTabType][tabsBarMap[selectTab]].tabs"
                            @onChangeTab="handleChangeTab($event, { index: tabsBarMap[selectTab] })"
                            @onTabBarListChange="handleTabBarListChange($event, { index: tabsBarMap[selectTab] })"
                            :data-index="tabsBarMap[selectTab]"
                            :kttHeader="kttHeader"
                            :selectTabKey="
                                isSearch ? searchTabBarList[helpSellTabType][tabsBarMap[selectTab]].selectTabKey : tabBarList[helpSellTabType][tabsBarMap[selectTab]].selectTabKey
                            "
                            :soldType="isSearch ? searchTabBarList[helpSellTabType][tabsBarMap[selectTab]].soldType : tabBarList[helpSellTabType][tabsBarMap[selectTab]].soldType"
                            :tabs="isSearch ? searchTabBarList[helpSellTabType][tabsBarMap[selectTab]].tabs : tabBarList[helpSellTabType][tabsBarMap[selectTab]].tabs"
                        ></mk>
                        <v
                            :class="showMallHelpSellTab ? 'fex' : 'abd'"
                            :style="'padding-top: ' + (kttHeader.navBarHeightRpx + 96) + 'rpx;margin-top:-' + (kttHeader.navBarHeightRpx + 96) + 'rpx'"
                        >
                            <scroll-view
                                scrollX
                                scrollY
                                :class="
                                    'few ' +
                                    (isSearch
                                        ? searchTabBarList[helpSellTabType][tabsBarMap[selectTab]].selectTabKey !== tabItem.tabKey
                                        : tabBarList[helpSellTabType][tabsBarMap[selectTab]].selectTabKey !== tabItem.tabKey
                                        ? 'ae2'
                                        : '')
                                "
                                :scrollTop="tabItem.top"
                                v-if="isSearch ? searchTabBarList[helpSellTabType][tabsBarMap[selectTab]].isInit : tabBarList[helpSellTabType][tabsBarMap[selectTab]].isInit"
                                v-for="(tabItem, listIndex) in isSearch
                                    ? searchTabBarList[helpSellTabType][tabsBarMap[selectTab]].tabs
                                    : tabBarList[helpSellTabType][tabsBarMap[selectTab]].tabs"
                                :key="listIndex"
                            >
                                <s
                                    @loadMore="loadData($event, { index: tabsBarMap[selectTab], listIndex })"
                                    :data-index="tabsBarMap[selectTab]"
                                    :data-list-index="listIndex"
                                    exClsNoMoreClass="bux"
                                    :hasMore="tabItem.hasMore"
                                    :loading="tabItem.loading"
                                    noMoreBgColor="#ffffff"
                                    noMoreText="没有更多了"
                                >
                                    <v
                                        @tap.native="handleSelectedChange($event, { goodsId: item.goodsId })"
                                        class="abe"
                                        :data-goods-id="item.goodsId"
                                        v-for="(item, index) in tabItem.list"
                                        :key="index"
                                    >
                                        <m class="dyv" :select="selectListMap[item.goodsId]"></m>

                                        <pw
                                            :activityNo="activityNo"
                                            @callActionPanel="OK($event, { goodsIndex: index, index: tabsBarMap[selectTab], listIndex })"
                                            @callSharePanel="handleShowSharePanel($event, { goodsIndex: index, index: tabsBarMap[selectTab], listIndex })"
                                            @onGoodsDelete="handleDelete($event, { goodsIndex: index, index: tabsBarMap[selectTab], listIndex })"
                                            @onGoodsEdit="handleGoodsEdit($event, { goodsIndex: index, index: tabsBarMap[selectTab], listIndex })"
                                            @onSetTop="handleSetTop($event, { goodsIndex: index, index: tabsBarMap[selectTab], listIndex })"
                                            @onShelfOff="Oq($event, { goodsIndex: index, index: tabsBarMap[selectTab], listIndex })"
                                            @onShelfOn="Op($event, { goodsIndex: index, index: tabsBarMap[selectTab], listIndex })"
                                            @onUnsetTop="handleUnsetTop($event, { goodsIndex: index, index: tabsBarMap[selectTab], listIndex })"
                                            class="a0v"
                                            :data-goods-index="index"
                                            :data-index="tabsBarMap[selectTab]"
                                            :data-list-index="listIndex"
                                            :info="item"
                                            :isLast="index === tabItem.list.length - 1"
                                            :isSolding="selectTab === GOODS_STATUS.SOLDING"
                                            :tabs="tabLists.tabs"
                                            :transportChargeByWeight="transportChargeByWeight"
                                        ></pw>
                                    </v>
                                </s>

                                <t :default="114"></t>
                            </scroll-view>
                        </v>
                    </block>
                </v>
                <v class="footer-container">
                    <v class="ha" v-if="!hasSelectGoods">
                        <v @tap.native="handleImportGoods" class="btn-library bm1">从商品库导入</v>
                        <v @tap.native="handleAddGoods" class="edn bm1">添加商品</v>
                    </v>
                    <v class="fey" v-else>
                        <v @tap.native="Os" class="fe1">
                            <m class="fez" :select="isSelectAll"></m>
                            全选
                        </v>
                        <v class="fe0">
                            <v @tap.native="Or" class="a76 fe2">取消</v>
                            <v @tap.native="Ou" class="fe3 fe2">批量管理</v>
                        </v>
                    </v>
                    <t></t>
                </v>
            </v>
            <d2 @cancel="Ot" @chooseChange="rK" :disabledMap="disabledMap" :options="operateList" :show="showBatchPanel"></d2>
            <d2 @cancel="OL" @chooseChange="handleItemActionConfirm" :options="actionList" :show="showItemActionPanel"></d2>
            <p slow @close="OD" :show="showBatchModifyCategary" :showGrayBottomLine="false" title="批量分类">
                <v class="fe4" slot="body">
                    <scroll-view scrollX scrollY class="fe5">
                        <v class="fe6">
                            <v
                                @tap.native="OG($event, { value: item })"
                                :class="'fe7 ' + (batchSelectTabName === item ? 'h7' : '')"
                                :data-value="item"
                                v-if="item.tabKey !== allTabKey"
                                v-for="(item, index) in batchTabs"
                                :key="index"
                            >
                                {{ item }}
                            </v>
                            <v @tap.native="OE" class="fe7 fe8">添加分类</v>
                        </v>
                    </scroll-view>
                    <v @tap.native="OI" class="fe9">
                        <v class="fe_">确定</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <c @close="OF" closeType="inner" v-if="showAddCategary">
                <v class="fe-">
                    <v class="t">添加分类</v>
                    <v class="dd">
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            class="fe7"
                            data-path="addCategaryName"
                            placeholder="请输入分类名称"
                            placeholderClass="c"
                            :value="addCategaryName"
                        />
                    </v>
                    <v @tap.native="OJ" class="uo">确定</v>
                </v>
            </c>
            <i overHeader showClose @close="Oy" contentClass="fd1" title="批量设置商品帮卖" v-if="showBatchModifyGoodHelpSell">
                <v class="o">
                    <v class="fee">已选择{{ selectedCnt }}件商品，请输入商品佣金比例，设置后商品将允许帮卖</v>
                    <v class="ckq">
                        <input @input="OA" id="batch-help-sell-input" placeholder="请输入" type="digit" :value="batchHelpSellProportion" />
                        %
                    </v>
                    <v @tap.native="Oz" class="b-">确定</v>
                </v>
            </i>
            <eu @close="hideSharePanel" :preLoad="false" :shareParams="$shareInfoPosterMap.default" :show="sharePanelShown && $shareConfig.type === 'default'" type="default"></eu>
            <eu
                supportPreview
                useWxShareImageMenu
                @sharePosterbtnAction="sharePosterbtnAction"
                @close="hideSharePanel"
                :preLoad="false"
                :shareParams="shareParams"
                :show="chooseShareVisible"
                type="mallMultiGoodShare"
            ></eu>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/y');
var e = require('../../../@babel/runtime/a');
var a = require('../../../@babel/runtime/w');
var s = require('../../../c');
var i = require('../../$/gj');
var r = require('../../$/fn');
var o = require('../../$/k6');
var l = require('../../c');
var n = require('../../$/fw');
var c = require('../../$/g7');
var h = require('../../$/kg');
var d = require('../../$/o');
var u = require('../../$/p');
var b = ['rawData'];
class p extends s.B {
    constructor(t) {
        super({
            requestConfig: a(
                {
                    url: '/api/ktt_group/activity_goods/query_for_business',
                    $c: true,
                    $s: true
                },
                t
            ),
            key: 'goodsId',
            name: 'MallGoods'
        });
    }
    formatData(t) {
        var {
            result: { goodsInfoWithSkuList: e, serverTime: s }
        } = t;
        this.setHasMore(null == t ? void 0 : t.result);
        return e.map((t) =>
            a(
                a({}, this.formatItem(t, s)),
                {},
                {
                    rawData: t
                }
            )
        );
    }
    formatItem(t, e) {
        return (0, o.b)({
            goodsInfo: t,
            serverTime: e
        }).goodsInfo;
    }
}
var g = (0, s._)(function () {
    return (0, s.f)(
        (0, s.b)({
            url: '/api/ktt_gateway/business/activity/user_config',
            $e: true,
            $c: true
        })
            .then((t) => t.result.maxGoodsRate / 1000)
            .catch(s.e),
        function (t) {
            return t || y;
        }
    );
});
var y = 50;
var T = 'batchCostTemplateSetting';
var f = 'batchGoodHelpSellSetting';
var v = 'default';
var _ = {
    value: '全部',
    tabKey: v,
    list: [],
    hasMore: true,
    loading: false,
    needUpdate: false,
    page: 1,
    top: 0,
    isInit: false
};
var S = {
    ALL: 0,
    PUBLISHED: 1,
    HELP_SELL: 2
};
var m = e(e(e({}, S.ALL, 7524128), S.PUBLISHED, 7524129), S.HELP_SELL, 7524130);
var L = e(e({}, i.G.SOLDING, 7524126), i.G.SOLDOUT, 7524127);
function O(t) {
    if (void 0 === t) {
        t = {};
    }
    return a(a({}, _), t);
}
var I = {
    noCostTemplateSetting: {
        批量修改运费模板: {
            key: T,
            title: '批量修改运费模板',
            subtitle: '(店铺未设置快递，不可修改)',
            disable: true
        }
    },
    disableHelpSell: {
        批量设置商品帮卖: {
            key: f,
            title: '批量设置商品帮卖',
            subtitle: '(店铺未开启分销，不可修改)',
            disable: true
        }
    },
    hasSonBatchHelpSellItem: {
        批量设置满减: {
            key: 'disabledBatchAccountKey',
            title: '批量设置满减',
            disable: true,
            disableClickMsg: '帮卖商品仅支持修改分类'
        },
        批量修改运费模板: {
            key: T,
            title: '批量修改运费模板',
            disable: true,
            disableClickMsg: '帮卖商品仅支持修改分类'
        },
        批量设置商品帮卖: {
            key: f,
            title: '批量设置商品帮卖',
            disable: true,
            disableClickMsg: '帮卖商品仅支持修改分类'
        }
    }
};
(0, s.f_)({
    pageProperties: l.c,
    behaviors: [s.Z, s.s, d.m, u.m],
    initProperties: {
        tabsBarMap: e(e({}, i.G.SOLDING, 0), i.G.SOLDOUT, 1),
        modelMap: {},
        selectGoodsId: '',
        selectedCategoryName: '',
        targetEvent: null,
        goodStatusTabInfo: e(e({}, i.G.SOLDING, S.ALL), i.G.SOLDOUT, S.ALL),
        shelfOffLocks: {},
        curGoodsId: ''
    },
    data: {
        batchHelpSellProportion: void 0,
        selectTab: i.G.SOLDING,
        GOODS_STATUS: i.G,
        HELP_SELL_STATUS: S,
        helpSellTabType: S.ALL,
        isSearch: false,
        searchValue: '',
        activityNo: '',
        targetGoodsId: '',
        targetE: {},
        allTabKey: v,
        tabBarList: new Array(3).fill([
            {
                tabs: [O()],
                soldType: i.G.SOLDING,
                selectTabKey: v,
                isInit: false,
                needUpdateTabs: false
            },
            {
                tabs: [O()],
                soldType: i.G.SOLDOUT,
                selectTabKey: v,
                isInit: false,
                needUpdateTabs: false
            }
        ]),
        tabsBarMap: e(e({}, i.G.SOLDING, 0), i.G.SOLDOUT, 1),
        selectListMap: {},
        batchTabs: [],
        hasSelectGoods: false,
        isSelectAll: false,
        searchTabBarList: new Array(3).fill([
            {
                tabs: [O()],
                soldType: i.G.SOLDING,
                selectTabKey: v,
                isInit: false,
                needUpdateTabs: false
            },
            {
                tabs: [O()],
                soldType: i.G.SOLDOUT,
                selectTabKey: v,
                isInit: false,
                needUpdateTabs: false
            }
        ]),
        operateList: [],
        showBatchPanel: false,
        showAddCategary: false,
        showBatchModifyCategary: false,
        addCategaryName: '',
        transportChargeByWeight: false,
        hasCostTemplateSetting: false,
        disabledMap: e({}, T, 1),
        useMallTemplate: false,
        itemMap: {},
        maxHelpSellProportion: y,
        showMallHelpSellTab: false,
        actionList: [],
        showItemActionPanel: false,
        batchSelectTabName: void 0,
        enableHelpSell: false,
        costTemplateId: void 0,
        isEdit: false
    },
    methods: {
        onSign() {
            var { nav_tab: t = i.G.SOLDING, collection_activity_no: e, is_charge_by_weight: a } = this.$query;
            var r = parseInt(t, 10) === i.G.SOLDOUT ? i.G.SOLDOUT : i.G.SOLDING;
            this.shelfOffLocks = {};
            this.s({
                selectTab: r,
                activityNo: e,
                transportChargeByWeight: !!a
            });
            this.init();
            this.initMaxCommissionRate();
            this.getMallTemplateGray();
            (0, s.g2)();
        },
        getMallTemplateGray: (0, s._)(function () {
            var that = this;
            return (0, s.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/freight/v2/query_mall_template_gray',
                        method: 'POST',
                        $c: true,
                        $s: true,
                        $e: true
                    })
                    .catch(s.e),
                function (e) {
                    var a = (0, s.k)((e = e || {}), 'result.useNew');
                    that.s({
                        useMallTemplate: !!a
                    });
                    if (a) {
                        that.N9();
                    }
                }
            );
        }),
        N9() {
            this.$baseRequest({
                url: '/api/ktt_shop/shop_query/query_shop_express',
                method: 'POST',
                $c: true,
                $s: true,
                data: {
                    activityNo: this.$query.collection_activity_no
                }
            }).then((t) => {
                var { result: e } = t || {};
                var { expressList: a = [] } = e || {};
                if (a.length > 0) {
                    var i = {
                        mallExpressText: (0, n.g)(a),
                        costTemplateName: '',
                        costTemplateId: '',
                        showTempalte: false
                    };
                    a.forEach((t) => {
                        var { expressStatus: e, expressType: a, costTemplateDesc: r, costTemplateId: o } = t;
                        if (1 === e && a === s.bE.logistics) {
                            i.costTemplateName = '0' === o ? '全国包邮' : r;
                            i.costTemplateId = o;
                            i.showTempalte = true;
                        }
                    });
                    if (i.showTempalte) {
                        this.s({
                            hasCostTemplateSetting: true,
                            disabledMap: {}
                        });
                    }
                }
            });
        },
        onUnload() {
            s.J.cancel(118);
            s.J.trigger('editChainDetail', {});
        },
        onPullDownRefresh: (0, s._)(function () {
            return (0, s.f)(this.reset(), function () {
                setTimeout(() => {
                    uni.stopPullDownRefresh();
                });
            });
        }),
        handleDelete: (0, s._)(function (t) {
            var that = this;
            var { goodsId: a } = that._Oj(t);
            return (0, s.f)(
                that.$showModal({
                    title: '确认删除此商品吗？',
                    confirmText: '删除'
                }),
                function (s) {
                    if (s && s.confirm) {
                        that.s({
                            targetGoodsId: a,
                            targetE: t
                        });
                        that.handleGoodsDelete(t);
                    }
                }
            );
        }),
        N_() {
            var { isSearch: t, tabBarList: e, searchTabBarList: a } = this;
            return t
                ? {
                      target: a,
                      targetText: 'searchTabBarList'
                  }
                : {
                      target: e,
                      targetText: 'tabBarList'
                  };
        },
        init: (0, s._)(function () {
            var t;
            var e;
            var that = this;
            var { collection_activity_no: i } = that.$query;
            (0, s.i)();
            that.fetchCategory();
            return (0, s.f)((0, h.f)(i), function (i) {
                var r = null === (t = null == i ? void 0 : i.result) || void 0 === t ? void 0 : t.hadHelpSellGoods;
                that.s({
                    showMallHelpSellTab: r,
                    enableHelpSell: null === (e = null == i ? void 0 : i.result) || void 0 === e ? void 0 : e.enableHelpSell
                });
                return (0, s.f)(that.Oa().catch(s.e), function () {
                    (0, s.j)();
                });
            });
        }),
        Oa() {
            var { showMallHelpSellTab: t } = this;
            var e = t
                ? [
                      [i.G.SOLDING, S.ALL],
                      [i.G.SOLDOUT, S.ALL],
                      [i.G.SOLDING, S.HELP_SELL],
                      [i.G.SOLDOUT, S.HELP_SELL],
                      [i.G.SOLDING, S.PUBLISHED],
                      [i.G.SOLDOUT, S.PUBLISHED]
                  ]
                : [
                      [i.G.SOLDING, S.ALL],
                      [i.G.SOLDOUT, S.ALL]
                  ];
            return Promise.all([...e.map((t) => this.Ob(...t)), this.Of()]);
        },
        Ob: (0, s._)(function (t, i) {
            var that = this;
            var o = t || that.selectTab;
            var { targetText: l, target: n } = that.N_();
            var { searchValue: c, isSearch: h } = that;
            return (0, s.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_goods/weak_auth/query_category',
                        $c: true,
                        $s: true,
                        data: {
                            activityNo: that.$query.collection_activity_no,
                            goodsStatus: o,
                            goodsType: i,
                            keyword: h ? c : ''
                        }
                    })
                    .catch(s.e),
                function (t) {
                    var c = (0, s.k)(t || {}, 'result.categoryNameList');
                    var h = n[i][that.tabsBarMap[o]];
                    var { tabs: d, selectTabKey: u } = h;
                    var b = d.slice(1);
                    var p = d
                        .slice(0, 1)
                        .concat(
                            (c || []).map((t) => {
                                var e = that.Od(t, b);
                                return O(
                                    a(
                                        a({}, e),
                                        {},
                                        {
                                            tabKey: e.tabKey || (0, s.bO)(),
                                            value: t
                                        }
                                    )
                                );
                            })
                        )
                        .filter((t) => t.value);
                    if (c) {
                        that.s(
                            e(
                                e(
                                    e(e({}, l + '[' + i + '][' + that.tabsBarMap[o] + '].isInit', true), l + '[' + i + '][' + that.tabsBarMap[o] + '].needUpdateTabs', false),
                                    l + '[' + i + '][' + that.tabsBarMap[o] + '].tabs',
                                    p
                                ),
                                l + '[' + i + '][' + that.tabsBarMap[o] + '].selectTabKey',
                                p.some((t) => t.tabKey === u) ? u : v
                            )
                        );
                    }
                }
            );
        }),
        fetchCategory: (0, s._)(function () {
            var that = this;
            return (0, s.f)(that.Oc(i.G.SOLDING), function (e) {
                return (0, s.f)(that.Oc(i.G.SOLDOUT), function (a) {
                    that.s({
                        batchTabs: Array.from(new Set(e.concat(a)))
                    });
                });
            });
        }),
        Oc: (0, s._)(function (t) {
            return (0, s.f)(
                this.$baseRequest({
                    url: '/api/ktt_group/activity_goods/weak_auth/query_category',
                    $c: true,
                    $s: true,
                    data: {
                        activityNo: this.$query.collection_activity_no,
                        goodsStatus: t,
                        keyword: ''
                    }
                }).catch(s.e),
                function (t) {
                    return (0, s.k)(t || {}, 'result.categoryNameList') || [];
                }
            );
        }),
        Od: (t, e) => e.filter((e) => e.value === t)[0] || {},
        Oe: (t, e) => e.findIndex((e) => e.value === t),
        getModel(t) {
            var { selectTab: e, tabKey: a, isSearch: i, helpSellTabType: r } = t;
            var { modelMap: o } = this;
            var l = (0, s.k)(o, i + '.' + e + '.' + r + '.' + a);
            if (l) {
                return l;
            }
            var n = new p({
                data: {
                    activityNo: this.$query.collection_activity_no,
                    goodsStatus: e,
                    goodsType: r,
                    requestChannel: 1
                }
            });
            (0, s.c5)(o, i + '.' + e + '.' + r + '.' + a, n);
            return n;
        },
        Of() {
            var { targetText: i, target: r } = this.N_();
            var { selectTab: o, helpSellTabType: l, searchValue: n, isSearch: c } = this;
            var { tabsBarMap: h } = this;
            var d = h[o];
            var { tabs: u, selectTabKey: p } = r[l][d];
            var g = u.findIndex((t) => t.tabKey === p);
            if (g >= 0) {
                var { tabKey: y, value: T, page: f } = r[l][d].tabs[g];
                this.s(e({}, i + '[' + l + '][' + d + '].tabs[' + g + '].loading', true));
                this.getModel({
                    selectTab: o,
                    tabKey: y,
                    isSearch: c,
                    helpSellTabType: l
                })
                    .getNextPage({
                        data: {
                            keyword: n || '',
                            pageNumber: f,
                            categoryName: y === v ? '' : T
                        }
                    })
                    .then((o) => {
                        var { list: n, originList: c, abort: h, hasMore: u } = o || {};
                        var p = {};
                        var T = n.map((e) => {
                            var a = e || {};
                            var { rawData: s } = a;
                            var i = t(a, b);
                            p['itemMap.' + (null == s ? void 0 : s.goodsId)] = s;
                            return i;
                        });
                        h
                            ? this.s(e({}, i + '[' + l + '][' + d + '].tabs[' + g + '].loading', true))
                            : y === (0, s.k)(r, '.' + l + '.' + d + '.tabs.' + g + '.tabKey')
                            ? this.s(
                                  e(
                                      e(
                                          e(
                                              e(
                                                  {},
                                                  i + '[' + l + '][' + d + '].tabs[' + g + '].list',
                                                  1 === f ? c : (0, s.k)(r, '.' + l + '.' + d + '.tabs.' + g + '.list').concat(T)
                                              ),
                                              i + '[' + l + '][' + d + '].tabs[' + g + '].loading',
                                              false
                                          ),
                                          i + '[' + l + '][' + d + '].tabs[' + g + '].hasMore',
                                          c.length || u
                                      ),
                                      i + '[' + l + '][' + d + '].tabs[' + g + '].page',
                                      f + 1
                                  )
                              )
                            : this.s(e({}, i + '[' + l + '][' + d + '].tabs[' + g + '].loading', false));
                        this.s(a({}, p));
                    })
                    .catch(() => {
                        this.s(e({}, i + '[' + l + '][' + d + '].tabs[' + g + '].loading', true));
                    });
            }
        },
        handleChangeTab(t) {
            var { tab: a, index: i, tabIndex: r } = (0, s.g)(t);
            var { targetText: o, target: l } = this.N_();
            var { helpSellTabType: n } = this;
            this.Or();
            this.s(e({}, o + '[' + n + '][' + i + '].selectTabKey', a));
            this.Og({
                target: l,
                tabIndex: r,
                index: i,
                targetText: o,
                helpSellTabType: n
            });
        },
        Og(t) {
            var { target: a, targetText: i, index: r, tabIndex: o, helpSellTabType: l } = t;
            if (a && (0, s.k)(a, l + '.' + r + '.tabs.' + o + '.needUpdate')) {
                this.s(e({}, i + '[' + l + '][' + r + '].tabs[' + o + '].hasMore', true));
                this.Of();
            }
        },
        handleTabBarListChange(t) {
            var { tabs: i } = (0, s.g)(t);
            var { tabBarList: r, searchTabBarList: o, selectTab: l, helpSellTabType: n } = this;
            var c = r[n][this.tabsBarMap[l]].tabs;
            var h = c.slice(1);
            var d = o[n][this.tabsBarMap[l]].tabs;
            var u = d.slice(1);
            this.s(
                e(
                    e(
                        {},
                        'tabBarList[' + n + '][' + this.tabsBarMap[l] + '].tabs',
                        [c[0]].concat(
                            i.map((t) =>
                                a(
                                    a({}, this.Od(t.value, h)),
                                    {},
                                    {
                                        value: t.newValue
                                    }
                                )
                            )
                        )
                    ),
                    'searchTabBarList[' + n + '][' + this.tabsBarMap[l] + '].tabs',
                    [d[0]].concat(
                        i
                            .filter((t) => u.some((e) => e.value === t.value))
                            .map((t) =>
                                a(
                                    a({}, this.Od(t.value, u)),
                                    {},
                                    {
                                        value: t.newValue
                                    }
                                )
                            )
                    )
                )
            );
        },
        Oh(t) {
            var { type: e = i.G.SOLDING } = (0, s.g)(t);
            this.$click({
                page_el_sn: L[e]
            });
            var { target: a, targetText: r } = this.N_();
            var { selectTab: o, helpSellTabType: l } = this;
            this.Or();
            if (e !== o) {
                this.goodStatusTabInfo[o] = l;
                var n = this.goodStatusTabInfo[e];
                this.s({
                    selectTab: e,
                    helpSellTabType: n
                });
            }
            if ((0, s.k)(a, l + '.' + this.tabsBarMap[e] + '.isInit')) {
                var c = this.tabsBarMap[e];
                if ((0, s.k)(a, l + '.' + this.tabsBarMap[e] + '.needUpdateTabs')) {
                    this.Ob(e, l);
                }
                this.Og({
                    target: a,
                    tabIndex: a[l][c].tabs.findIndex((t) => t.tabKey === a[l][c].selectTabKey),
                    index: this.tabsBarMap[e],
                    targetText: r,
                    helpSellTabType: l
                });
            } else {
                this.Ob(e, l);
                this.Of();
            }
        },
        Oi(t) {
            var { type: e = S.ALL } = (0, s.g)(t);
            var { target: a, targetText: i } = this.N_();
            var { helpSellTabType: r, selectTab: o } = this;
            this.goodStatusTabInfo[o] = e;
            this.Or();
            this.$click({
                page_el_sn: m[e]
            });
            if (e !== r) {
                this.s({
                    helpSellTabType: e
                });
            }
            if ((0, s.k)(a, e + '.' + this.tabsBarMap[o] + '.isInit')) {
                var l = this.tabsBarMap[o];
                if ((0, s.k)(a, e + '.' + this.tabsBarMap[e] + '.needUpdateTabs')) {
                    this.Ob(o, e);
                }
                this.Og({
                    target: a,
                    tabIndex: a[e][l].tabs.findIndex((t) => t.tabKey === a[e][l].selectTabKey),
                    index: this.tabsBarMap[o],
                    targetText: i
                });
            } else {
                this.Ob(o, e);
                this.Of();
            }
        },
        loadData() {
            this.Of();
        },
        handleSearch(t) {
            var { value: e } = (0, s.g)(t);
            var { searchValue: a, isSearch: i } = this;
            this.Or();
            e
                ? e !== a &&
                  (this.s({
                      isSearch: true,
                      searchValue: e
                  }),
                  this.init())
                : i &&
                  (this.s({
                      isSearch: false,
                      searchValue: ''
                  }),
                  this.Oa());
        },
        _Oj(t) {
            var { index: e, listIndex: a, goodsIndex: i } = (0, s.g)(t);
            var { tabBarList: r, searchTabBarList: o, isSearch: l, helpSellTabType: n } = this;
            return (0, s.k)(l ? o : r, n + '.' + e + '.tabs.' + a + '.list.' + i);
        },
        _Ok(t) {
            var { goodsId: a, index: i, listIndex: r, target: o, targetText: l, helpSellTabIndex: n, widthRelate: c = true } = t;
            var h = (0, s.k)(o, n + '.' + i + '.tabs.' + r);
            var d = (0, s.k)(h, 'list') || [];
            var u = d.findIndex((t) => t.goodsId === a);
            var b = d[u];
            var { tabs: p, soldType: g } = o[n][i];
            if (u >= 0) {
                if (d.length <= 1 && 0 !== r) {
                    p.splice(r, 1);
                    this.s(e(e({}, l + '[' + n + '][' + i + '].tabs', p), l + '[' + n + '][' + i + '].selectTabKey', v));
                } else {
                    var { list: y, page: T } = p[r];
                    y.splice(u, 1);
                    this.s(e(e({}, l + '[' + n + '][' + i + '].tabs[' + r + '].list', y), l + '[' + n + '][' + i + '].tabs[' + r + '].page', Math.max(T - 1, 1)));
                }
                if (c) {
                    if (0 !== r) {
                        var f = ((0, s.k)(o, i + '.tabs.0.list') || []).findIndex((t) => t.goodsId === a);
                        if (f >= 0) {
                            p[0].list.splice(f, 1);
                            this.s(e({}, l + '[' + n + '][' + i + '].tabs[0].list', p[0].list));
                        }
                    } else {
                        this._Ol({
                            target: o,
                            targetText: l,
                            goodsId: a,
                            index: i,
                            tabName: b.categoryName,
                            helpSellTabIndex: n
                        });
                    }
                }
            } else {
                var { helpSellTabType: _ } = this;
                this.Ob(g, _);
            }
        },
        _Ol(t) {
            var { helpSellTabIndex: e, target: a, targetText: s, goodsId: i, index: r, tabName: o } = t;
            var { tabs: l, soldType: n } = a[e][r];
            var c = this.Oe(o, l);
            if (c >= 0) {
                this._Ok({
                    goodsId: i,
                    helpSellTabIndex: e,
                    index: r,
                    listIndex: c,
                    target: a,
                    targetText: s,
                    widthRelate: false
                });
            } else {
                var { helpSellTabType: h } = this;
                this.Ob(n, h);
            }
        },
        Om(t, e) {
            var { goodsId: a } = e;
            var { helpSellTabType: i } = this;
            var { index: r, listIndex: o, goodsIndex: l } = (0, s.g)(t);
            var { targetText: n, target: c } = this.N_();
            var h = (0, s.k)(c, i + '.' + r + '.tabs.' + o);
            var d = (0, s.k)(h, 'list') || [];
            if ((0, s.k)(d, l + '.goodsId') === a) {
                this._Ok({
                    goodsId: a,
                    index: r,
                    listIndex: o,
                    target: c,
                    targetText: n,
                    helpSellTabIndex: i
                });
                if ('searchTabBarList' === n) {
                    this.On({
                        goodsId: a,
                        index: r,
                        tabName: h.value,
                        helpSellTabIndex: i
                    });
                }
            }
        },
        On(t) {
            var { goodsId: e, index: a, tabName: s, widthRelate: i, helpSellTabIndex: r } = t;
            var { tabBarList: o } = this;
            var l = o[r][a].tabs;
            var n = this.Oe(s, l);
            if (n >= 0) {
                this._Ok({
                    goodsId: e,
                    index: a,
                    listIndex: n,
                    target: o,
                    targetText: 'tabBarList',
                    widthRelate: i,
                    helpSellTabIndex: r
                });
            }
        },
        handleGoodsDelete: (0, s._)(function (t) {
            var that = this;
            var { targetGoodsId: a, targetE: r } = that;
            return (0, s.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_goods/modify_status',
                        $c: true,
                        $s: true,
                        data: {
                            activityNo: that.$query.collection_activity_no,
                            goodsId: a,
                            status: i.G.DELETE
                        }
                    })
                    .catch(s.e),
                function (t) {
                    if (t && t.success) {
                        that.Om(r, {
                            goodsId: a
                        });
                    }
                }
            );
        }),
        Oo(t) {
            var { target: a, targetText: s, index: i, goodsInfo: r, goodsId: o, listIndex: l, widthRelate: n = true } = t;
            var c = ((a[i].tabs[l] || {}).list || []).findIndex((t) => t.goodsId === o);
            if (c >= 0) {
                this.s(e({}, s + '[' + i + '].tabs[' + l + '].list[' + c + ']', r));
            }
            if (n && 0 !== l) {
                this.Oo({
                    target: a,
                    targetText: s,
                    index: i,
                    goodsInfo: r,
                    goodsId: o,
                    listIndex: 0,
                    widthRelate: false
                });
            }
        },
        handleGoodsEdit() {
            this.reset();
        },
        Op: (0, s._)(function (t) {
            var that = this;
            var { goodsId: a, categoryName: r } = that._Oj(t);
            that.$showLoading({
                title: ''
            });
            return (0, s.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_goods/modify_status',
                        $c: true,
                        $s: true,
                        data: {
                            activityNo: that.$query.collection_activity_no,
                            goodsId: a,
                            status: i.G.SOLDING
                        }
                    })
                    .catch(s.e),
                function (o) {
                    that.$hideLoading();
                    if (o && o.success) {
                        that.Om(t, {
                            goodsId: a
                        });
                        that.updateTabBarList({
                            tabName: r,
                            goodsStatus: i.G.SOLDING
                        });
                        (0, s.h)({
                            title: '已成功上架该商品',
                            icon: 'none'
                        });
                    }
                }
            );
        }),
        updateTabBarList(t) {
            var a;
            var s;
            var { tabName: i, goodsStatus: r, widthRelate: o = true } = t;
            var { tabBarList: l, searchTabBarList: n, helpSellTabType: c } = this;
            var h = this.tabsBarMap[r];
            var d = null === (a = null == l ? void 0 : l[c]) || void 0 === a ? void 0 : a[h];
            var u = null === (s = null == n ? void 0 : n[c]) || void 0 === s ? void 0 : s[h];
            var b = !!d && Array.isArray(d.tabs);
            var p = !!u && Array.isArray(u.tabs);
            if (b || p) {
                b ||
                    this.$info({
                        msg: 'mallGoods_updateTabBarList_invalid_tab',
                        data: {
                            helpSellTabType: c,
                            tabIndex: h,
                            goodsStatus: r,
                            tabBarListLen: null == l ? void 0 : l.length
                        }
                    });
                p ||
                    this.$info({
                        msg: 'mallGoods_updateTabBarList_invalid_search',
                        data: {
                            helpSellTabType: c,
                            tabIndex: h,
                            goodsStatus: r,
                            searchTabBarListLen: null == n ? void 0 : n.length
                        }
                    });
                var g = b ? d.tabs.findIndex((t) => t.value === i) : -1;
                var y = p ? u.tabs.findIndex((t) => t.value === i) : -1;
                if (g >= 0) {
                    var { tabKey: T } = d.tabs[g];
                    var f = e(e({}, 'tabBarList[' + c + '][' + h + '].tabs[' + g + '].needUpdate', true), 'tabBarList[' + c + '][' + h + '].tabs[' + g + '].page', 1);
                    this.getModel({
                        selectTab: h,
                        tabKey: T,
                        isSearch: false,
                        helpSellTabType: c
                    }).reset();
                    if (o) {
                        Object.assign(f, e(e({}, 'tabBarList[' + c + '][' + h + '].tabs[0].needUpdate', true), 'tabBarList[' + c + '][' + h + '].tabs[0].page', 1));
                        this.getModel({
                            selectTab: h,
                            tabKey: T,
                            isSearch: false,
                            helpSellTabType: c
                        }).reset();
                    }
                    this.s(f);
                } else if (b) {
                    var _ = e({}, 'tabBarList[' + c + '][' + h + '].needUpdateTabs', true);
                    if (o) {
                        Object.assign(_, e(e({}, 'tabBarList[' + c + '][' + h + '].tabs[0].needUpdate', true), 'tabBarList[' + c + '][' + h + '].tabs[0].page', 1));
                        this.getModel({
                            selectTab: h,
                            tabKey: v,
                            isSearch: false,
                            helpSellTabType: c
                        }).reset();
                    }
                    this.s(_);
                }
                if (y >= 0) {
                    var { tabKey: S } = u.tabs[y];
                    var m = e(e({}, 'searchTabBarList[' + c + '][' + h + '].tabs[' + y + '].needUpdate', true), 'searchTabBarList[' + c + '][' + h + '].tabs[' + y + '].page', 1);
                    this.getModel({
                        selectTab: h,
                        tabKey: S,
                        isSearch: true,
                        helpSellTabType: c
                    }).reset();
                    if (o) {
                        Object.assign(m, e(e({}, 'searchTabBarList[' + c + '][' + h + '].tabs[0].needUpdate', true), 'searchTabBarList[' + c + '][' + h + '].tabs[0].page', 1));
                        this.getModel({
                            selectTab: h,
                            tabKey: v,
                            isSearch: true,
                            helpSellTabType: c
                        }).reset();
                    }
                    this.s(m);
                } else if (p) {
                    var L = e({}, 'searchTabBarList[' + c + '][' + h + '].needUpdateTabs', true);
                    if (o) {
                        Object.assign(L, e(e({}, 'searchTabBarList[' + c + '][' + h + '].tabs[0].needUpdate', true), 'searchTabBarList[' + c + '][' + h + '].tabs[0].page', 1));
                        this.getModel({
                            selectTab: h,
                            tabKey: v,
                            isSearch: true,
                            helpSellTabType: c
                        }).reset();
                    }
                    this.s(L);
                }
            } else {
                this.$info({
                    msg: 'mallGoods_updateTabBarList_invalid',
                    data: {
                        helpSellTabType: c,
                        tabIndex: h,
                        goodsStatus: r,
                        tabBarListLen: null == l ? void 0 : l.length,
                        searchTabBarListLen: null == n ? void 0 : n.length
                    }
                });
            }
        },
        Oq: (0, s._)(function (t) {
            var that = this;
            var { goodsId: a, categoryName: r } = that._Oj(t);
            (0, s.i)();
            if (!that.shelfOffLocks[a]) {
                that.shelfOffLocks[a] = true;
                return (0, s.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/activity_goods/modify_status',
                            $c: true,
                            $s: true,
                            data: {
                                activityNo: that.$query.collection_activity_no,
                                goodsId: a,
                                status: i.G.SOLDOUT
                            }
                        })
                        .then((t) => ((that.shelfOffLocks[a] = false), (0, s.j)(), t))
                        .catch(() => {
                            that.shelfOffLocks[a] = false;
                            (0, s.j)(true);
                        }),
                    function (o) {
                        if (o && o.success) {
                            that.Om(t, {
                                goodsId: a
                            });
                            that.updateTabBarList({
                                tabName: r,
                                goodsStatus: i.G.SOLDOUT
                            });
                            (0, s.h)({
                                title: '已成功下架该商品',
                                icon: 'none'
                            });
                        }
                    }
                );
            }
        }),
        handleImportGoods() {
            s.J.cancel(118);
            this.$addNextShowCallback(() => {
                s.J.listen(118, (t) => {
                    var { goodsLibraryList: e } = t;
                    s.J.cancel(118);
                    if (e && e.length) {
                        this.reset();
                        (0, s.h)({
                            title: e.length + '件商品已添加',
                            icon: 'none'
                        });
                    }
                });
            });
            (0, s.O)({
                url: s.L.goodsLibrary,
                params: {
                    group_type: r.G.mall,
                    collection_activity_no: this.$query.collection_activity_no
                }
            });
        },
        _reset: (t) =>
            t.map((t) =>
                t.map((t) =>
                    a(
                        a({}, t),
                        {},
                        {
                            needUpdateTabs: true,
                            tabs: t.tabs.map((t) =>
                                a(
                                    a({}, t),
                                    {},
                                    {
                                        hasMore: true,
                                        loading: false,
                                        needUpdate: true,
                                        page: 1,
                                        top: 0
                                    }
                                )
                            )
                        }
                    )
                )
            ),
        reset() {
            var { tabBarList: t, searchTabBarList: e } = this;
            this.modelMap = {};
            this.shelfOffLocks = {};
            this.s({
                tabBarList: this._reset(t),
                searchTabBarList: this._reset(e),
                selectListMap: {},
                hasSelectGoods: false,
                isSelectAll: false
            });
            return this.Oa();
        },
        handleAddGoods() {
            this.$addNextShowCallback(() => {
                this.reset();
            });
            (0, s.O)({
                url: s.L.addGoods,
                params: {
                    group_type: r.G.mall,
                    collection_activity_no: this.$query.collection_activity_no,
                    is_charge_by_weight: '1',
                    xc_material_import: '1',
                    mall_help_sell_enable: '1'
                }
            });
        },
        handleSetTop(t) {
            (0, s.i)();
            this.$baseRequest({
                url: '/api/ktt_group/activity_goods/top',
                $c: true,
                $s: true,
                data: {
                    goodsId: t,
                    activityNo: this.$query.collection_activity_no
                }
            })
                .then(() => {
                    this.reset();
                    (0, s.j)();
                    (0, s.h)({
                        title: '置顶成功'
                    });
                })
                .catch(() => {
                    (0, s.j)(true);
                });
        },
        handleUnsetTop(t) {
            (0, s.i)();
            this.$baseRequest({
                url: '/api/ktt_group/activity_goods/un_top',
                $c: true,
                $s: true,
                data: {
                    goodsId: t,
                    activityNo: this.$query.collection_activity_no
                }
            })
                .then(() => {
                    this.reset();
                    (0, s.j)();
                    (0, s.h)({
                        title: '取消置顶成功'
                    });
                })
                .catch(() => {
                    (0, s.j)(true);
                });
        },
        handleSelectedChange(t) {
            var { goodsId: e } = (0, s.g)(t);
            var { selectListMap: a } = this;
            !a[e] && (Object.values(a || {}) || []).filter((t) => !!t).length >= 50
                ? (0, s.h)({
                      title: '最多选择50个商品'
                  })
                : ((a[e] = !a[e]),
                  this.s({
                      selectListMap: a,
                      hasSelectGoods: Object.values(a).some((t) => t)
                  }));
        },
        Or() {
            this.s({
                selectListMap: {},
                hasSelectGoods: false,
                isSelectAll: false
            });
        },
        Os() {
            var { target: t } = this.N_();
            var { selectTab: e, isSelectAll: a, helpSellTabType: i } = this;
            var r = t[i][this.tabsBarMap[e]];
            var { selectTabKey: o, tabs: l } = r;
            var n = l.findIndex((t) => t.tabKey === o);
            if (a) {
                this.Or();
                this.s({
                    isSelectAll: false
                });
            } else if (n > -1) {
                var c = l[n].list;
                var h = {};
                var d = false;
                c.forEach((t, e) => {
                    e < 50 ? (h[t.goodsId] = true) : (d = true);
                });
                (0, s.h)(
                    d
                        ? {
                              title: '最多选择50个商品'
                          }
                        : {
                              title: '已为您选中' + c.length + '个商品'
                          }
                );
                this.s({
                    isSelectAll: true,
                    selectListMap: h,
                    hasSelectGoods: true
                });
            }
        },
        Ot() {
            this.s({
                showBatchPanel: false
            });
        },
        Ou() {
            var { enableHelpSell: t, selectTab: s, hasCostTemplateSetting: r, useMallTemplate: o } = this;
            var { hasSonBatchHelpSellItem: l } = this.Ow();
            var n = [];
            n = o
                ? s === i.G.SOLDING
                    ? ['批量设置满减', '批量分类', '批量修改运费模板', '批量设置商品帮卖', '批量下架', '批量删除']
                    : ['批量设置满减', '批量分类', '批量修改运费模板', '批量设置商品帮卖', '批量上架', '批量删除']
                : ['批量设置满减', '批量分类', '批量下架', '批量删除'];
            var c = (function (t, e, s) {
                var i = {};
                if (t) {
                    i = I.noCostTemplateSetting;
                }
                if (e) {
                    i = a(a({}, i), I.disableHelpSell);
                }
                if (s) {
                    i = a(a({}, i), I.hasSonBatchHelpSellItem);
                }
                return i;
            })(!r, !t, l);
            n = n.map((t) => (c[t] ? c[t] : t));
            this.s({
                showBatchPanel: true,
                operateList: n,
                disabledMap: Object.values(c).reduce((t, s) => a(a({}, t), {}, e({}, s.key, s)), {})
            });
        },
        Ov() {
            var { selectListMap: t } = this;
            return Object.keys(t)
                .filter((e) => t[e])
                .map((t) => +t);
        },
        rK: (0, s._)(function (t) {
            var that = this;
            var a = (0, s.g)(t, 'key');
            var r = that.Ov();
            return (0, s.D)(function () {
                if ('批量设置满减' !== a) {
                    return (0, s.D)(function () {
                        return '批量下架' === a
                            ? (that.s({
                                  showBatchPanel: false
                              }),
                              (0, s.f)(
                                  s.w.showModal({
                                      title: '已选' + r.length + '个商品',
                                      content: '请确定是否批量下架',
                                      cancelText: '取消',
                                      confirmText: '确定',
                                      cancelColor: '#9C9C9C',
                                      confirmColor: '#07C160'
                                  }),
                                  function (t) {
                                      if (t.confirm) {
                                          (0, s.i)();
                                          that.$baseRequest({
                                              url: '/api/ktt_group/activity_goods/modify_status_batch',
                                              $c: true,
                                              $s: true,
                                              data: {
                                                  goodsIdList: r,
                                                  status: i.G.SOLDOUT,
                                                  activityNo: that.$query.collection_activity_no
                                              }
                                          })
                                              .then(() => {
                                                  (0, s.j)();
                                                  (0, s.h)({
                                                      title: '下架成功\n可在 [已下架]中重新上架'
                                                  });
                                                  that.reset();
                                              })
                                              .catch((t) => {
                                                  (0, s.j)(true);
                                              });
                                      }
                                  }
                              ))
                            : (0, s.D)(function () {
                                  return '批量上架' === a
                                      ? (that.s({
                                            showBatchPanel: false
                                        }),
                                        (0, s.f)(
                                            s.w.showModal({
                                                title: '已选' + r.length + '个商品',
                                                content: '请确定是否批量上架',
                                                cancelText: '取消',
                                                confirmText: '确定',
                                                cancelColor: '#9C9C9C',
                                                confirmColor: '#07C160'
                                            }),
                                            function (t) {
                                                if (t.confirm) {
                                                    (0, s.i)();
                                                    that.$baseRequest({
                                                        url: '/api/ktt_group/activity_goods/modify_status_batch',
                                                        $c: true,
                                                        $s: true,
                                                        data: {
                                                            goodsIdList: r,
                                                            status: i.G.SOLDING,
                                                            activityNo: that.$query.collection_activity_no
                                                        }
                                                    })
                                                        .then(() => {
                                                            (0, s.j)();
                                                            (0, s.h)({
                                                                title: '上架成功'
                                                            });
                                                            that.reset();
                                                        })
                                                        .catch((t) => {
                                                            (0, s.j)(true);
                                                        });
                                                }
                                            }
                                        ))
                                      : (0, s.D)(function () {
                                            if ('批量删除' === a) {
                                                that.s({
                                                    showBatchPanel: false
                                                });
                                                return (0, s.f)(
                                                    s.w.showModal({
                                                        title: '已选' + r.length + '个商品',
                                                        content: '请确定是否批量删除',
                                                        cancelText: '取消',
                                                        confirmText: '确定',
                                                        cancelColor: '#9C9C9C',
                                                        confirmColor: '#07C160'
                                                    }),
                                                    function (t) {
                                                        if (t.confirm) {
                                                            (0, s.i)();
                                                            that.$baseRequest({
                                                                url: '/api/ktt_group/activity_goods/modify_status_batch',
                                                                $c: true,
                                                                $s: true,
                                                                data: {
                                                                    goodsIdList: r,
                                                                    status: i.G.DELETE,
                                                                    activityNo: that.$query.collection_activity_no
                                                                }
                                                            })
                                                                .then(() => {
                                                                    (0, s.j)();
                                                                    (0, s.h)({
                                                                        title: '删除成功'
                                                                    });
                                                                    that.reset();
                                                                })
                                                                .catch((t) => {
                                                                    (0, s.j)(true);
                                                                });
                                                        }
                                                    }
                                                );
                                            }
                                            '批量分类' === a
                                                ? that.s({
                                                      showBatchModifyCategary: true,
                                                      showBatchPanel: false,
                                                      batchSelectTabName: that._OC()
                                                  })
                                                : '批量修改运费模板' === a
                                                ? that.OB(r)
                                                : '批量设置商品帮卖' === a && that.Ox();
                                        });
                              });
                    });
                }
                that.s({
                    showBatchPanel: false
                });
                s.J.listenOnce(94, (t) => {
                    var { promotionEventSn: a = '' } = t;
                    (0, s.i)();
                    that.$baseRequest({
                        url: '/api/ktt_group/activity_goods/enroll_promotion_event_for_batch_goods',
                        $c: true,
                        $s: true,
                        $e: false,
                        data: {
                            promotionEventSn: a,
                            goodsIdList: r,
                            activityNo: that.$query.collection_activity_no
                        }
                    })
                        .then(() => {
                            (0, s.j)();
                            (0, s.h)({
                                title: '满减设置成功'
                            });
                            that.reset();
                        })
                        .catch(() => {
                            (0, s.j)(true);
                        });
                    s.J.cancelEvent(94);
                });
                (0, s.O)({
                    url: s.L.mallDiscountList,
                    params: {
                        collection_activity_no: that.$query.collection_activity_no
                    }
                });
            });
        }),
        Ow() {
            var { selectListMap: t, itemMap: e } = this;
            var a = 0;
            return {
                hasSonBatchHelpSellItem:
                    Object.keys(t).filter((s) => {
                        if (!t[s]) {
                            return false;
                        }
                        a++;
                        var { helpSellGoodsVo: i } = e[s] || {};
                        if (!i) {
                            return false;
                        }
                        var { mallHelpSellGoodsType: r } = i || {};
                        return ![c.M.SUPPLY, c.M.COMMON].includes(r);
                    }).length > 0,
                selectedCnt: a
            };
        },
        Ox: (0, s._)(function () {
            var that = this;
            return (0, s.f)(that.signHelpSellProtocol(), function (e) {
                var { success: a } = e;
                if (a) {
                    var { hasSonBatchHelpSellItem: s, selectedCnt: i } = that.Ow();
                    s
                        ? that.$showToast({
                              title: '部分商品为帮卖商品，仅支持修改分类，请重新选择'
                          })
                        : that.s({
                              selectedCnt: i,
                              showBatchPanel: false,
                              showBatchModifyGoodHelpSell: true
                          });
                }
            });
        }),
        Oy() {
            this.s({
                showBatchModifyGoodHelpSell: false,
                batchHelpSellProportion: '',
                selectedCnt: 0
            });
        },
        initMaxCommissionRate: function () {
            var that = this;
            return (0, s.A)(g, function (e) {
                that.s({
                    maxHelpSellProportion: e
                });
            });
        },
        Oz: (0, s._)(function () {
            var that = this;
            var { selectListMap: e, itemMap: i, batchHelpSellProportion: r, maxHelpSellProportion: o } = that;
            if (r) {
                return r > o
                    ? (that.$showToast({
                          title: '佣金比例最高不可超过' + o + '%'
                      }),
                      void that.s({
                          batchHelpSellProportion: o
                      }))
                    : (that.$showLoading(),
                      (0, s.f)(
                          that
                              .$baseRequest(
                                  {
                                      url: '/api/ktt_group/activity_goods/modify',
                                      $c: true,
                                      $s: true,
                                      $e: true
                                  },
                                  {
                                      activityNo: that.$query.collection_activity_no,
                                      goodsList: Object.keys(e)
                                          .filter((t) => !!e[t])
                                          .map((t) =>
                                              a(
                                                  a(
                                                      {},
                                                      (function (t) {
                                                          var { categoryInfo: e } = t || {};
                                                          return a(
                                                              a({}, t),
                                                              {},
                                                              {
                                                                  goodsImageUrlList: null == t ? void 0 : t.picUrlList,
                                                                  catId: null == e ? void 0 : e.catId
                                                              }
                                                          );
                                                      })(i[t])
                                                  ),
                                                  {},
                                                  {
                                                      mallSupplyGoodsConfig: {
                                                          enableHelpSell: true,
                                                          commissionRate: 1000 * r
                                                      }
                                                  }
                                              )
                                          )
                                  }
                              )
                              .catch((e) => {
                                  that.handleCreateHelpSellError(e);
                              }),
                          function (e) {
                              return (0, s.d)(
                                  function () {
                                      if (null == e ? void 0 : e.success) {
                                          return (0, s.f)(that.checkReady(), function () {
                                              that.$hideLoading();
                                              that.$showToast({
                                                  title: '修改商品帮卖成功'
                                              });
                                              return (0, s.f)(that.reset(), function () {
                                                  that.Oy();
                                              });
                                          });
                                      }
                                  },
                                  function () {
                                      that.$hideLoading();
                                  }
                              );
                          }
                      ));
            }
            that.$showToast({
                title: '请输入佣金比例'
            });
        }),
        checkReady(t) {
            if (void 0 === t) {
                t = 1;
            }
            var { isEdit: e } = this;
            return new Promise((a, i) => {
                var that = this;
                try {
                    if (t > 50) {
                        this.$showToast({
                            title: '修改失败，请稍后再试'
                        });
                        return i();
                    }
                    setTimeout(
                        (0, s._)(function () {
                            return that.$unLoad
                                ? i()
                                : (0, s.f)(
                                      that
                                          .$baseRequest({
                                              url: '/api/ktt_group/activity_goods/query_alter',
                                              $c: true,
                                              $s: true,
                                              data: {
                                                  activityNo: that.$query.collection_activity_no,
                                                  alterType: 2
                                              }
                                          })
                                          .catch(s.e),
                                      function (o) {
                                          var l = (0, s.k)(o || {}, 'result.status');
                                          return 1 === l
                                              ? a(that.checkReady(t + 1))
                                              : 2 === l
                                              ? a(o)
                                              : (that.$showToast({
                                                    title: (e ? '修改' : '创建') + '失败，请稍后再试'
                                                }),
                                                i());
                                      }
                                  );
                        }),
                        1000
                    );
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                    this.$showToast({
                        title: (e ? '修改' : '创建') + '失败，请稍后再试'
                    });
                    i(t);
                }
            });
        },
        OA(t) {
            var { value: e } = t.detail;
            e && 0 === parseInt(e)
                ? this.$showToast({
                      title: '帮卖佣金率不能设置为0'
                  })
                : this.s({
                      batchHelpSellProportion: e
                  });
        },
        OB(t) {
            this.$addNextShowCallback(() => {
                this.$eventChannel.once(73, (e) => {
                    var { templateId: a = 0 } = e;
                    var { selectTab: r } = this;
                    (0, s.i)();
                    this.$baseRequest({
                        url: '/api/ktt_group/activity_goods/batch_set_mall_goods_template',
                        method: 'POST',
                        $c: true,
                        $s: true,
                        $e: true,
                        data: {
                            goodsIdList: t,
                            templateId: a,
                            activityNo: this.$query.collection_activity_no,
                            status: r === i.G.SOLDING ? 1 : 4
                        }
                    })
                        .then(() => {
                            this.Or();
                            (0, s.j)();
                            (0, s.h)({
                                title: '修改成功'
                            });
                            this.reset();
                        })
                        .catch((t) => {
                            (0, s.h)({
                                title: '修改失败'
                            });
                            (0, s.j)(true);
                        });
                });
            });
            (0, s.O)({
                url: s.L.deliverManage,
                params: {
                    create_mall_template: 1,
                    is_from_goods: 1,
                    cost_template_id: this.costTemplateId
                }
            });
        },
        _OC() {
            var { target: t } = this.N_();
            var { selectTab: e, helpSellTabType: a } = this;
            var i = t[a][this.tabsBarMap[e]];
            return (0, s.k)(
                i.tabs.filter((t) => t.tabKey === i.selectTabKey),
                '0.value'
            );
        },
        OD() {
            this.s({
                showBatchModifyCategary: false
            });
        },
        OE() {
            this.s({
                showAddCategary: true,
                showBatchModifyCategary: false
            });
        },
        OF() {
            this.s({
                showAddCategary: false
            });
        },
        OG(t) {
            var { value: e } = (0, s.g)(t);
            this.s({
                batchSelectTabName: e
            });
        },
        _OH: (0, s._)(function (t) {
            var { status: e, categoryName: a } = t;
            var that = this;
            (0, s.i)();
            return (0, s.a8)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_goods/modify_category_for_batch_goods',
                        $c: true,
                        $s: true,
                        data: {
                            goodsIdList: that.Ov(),
                            status: e,
                            categoryName: a,
                            activityNo: that.$query.collection_activity_no
                        }
                    })
                    .then(() => {
                        that.Or();
                        (0, s.j)();
                        that.fetchCategory();
                        (0, s.h)({
                            title: '分类修改成功'
                        });
                        that.reset();
                    })
                    .catch((t) => {
                        (0, s.j)(true);
                    })
            );
        }),
        OI: (0, s._)(function () {
            var that = this;
            var { batchSelectTabName: e, selectTab: a } = that;
            return (0, s.d)(
                function () {
                    if (e !== that._OC() || '全部' === e) {
                        return (0, s.a8)(
                            that
                                ._OH({
                                    status: a,
                                    categoryName: e
                                })
                                .catch(s.e)
                        );
                    }
                },
                function () {
                    that.s({
                        showBatchModifyCategary: false
                    });
                }
            );
        }),
        OJ: (0, s._)(function () {
            var that = this;
            var { addCategaryName: e, selectTab: a } = that;
            return (0, s.d)(
                function () {
                    if (e) {
                        return (0, s.a8)(
                            that
                                ._OH({
                                    status: a,
                                    categoryName: e
                                })
                                .catch(s.e)
                        );
                    }
                },
                function () {
                    that.s({
                        showAddCategary: false
                    });
                }
            );
        }),
        OK(t) {
            var { actionList: e } = (0, s.g)(t);
            var { goodsId: a, categoryName: i } = this._Oj(t);
            this.selectGoodsId = a;
            this.selectedCategoryName = i;
            this.targetEvent = t;
            this.s({
                actionList: e,
                showItemActionPanel: true
            });
        },
        OL() {
            this.s({
                showItemActionPanel: false
            });
        },
        handleItemActionConfirm(t) {
            switch ((0, s.g)(t, 'type')) {
                case '置顶':
                    this.handleSetTop(this.selectGoodsId);
                    break;
                case '取消置顶':
                    this.handleUnsetTop(this.selectGoodsId);
                    break;
                case '下架':
                    this.Oq(this.targetEvent);
                    break;
                case '上架':
                    this.Op(this.targetEvent);
                    break;
                case '删除':
                    this.handleDelete(this.targetEvent);
            }
        },
        onShareAppMessage(t) {
            var e = this.getRefShareSrc(t);
            var { type: a, currentIndex: i } = (0, s.g)(t);
            return a === s.gn.mallMultiGoodShare
                ? this.OM(i, e)
                : this.$share({
                      type: a,
                      extUrlParams: {
                          _x_ref_share_src: e
                      }
                  });
        },
        OM(t, e) {
            if (void 0 === t) {
                t = 0;
            }
            if (void 0 === e) {
                e = '';
            }
            var a = this.curGoodsId;
            var i = this.$shareInfoMessageMap[a] || {};
            var { url: r } = (0, s.k)(i, 'shareImages[' + t + ']') || {};
            var o = this.$share({
                type: a,
                extUrlParams: {
                    _x_ref_share_src: e
                }
            });
            o.imageUrl = r || o.imageUrl;
            return o;
        },
        sharePosterbtnAction: (0, s._)(function () {
            var that = this;
            var e = that.curGoodsId;
            var i = that.$shareInfoPosterMap[e] || {};
            return (0, s.d)(
                function () {
                    if (!i.imageUrl) {
                        that.$showLoading({
                            title: '图片生成中...'
                        });
                        return (0, s.f)(that.multiScenePrepareShare('poster'), function () {
                            that.$hideLoading();
                        });
                    }
                },
                function () {
                    var s = that.$shareInfoPosterMap[e] || {};
                    that.s({
                        'shareParams.multiShareParams.sharePoster': a(
                            a({}, s),
                            {},
                            {
                                imageUrls: (s.shareImages || []).map((t) => t.url)
                            }
                        )
                    });
                }
            );
        }),
        getRefShareSrc(t) {
            if (void 0 === t) {
                t = {};
            }
            var e = 'center';
            if ('menu' === t.from) {
                e = 'menu';
            }
            return (0, s.k)(this, '$currentPage.pageProperties.page_sn') + '_' + e + '_card';
        },
        multiScenePrepareShare(t) {
            var { collection_activity_no: e } = this.$query;
            var a = (0, s.ae)();
            var i = this.$getCurrentProxyUserNo() && this.$getCurrentProxyUserNo() !== a ? this.$getCurrentProxyUserNo() : a;
            var r = this.curGoodsId;
            var o = {
                path: s.L.captainShop,
                shareScene: 35,
                collection_activity_no: e,
                goods_id: r,
                params: {
                    collection_activity_no: e,
                    goods_id: r,
                    user_no: i
                }
            };
            if ('poster' === t) {
                var l = (0, s.k)(this, '$currentPage.pageProperties.page_sn') + '_sharepanel_poster';
                o.params._x_ref_share_src = l;
            }
            var n =
                'poster' === t
                    ? {
                          posterMsgFromServer: o
                      }
                    : {
                          cardMsgFromServer: o
                      };
            return this.$prepareShare(n, r);
        },
        handleShowSharePanel: (0, s.t)(
            (0, s._)(function (t) {
                var e;
                var that = this;
                that.$showLoading();
                var { collection_activity_no: r } = that.$query;
                var o = (0, s.ae)();
                var l = that.$getCurrentProxyUserNo() && that.$getCurrentProxyUserNo() !== o ? that.$getCurrentProxyUserNo() : o;
                var { item: n, scene: c } = (0, s.g)(t);
                return (0, s.n)(
                    (0, s.c3)(c, [
                        [
                            function () {
                                return 'commonShare';
                            },
                            function () {
                                that.s({
                                    chooseShareVisible: true,
                                    shareParams: {}
                                });
                                that.curGoodsId = n.goodsId;
                                return (0, s.d)(
                                    function () {
                                        if (!(null === (e = that.$shareInfoMessageMap[n.goodsId]) || void 0 === e ? void 0 : e.imageUrl)) {
                                            return (0, s.a8)(that.multiScenePrepareShare('card'));
                                        }
                                    },
                                    function () {
                                        var t = that.$shareInfoMessageMap[n.goodsId] || {};
                                        that.s({
                                            shareParams: {
                                                multiShareParams: {
                                                    shareCard: a(
                                                        a({}, t),
                                                        {},
                                                        {
                                                            imageUrls: (t.shareImages || []).map((t) => t.url)
                                                        }
                                                    )
                                                }
                                            }
                                        });
                                    }
                                );
                            }
                        ],
                        [
                            function () {
                                return 'inviteShare';
                            },
                            function () {
                                that.$showShare('default');
                                return (0, s.f)(that.bz(r, null == n ? void 0 : n.goodsId, l), function () {
                                    that.handleShareBtnClick();
                                });
                            }
                        ]
                    ]),
                    function () {
                        that.$hideLoading();
                    }
                );
            }),
            300
        )
    }
});
</script>
<style>
page {
    width: 100%;
}
.feq,
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
.feq {
    background-color: #fff;
}
.feq .fer {
    position: -webkit-sticky;
    position: sticky;
    z-index: 1;
}
.feq .fes {
    align-items: flex-start;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    display: flex;
    font-size: 30rpx;
    justify-content: space-around;
    line-height: 1;
}
.feq .fes .fet {
    display: flex;
    justify-content: center;
    width: 50%;
}
.feq .fes .feu {
    padding: 18rpx 0 30rpx;
}
.feq .fes .h7 {
    border-bottom: 2px solid #07c160;
    color: #07c160;
    font-weight: 700;
}
.feq .fev {
    background: #fff;
    box-shadow: inset 0-2rpx 0 0 rgba(0, 0, 0, 0.03);
    height: 96rpx;
    justify-content: space-between;
    padding: 18rpx 32rpx;
    width: 750rpx;
}
.feq .fev,
.feq .fev .feu {
    align-items: center;
    display: flex;
}
.feq .fev .feu {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    height: 60rpx;
    justify-content: center;
    line-height: 28rpx;
    width: 218rpx;
}
.feq .fev .feu.h7 {
    background: rgba(7, 193, 96, 0.12);
    color: #07c160;
    font-weight: 500;
}
.feq .list-container {
    flex: 1;
    overflow: hidden;
    position: relative;
}
.feq .ae2 {
    display: none;
}
.feq .abd {
    height: calc(100vh - 208rpx);
    padding-left: 178rpx;
}
.feq .abd .few {
    height: 100%;
}
.feq .fex {
    height: calc(100vh - 314rpx) !important;
    padding-left: 178rpx;
}
.feq .fex .few {
    height: 100%;
}
.feq .abe {
    align-items: flex-start;
    display: flex;
}
.feq .dyv {
    align-items: center;
    display: flex;
    height: 168rpx;
    margin-left: 24rpx;
    margin-top: 24rpx;
}
.feq .a0v {
    flex-grow: 1;
}
.feq .footer-container {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    line-height: 1;
    padding: 24rpx 0;
    position: fixed;
    right: 0;
    text-align: center;
    z-index: 10;
}
.feq .footer-container .ha {
    align-items: center;
    display: flex;
    justify-content: center;
}
.feq .footer-container .bm1 {
    border: 1px solid #07c160;
    border-radius: 8rpx;
    color: #07c160;
    font-size: 34rpx;
    margin: 0 11rpx;
    padding: 28rpx;
    width: 340rpx;
}
.feq .fey {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 0 24rpx 0 32rpx;
}
.feq .fey .fez {
    color: #58595b;
    font-size: 28rpx;
    margin-right: 12rpx;
}
.feq .fey .fe0,
.feq .fey .fe1 {
    align-items: center;
    display: flex;
}
.feq .fey .fe2 {
    border: 1px solid #07c160;
    border-radius: 8rpx;
    color: #07c160;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-left: 24rpx;
    width: 234rpx;
}
.feq .fey .fe3 {
    background-color: #07c160;
    color: #fff;
}
.fe4 {
    background-color: #fff;
}
.fe4 .fe5 {
    height: 596rpx;
    padding-left: 32rpx;
}
.fe4 .fe5 .fe6 {
    display: flex;
    flex-wrap: wrap;
}
.fe4 .fe5 .fe7 {
    align-items: center;
    background-color: #f5f5f5;
    border-radius: 8rpx;
    display: flex;
    font-size: 30rpx;
    height: 80rpx;
    justify-content: center;
    margin: 8rpx 22rpx 16rpx 0;
    width: 332rpx;
}
.fe4 .fe5 .fe7.h7 {
    background-color: rgba(7, 193, 96, 0.1);
    color: #07c160;
}
.fe4 .fe5 .fe8 {
    background-color: #fff;
    border: 1px solid #07c160;
    color: #07c160;
}
.fe4 .fe5 .fe8:before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e548.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 40rpx;
    margin-right: 4rpx;
    width: 40rpx;
}
.fe4 .fe9 {
    font-size: 34rpx;
    padding: 24rpx 32rpx;
}
.fe4 .fe9 .fe_ {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.fe- {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 48rpx 44rpx;
    width: 590rpx;
}
.fe- .t {
    font-size: 34rpx;
    text-align: center;
}
.fe- .dd {
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    margin: 36rpx auto 0;
}
.fe- .dd,
.fe- .dd .fe7 {
    height: 82rpx;
    width: 100%;
}
.fe- .dd .fe7 {
    font-size: 30rpx;
    font-weight: 400;
    line-height: 82rpx;
    text-align: left;
}
.fe- .dd .c {
    color: #9c9c9c;
}
.fe- .uo {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 48rpx;
    text-align: center;
}
.o {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.o .fee {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 40rpx;
    text-align: center;
    width: 516rpx;
}
.o .ckq {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 90rpx;
    justify-content: space-between;
    margin-bottom: 40rpx;
    margin-top: 24rpx;
    padding-left: 24rpx;
    padding-right: 24rpx;
    width: 516rpx;
}
.o .ckq input {
    text-align: left;
    width: 350rpx;
}
.o .b- {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    text-align: center;
    width: 516rpx;
}
.fd1 {
    padding: 48rpx 0 !important;
}
</style>
