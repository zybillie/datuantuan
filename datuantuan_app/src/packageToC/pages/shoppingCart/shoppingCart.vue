<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="captainRecommendItem" v-if="false">
            <v
                @tap.native="goToCaptainRecommend($event, { avatar: activityItem.avatar, captainUserNo: activityItem.captainMoreList.ownerUserNo })"
                class="g7s"
                :data-avatar="activityItem.avatar"
                :data-captain-user-no="activityItem.captainMoreList.ownerUserNo"
                v-if="activityItem.captainMoreList"
            >
                <v class="left">
                    <dm avatarWrapClass="ur" :showAnimation="false" :width="26"></dm>
                    <v class="g5">{{ activityItem.captainMoreList.fmtFollowerCnt }}人在逛</v>
                    <v class="f1">更多好货</v>
                </v>
                <e useNew :log="tracking.captainMoreActivity">
                    <v class="item-wrap">
                        <v class="tr" v-for="(item, index) in activityItem.captainMoreList.moreGoods" :key="index">
                            <v class="ccy">
                                <a lazyLoad mode="aspectFill" :src="item.image" vClass="iy"></a>
                                <v class="ep">{{ item.price }}</v>
                            </v>

                            <v class="g7t">{{ item.abstractTitle }}</v>
                        </v>
                    </v>
                </e>
            </v>
        </block>
        <r style="display: contents">
            <el enableScrollTop usePlace title="购物车"></el>
            <block v-if="activityNum">
                <v class="fo" :style="'top: ' + navBarHeight + 'px'">
                    <v class="total-count">购物车({{ totalCount }})</v>
                    <v class="g7r">
                        <v @tap.native="goHistory" class="bkq">我的收藏</v>
                        <v class="h9"></v>
                        <v @tap.native="toggleEditStatus" class="bkq">{{ isEdit ? '完成' : '管理' }}</v>
                    </v>
                </v>
                <v class="abd">
                    <s @loadMore="loadMoreShopCart" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="200">
                        <block v-if="activityList.length">
                            <v class="g7u" :id="'activity-' + activityItem.activityNo" v-for="(activityItem, activityIndex) in activityList" :key="activityIndex">
                                <v
                                    @tap.native.stop.prevent="clickChooseActivity($event, { activityNo: activityItem.activityNo })"
                                    class="e3t"
                                    :data-activity-no="activityItem.activityNo"
                                >
                                    <v class="left">
                                        <m :select="activitySelectMap[activityItem.activityNo]"></m>
                                        <a :src="activityItem.avatar" vClass="bd9"></a>
                                        <v class="alw">{{ activityItem.nickName }}</v>
                                    </v>
                                    <v
                                        @tap.native.stop.prevent="go2Activiy($event, { activityNo: activityItem.activityNo, status: activityItem.status })"
                                        class="ek"
                                        :data-activity-no="activityItem.activityNo"
                                        :data-status="activityItem.status"
                                    >
                                        <v class="xz">{{ activityItem.title }}</v>
                                        <e useNew @onImpr="activityImpr($event, { status: activityItem.status })" :data-status="activityItem.status">
                                            <v class="ev"></v>
                                        </e>
                                    </v>
                                </v>

                                <v
                                    @tap.native="toggleDiscountInfo($event, { index: activityIndex })"
                                    :class="'g7v ' + (activityItem.showDiscountInfo ? 'h4' : 't6')"
                                    :data-index="activityIndex"
                                    v-if="activityItem.firstLineDiscount.length"
                                >
                                    <v class="jn">
                                        <v class="j0" v-for="(item, index) in activityItem.firstLineDiscount" :key="index">
                                            <v class="dd">{{ item.discountDesc }}</v>
                                        </v>
                                    </v>
                                    <a src="wx/22e1" vClass="duq" v-if="activityItem.discountWithWrap"></a>
                                </v>

                                <v class="jn" v-if="activityItem.secondLineDiscount.length && activityItem.showDiscountInfo">
                                    <v class="j0" v-for="(item, index) in activityItem.secondLineDiscount" :key="index">
                                        <v class="dd">{{ item.discountDesc }}</v>
                                    </v>
                                </v>

                                <v class="g7w" v-if="activityErrorMap[activityItem.activityNo]">
                                    <a src="wx/0abb" vClass="g7x"></a>
                                    <text>{{ activityErrorMap[activityItem.activityNo] }}</text>
                                </v>

                                <v class="beh ay7" v-if="activityItem.showActivityCountdown">
                                    <q @activityStop="handleActivityStop" :endTime="activityItem.endTime" timeWrapStyle="bhf"></q>
                                    后结束
                                </v>

                                <v class="ax7 fh4" v-for="(skuItem, index) in activityItem.validSkuList" :key="index">
                                    <du
                                        doImpr
                                        :activityNo="activityItem.activityNo"
                                        @countChange="handleCountInput"
                                        @decrease="handleCountDecrease"
                                        @increase="handleCountIncrease"
                                        @onSelect="handleChooseSku"
                                        @onShowDetail="handleShowGoodsDetail"
                                        :goodsInfo="goodsInfoMap[skuItem.fakeGoodsId]"
                                        :index="index"
                                        :isSoldOut="skuInfoMap[skuItem.uniKey].isSoldOut"
                                        :orderingSkuGivingGoods="goodsInfoMap[skuItem.fakeGoodsId].giveawayEditable"
                                        :selectDisable="!isEdit && (skuInfoMap[skuItem.uniKey].isSoldOut || goodsInfoMap[skuItem.fakeGoodsId].noStartGoodsSpike)"
                                        :selectSkuInfo="skuCountMap[skuItem.uniKey]"
                                        :selectStatus="skuSelectMap[skuItem.uniKey]"
                                        :serverTime="serverTime"
                                        :showGoodsStockType="activityItem.showGoodsStockType"
                                        :skuId="skuItem.skuId"
                                        :skuInfo="skuInfoMap[skuItem.uniKey]"
                                    ></du>
                                </v>

                                <v class="ax7" v-for="(skuItem, index) in activityItem.invalidSkuList" :key="index">
                                    <du
                                        doImpr
                                        :activityNo="activityItem.activityNo"
                                        @countChange="handleCountInput"
                                        @decrease="handleCountDecrease"
                                        @increase="handleCountIncrease"
                                        @onSelect="handleChooseSku"
                                        @onShowDetail="handleShowGoodsDetail"
                                        :goodsInfo="goodsInfoMap[skuItem.fakeGoodsId]"
                                        :index="index"
                                        :isSoldOut="skuInfoMap[skuItem.uniKey].isSoldOut"
                                        :orderingSkuGivingGoods="goodsInfoMap[skuItem.fakeGoodsId].giveawayEditable"
                                        :selectDisable="!isEdit && (skuInfoMap[skuItem.uniKey].isSoldOut || goodsInfoMap[skuItem.fakeGoodsId].noStartGoodsSpike)"
                                        :selectSkuInfo="skuCountMap[skuItem.uniKey]"
                                        :selectStatus="skuSelectMap[skuItem.uniKey]"
                                        :serverTime="serverTime"
                                        :showGoodsStockType="activityItem.showGoodsStockType"
                                        :skuId="skuItem.skuId"
                                        :skuInfo="skuInfoMap[skuItem.uniKey]"
                                        v-if="activityItem.invalidSkuListExpand ? true : index < 1"
                                    ></du>

                                    <v
                                        class="h9"
                                        v-if="index < activityItem.invalidSkuList.length - 1 && !(!activityItem.invalidSkuListExpand && activityItem.invalidSkuList.length > 1)"
                                    ></v>

                                    <v
                                        @tap.native="expandInvalidSkuList($event, { idx: activityIndex })"
                                        class="ccw"
                                        :data-idx="activityIndex"
                                        v-if="!activityItem.invalidSkuListExpand && activityItem.invalidSkuList.length > 1 && index === 0"
                                    >
                                        共{{ activityItem.invalidSkuList.length }}个商品不可购买
                                        <v class="gp"></v>
                                    </v>
                                </v>

                                <!-- parse <template is="captainRecommendItem" :data="{activityItem:activityItem,tracking:tracking}"></template> -->
                                <block name="captainRecommendItem">
                                    <v
                                        @tap.native="goToCaptainRecommend($event, { avatar: activityItem.avatar, captainUserNo: activityItem.captainMoreList.ownerUserNo })"
                                        class="g7s"
                                        :data-avatar="activityItem.avatar"
                                        :data-captain-user-no="activityItem.captainMoreList.ownerUserNo"
                                        v-if="activityItem.captainMoreList"
                                    >
                                        <v class="left">
                                            <dm avatarWrapClass="ur" :showAnimation="false" :width="26"></dm>
                                            <v class="g5">{{ activityItem.captainMoreList.fmtFollowerCnt }}人在逛</v>
                                            <v class="f1">更多好货</v>
                                        </v>
                                        <e useNew :log="tracking.captainMoreActivity">
                                            <v class="item-wrap">
                                                <v class="tr" v-for="(item, index) in activityItem.captainMoreList.moreGoods" :key="index">
                                                    <v class="ccy">
                                                        <a lazyLoad mode="aspectFill" :src="item.image" vClass="iy"></a>
                                                        <v class="ep">{{ item.price }}</v>
                                                    </v>

                                                    <v class="g7t">{{ item.abstractTitle }}</v>
                                                </v>
                                            </v>
                                        </e>
                                    </v>
                                </block>
                            </v>
                        </block>
                        <block v-if="invalidActivityList.length">
                            <v class="g7z">
                                <v class="total-count">失效团购商品({{ invalidSkuCount }})</v>
                                <v @tap.native="handleDeleteInvalid" class="bkq">
                                    <e useNew log="8528118">清除失效商品</e>
                                </v>
                            </v>
                            <v class="g7u" v-for="(activityItem, activityIndex) in invalidActivityList" :key="activityIndex">
                                <v class="e3t">
                                    <v class="left" :data-activity-no="activityItem.activityNo">
                                        <m></m>
                                        <a :src="activityItem.avatar" vClass="bd9"></a>
                                        <v class="alw">{{ activityItem.nickName }}</v>
                                    </v>
                                    <v
                                        @tap.native="go2Activiy($event, { activityNo: activityItem.activityNo, status: activityItem.status })"
                                        class="ek"
                                        :data-activity-no="activityItem.activityNo"
                                        :data-status="activityItem.status"
                                    >
                                        <v class="xz">{{ activityItem.title }}</v>
                                        <e useNew @onImpr="activityImpr($event, { status: activityItem.status })" :data-status="activityItem.status">
                                            <v class="ev"></v>
                                        </e>
                                    </v>
                                </v>

                                <v class="ax7" v-for="(skuItem, index) in activityItem.skuList" :key="index">
                                    <du
                                        doImpr
                                        selectDisable
                                        :activityNo="activityItem.activityNo"
                                        :goodsInfo="goodsInfoMap[skuItem.fakeGoodsId]"
                                        :index="index"
                                        :orderingSkuGivingGoods="goodsInfoMap[skuItem.fakeGoodsId].giveawayEditable"
                                        :selectSkuInfo="skuCountMap[skuItem.uniKey]"
                                        :skuId="skuItem.skuId"
                                        :skuInfo="skuInfoMap[skuItem.uniKey]"
                                        v-if="activityItem.invalidSkuListExpand ? true : index < 1"
                                    ></du>

                                    <v class="h9" v-if="index < activityItem.skuList.length - 1 && !(!activityItem.invalidSkuListExpand && activityItem.skuList.length > 1)"></v>

                                    <v
                                        @tap.native="expandInvalidSkuList($event, { from: 'invalid', idx: activityIndex })"
                                        class="ccw"
                                        data-from="invalid"
                                        :data-idx="activityIndex"
                                        v-if="!activityItem.invalidSkuListExpand && activityItem.skuList.length > 1 && index === 0"
                                    >
                                        共{{ activityItem.skuList.length }}个商品不可购买
                                        <e useNew :log="tracking.inValidExpand">
                                            <v class="gp"></v>
                                        </e>
                                    </v>
                                </v>

                                <!-- parse <template is="captainRecommendItem" :data="{activityItem:activityItem,tracking:tracking}"></template> -->
                                <block name="captainRecommendItem" v-if="false">
                                    <v
                                        @tap.native="goToCaptainRecommend($event, { avatar: activityItem.avatar, captainUserNo: activityItem.captainMoreList.ownerUserNo })"
                                        class="g7s"
                                        :data-avatar="activityItem.avatar"
                                        :data-captain-user-no="activityItem.captainMoreList.ownerUserNo"
                                        v-if="activityItem.captainMoreList"
                                    >
                                        <v class="left">
                                            <dm avatarWrapClass="ur" :showAnimation="false" :width="26"></dm>
                                            <v class="g5">{{ activityItem.captainMoreList.fmtFollowerCnt }}人在逛</v>
                                            <v class="f1">更多好货</v>
                                        </v>
                                        <e useNew :log="tracking.captainMoreActivity">
                                            <v class="item-wrap">
                                                <v class="tr" v-for="(item, index) in activityItem.captainMoreList.moreGoods" :key="index">
                                                    <v class="ccy">
                                                        <a lazyLoad mode="aspectFill" :src="item.image" vClass="iy"></a>
                                                        <v class="ep">{{ item.price }}</v>
                                                    </v>

                                                    <v class="g7t">{{ item.abstractTitle }}</v>
                                                </v>
                                            </v>
                                        </e>
                                    </v>
                                </block>
                            </v>
                        </block>
                        <v class="g76" v-if="bannerText"></v>
                        <t :deltaHeight="162"></t>
                    </s>
                </v>
                <v class="ha">
                    <v class="g75" v-if="bannerText">
                        <v class="vn">
                            <text>{{ bannerText }}</text>
                        </v>
                        <v @tap.native="go2Redit" class="rl" v-if="hasInvalidTips">去修改</v>
                    </v>
                    <v class="cy5">
                        <v class="left">
                            <v @tap.native="handleChooseAll" class="dx" v-if="isEdit">
                                <m :select="isAllSelect"></m>
                                <text>全选</text>
                            </v>
                            <v class="select-cnt" v-else>已选{{ selectAmount }}件</v>
                        </v>
                        <v class="right">
                            <v @tap.native="clickMoveHistoryBtn" class="g74" v-if="isEdit">移入收藏</v>
                            <v @tap.native="deleteSelectSku" class="aib" v-if="isEdit">删除</v>
                            <block v-else>
                                <v class="g70">
                                    <v class="avi">
                                        <text class="g71">合计:</text>
                                        <text class="g72">¥</text>
                                        {{ payPrice }}
                                    </v>
                                    <v class="an2" v-if="couponPrice">
                                        共优惠
                                        <text class="g73">¥{{ couponPrice }}</text>
                                    </v>
                                </v>
                                <v @tap.native="handleBuy" class="aib">跟团购买</v>
                            </block>
                        </v>
                    </v>
                    <t></t>
                </v>
            </block>
            <v class="acr" :style="'height: calc(100vh - ' + navBarHeight + 'px)'" v-else-if="loadError && !activityNum">
                <v class="tt">
                    <a src="wx/66c8" vClass="bl4"></a>
                    <v class="g77">加载失败，请重试</v>
                </v>
                <v @tap.native="retryLoadCart" class="bzc">重新加载</v>
            </v>
            <v class="g78" v-else-if="loadFinish && !activityNum && hotFeedsListData.length">
                <v class="g79">
                    <v class="tt">
                        <a src="wx/66c8" vClass="bl4"></a>
                        <v class="g77">购物车暂无商品，快去加购吧～</v>
                    </v>
                </v>
                <v class="e45">
                    <e useNew log="9483694">
                        <v class="e46"></v>
                    </e>
                    <v class="e47" id="activity-container">
                        <s @loadMore="bs" :hasMore="hotFeedsHasMore" :loading="hotFeedsLoading" noMoreText="没有更多了" :rootMargin="200">
                            <h0
                                enableFeedsHpV1G2
                                showHelpSellSelfGroup
                                @onClick="navToGroupByEvent($event, { listName: 'hotFeedsListData' })"
                                @onShare="bt($event, { listName: 'hotFeedsListData' })"
                                @updateFeedsItemEvent="ci($event, { listName: 'hotFeedsListData' })"
                                data-list-name="hotFeedsListData"
                                :externalClass="index === 0 ? 'e48' : ''"
                                :index="index"
                                :item="item"
                                :trackingInfo="hotTrackingInfo"
                                v-for="(item, index) in hotFeedsListData"
                                :key="index"
                            ></h0>
                        </s>
                    </v>
                </v>
            </v>
            <v class="acr" :style="'height: calc(100vh - ' + navBarHeight + 'px)'" v-else-if="loadFinish && !activityNum && !hotFeedsListData.length && !hotFeedsLoading">
                <v class="tt">
                    <a src="wx/66c8" vClass="bl4"></a>
                    <v class="g77">购物车暂无商品，快去加购吧～</v>
                </v>
                <v @tap.native="go2Home" class="bzc">去首页逛逛</v>
            </v>
            <eu canShowShortLink externalLink newVersion @close="bu" :shareParams="hotShareParams" :show="hotShowShare" :type="hotShareParams.shareScene"></eu>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../$/m1');
