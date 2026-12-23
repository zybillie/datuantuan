<template>
    <view>
        <r style="display: contents">
            <el usePlace title="复制已有团"></el>
            <v class="search-view-container" :style="'top: ' + kttHeader.navBarHeight + 'px'" v-if="showSearch">
                <eg @onSearch="handleSearch" inputClass="search-input" placeholder="搜索团购标题" placeholderStyle="color: #9C9C9C" :searchValue="searchValue"></eg>
            </v>
            <v class="m2" v-if="filterScene === FILTER_SCENE.supply || filterScene === FILTER_SCENE.onlyMaterial">仅复制图文素材，不影响该团已有商品/设置</v>
            <v v-if="releaseList.length">
                <s @loadMore="loadRelease" :hasMore="hasMore" :isLoading="isLoading" noMoreText="没有更多了" :rootMargin="200">
                    <v
                        :class="'tr ' + (item.activityStatus === ActivityStatus.STOPPED || item.activityStatus === ActivityStatus.DELETE ? 'dw5' : '')"
                        v-for="(item, index) in releaseList"
                        :key="index"
                    >
                        <v class="t">
                            <v class="dw6 dw7" v-if="item.subActivityType === SUB_ACTIVITY_TYPE.LOTTERY">抽奖</v>
                            <v class="dw6" v-else-if="item.subActivityType === SUB_ACTIVITY_TYPE.TEST">测评</v>
                            <v class="dw6" v-else-if="item.isSignUpGroup">报名</v>
                            <v class="dw6" v-else-if="item.subActivityType === SUB_ACTIVITY_TYPE.LOCAL_LIFE">卡券</v>
                            <v class="dw6" v-else-if="(item.subActivityType === subActivityType) === SUB_ACTIVITY_TYPE.COMMUNITY_PUBLIC">小区</v>
                            <v class="dw6" v-else-if="item.isPreSell">预售</v>
                            <v class="cln">{{ item.activityTitle }}</v>
                        </v>

                        <v class="dw8">
                            <v class="ep">
                                <text class="azy">￥</text>
                                <text class="ka">{{ item.fmtPrice }}</text>
                            </v>
                            <text class="c7y">{{ item.timeSpan }}</text>
                        </v>

                        <v class="dw9">
                            <a lazyLoad mode="aspectFill" :src="imageItem.picUrl" vClass="dw_" v-for="(imageItem, index1) in item.imageUrls || []" :key="index1"></a>
                        </v>

                        <v class="dw-">
                            <text v-if="item.activityStatus === ActivityStatus.DOING">正在跟团中</text>
                            <text class="cm8" v-else-if="item.activityStatus === ActivityStatus.NOT_STARTED">未开始</text>
                            <text class="dxa" v-else-if="item.activityStatus === ActivityStatus.PREVIEW">未发布</text>
                            <text v-else-if="item.activityStatus === ActivityStatus.STOPPED">已结束</text>
                            <text v-else>已删除</text>
                        </v>

                        <v @tap.native="copyHistoryOrder($event, { activityInfo: item })" class="btn" :data-activity-info="item">复制开团</v>
                    </v>
                </s>
            </v>
            <v class="tt" v-if="!releaseList.length && isFinishLoad">
                <bw :hintText="searchValue ? '暂无搜索结果' : '暂时还没有发布的团购'" type="search"></bw>
            </v>
            <c @close="handleCloseCopyTypeDialog" closeType="inner" v-if="showCopyTypeDialog">
                <v class="dxb">
                    <v class="dxc">复制团购确认</v>
                    <v class="dxd">选择复制的团购类型为【{{ SUB_TYPE_TEXT[selectSubType] }}】，当前新建团为【{{ SUB_TYPE_TEXT[curSubType] }}】，请选择复制方式</v>
                    <v class="dxe">
                        <v @tap.native="handleSelectCopyType($event, { copy: 'select' })" class="dxf" data-copy="select">
                            <v class="dxg">
                                <v class="c_a">复制为{{ SUB_TYPE_TEXT[selectSubType] }}</v>
                                <v class="dxh">跳转复制为{{ SUB_TYPE_TEXT[selectSubType] }}</v>
                            </v>
                            <m :select="selectedCopyType === 'select'"></m>
                        </v>
                        <v @tap.native="handleSelectCopyType($event, { copy: 'cur' })" class="dxf" data-copy="cur">
                            <v class="dxg">
                                <v class="c_a">复制为{{ SUB_TYPE_TEXT[curSubType] }}</v>
                                <v class="dxh">复制团购内容，并切换为{{ SUB_TYPE_TEXT[curSubType] }}</v>
                            </v>
                            <m :select="selectedCopyType === 'cur'"></m>
                        </v>
                    </v>
                    <v @tap.native="handleConfirmCopyType" class="dxi">确认</v>
                </v>
            </c>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var i = require('../../../c');
