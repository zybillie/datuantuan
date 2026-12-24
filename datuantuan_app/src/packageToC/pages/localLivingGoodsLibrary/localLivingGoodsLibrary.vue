<template>
    <view>
        <r style="display: contents">
            <el hiddenBorder noHideTitleWithTop :showHeader="false" :showHomeTip="false">
                <v @tap.native.stop.prevent.capture="goToSearch" v-if="searchSticky">
                    <cq btnSlot smallSize backStyle="background-color: rgba(0,0,0,0.03);" externalClass="g39 g3_" placeholder="搜索商品名" placeholderStyle="color: #9C9C9C"></cq>
                </v>
                <v class="g0m" v-else>
                    <v class="rr">本地生活</v>
                    <v class="ly"></v>
                    <v @tap.native="selectCity" class="df3">{{ cityName }}</v>
                    <a src="wx/35d6" vClass="hy"></a>
                </v>
            </el>
            <v class="ah5" :style="'background-image:url(' + backgroundImg + ')'"></v>
            <v class="dd">
                <v class="g0e" v-if="hasOnlineResource"></v>
                <v class="fy7" v-else></v>
                <v @tap.native="goToSearch" class="byr">
                    <v class="e4u">
                        <v class="left">
                            <v class="epk"></v>
                            <v class="v4">搜索商品名</v>
                        </v>
                        <v class="g3-">搜索</v>
                    </v>
                    <e longObserver @onEnter="handleUnStickySearchWrap" @onLeave="handleStickySearchWrap" observerClass="g38" :rootTop="-kttHeader.navBarHeightRpx"></e>
                </v>
                <v class="g0f" v-if="hasOnlineResource">
                    <e useNew :log="tracking.resourceBlock">
                        <vf :entranceImageUrl="entranceImageUrl" :goodsList="fmtTopGoodsList" :ownerUserNo="ownerUserNo" :resourceList="resourceList" :tracking="tracking"></vf>
                    </e>
                </v>
                <v :class="'da0 ' + (sticky ? 'b51' : '')" id="__tabs-wrap" :style="'top:' + (kttHeader.navBarHeight - 1) + 'px;'">
                    <ve
                        isHelpSeller
                        @loadSubTab="loadWithParams($event, { tagId: 'localLivingCategoryTabs' })"
                        @loadWithParams="loadWithParams($event, { tagId: 'localLivingCategoryTabs' })"
                        @onLocationCity="handleCityLocation($event, { tagId: 'localLivingCategoryTabs' })"
                        @onStickyChange="handleStickyChange($event, { tagId: 'localLivingCategoryTabs' })"
                        id="localLivingCategoryTabs"
                        :rootTopDiff="-32"
                        :showDistrictSelect="false"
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
                        styles="position:relative;"
                    >
                        <v class="abd" id="__goods-list">
                            <v class="g4a" v-for="(colName, index) in waterFallLayout.columns" :key="index">
                                <h0 :colName="colName" :item="item" v-if="item._waterFallColumn === colName" v-for="(item, index1) in listData" :key="index1"></h0>
                            </v>
                        </v>
                    </s>
                    <v class="tt" v-if="listData.length === 0 && !hasMore">
                        <v class="acr">
                            <a src="wx/9245" vClass="bl4"></a>
                            <v class="acs">暂无商品</v>
                        </v>
                    </v>
                    <t :deltaHeight="200"></t>
                </v>
            </v>
            <v class="ha">
                <v class="fi7">
                    <v @tap.native="goToBOrderList" class="fi8">
                        <a src="wx/7a9b" vClass="gp"></a>
                        <text class="t">订单</text>
                    </v>
                    <button @tap="rightNowShare" class="btn" :loading="shareLoading" :style="shareLoading ? 'opacity:0.5' : ''">分享赚佣金</button>
                </v>
                <t></t>
            </v>
            <an id="_wxModal"></an>
            <eu canShowShortLink externalLink newVersion supportPreview @close="hideShare" :externalLinkData="externalLinkData" :shareParams="shareParams" :show="showShare"></eu>
            <a1 @close="hideAuthSignProtocol" @success="X" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
        </r>
    </view>
</template>