var s = require('../../$/m2');
var n = require('../../$/a5');
var o = require('../../c');
var r = require('../../$/j8');
var u = require('../../$/j9');
require('../../../n/bh/a');
var c = require('../../$/lj');
var l = require('../../$/k6');
var d = require('../../$/z');
var h = require('../../$/y');
var v = {
    url: '/api/ktt_order_core/customer/batch_activity/ordering/shopping_cart',
    $s: true,
    $c: true,
    $e: true
};
function p(t, e) {
    return '' + t + e;
}
function y(t, e, i) {
    if (void 0 === i) {
        i = 200;
    }
    var { desensitizedQuantity: a = 200, quantity: s = 0 } = t || {};
    return s || (a < i ? a : e);
}
var S = {
    deleteBtn: 5412824,
    selectAllBtn: 5412823,
    buyBtn: 5412820,
    countChangeBtn: 6833450,
    selectSku: 6833448,
    activityCard: 6833449,
    captainMoreActivity: 8622794,
    goToCaptainMoreLand: 8622796,
    inValidExpand: 8622793
};
var { navBarHeight: f } = (0, i.H)();
var k = 'ensureSelectedSkusLoaded wait in-flight request timeout';
var g = {
    url: '/api/ktt_gateway/shopcart/query/page',
    $s: true,
    $c: true,
    logFilter: i.jR,
    $e: true
};
class M extends i.B {
    formatList(t) {
        this.lastResult = t;
        return (null == t ? void 0 : t.shopCartItemList) || [];
    }
}
(0, n.p)({
    mixins: [d.m, h.a, i.gf],
    pageProperties: o.ai,
    behaviors: [i.j0, i.ge],
    data: {
        activityList: [],
        invalidActivityList: [],
        skuCountMap: {},
        skuSelectMap: {},
        activitySelectMap: {},
        skuInfoMap: {},
        loadFinish: false,
        loadError: false,
        totalCount: 0,
        selectAmount: 0,
        isEdit: false,
        isAllSelect: false,
        invalidSkuCount: 0,
        navBarHeight: f,
        goodsInfoMap: {},
        $gray: {
            quantityThreshold: 200
        },
        bannerText: '',
        couponPrice: '',
        payPrice: 0,
        canBuy: true,
        activityErrorMap: {},
        hasMore: true,
        isLoading: false,
        tracking: S
    },
    validSkuKVMap: {},
    activityInfoMap: {},
    activitySkuIdMapList: {},
    paySkus: [],
    activityList: [],
    invalidActivityList: [],
    totalActivityCnt: 0,
    validSkuCount: 0,
    invalidSkuCount: 0,
    emptyPageCount: 0,
    fetchSeq: 0,
    goodsInfoMap: {},
    skuInfoMap: {},
    skuCountMap: {},
    shopCartModel: void 0,
    captainMoreUsedMap: {},
    cachedCaptItemList: [],
    pendingSkuSelect: {},
    onLoad() {
        this.initGetHotSellFeedsData();
        this.queryShopCartInfo(true);
        (0, i.K)({
            type: 'shopping',
            tags: {
                shopping: this.$query.refer_page_name
            }
        });
        (0, i.g2)();
    },
    onUnload() {
        i.J.cancel('payResult');
        i.J.triggerOnce(153);
    },
    onPullDownRefresh: (0, i._)(function () {
        var that = this;
        if (!that.isLoading) {
            return (0, i.f)(that.queryShopCartInfo(), function () {
                that.getActivityOrderDicount();
                setTimeout(uni.stopPullDownRefresh);
            });
        }
        setTimeout(uni.stopPullDownRefresh);
    }),
    goToCaptainRecommend(t) {
        var { captainUserNo: e, avatar: a } = (0, i.g)(t);
        this.i({
            _x_rec_universal_src: '99'
        });
        (0, i.O)({
            url: i.L.captainRecommendFeeds,
            params: {
                owner_user_no: e,
                avatar: a
            }
        });
        this.$click({
            page_el_sn: S.goToCaptainMoreLand
        });
    },
    expandInvalidSkuList(e) {
        var { idx: a, from: s } = (0, i.g)(e);
        var n = ('invalid' === s ? this.invalidActivityList : this.activityList)[a];
        if (n) {
            n.invalidSkuListExpand = true;
            this.setData(t({}, ('invalid' === s ? 'invalidActivityList' : 'activityList') + '[' + a + '].invalidSkuListExpand', true));
            this.$click({
                page_el_sn: S.inValidExpand
            });
        }
    },
    fmtCaptItemList(t) {
        try {
            return t.map((t) => {
                var { moreGoods: a = [], visitUsrCnt: s = 0 } = t;
                t.moreGoods = a.map((t) => {
                    var { abstractTitle: a = '' } = t || {};
                    return e(
                        e({}, t),
                        {},
                        {
                            abstractTitle: a.length > 6 ? (0, i.eK)(a, 6) : a
                        }
                    );
                });
                t.fmtFollowerCnt = (0, i.fJ)(s >= 100000 ? 100000 : s);
                return t;
            });
        } catch (t) {
            console.log('CatchClause', t);
            console.log('CatchClause', t);
            this.$errorV2({
                error: t,
                name: 'fmtCaptItemList error'
            });
        }
        return t;
    },
    getShopCartModel() {
        this.shopCartModel ||
            (this.shopCartModel = new M({
                requestConfig: e({}, g),
                pageSize: 8,
                useListId: true,
                key: 'activityNo',
                name: 'ShopCartPageModel'
            }));
        return this.shopCartModel;
    },
    queryShopCartInfo: (0, i._)(function (t) {
        if (void 0 === t) {
            t = false;
        }
        var that = this;
        var n = that.getShopCartModel();
        var o = ++that.fetchSeq;
        var r = t ? 0 : that.activityList.length + that.invalidActivityList.length;
        n.reset();
        that.setData({
            isLoading: true
        });
        that.$showLoading({
            title: '加载中',
            mask: true
        });
        return (0, i.G)(
            (0, a._)(
                function () {
                    return (0, i.o)(
                        function () {
                            return (0, i.f)(that.fetchShopCartPage(), function (a) {
                                return (0, i.D)(function () {
                                    if (a) {
                                        that.showWarnModal(a.totalActivityCnt, a.maxGroupNum);
                                        return (0, i.d)(
                                            function () {
                                                if (!t) {
                                                    var s = false;
                                                    var o = a;
                                                    var u = 0;
                                                    return (0, i.n)(
                                                        (0, i.eT)(
                                                            function () {
                                                                return !s && !!n.hasMore && that.activityList.length + that.invalidActivityList.length < r && u < 2;
                                                            },
                                                            void 0,
                                                            function () {
                                                                return (0, i.f)(that.fetchShopCartPage(), function (t) {
                                                                    t ? ((o = t), u++) : (s = true);
                                                                });
                                                            }
                                                        ),
                                                        function () {
                                                            that.renderShopCartWholesale(o);
                                                        }
                                                    );
                                                }
                                                that.renderShopCartWholesale(a);
                                            },
                                            function () {
                                                that.getActivityOrderDicount();
                                                that.getCurrentSelectAmount();
                                                that.checkSelectAllStatus();
                                            }
                                        );
                                    }
                                });
                            });
                        },
                        function (t) {
                            that.$errorV2({
                                error: t,
                                name: 'get shop cart info fail'
                            });
                            that.handleShopCartQueryError(t, o);
                            if (o === that.fetchSeq) {
                                that.setData({
                                    loadFinish: true,
                                    loadError: true
                                });
                            }
                        }
                    );
                },
                function (t, i) {
                    if (o === that.fetchSeq) {
                        that.setData({
                            isLoading: false,
                            hasMore: n.hasMore
                        });
                        that.$hideLoading();
                    }
                    return (0, s._)(t, i);
                }
            )
        );
    }),
    fetchShopCartPage: (0, i._)(function () {
        var that = this;
        var s = that.getShopCartModel();
        var { $gray: n } = that;
        return (0, i.f)(s.getNextPage(), function (o) {
            var { abort: r, list: u = [], isFirstPage: d } = o;
            if (!r) {
                var { captItemList: h = [], totalActivityCnt: v, validSkuCount: S, invalidSkuCount: f, maxGroupNum: k } = s.lastResult || {};
                if (h && h.length) {
                    that.cachedCaptItemList = h;
                }
                var g = (h && h.length ? h : that.cachedCaptItemList) || [];
                if (d) {
                    that.captainMoreUsedMap = {};
                    that.totalActivityCnt = v || 0;
                    that.validSkuCount = S || 0;
                    that.invalidSkuCount = f || 0;
                    that.emptyPageCount = 0;
                }
                s.hasMore && !u.length ? (that.emptyPageCount++, that.emptyPageCount >= 5 && s.updateHasMore(false)) : (that.emptyPageCount = 0);
                var M = (function (a) {
                    var { shopCartItemList: s = [], skuSelectMap: n = {}, quantityThreshold: o = 200, captItemList: r = [], prevState: u, captainMoreUsedMap: d = {} } = a;
                    var h = (0, i.am)();
                    var {
                        activityList: v = [],
                        invalidActivityList: S = [],
                        activityInfoMap: f = {},
                        skuCountMap: k = {},
                        skuInfoMap: g = {},
                        activitySkuIdMapList: M = {},
                        goodsInfoMap: I = {},
                        validSkuKVMap: m = {}
                    } = u || {};
                    var C = (s || []).reduce(
                        (a, s) => {
                            var {
                                invalidActivityList: r,
                                activityInfoMap: u,
                                skuCountMap: d,
                                activityList: v,
                                skuInfoMap: S,
                                activitySkuIdMapList: f,
                                goodsInfoMap: k,
                                validSkuKVMap: g,
                                skuSelect: M,
                                activitySelect: I,
                                newActivityItems: m,
                                newInvalidActivityItems: C,
                                hasMiddleInsert: L
                            } = a;
                            var { activityNo: A, status: _, ownerUserNo: w, endTime: T, promoInfo: $, quantityDiscountInfo: D, displayType: x, skuDetail: q } = s;
                            var b = s.skuList;
                            var { goodsMap: E, skuMap: P } = (0, l.f)({
                                goodsList: q || [],
                                serverTime: h
                            });
                            var O = (function (t) {
                                return ![i.M.STOPPED, i.M.DELETE].includes(t);
                            })(_);
                            if (!b.length || (0, i.jQ)(x)) {
                                return a;
                            }
                            var {
                                skuIdList: N,
                                isSelectAllSku: K,
                                noGoodsInfoIdList: G
                            } = b.reduce(
                                (a, r) => {
                                    var { skuId: u, amount: l, goodsId: v, priceSnapshot: f } = r;
                                    if (!E[v] || !P[u]) {
                                        a.noGoodsInfoIdList.push(v);
                                        return a;
                                    }
                                    a.skuIdList.push(u);
                                    var I = p(u, A);
                                    var m = p(v, A);
                                    var C =
                                        (0, c.g)({
                                            count: l,
                                            goodsInfo: E[v],
                                            selectedList: [],
                                            skuInfo: e(
                                                e({}, P[u]),
                                                {},
                                                {
                                                    quantity: y(P[u], l, o)
                                                }
                                            ),
                                            selectSkuMap: t({}, u, {
                                                count: l
                                            })
                                        }) || l;
                                    if (O) {
                                        g[I] = u;
                                        d[I] = {
                                            count: C
                                        };
                                    }
                                    var L = n[I];
                                    r.uniKey = I;
                                    r.fakeGoodsId = m;
                                    var { spikeEndTime: _ } = E[v];
                                    var { price: w } = P[u];
                                    var T = f > w ? +i.N.price(f - w, 100) : '';
                                    var $ = _ > h;
                                    var D = $ && _ - h > 36000000 ? i.N.formatTime(_, 'M月d日 hh:mm') : '';
                                    var x = !(P[u].desensitizedQuantity > 0);
                                    var q = 5 === E[v].goodsStatus;
                                    if (x || q || !O) {
                                        s.hasInvalidGoods = true;
                                    }
                                    S[I] = e(
                                        e(e({}, P[u]), r),
                                        {},
                                        {
                                            isOnSpike: $,
                                            isMoreThanTenHours: D,
                                            isSoldOut: x,
                                            isOffShelves: q,
                                            fakeGoodsId: m,
                                            discountPrice: T
                                        }
                                    );
                                    L || S[I].isSoldOut || (a.isSelectAllSku = false);
                                    if (!S[I].isSoldOut && O) {
                                        M[I] = L;
                                    }
                                    k[m]
                                        ? (k[m].count += C)
                                        : (k[m] = e(
                                              e({}, E[v]),
                                              {},
                                              {
                                                  isOver: !O,
                                                  count: C || 0
                                              }
                                          ));
                                    return a;
                                },
                                {
                                    skuIdList: [],
                                    isSelectAllSku: true,
                                    noGoodsInfoIdList: []
                                }
                            );
                            s.skuList = b.filter((t) => !G.includes(null == t ? void 0 : t.goodsId));
                            if (!s.skuList.length) {
                                return a;
                            }
                            var B = s.skuList.every((t) => {
                                var { isSoldOut: e, fakeGoodsId: i } = S[t.uniKey];
                                var { noStartGoodsSpike: a } = k[i];
                                return e || a;
                            });
                            s.invalidSkuList = s.skuList.filter((t) => S[t.uniKey].isSoldOut || S[t.uniKey].isOffShelves);
                            s.validSkuList = s.skuList.filter((t) => !S[t.uniKey].isSoldOut && !S[t.uniKey].isOffShelves);
                            I[A] = !B && K;
                            var V = (0, i.k)(D || {}, 'ruleList') || [];
                            var R = (0, i.k)($ || {}, 'discountInfoMap.' + i.fR.FULL_REDUCTION) || [];
                            var W = V.concat(R);
                            Number(T) - h < 259200000 ? (s.showActivityCountdown = true) : (delete s.startTime, delete s.endTime);
                            if (W.length) {
                                s.discountInfoList = W;
                                var { isWrap: j, wrapIndex: U } = (function (t) {
                                    var { isWrap: e, wrapIndex: a } = t.reduce(
                                        (t, e, a) => {
                                            var { discountDesc: s } = e;
                                            var n = (0, i.ei)(s || '', 22) + 22;
                                            t.totalWith = t.totalWith + n;
                                            if (!t.isWrap && t.totalWith > 520) {
                                                t.isWrap = true;
                                                t.wrapIndex = a;
                                            }
                                            return t;
                                        },
                                        {
                                            totalWith: 0,
                                            isWrap: false,
                                            wrapIndex: 0
                                        }
                                    );
                                    return {
                                        isWrap: e,
                                        wrapIndex: a
                                    };
                                })(W);
                                s.discountWithWrap = j;
                                s.showDiscountInfo = !j;
                                s.wrapIndex = U;
                                s.firstLineDiscount = W.slice(0, U);
                                s.secondLineDiscount = W.slice(U);
                            }
                            f[A] = N;
                            delete s.skuDetail;
                            s.title = (0, i.eK)(s.title || '', 20);
                            u[A] = e(
                                e({}, s),
                                {},
                                {
                                    goodsMap: E
                                }
                            );
                            var F = O ? v : r;
                            var H = F.map((t) => t.ownerUserNo).lastIndexOf(w);
                            H < 0 ? F.push(s) : (F.splice(H + 1, 0, s), H + 1 !== F.length - 1 && (L[O ? 'activity' : 'invalid'] = true));
                            O ? m.push(s) : C.push(s);
                            return {
                                invalidActivityList: r,
                                activityInfoMap: u,
                                skuCountMap: d,
                                activityList: v,
                                skuInfoMap: S,
                                activitySkuIdMapList: f,
                                goodsInfoMap: k,
                                validSkuKVMap: g,
                                skuSelect: M,
                                activitySelect: I,
                                newActivityItems: m,
                                newInvalidActivityItems: C,
                                hasMiddleInsert: L
                            };
                        },
                        {
                            invalidActivityList: S,
                            activityInfoMap: f,
                            skuCountMap: k,
                            activityList: v,
                            skuInfoMap: g,
                            activitySkuIdMapList: M,
                            goodsInfoMap: I,
                            validSkuKVMap: m,
                            skuSelect: {},
                            activitySelect: {},
                            newActivityItems: [],
                            newInvalidActivityItems: [],
                            hasMiddleInsert: {
                                activity: false,
                                invalid: false
                            }
                        }
                    );
                    try {
                        var L = C.newActivityItems.concat(C.newInvalidActivityItems);
                        for (var A of r) {
                            var { ownerUserNo: _ } = A;
                            if (!d[_]) {
                                for (var w of L) {
                                    if (w.hasInvalidGoods && _ === w.ownerUserNo) {
                                        w.captainMoreList = A;
                                        d[_] = true;
                                        break;
                                    }
                                }
                            }
                        }
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                        (0, i.aJ)({
                            msg: 'formatFlatActivityList insert captainMoreList error',
                            e: t
                        });
                    }
                    return C;
                })({
                    shopCartItemList: u,
                    skuSelectMap: that.skuSelectMap,
                    quantityThreshold: n.quantityThreshold,
                    captItemList: that.fmtCaptItemList(g),
                    prevState: d
                        ? void 0
                        : {
                              activityList: that.activityList,
                              invalidActivityList: that.invalidActivityList,
                              activityInfoMap: that.activityInfoMap,
                              skuCountMap: that.skuCountMap,
                              skuInfoMap: that.skuInfoMap,
                              activitySkuIdMapList: that.activitySkuIdMapList,
                              goodsInfoMap: that.goodsInfoMap,
                              validSkuKVMap: that.validSkuKVMap
                          },
                    captainMoreUsedMap: that.captainMoreUsedMap
                });
                that.activityInfoMap = M.activityInfoMap;
                that.activitySkuIdMapList = M.activitySkuIdMapList;
                that.validSkuKVMap = M.validSkuKVMap;
                that.activityList = M.activityList;
                that.goodsInfoMap = M.goodsInfoMap;
                that.skuInfoMap = M.skuInfoMap;
                that.invalidActivityList = M.invalidActivityList;
                that.skuCountMap = M.skuCountMap;
                that.pendingSkuSelect = d ? M.skuSelect : e(e({}, that.pendingSkuSelect), M.skuSelect);
                return {
                    isFirstPage: !!d,
                    result: M,
                    hasMore: s.hasMore,
                    totalActivityCnt: v,
                    maxGroupNum: k
                };
            }
        });
    }),
    calcActivitySelectMap(t, e) {
        var { isEdit: i } = this;
        var a = {};
        e.forEach((e) => {
            var s = (this.activitySkuIdMapList[e] || []).filter((t) => {
                var a = p(t, e);
                var { isSoldOut: s, isOffShelves: n, fakeGoodsId: o } = this.skuInfoMap[a] || {};
                var { noStartGoodsSpike: r } = this.goodsInfoMap[o] || {};
                return i || !(s || n || r);
            });
            a[e] = s.length > 0 && s.every((i) => !!t[p(i, e)]);
        });
        return a;
    },
    renderShopCartWholesale(t) {
        var { hasMore: e } = t;
        var { skuSelectMap: a } = this;
        var s = {};
        Object.keys(this.pendingSkuSelect).forEach((t) => {
            if (a[t]) {
                s[t] = true;
            }
        });
        Object.keys(a).forEach((t) => {
            if (a[t] && !this.skuInfoMap[t]) {
                s[t] = true;
            }
        });
        var n = this.calcActivitySelectMap(
            s,
            this.activityList.map((t) => t.activityNo)
        );
        this.setData({
            loadFinish: true,
            loadError: false,
            serverTime: (0, i.am)(),
            totalCount: this.validSkuCount,
            invalidSkuCount: this.invalidSkuCount,
            skuSelectMap: s,
            activitySelectMap: n,
            activityNum: this.activityList.length + this.invalidActivityList.length,
            activityList: this.activityList,
            invalidActivityList: this.invalidActivityList,
            skuCountMap: this.skuCountMap,
            goodsInfoMap: this.goodsInfoMap,
            skuInfoMap: this.skuInfoMap,
            hasMore: e
        });
    },
    renderShopCartIncremental(t) {
        var { result: e, hasMore: i } = t;
        var a = {
            invalidSkuCount: this.invalidSkuCount,
            activityNum: e.activityList.length + e.invalidActivityList.length,
            hasMore: i
        };
        var s = (t, i, s) => {
            if (s) {
                a[t] = e[t];
            } else {
                var n = e[t].length - i.length;
                i.forEach((e, i) => {
                    a[t + '[' + (n + i) + ']'] = e;
                });
            }
        };
        s('activityList', e.newActivityItems, e.hasMiddleInsert.activity);
        s('invalidActivityList', e.newInvalidActivityItems, e.hasMiddleInsert.invalid);
        var n = (t, e) => {
            var { skuList: i = [] } = t;
            i.forEach((t) => {
                var { uniKey: i, fakeGoodsId: s } = t;
                a['goodsInfoMap.' + s] = this.goodsInfoMap[s];
                a['skuInfoMap.' + i] = this.skuInfoMap[i];
                if (e) {
                    a['skuCountMap.' + i] = this.skuCountMap[i];
                }
            });
        };
        e.newActivityItems.forEach((t) => {
            n(t, true);
        });
        e.newInvalidActivityItems.forEach((t) => {
            n(t, false);
        });
        var { skuSelectMap: o } = this;
        var r = {};
        Object.keys(e.skuSelect).forEach((t) => {
            r[t] = !!o[t];
            a['skuSelectMap.' + t] = r[t];
        });
        var u = this.calcActivitySelectMap(
            r,
            e.newActivityItems.map((t) => t.activityNo)
        );
        Object.keys(u).forEach((t) => {
            a['activitySelectMap.' + t] = u[t];
        });
        this.setData(a);
    },
    loadMoreShopCart: (0, i._)(function () {
        var that = this;
        var e = that.getShopCartModel();
        if (e.hasMore && !that.isLoading) {
            var n = ++that.fetchSeq;
            that.setData({
                isLoading: true
            });
            return (0, i.G)(
                (0, a._)(
                    function () {
                        return (0, i.o)(
                            function () {
                                return (0, i.f)(that.fetchShopCartPage(), function (e) {
                                    if (e) {
                                        e.isFirstPage
                                            ? (that.renderShopCartWholesale(e), that.getActivityOrderDicount(), that.getCurrentSelectAmount(), that.checkSelectAllStatus())
                                            : (that.renderShopCartIncremental(e), that.getActivityOrderDicount(), that.getCurrentSelectAmount(), that.checkSelectAllStatus());
                                    }
                                });
                            },
                            function (e) {
                                that.$errorV2({
                                    error: e,
                                    name: 'load shop cart page fail'
                                });
                                that.handleShopCartQueryError(e, n);
                            }
                        );
                    },
                    function (i, a) {
                        if (n === that.fetchSeq) {
                            that.setData({
                                isLoading: false,
                                hasMore: e.hasMore
                            });
                        }
                        return (0, s._)(i, a);
                    }
                )
            );
        }
    }),
    handleChooseSku(e) {
        var { uniKey: a, goodsId: s, index: n } = (0, i.g)(e);
        var { skuSelectMap: o } = this;
        var { skuInfoMap: r } = this;
        var { activityNo: u } = r[a] || {};
        if (u) {
            var c = !o[a];
            this.$click({
                page_el_sn: S.selectSku,
                extParams: {
                    goods_id: s,
                    idx: n
                }
            });
            if (this.checkSkuIsAvaliable(a, true)) {
                (c && !this.checkMultActSelectLimit(u, a)) ||
                    (this.setData(t({}, 'skuSelectMap.' + a, c)),
                    this.checkActivitySelectStatus(u),
                    this.checkSelectAllStatus(),
                    this.getActivityOrderDicount(),
                    this.getCurrentSelectAmount());
            }
        }
    },
    checkActivitySelectStatus(e) {
        var { skuSelectMap: i } = this;
        var a = this.activitySkuIdMapList[e];
        var s = this.getValidSkuIdList(a, e).every((t) => {
            var a = p(t, e);
            return i[a];
        });
        this.setData(t({}, 'activitySelectMap.' + e, s));
    },
    checkSkuIsAvaliable(t, e) {
        if (void 0 === e) {
            e = false;
        }
        var { isEdit: i, goodsInfoMap: a } = this;
        var { skuInfoMap: s } = this;
        var { isSoldOut: n, fakeGoodsId: o, isOffShelves: r } = s[t] || {};
        var { noStartGoodsSpike: u } = a[o] || {};
        return !(
            !i &&
            (n ||
                r ||
                (u &&
                    (e &&
                        this.$showToast({
                            title: '秒杀暂未开始'
                        }),
                    1)))
        );
    },
    getValidSkuIdList(t, e) {
        return (t || []).filter((t) => {
            var i = p(t, e);
            return this.checkSkuIsAvaliable(i);
        });
    },
    checkSelectAllStatus() {
        var { skuSelectMap: t, isEdit: e } = this;
        if (e) {
            this.setData({
                isAllSelect: !Object.keys(this.validSkuKVMap).some((e) => !t[e])
            });
        }
    },
    checkMultActSelectLimit(t, e) {
        if (void 0 === e) {
            e = '';
        }
        var i = this.getSelectSkus();
        var a = this.getSelectActivity();
        var s = a.includes(t) ? a.length : a.length + 1;
        var n = e ? i.length + 1 : i.length;
        var { isEdit: o } = this;
        if (o) {
            return true;
        }
        if (s > 5) {
            this.$showToast({
                title: '最多可选5个团合并支付',
                icon: 'none'
            });
            return false;
        }
        if (s > 1) {
            if (n > 30) {
                this.$showToast({
                    title: '最多可选择30个商品合并支付',
                    icon: 'none'
                });
                return false;
            }
        } else if (n > c.L) {
            this.$showToast({
                title: '最多可选' + c.L + '个商品',
                icon: 'none'
            });
            return false;
        }
        return true;
    },
    getSelectSkus() {
        var { skuSelectMap: t } = this;
        return Object.keys(t).filter((e) => t[e]);
    },
    getSelectActivity() {
        var { skuInfoMap: t } = this;
        var e = this.getSelectSkus()
            .map((e) => {
                var { activityNo: i } = t[e] || {};
                return i;
            })
            .filter((t) => !!t);
        return [...new Set(e)];
    },
    clickChooseActivity(t) {
        var { activityNo: e } = (0, i.g)(t);
        this.handleChooseActivity(e);
    },
    handleChooseActivity(t) {
        var { activitySelectMap: e, isEdit: i } = this;
        var a = !e[t];
        var s = this.activitySkuIdMapList[t];
        var n = this.getValidSkuIdList(s, t);
        if ((i || n.length) && (!a || this.checkMultActSelectLimit(t))) {
            var o = this.getSelectActivity();
            var r = (o.includes(t) ? o.length : +a + o.length) > 1 ? 30 : c.L;
            var u = this.getSelectSkus();
            var l = u.length;
            var d = n.reduce((e, s) => {
                var n = p(s, t);
                if (!i && a) {
                    if (l >= r) {
                        this.$showToast({
                            title: '最多可选择' + r + '个商品合并支付',
                            icon: 'none'
                        });
                        return e;
                    }
                    if (!u.includes(n) && l < r) {
                        e['skuSelectMap.' + n] = a;
                        l++;
                    }
                } else {
                    e['skuSelectMap.' + n] = a;
                }
                return e;
            }, {});
            this.setData(d);
            this.checkActivitySelectStatus(t);
            this.checkSelectAllStatus();
            this.getActivityOrderDicount();
            this.getCurrentSelectAmount();
        }
    },
    getCurrentSelectAmount() {
        var { skuSelectMap: t } = this;
        var { skuCountMap: e } = this;
        var i = Object.keys(t).reduce((i, a) => {
            var s;
            if (t[a]) {
                i += (null === (s = e[a]) || void 0 === s ? void 0 : s.count) || 0;
            }
            return i;
        }, 0);
        this.setData({
            selectAmount: i
        });
    },
    handleChooseAll() {
        var { isAllSelect: t } = this;
        var e = this.activityList;
        this.$click({
            page_el_sn: S.selectAllBtn
        });
        var i = !t;
        var a = {
            isAllSelect: i,
            skuSelectMap: {},
            activitySelectMap: {}
        };
        if (i) {
            var { skuSelectMap: s, activitySelectMap: n } = e.reduce(
                (t, e) => {
                    var { activityNo: i, skuList: a } = e;
                    var { skuSelectMap: s, activitySelectMap: n } = t;
                    n[i] = true;
                    a.forEach((t) => {
                        var { uniKey: e } = t;
                        s[e] = true;
                    });
                    return {
                        skuSelectMap: s,
                        activitySelectMap: n
                    };
                },
                {
                    skuSelectMap: {},
                    activitySelectMap: {}
                }
            );
            a.skuSelectMap = s;
            a.activitySelectMap = n;
        }
        this.setData(a);
    },
    ensureSelectedSkusLoaded: (0, i._)(function () {
        var that = this;
        var e = that.getShopCartModel();
        var n = () => that.getSelectSkus().some((e) => !that.skuInfoMap[e]);
        if (n()) {
            var o = ++that.fetchSeq;
            that.setData({
                isLoading: true
            });
            that.$showLoading({
                title: '加载中',
                mask: true
            });
            var r = 0;
            return (0, a._)(
                function () {
                    return (0, i.eT)(
                        function () {
                            return !!e.hasMore && !!n();
                        },
                        void 0,
                        function () {
                            return (0, i.f)(that.fetchShopCartPage(), function (e) {
                                return (0, i.d)(
                                    function () {
                                        if (!e) {
                                            if (++r > 100) {
                                                throw new Error(k);
                                            }
                                            return (0, i.a8)((0, i.cP)(50));
                                        }
                                    },
                                    function (i) {
                                        r = 0;
                                        e.isFirstPage
                                            ? (that.renderShopCartWholesale(e), that.getActivityOrderDicount(), that.getCurrentSelectAmount())
                                            : that.renderShopCartIncremental(e);
                                        that.checkSelectAllStatus();
                                    }
                                );
                            });
                        }
                    );
                },
                function (i, a) {
                    if (o === that.fetchSeq) {
                        that.setData({
                            isLoading: false,
                            hasMore: e.hasMore
                        });
                        that.$hideLoading();
                    }
                    return (0, s._)(i, a);
                }
            );
        }
    }),
    handleBuy: (0, i._)(function () {
        var t = false;
        var that = this;
        return (0, i.n)(
            (0, i.o)(
                function () {
                    return (0, i.a8)(that.ensureSelectedSkusLoaded());
                },
                function (s) {
                    var n = s instanceof Error && s.message === k;
                    that.$errorV2(
                        e(
                            {
                                error: s,
                                name: 'ensure selected skus loaded fail'
                            },
                            n
                                ? {
                                      module: i.aD.NETWORK
                                  }
                                : {}
                        )
                    );
                    that.$showToast({
                        title: '网络异常，请稍后重试',
                        icon: 'none'
                    });
                    t = true;
                }
            ),
            function (e) {
                if (t) {
                    return e;
                }
                var s = that.querySkus();
                var n = that.getSelectActivity();
                var { canBuy: o, bannerText: r } = that;
                var u = (s || []).map((t) => t.goodsId);
                that.$click({
                    page_el_sn: S.buyBtn,
                    extParams: {
                        goods_list: u,
                        goods_id_list: u
                    }
                });
                if (s.length) {
                    if (o) {
                        var c = (0, i.bO)();
                        that.$infoByBatch({
                            msg: 'global shop cart handleBuy start',
                            data: {
                                eventId: c
                            }
                        });
                        that.refreshNextShow();
                        that.i({
                            _x_rec_universal_src: '23'
                        });
                        if (1 === n.length) {
                            that.paySkus = s;
                            (0, i.O)({
                                url: i.L.orderCheckout,
                                params: {
                                    collection_activity_no: n[0]
                                },
                                success: () => {
                                    that.triggerCheckoutSkus(s);
                                }
                            });
                            (0, i.K)({
                                type: 'multi_activity_pay',
                                tags: {
                                    multiActivityPay: '1'
                                }
                            });
                        } else {
                            var { activitySkus: l, skuList: d } = that.getMultiActivitySkus();
                            i.J.cancel('acceptSkus');
                            i.J.trigger('acceptSkus', l);
                            that.initPayResultListener();
                            that.paySkus = d;
                            (0, i.O)({
                                url: i.L.multiOrderCheckout
                            });
                            (0, i.K)({
                                type: 'multi_activity_pay',
                                tags: {
                                    multiActivityPay: '' + l.length
                                }
                            });
                        }
                        that.$infoByBatch({
                            msg: 'global shop cart handleBuy success',
                            data: {
                                skus: s,
                                eventId: c
                            }
                        });
                    } else {
                        that.$showToast({
                            title: r
                        });
                    }
                } else {
                    that.$showToast({
                        title: '请先勾选要购买的商品'
                    });
                }
            }
        );
    }),
    getMultiActivitySkus() {
        var { skuCountMap: t } = this;
        var e = this.getSelectActivity();
        var i = this.getSelectSkus();
        return e.reduce(
            (e, a) => {
                var { skuList: s = [] } = this.activityInfoMap[a];
                var n = s
                    .filter((t) => i.includes(t.uniKey))
                    .map((e) => {
                        var i;
                        var { goodsId: a, skuId: s, uniKey: n } = e;
                        return {
                            skuId: s,
                            goodsId: a,
                            goodsNum: null === (i = t[n]) || void 0 === i ? void 0 : i.count
                        };
                    });
                e.activitySkus.push({
                    activityNo: a,
                    skus: n
                });
                e.skuList = e.skuList.concat(n);
                return e;
            },
            {
                activitySkus: [],
                skuList: []
            }
        );
    },
    initPayResultListener() {
        i.J.cancel('payResult');
        i.J.listen('payResult', () => {
            this.initState();
            var t = (this.paySkus || []).map((t) => t.skuId);
            this.deleteSku(t);
        });
    },
    triggerCheckoutSkus(t) {
        this.initPayResultListener();
        i.J.trigger('acceptSkus', t);
    },
    querySkus() {
        var { skuSelectMap: t } = this;
        var { skuInfoMap: e, skuCountMap: i } = this;
        return this.getSelectSkus().reduce((a, s) => {
            if (t[s]) {
                var n = e[s];
                if (!n) {
                    return a;
                }
                var { goodsId: o, skuId: r } = n;
                var { count: u = 0 } = i[s] || {};
                if (u) {
                    a.push({
                        goodsId: o,
                        skuId: r,
                        goodsNum: u
                    });
                }
            }
            return a;
        }, []);
    },
    refreshNextShow() {
        this.$addNextShowCallback(() => {
            this.queryShopCartInfo();
        });
    },
    initState() {
        this.setData({
            skuSelectMap: {},
            isAllSelect: false,
            activitySelectMap: {},
            selectAmount: 0,
            payPrice: 0,
            bannerText: ''
        });
    },
    handleCountIncrease(t) {
        var { skuId: e, goodsId: a, uniKey: s } = (0, i.g)(t);
        this.handleCountChange({
            goodsId: a,
            skuId: e,
            deltaCount: 1,
            uniKey: s,
            curCount: 0
        });
    },
    handleCountDecrease(t) {
        var { skuId: e, goodsId: a, uniKey: s } = (0, i.g)(t);
        this.handleCountChange({
            goodsId: a,
            skuId: e,
            deltaCount: -1,
            uniKey: s,
            curCount: 0
        });
    },
    handleCountInput(t) {
        var { value: e, skuId: a, goodsId: s, uniKey: n } = (0, i.g)(t);
        this.handleCountChange({
            goodsId: s,
            skuId: a,
            deltaCount: 0,
            uniKey: n,
            curCount: e
        });
    },
    handleCountChange: (0, i.bM)(
        (0, i._)(function (t) {
            var a;
            var { goodsId: s, skuId: n, uniKey: o, deltaCount: r, curCount: u } = t;
            var that = this;
            var { goodsInfoMap: d, skuSelectMap: h, $gray: v } = that;
            var { skuInfoMap: y, skuCountMap: f } = that;
            var { activityNo: k, fakeGoodsId: g } = y[o] || {};
            that.$click({
                page_el_sn: S.countChangeBtn
            });
            if (k && g) {
                var M = that.activitySkuIdMapList[k] || [];
                var { selectedList: I, selectSkuMap: m } = M.reduce(
                    (t, e) => {
                        var { selectedList: i, selectSkuMap: a } = t;
                        var s = p(e, k);
                        if (h[s] || e === n) {
                            i.push(e);
                            a[e] = f[s];
                        }
                        return {
                            selectedList: i,
                            selectSkuMap: a
                        };
                    },
                    {
                        selectedList: [],
                        selectSkuMap: {}
                    }
                );
                var C = e({}, y[o]);
                var { desensitizedQuantity: L } = C;
                var A = u || ((null === (a = m[n]) || void 0 === a ? void 0 : a.count) || 0) + r;
                return (0, i.f)(
                    that.getAvaliableQuantity({
                        desensitizedQuantity: L,
                        quantityThreshold: v.quantityThreshold,
                        currentCount: A,
                        collectionActivityNo: k,
                        goodsId: s,
                        selectedSkuId: n
                    }),
                    function (t) {
                        C.quantity = t;
                        var e = (0, c.c)({
                            deltaCount: r,
                            selectedSkuId: n,
                            curCount: u,
                            selectedList: I,
                            selectSkuMap: m,
                            skuInfo: C,
                            goodsInfo: d[g],
                            originDeltaCount: r
                        });
                        return (0, i.D)(function () {
                            if (!(e > 0)) {
                                return (0, i.f)(that.updateSkuAmount(k, s, n, 0).catch(i.e), function () {
                                    that.queryShopCartInfo();
                                });
                            }
                            that.interUpdateSkuAmount({
                                goodsId: s,
                                skuId: n,
                                amount: e,
                                uniKey: o
                            });
                        });
                    }
                );
            }
            that.$errorV2({
                error: JSON.stringify({
                    goodsId: s,
                    skuId: n,
                    uniKey: o,
                    deltaCount: r,
                    curCount: u,
                    skuInfo: y[o]
                }),
                name: 'invalid shopping cart count change'
            });
        })
    ),
    interUpdateSkuAmount(e) {
        var a;
        var { goodsId: s, skuId: n, amount: o, uniKey: r } = e;
        var { skuSelectMap: u, totalCount: c } = this;
        var { skuInfoMap: l, skuCountMap: d } = this;
        var h = l[r];
        var v = d[r];
        if (h && v) {
            var { activityNo: p, fakeGoodsId: y } = h;
            var S = u[r];
            var f = (null == v ? void 0 : v.count) || 0;
            var k = null !== (a = h.amount) && void 0 !== a ? a : f;
            h.amount = o;
            d[r].count = o;
            this.setData(
                t(
                    t(t(t({}, 'skuCountMap.' + r + '.count', o), 'skuInfoMap.' + r + '.amount', o), 'totalCount', c + (o - k)),
                    'goodsInfoMap.' + y + '.count',
                    this.getGoodsTotalCount(p, d, y)
                )
            );
            if (S) {
                this.getActivityOrderDicount();
                this.getCurrentSelectAmount();
            }
            this.updateSkuAmount(p, s, n, o).catch(i.e);
        }
    },
    getGoodsTotalCount(t, e, i) {
        var { goodsInfoMap: a } = this;
        return (a[i].skuIdList || []).reduce((i, a) => {
            var s = p(a, t);
            var { count: n = 0 } = e[s] || {};
            return i + n;
        }, 0);
    },
    deleteSku(t) {
        if (t && t.length) {
            this.$baseRequest(
                e(
                    e({}, u.d),
                    {},
                    {
                        data: {
                            skuIdList: t
                        }
                    }
                )
            )
                .then(() => {
                    this.queryShopCartInfo();
                })
                .catch(i.e);
        }
    },
    handleActivityStop() {
        this.isLoading || this.queryShopCartInfo();
    },
    clearInvalidActivity() {
        var that = this;
        var a = this.getShopCartModel().listId;
        a
            ? (0, i.b)(
                  e(
                      e({}, r.d),
                      {},
                      {
                          data: {
                              listId: a
                          }
                      }
                  )
              )
                  .then(
                      (0, i._)(function () {
                          that.setData({
                              invalidActivityList: [],
                              invalidSkuCount: 0
                          });
                          that.invalidActivityList = [];
                          return (0, i.f)(that.queryShopCartInfo(), function () {
                              that.$showToast({
                                  title: '失效商品已清空'
                              });
                          });
                      })
                  )
                  .catch(i.e)
            : this.$showToast({
                  title: '暂不支持清除失效商品',
                  icon: 'none'
              });
    },
    go2Home() {
        (0, i.dz)({
            url: i.L.index
        });
    },
    retryLoadCart() {
        this.setData({
            loadError: false,
            loadFinish: false
        });
        this.queryShopCartInfo(true);
    },
    handleShopCartQueryError(t, e) {
        var { errorCode: a, errorMsg: s } = t || {};
        35300 === a
            ? e === this.fetchSeq &&
              this.$showModal({
                  content: s || '购物车已过期，请刷新后查看',
                  showCancel: true,
                  confirmText: '刷新',
                  cancelText: '取消'
              })
                  .then((t) => {
                      t.confirm
                          ? (0, i.dz)({
                                url: i.L.shoppingCart
                            })
                          : (0, i.dy)();
                  })
                  .catch(i.e)
            : this.$showToast({
                  title: s || '网络异常，请重试~',
                  icon: 'none',
                  duration: 2500
              });
    },
    go2Activiy(t) {
        var { activityNo: e, status: a } = (0, i.g)(t);
        var s = this.activityInfoMap[e];
        if (s) {
            var { displayType: n } = s;
            var o = (0, i.jQ)(n);
            this.refreshNextShow();
            this.$click({
                page_el_sn: S.activityCard,
                extParams: {
                    goods_num: this.totalActivityCnt,
                    activity_status: a
                }
            });
            (0, i.O)({
                url: o ? i.L.captainShop : i.L.activity,
                params: {
                    collection_activity_no: e
                }
            });
        }
    },
    deleteSelectSku: (0, i._)(function () {
        var that = this;
        that.$click({
            page_el_sn: S.deleteBtn
        });
        return (0, i.f)(
            that.$showModal({
                content: '确定清除所选商品吗？',
                cancelText: '取消',
                confirmText: '确定'
            }),
            function (e) {
                if (e.confirm) {
                    var { skuSelectMap: i } = that;
                    var a = Object.keys(i).reduce((e, a) => {
                        if (i[a]) {
                            var s = that.validSkuKVMap[a];
                            if (s) {
                                e.push(s);
                            }
                        }
                        return e;
                    }, []);
                    that.deleteSku(a);
                    that.$showToast({
                        title: '所选商品已删除'
                    });
                }
            }
        );
    }),
    handleDeleteInvalid: (0, i._)(function () {
        var that = this;
        that.$click({
            page_el_sn: 8528118
        });
        return (0, i.f)(
            that.$showModal({
                content: '确定清除所有失效商品吗？',
                cancelText: '取消',
                confirmText: '确定'
            }),
            function (e) {
                if (e.confirm) {
                    that.clearInvalidActivity();
                }
            }
        );
    }),
    toggleEditStatus() {
        this.setData({
            isEdit: !this.isEdit
        });
        this.initState();
    },
    handleShowGoodsDetail(t) {
        var { id: e, uniKey: a } = (0, i.g)(t);
        var { skuInfoMap: s } = this;
        var { activityNo: n } = s[a] || {};
        this.$click({
            page_el_sn: S.activityCard,
            extParams: {
                goods_num: this.totalActivityCnt
            }
        });
        if (n) {
            this.refreshNextShow();
            var { displayType: o } = this.activityInfoMap[n];
            var r = (0, i.jQ)(o);
            (0, i.O)({
                url: r ? i.L.captainShop : i.L.activity,
                params: {
                    collection_activity_no: n,
                    goods_id: e
                }
            });
        }
    },
    go2Redit() {
        var { activityErrorMap: t } = this;
        var e = Object.keys(t);
        this.scrollToActivity(e[0]);
    },
    scrollToActivity: (0, i._)(function (t) {
        var { kttHeader: e } = this;
        return (0, i.f)((0, i.dL)(this, '#activity-' + t), function (t) {
            uni.pageScrollTo({
                scrollTop: Math.max(0, t - e.navBarHeightRpx - 92)
            });
        });
    }),
    toggleDiscountInfo(e) {
        var { index: a } = (0, i.g)(e);
        var s = this.activityList[a];
        if (s && s.discountWithWrap) {
            var n = !s.showDiscountInfo;
            if (this.activityList[a]) {
                this.activityList[a].showDiscountInfo = n;
            }
            this.setData(t({}, 'activityList[' + a + '].showDiscountInfo', n));
        }
    },
    getPostSelectInfo() {
        var { isEdit: t } = this;
        var { skuCountMap: e } = this;
        if (!t) {
            var i = this.getSelectActivity();
            var a = this.getSelectSkus();
            if (a.length && i.length) {
                return i.reduce((t, i) => {
                    var { skuList: s = [] } = this.activityInfoMap[i];
                    var n = s
                        .filter((t) => a.includes(t.uniKey))
                        .map((t) => {
                            var i;
                            var { goodsId: a, skuId: s, uniKey: n } = t;
                            return {
                                skuId: s,
                                goodsId: a,
                                goodsNumber: null === (i = e[n]) || void 0 === i ? void 0 : i.count
                            };
                        });
                    t.push({
                        activityNo: i,
                        goodsSkuList: n
                    });
                    return t;
                }, []);
            }
            this.setData({
                couponPrice: '',
                payPrice: 0,
                canBuy: false,
                bannerText: '',
                activityErrorMap: {},
                hasInvalidTips: false
            });
        }
    },
    getActivityOrderDicount: (0, i.bV)(
        (0, i._)(function () {
            var that = this;
            return (0, i.o)(
                function () {
                    var a = that.getPostSelectInfo();
                    if (a) {
                        return (0, i.f)(
                            that.$baseRequest(
                                e(
                                    e({}, v),
                                    {},
                                    {
                                        data: {
                                            activityGoodsList: a
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                var { bannerText: a = '', couponPrice: s = 0, payPrice: n = 0, canBuy: o = true, activityItemList: r = [] } = e.result || {};
                                var {
                                    activityErrorMap: u,
                                    hasInvalidGoods: c,
                                    hasInvalidActivity: l
                                } = r.reduce(
                                    (t, e) => {
                                        var { activityNo: i, errorMessage: a, goodsList: s = [] } = e;
                                        var { activityErrorMap: n } = t;
                                        var o = t.hasInvalidGoods;
                                        var r = t.hasInvalidActivity;
                                        if (a) {
                                            r = true;
                                        }
                                        n[i] ? (n[i] += ',' + a) : (n[i] = a);
                                        o || (o = !!(s || []).filter((t) => 41003 === t.errorCode).length);
                                        return {
                                            activityErrorMap: n,
                                            hasInvalidGoods: o,
                                            hasInvalidActivity: r
                                        };
                                    },
                                    {
                                        activityErrorMap: {},
                                        hasInvalidGoods: false,
                                        hasInvalidActivity: false
                                    }
                                );
                                that.setData({
                                    couponPrice: s ? i.N.price(s || 0, 100) : '',
                                    payPrice: n ? i.N.price(n || 0, 100) : that.calcSelectGoodsAmount(),
                                    canBuy: o,
                                    bannerText: a,
                                    activityErrorMap: u,
                                    hasInvalidTips: l || c
                                });
                                return (0, i.D)(function () {
                                    if (c) {
                                        return (0, i.a8)(that.queryShopCartInfo());
                                    }
                                });
                            }
                        );
                    }
                },
                function (e) {
                    that.setData({
                        couponPrice: '',
                        payPrice: that.calcSelectGoodsAmount(),
                        canBuy: true,
                        bannerText: '',
                        activityErrorMap: {},
                        hasInvalidTips: false
                    });
                    if (e && 41003 === e.errorCode) {
                        that.queryShopCartInfo();
                    }
                }
            );
        }),
        200
    ),
    calcSelectGoodsAmount() {
        var t = this.getSelectSkus();
        var { skuInfoMap: e, skuCountMap: a } = this;
        var s = t.reduce((t, i) => {
            var { price: s = 0 } = e[i] || {};
            var { count: n = 0 } = a[i] || {};
            return t + s * n;
        }, 0);
        return i.N.price(s || 0, 100);
    },
    activityImpr(t) {
        var { status: e } = (0, i.g)(t);
        this.$impr({
            page_el_sn: S.activityCard,
            extParams: {
                goods_num: this.totalActivityCnt,
                activity_status: e
            }
        });
    },
    initGetHotSellFeedsData() {
        this.br().reset();
        this.bs();
    },
    onShareAppMessage() {
        return this.$share({
            type: 9,
            extUrlParams: {
                _x_ref_share_src: (0, i.k)(this, 'pageProperties.page_sn') + '_sharepanel_card'
            }
        });
    },
    navToGroupByEvent(t) {
        var { activityNo: e, displayType: a } = (0, i.g)(t);
        (0, i.bK)(e, {
            displayType: a,
            activityParams: {
                _x_rec_universal_src: '106'
            }
        });
    },
    goHistory() {
        this.$click({
            page_el_sn: 9735019
        });
        (0, i.O)({
            url: i.L.viewHistory
        });
    },
    clickMoveHistoryBtn: (0, i._)(function () {
        var that = this;
        that.$click({
            page_el_sn: 9735009
        });
        var { skuSelectMap: e } = that;
        var a = {};
        Object.keys(e).forEach((i) => {
            if (e[i]) {
                var s = that.validSkuKVMap[i];
                if (s) {
                    var n = i.replace(String(s), '');
                    var o = a[n];
                    a[n] = o ? [...o, s] : [s];
                }
            }
        });
        return 0 === Object.keys(a).length
            ? that.$showToast({
                  title: '请先选择要移入收藏的商品'
              })
            : (0, i.f)(
                  that.$showModal({
                      content: '确定将所选团购移入收藏吗？',
                      cancelText: '取消',
                      confirmText: '确定'
                  }),
                  function (e) {
                      if (e.confirm) {
                          that.$baseRequest({
                              url: '/api/ktt_gateway/user/common/bookmark/batch/add',
                              data: {
                                  mark_no_map: a
                              }
                          })
                              .then(() => {
                                  that.queryShopCartInfo();
                                  that.$showToast({
                                      title: '移入成功'
                                  });
                              })
                              .catch(i.e);
                      }
                  }
              );
    }),
    showWarnModal: (0, i._)(function (t, e) {
        var that = this;
        var s = t || 0;
        if (e) {
            return (0, i.D)(function () {
                return s >= e
                    ? (that.$impr({
                          page_el_sn: 9735010
                      }),
                      (0, i.a8)(
                          that.$showModal({
                              showCancel: false,
                              title: '购物车已满',
                              content: '若继续加购购物车历史商品会被删除，请及时处理',
                              confirmText: '我知道了'
                          })
                      ))
                    : (0, i.D)(function () {
                          if (s > e - 5) {
                              that.$impr({
                                  page_el_sn: 9735011
                              });
                              return (0, i.a8)(
                                  that.$showModal({
                                      showCancel: false,
                                      title: '购物车快满了',
                                      content: '抽空清理一下购物车哦',
                                      confirmText: '我知道了'
                                  })
                              );
                          }
                      });
            });
        }
    })
});
</script>
<style>
.fo {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #181818;
    font-size: 28rpx;
    height: 92rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 24rpx;
    position: -webkit-sticky;
    position: sticky;
    z-index: 3;
}
.fo,
.fo .g7r {
    align-items: center;
    display: flex;
}
.fo .g7r .h9 {
    background: rgba(0, 0, 0, 0.08);
    height: 28rpx;
    margin-left: 20rpx;
    margin-right: 20rpx;
    width: 2rpx;
}
.fo .g7r .bkq {
    color: #07c160;
}
.g7s {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/889a.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 240rpx;
    justify-content: center;
    width: 702rpx;
}
.g7s,
.g7s .left {
    align-items: center;
    display: flex;
}
.g7s .left {
    flex-direction: column;
    line-height: 1;
    margin-right: 12rpx;
}
.g7s .left .ur {
    border: 1px solid #fff;
}
.g7s .left .g5 {
    color: #151516;
    font-size: 26rpx;
    margin-top: 14rpx;
}
.g7s .left .f1 {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.g7s .left .f1::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/944c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: block;
    height: 24rpx;
    width: 24rpx;
}
.g7s .item-wrap {
    display: flex;
}
.g7s .item-wrap .tr {
    align-items: center;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    line-height: 1;
    margin-left: 12rpx;
}
.g7s .item-wrap .tr .ccy {
    height: 154rpx;
    position: relative;
    width: 154rpx;
}
.g7s .item-wrap .tr .g7t {
    color: #151516;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.g7s .item-wrap .tr .iy {
    border-radius: 4px;
    height: 100%;
    width: 100%;
}
.g7s .item-wrap .tr .ep {
    align-items: center;
    backdrop-filter: blur(6px);
    background: rgba(0, 0, 0, 0.2);
    border-radius: 4px;
    bottom: 0;
    color: #fff;
    display: flex;
    font-family: ktt-number;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    position: absolute;
    text-align: center;
    width: 154rpx;
}
.abd {
    padding: 0 24rpx;
}
.abd .g7u {
    background-color: #fff;
    border-radius: 16rpx;
    box-shadow: inset 0-2rpx 0 0 rgba(0, 0, 0, 0.03);
    margin-top: 16rpx;
    padding-right: 16rpx;
}
.abd .g7v {
    align-items: flex-start;
    display: flex;
}
.abd .g7v .duq {
    box-sizing: initial;
    height: 20rpx;
    margin-left: 8rpx;
    margin-top: 24rpx;
    transition: all 0.2s ease-in-out;
    width: 26rpx;
}
.abd .g7v.h4 .duq {
    transform: rotate(180deg);
}
.abd .jn {
    flex-wrap: wrap;
    margin-left: 72rpx;
    margin-top: 8rpx;
    max-width: 580rpx;
    position: relative;
}
.abd .jn,
.abd .jn .j0 {
    display: flex;
}
.abd .jn .j0 .dd {
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 22rpx;
    justify-content: center;
    line-height: 22rpx;
    margin-right: 8rpx;
    margin-top: 8rpx;
    padding: 6rpx 8rpx;
}
.abd .g7w,
.abd .jn .j0 .dd {
    align-items: center;
    display: flex;
}
.abd .g7w {
    color: #fa5151;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 72rpx;
    margin-top: 24rpx;
}
.abd .g7w .g7x {
    height: 32rpx;
    margin-right: 4rpx;
    width: 32rpx;
}
.abd .beh {
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
}
.abd .beh.ay7 {
    margin-left: 72rpx;
    margin-top: 16rpx;
}
.abd .beh .bhf {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
}
.abd .e3t {
    color: #151516;
    font-size: 28rpx;
    padding-top: 24rpx;
}
.abd .e3t,
.abd .e3t .left {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.abd .e3t .left {
    padding-left: 24rpx;
}
.abd .e3t .left .bd9 {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 40rpx;
    margin-left: 12rpx;
    width: 40rpx;
}
.abd .e3t .left .alw {
    height: 30rpx;
    line-height: 32rpx;
    margin-left: 8rpx;
    max-width: 212rpx;
    overflow: hidden;
    white-space: normal;
}
.abd .e3t .ek {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: flex-end;
}
.abd .e3t .xz {
    height: 36rpx;
    line-height: 36rpx;
    max-width: 224rpx;
    overflow: hidden;
    text-align: right;
    white-space: normal;
}
.abd .e3t .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1e48.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.abd .ax7 {
    position: relative;
}
.abd .ax7 .h9,
.abd .ax7.fh4:not(:last-child)::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    height: 1px;
    left: 74rpx;
    position: absolute;
    right: 0;
}
.abd .ax7.fh4:not(:last-child)::after {
    content: '';
}
.abd .ax7 .ccw {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    padding-bottom: 26rpx;
    padding-top: 4rpx;
}
.abd .ax7 .ccw .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/33ff.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 4rpx;
    width: 26rpx;
}
.abd .g7z {
    align-items: center;
    color: #181818;
    display: flex;
    font-size: 28rpx;
    justify-content: space-between;
    line-height: 1;
    margin: 32rpx 0;
}
.abd .g7z .bkq {
    color: #07c160;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    margin-top: 24rpx;
    position: fixed;
    right: 0;
    z-index: 3;
}
.ha .dx {
    align-items: center;
    display: flex;
}
.ha .dx text {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 12rpx;
}
.ha .dx .dx {
    color: #151516;
    font-size: 28rpx;
}
.ha .cy5 {
    justify-content: space-between;
    padding: 24rpx 28rpx;
}
.ha .cy5,
.ha .right {
    align-items: center;
    display: flex;
}
.ha .g70 {
    text-align: right;
}
.ha .g70,
.ha .g70 .g71 {
    color: #151516;
    font-size: 28rpx;
}
.ha .g70 .g71 {
    font-weight: 400;
    margin-right: 8rpx;
}
.ha .g70 .g72 {
    font-size: 28rpx;
}
.ha .g70 .avi,
.ha .g70 .g72 {
    color: #ff6722;
    line-height: 40rpx;
}
.ha .g70 .avi {
    font-family: ktt-number;
    font-size: 40rpx;
    font-weight: 700;
}
.ha .an2 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 8rpx;
}
.ha .an2 .g73 {
    color: #ff6722;
}
.ha .g74 {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
}
.ha .aib,
.ha .g74 {
    align-items: center;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-left: 16rpx;
    width: 208rpx;
}
.ha .aib {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
}
.ha .g75 {
    background-color: #fff9e4;
    color: #ff6722;
    justify-content: space-between;
    line-height: 34rpx;
    padding: 18rpx 32rpx;
}
.ha .g75,
.ha .g75 .rl {
    align-items: center;
    display: flex;
    font-size: 26rpx;
}
.ha .g75 .rl {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    flex-shrink: 0;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 24rpx;
    width: 102rpx;
}
.g76 {
    height: 70rpx;
    width: 100%;
}
.acr {
    background-color: #fff;
    height: 90vh;
}
.acr,
.acr .tt {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.acr .tt {
    flex-grow: unset;
    justify-content: center;
    margin-top: 20vh;
    min-height: unset;
    width: 364rpx;
}
.acr .tt .g77 {
    color: #9c9c9c;
    font-family: PingFangSC-Regular;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
}
.acr .tt .bl4 {
    height: 260rpx;
    width: 260rpx;
}
.acr .bzc {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    margin-top: 48rpx;
    width: 172rpx;
}
.g78 .g79 {
    background-color: #fff;
    height: 406rpx;
}
.g78 .g79,
.g78 .g79 .tt {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.g78 .g79 .tt {
    flex-grow: unset;
    min-height: unset;
    width: 364rpx;
}
.g78 .g79 .tt .g77 {
    color: #9c9c9c;
    font-family: PingFangSC-Regular;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
}
.g78 .g79 .tt .bl4 {
    height: 260rpx;
    width: 260rpx;
}
.g78 .e45 .e46 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0d2f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 736rpx;
    margin-top: 24rpx;
    width: 750rpx;
}
.g78 .e45 .e47 {
    margin-top: -626rpx;
    width: 100%;
    z-index: 199;
}
.g78 .e45 .e47 .e48 {
    border: 1px solid rgba(0, 0, 0, 0.03);
}
@import '@/packageToC/pages/shoppingCart/shoppingCart.css';
</style>