var a = require('../../$/a5');
var r = require('../../c');
var s = function (e) {
    if (void 0 === e) {
        e = {};
    }
    var { goodsPicList: t, goodsMaxPrice: a, goodsMinPrice: r, subActivityType: s } = e;
    var o = [i.N.price(r, 100), i.N.price(a, 100)];
    e.fmtPrice = a === r ? o[0] : o.join('-');
    e.timeSpan = (0, i.hc)(e.createdAt);
    e.imageUrls = t;
    e.isSignUpGroup = s === i.S.SIGN_UP;
    return e;
};
var o = {
    default: 0,
    supply: 1,
    onlyMaterial: 2
};
var c = t(
    t(
        t(t(t(t(t({}, i.S.NORMAL, '普通团购'), i.S.LOCAL_LIFE, '卡券团购'), i.S.SIGN_UP, '报名团购'), i.S.COMMUNITY_PUBLIC, '小区团购'), i.S.LOTTERY, '抽奖团购'),
        i.S.TEST,
        '测评团购'
    ),
    999,
    '预售团购'
);
(0, a.p)({
    mixins: [i.hr, i.gf],
    pageProperties: r.aW,
    pageNumber: 1,
    staticData: {
        hasCommunityPublicPlus: false
    },
    data: {
        releaseList: [],
        hasMore: true,
        isLoading: false,
        showSearch: false,
        SUB_ACTIVITY_TYPE: i.S,
        searchValue: '',
        ActivityStatus: i.M,
        filterScene: o.default,
        FILTER_SCENE: o,
        showCopyTypeDialog: false,
        selectSubType: null,
        curSubType: null,
        SUB_TYPE_TEXT: c,
        selectedCopyType: 'cur'
    },
    onLoad(e) {
        this.query = e;
        this.setData({
            filterScene: parseInt(this.$query.filter_scene || 0, 10)
        });
        this.loadRelease();
        this.getHomeOpenType().then((e) => {
            var { hasCommunityPublicPlus: t } = e;
            this.staticData.hasCommunityPublicPlus = t;
        });
    },
    loadRelease: (0, i._)(function () {
        var that = this;
        var { releaseList: a = [], searchValue: c = '', isLoading: n } = that;
        if (!n) {
            that.setData({
                isLoading: true
            });
            var l = 1 === that.pageNumber;
            return (0, i.G)(
                (0, i.o)(
                    function () {
                        return (0, i.f)(
                            (0, i.b)(
                                e(
                                    e({}, r.aX),
                                    {},
                                    {
                                        data: {
                                            page_size: 10,
                                            page_number: that.pageNumber,
                                            keyword: c,
                                            need_supply_activity: that.filterScene === o.supply
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                var { activityFeeds: i = [] } = e.result || {};
                                var r = (i || []).map(s);
                                if (r.length) {
                                    if ('' === c && l) {
                                        that.checkShowSearch(r);
                                    }
                                    that.pageNumber++;
                                }
                                that.setData({
                                    isFinishLoad: true,
                                    isLoading: false,
                                    hasMore: r.length > 0,
                                    releaseList: l ? r : a.concat(r)
                                });
                            }
                        );
                    },
                    function () {
                        that.setData({
                            isLoading: false,
                            isFinishLoad: true
                        });
                    }
                )
            );
        }
    }),
    handleSearch(e) {
        var { value: t } = (0, i.g)(e);
        this.setData({
            searchValue: t
        });
        this.pageNumber = 1;
        this.loadRelease();
    },
    checkShowSearch(e) {
        if (e && e.length >= 5) {
            this.setData({
                showSearch: true
            });
        }
    },
    copyHistoryOrder: (0, i._)(function (e) {
        var that = this;
        var { activityInfo: a } = e.currentTarget.dataset;
        var { activityNo: r, isSupplyChainActivity: s, subActivityType: c, activityType: n, isPreSell: l } = a || {};
        var { filterScene: u } = that;
        if (!s || 1 === that.filterScene) {
            return (function () {
                if (that.query.from_index) {
                    var e = {
                        collection_activity_no: r,
                        is_create_new: 1,
                        copy_my_chain: 1
                    };
                    return (0, i.d)(
                        function () {
                            if (c === i.S.NORMAL && n === i.cm.NORMAL && that.staticData.hasCommunityPublicPlus) {
                                return (0, i.f)(
                                    that
                                        .$showModal({
                                            content: '是否复制为小区团？支持按小区凑单，还可以批量退款、免费发短信',
                                            cancelText: '仍然复制为普通团',
                                            confirmText: '复制为小区团'
                                        })
                                        .catch(i.e),
                                    function (t) {
                                        if (t && t.confirm) {
                                            Object.assign(e, {
                                                sub_activity_type: i.S.COMMUNITY_PUBLIC
                                            });
                                        }
                                    }
                                );
                            }
                        },
                        function () {
                            (0, i.O)({
                                url: i.L.createChain,
                                params: e
                            });
                        }
                    );
                }
                if (u === o.onlyMaterial || u === o.supply) {
                    i.J.trigger(69, {
                        collectionActivityNo: r
                    });
                    return void (0, i.dy)();
                }
                var { cur_sub_activity_type: s, cur_is_pre_sell: y } = that.$query;
                var p = l ? 999 : parseFloat(c);
                var h = y ? 999 : parseFloat(s);
                if ((h || 0 === h) && h !== p) {
                    that.pendingCopyActivityInfo = a;
                    return void that.setData({
                        showCopyTypeDialog: true,
                        selectSubType: p,
                        curSubType: h,
                        selectedCopyType: 'cur'
                    });
                }
                i.J.trigger(69, {
                    collectionActivityNo: r
                });
                (0, i.dy)();
            })();
        }
        (0, i.h)({
            title: '官方进货团不允许复制',
            icon: 'none'
        });
    }),
    handleSelectCopyType(e) {
        var { copy: t } = (0, i.g)(e);
        this.setData({
            selectedCopyType: t
        });
    },
    handleCloseCopyTypeDialog() {
        this.setData({
            showCopyTypeDialog: false
        });
    },
    handleConfirmCopyType() {
        var { selectedCopyType: e } = this;
        var t = this.pendingCopyActivityInfo;
        this.pendingCopyActivityInfo = null;
        this.setData({
            showCopyTypeDialog: false
        });
        if (t) {
            i.J.trigger(69, {
                collectionActivityNo: t.activityNo,
                onlyCopyImageText: 'cur' === e
            });
            (0, i.dy)();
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
.search-view-container {
    border-bottom: 1px solid #f4f4f4;
    padding: 0;
    position: -webkit-sticky;
    position: sticky;
    z-index: 20;
}
.tr {
    background-color: #fff;
    margin-bottom: 24rpx;
    padding: 32rpx;
}
.tr.dw5 text {
    color: #9c9c9c;
}
.m2 {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.t {
    position: relative;
}
.t .dw6 {
    align-items: center;
    background-color: #07c160;
    border-radius: 4rpx;
    color: #fff;
    display: inline-flex;
    font-size: 24rpx;
    font-weight: 400;
    height: 32rpx;
    justify-content: center;
    line-height: 32rpx;
    margin-right: 8rpx;
    padding: 0 4rpx;
}
.t .dw7 {
    background: linear-gradient(135deg, #ffbb02, #ff8716);
}
.t .cln {
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    display: inline;
    font-size: 32rpx;
    font-weight: 400;
    line-height: 44rpx;
    max-height: 132rpx;
    min-height: 44rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.dw8 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 26rpx;
}
.dw8 .ep {
    color: #ff6722;
    font-weight: 600;
}
.dw8 .ep .azy {
    font-size: 28rpx;
    line-height: 28rpx;
}
.dw8 .ep .ka {
    font-size: 44rpx;
    line-height: 40rpx;
}
.dw8 .c7y {
    color: #a6a6a6;
    font-size: 26rpx;
    line-height: 26rpx;
}
.dw9 {
    align-items: center;
    display: flex;
    margin: 20rpx 0 24rpx;
}
.dw9 .dw_ {
    border-radius: 8rpx;
    height: 212rpx;
    margin-right: 20rpx;
    width: 212rpx;
}
.dw9 .dw_:last-child {
    margin-right: 0;
}
.dw- {
    color: #07c160;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-bottom: 24rpx;
}
.dw- .cm8,
.dw- .dxa {
    color: #ff6722;
}
.btn {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.dxb {
    background: #fff;
    border-radius: 16rpx;
    padding: 38rpx 36rpx 42rpx;
    width: 580rpx;
}
.dxb .dxc {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 46rpx;
    margin-bottom: 16rpx;
    text-align: center;
}
.dxb .dxd {
    color: #58595b;
    font-size: 26rpx;
    line-height: 38rpx;
    margin-bottom: 32rpx;
}
.dxb .dxe .dxf {
    align-items: center;
    border: 1rpx solid rgba(0, 0, 0, 0.06);
    border-radius: 8rpx;
    box-sizing: border-box;
    display: flex;
    height: 128rpx;
    padding: 0 24rpx;
}
.dxb .dxe .dxf + .dxf {
    margin-top: 16rpx;
}
.dxb .dxe .dxf .dxg {
    flex: 1;
}
.dxb .dxe .dxf .c_a {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 30rpx;
    margin-bottom: 12rpx;
}
.dxb .dxe .dxf .dxh {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 38rpx;
}
.dxb .dxi {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 30rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 40rpx;
    text-align: center;
}
</style>