<script>
var a = require('../../../@babel/runtime/w');
var e = require('../../../c');
var r = require('../../$/a5');
var t = require('../../c');
require('../../../n/bh/a');
var o = a(
    {
        orderBtn: 7661449,
        rightNowShare: 7661448
    },
    t.C
);
var i = (0, e.u)('wx/a836');
(0, r.p)({
    mixins: [e.gf, t.h, t.Q, e.fZ],
    pageProperties: t.R,
    data: {
        loading: true,
        loadMoreError: false,
        listData: [],
        hasMore: true,
        shareLoading: true,
        sticky: false,
        searchSticky: false,
        tracking: o,
        backgroundImg: '',
        showShare: false,
        resourceList: [],
        shareParams: {},
        ownerUserNo: '',
        externalLinkData: {
            scene: 12,
            params: {}
        }
    },
    regionsDatas: [],
    localLifeFeedsListModel: null,
    loadMoreData: {},
    localLivingCategoryTabsComp: null,
    cityId: '',
    firstLoadedWithParams: false,
    onSignIn: (0, e._)(function () {
        var that = this;
        return (0, e.f)((0, e.bg)().getConfig(), function (r) {
            var t = false;
            var {
                localLifeBCConfig: { b: { backgroundImg: o = i } = {} }
            } = r || {};
            var s = that.getCategoryTabCompIns();
            return (0, e.d)(
                function () {
                    if (!s) {
                        return (0, e.f)(
                            (0, e.aj)({
                                title: '加载失败，请稍后重试'
                            }),
                            function () {
                                var a = (0, e.an)();
                                t = true;
                                return a;
                            }
                        );
                    }
                },
                function (e) {
                    if (t) {
                        return e;
                    }
                    s.initData();
                    that.initResourceEntrance();
                    var { externalLinkData: r } = that;
                    r.params.owner_user_no = that.$getCurrentUserNo();
                    that.setData({
                        backgroundImg: o,
                        ownerUserNo: that.$getCurrentUserNo(),
                        externalLinkData: r
                    });
                }
            );
        });
    }),
    goToBOrderList() {
        (0, e.O)({
            url: e.L.allOrderManage,
            params: {
                local_life_server_to_b: 1
            }
        });
        this.$click({
            page_el_sn: o.orderBtn
        });
    },
    handleStickySearchWrap() {
        this.setData({
            searchSticky: true
        });
    },
    handleUnStickySearchWrap() {
        this.setData({
            searchSticky: false
        });
    },
    prepareShare: (0, e._)(function () {
        var that = this;
        that.setData({
            shareLoading: true
        });
        return (0, e.f)(
            that.$prepareShare(
                {
                    cardMsgFromServer: {
                        path: e.L.captainLocalLivingGoods,
                        shareScene: 93,
                        owner_user_no: that.$getCurrentUserNo(),
                        city_id: that.loadMoreData.cityId + '',
                        params: {
                            owner_user_no: that.$getCurrentUserNo(),
                            city_id: that.loadMoreData.cityId + '',
                            paramsFromServer: ['ticket']
                        }
                    }
                },
                93
            ),
            function () {
                that.setData({
                    shareLoading: false
                });
            }
        );
    }),
    onShareAppMessage(a) {
        var r = (0, e.k)(a, 'from');
        return this.$share({
            type: 93,
            extUrlParams: {
                _x_ref_share_src: (0, e.k)(this, 'pageProperties.page_sn') + '_' + (r || 'sharePanel') + '_card'
            },
            defaultShareInfo: e.gx
        });
    },
    getLocalLifeFeedsListModel() {
        this.localLifeFeedsListModel || (this.localLifeFeedsListModel = new t.T());
        return this.localLifeFeedsListModel;
    },
    loadWithParams(r) {
        var o = (0, e.g)(r);
        if (o.isInit) {
            delete o.isInit;
        }
        this.loadMoreData = a(a({}, this.loadMoreData), o);
        if (0 === this.loadMoreData.categoryId) {
            delete this.loadMoreData.categoryId;
        }
        this.getLocalLifeFeedsListModel().reset();
        this.setData(
            {
                listData: [],
                loading: false,
                hasMore: true,
                loadMoreError: false
            },
            () => {
                if (this.firstLoadedWithParams) {
                    t.t.call(this, '#__tabs-wrap', '#__goods-list');
                }
                this.firstLoadedWithParams || (this.firstLoadedWithParams = true);
            }
        );
        this.loadMore();
        if (o.cityId) {
            this.prepareShare();
        }
    },
    loadMore: (0, e._)(function () {
        var that = this;
        var r = that.getLocalLifeFeedsListModel();
        that.setData({
            loading: true,
            loadMoreError: false
        });
        return (0, e.f)(
            r
                .getNextPage({
                    data: that.loadMoreData
                })
                .catch(() => {
                    that.setData({
                        loading: false,
                        hasMore: false,
                        loadMoreError: true
                    });
                }),
            function (e) {
                var { list: r = [], abort: t, hasMore: o } = e || {};
                t ||
                    that.setData({
                        hasMore: o,
                        loading: false,
                        listData: that.setWaterFallColumn({
                            listData: that.listData.concat(r),
                            calcHeight: that.calcHeight
                        })
                    });
            }
        );
    }),
    calcHeight(a) {
        var { goodsName: e = '', serviceTagList: r = [] } = a;
        var t = 510;
        if (e.length > 11) {
            t += 36;
        }
        if (r.length) {
            t += 36;
        }
        return t;
    },
    goToLocalLivingActivity(a) {
        var { idx: r } = (0, e.g)(a);
        var { listData: t } = this;
        var o = t[r];
        (0, e.O)({
            url: e.L.localLivingActivity,
            params: {
                goods_id: o.goodsId,
                owner_user_no: this.$getCurrentUserNo()
            }
        });
    },
    rightNowShare: (0, e._)(function () {
        var that = this;
        if (!that.shareLoading) {
            that.$click({
                page_el_sn: o.rightNowShare
            });
            return (0, e.f)(that.checkProtocol(false, e.hY), function (r) {
                if (r) {
                    that.setData({
                        showShare: true,
                        shareParams: {
                            path: e.L.captainLocalLivingGoods,
                            shareScene: 93,
                            owner_user_no: that.$getCurrentUserNo(),
                            city_id: that.loadMoreData.cityId + '',
                            params: {
                                owner_user_no: that.$getCurrentUserNo(),
                                city_id: that.loadMoreData.cityId + '',
                                _x_ref_share_src: (0, e.k)(that, 'pageProperties.page_sn') + '_sharePanel_poster',
                                paramsFromServer: ['ticket']
                            },
                            multiShareParams: {
                                shareCard: (0, e.k)(that, '$shareInfoMessageMap.93')
                            }
                        }
                    });
                }
            });
        }
    }),
    showRules() {
        this.$showModal({
            content: '本地生活商品库聚合吃喝玩乐多类目商品，分享商品库到社群，消费者可基于地理位置查看周边的优惠团购并购买商品，您可赚取商品佣金。',
            showCancel: false,
            confirmText: '我知道了'
        });
    },
    handleStickyChange(a) {
        var { sticky: r } = (0, e.g)(a);
        this.setData({
            sticky: r
        });
    },
    hideShare() {
        this.setData({
            showShare: false
        });
    },
    goToSearch() {
        (0, e.O)({
            url: e.L.localLivingSearch
        });
    }
});
</script>
<style>
.ah5 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 456rpx;
    width: 100%;
}
.g38 {
    background-color: #fff;
}
.g39.g3_ {
    font-size: 26rpx;
    height: 64rpx;
    margin: 0 0 0 120rpx;
    width: 412rpx;
}
.dd {
    border-radius: 12px 12px 0 0;
    margin-top: -254rpx;
    min-height: 100vh;
    position: relative;
}
.dd .fy7 {
    top: 96rpx;
}
.dd .fy7,
.dd .g0e {
    background-image: linear-gradient(180deg, #fff 42%, #f0f0f0 71%);
    height: 240rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.dd .g0e {
    top: 434rpx;
}
.dd .byr {
    background-color: #fff;
    border-radius: 12px 12px 0 0;
    padding-top: 24rpx;
}
.dd .byr .e4u {
    background: #fff;
    border: 1px solid rgba(255, 103, 34, 0.5);
    border-radius: 8px;
    flex: 1;
    font-size: 32rpx;
    height: 72rpx;
    justify-content: space-between;
    margin: 0 auto;
    overflow: hidden;
    padding: 12rpx 24rpx 12rpx 16rpx;
    position: relative;
    width: 702rpx;
}
.dd .byr .e4u,
.dd .byr .e4u .left {
    align-items: center;
    display: flex;
}
.dd .byr .e4u .left .v4 {
    color: #9c9c9c;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.dd .byr .e4u .epk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5635.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    width: 48rpx;
}
.dd .byr .e4u .g3- {
    color: #ff6722;
    font-size: 28rpx;
    font-weight: 700;
}
.dd .g0f {
    background-color: #fff;
    display: flex;
    justify-content: center;
    margin-top: -2rpx;
    padding-top: 32rpx;
}
.dd > .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 500;
    justify-content: space-between;
    line-height: 1;
    padding-left: 24rpx;
    padding-top: 27.5rpx;
    position: relative;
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
    min-height: calc(100vh - 116rpx);
}
.dd .abd {
    display: flex;
    justify-content: space-between;
    line-height: 1;
    margin: 0 auto;
    position: relative;
    width: 702rpx;
}
.dd .abd .g4a {
    width: 342rpx;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx 24rpx 24rpx 16rpx;
    position: fixed;
    right: 0;
}
.ha .fi7 {
    display: flex;
    justify-content: space-between;
}
.ha .fi7 .fi8 {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-left: 26rpx;
    width: 100rpx;
}
.ha .fi7 .fi8 .gp {
    height: 40rpx;
    width: 40rpx;
}
.ha .fi7 .fi8 .t {
    color: #9c9c9c;
    font-size: 22rpx;
    margin-top: 10rpx;
}
.ha .fi7 .btn {
    align-items: center;
    background-image: linear-gradient(99deg, #ff8d0d, #ff5609);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-left: 16rpx;
    margin-right: 0;
    width: 550rpx;
}
.ha .fi7 .btn::after {
    background-color: initial !important;
    border: none;
    margin: 0;
}
.tt {
    height: calc(100vh - 486rpx);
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
</style>
