<template>
    <view>
        <r style="display: contents">
            <el :showHeader="false" :usePlace="false"></el>
            <v class="fnc">
                <swiper autoplay circular @change="handleChangeSwiper" class="kr">
                    <swiper-item class="l0" v-for="(item, index) in pointGoodsInfoWithSkuVo.picUrlList" :key="index">
                        <a @tap.native="previewImage($event, { index, item })" :data-index="index" :data-item="item" :src="item" vClass="aco"></a>
                    </swiper-item>
                </swiper>
                <v class="fnd" v-if="pointGoodsInfoWithSkuVo.picUrlList.length">{{ curGoodsPicIndex + 1 }}/{{ pointGoodsInfoWithSkuVo.picUrlList.length }}</v>
            </v>
            <v class="fne">
                <v class="fnf">
                    <v class="fng">
                        <v class="qb">
                            <text class="acl">¥</text>
                            <text class="dj">{{ currPayPriceYuan }}</text>
                            <text class="fnh" v-if="exchangePoint">+{{ exchangePoint }}积分</text>
                        </v>
                        <v class="fni">¥{{ pointGoodsInfoWithSkuVo.priceYuan }}</v>
                    </v>
                    <v class="fnj">已兑{{ exchangeQuantity }}份</v>
                </v>
                <v class="fnk" v-if="authResult.canCreateOrder">
                    <v class="fnl">已兑换抵扣券，可直接下单</v>
                </v>
                <v class="fnm">{{ pointGoodsInfoWithSkuVo.goodsName }}</v>
            </v>
            <v class="z_">
                <v class="fnn">商品详情</v>
                <v class="fno" v-if="pointGoodsInfoWithSkuVo.goodsDesc">{{ pointGoodsInfoWithSkuVo.goodsDesc }}</v>
                <v class="fnp" v-if="pointGoodsInfoWithSkuVo.videoList.length">
                    <k :cover="item.cover" :url="item.videoUrl" v-for="(item, index) in pointGoodsInfoWithSkuVo.videoList" :key="index"></k>
                </v>
                <v class="fnq" v-if="pointGoodsInfoWithSkuVo.formatPicUrlList.length">
                    <a mode="widthFix" :src="item" v-for="(item, index) in pointGoodsInfoWithSkuVo.formatPicUrlList" :key="index"></a>
                </v>
            </v>
            <v class="z_">
                <d5 :goodsPropertyList="pointGoodsInfoWithSkuVo.goodsPropertyList" v-if="pointGoodsInfoWithSkuVo.goodsPropertyList.length"></d5>
            </v>
            <v class="zu">
                <t></t>
            </v>
            <v class="tl">
                <v @tap.native="handleConfirm" :class="'btn ' + (disableConfirmBtn ? 'b' : '')">{{ confirmBtnText }}</v>
                <t></t>
            </v>
            <c @close="hideExchangeAwardDialog" :showClose="false" v-if="exchangeAwardDialogVisible">
                <v class="fnr">
                    <v class="t">
                        确认使用
                        <text>{{ exchangePoint }}积分</text>
                        兑换该商品吗？
                    </v>
                    <v class="dl">
                        兑换后将发放一张{{ pointGoodsInfoWithSkuVo.priceYuan }}元的商品抵扣券，券后购买仅需
                        <text>{{ currPayPriceYuan }}元</text>
                    </v>
                    <v class="cl5">
                        <v @tap.native="hideExchangeAwardDialog" class="btn u6">再想想</v>
                        <v @tap.native="handleExchangeAward" class="btn lm">兑换并购买</v>
                    </v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var o = require('../../$/a5');
var e = require('../../c');
(0, o.p)({
    pageProperties: e.aZ,
    data: {
        curGoodsPicIndex: 0,
        activityNo: '',
        hasEnoughPoint: false,
        exchangePoint: 0,
        exchangeQuantity: 0,
        hasGoodsCoupon: false,
        remainQuantity: 0,
        currPayPrice: 0,
        currPayPriceYuan: '0',
        pointGoodsInfoWithSkuVo: {
            videoList: [],
            picUrlList: [],
            formatPicUrlList: [],
            skuList: []
        },
        confirmBtnText: '立即兑换',
        disableConfirmBtn: false,
        authResult: {
            noQuantity: false,
            canCreateOrder: false,
            canAndShouldExchangeCoupon: false,
            notEnoughPoint: false
        },
        exchangeAwardDialogVisible: false
    },
    onLoad() {
        if ('1' !== this.$query.redirect_to_order_checkout) {
            this.initQuery();
            this.initData();
        } else {
            this.h5RedirectToOrderCheckout();
        }
    },
    onShow() {
        if (this.$hasShow) {
            this.initData();
        }
    },
    initQuery() {
        this.prizeNo = this.$query.prize_no;
        this.ownerUserNo = this.$query.user_no;
    },
    initData: (0, i._)(function () {
        var that = this;
        return (0, i.f)(that.loadPhysicalGoodsInfo(), function () {
            that.computeAuth();
            that.computeConfirmBtnText();
            that.computeConfirmBtnStatus();
        });
    }),
    loadPhysicalGoodsInfo: (0, i._)(function () {
        var that = this;
        return (0, i.f)(
            (0, e.a_)({
                data: {
                    prizeNo: that.prizeNo,
                    ownerUserNo: that.ownerUserNo
                }
            }).catch(i.e),
            function (e) {
                if (e && e.success) {
                    var a = e.result || {};
                    var n = a.pointGoodsInfoWithSkuVo || {};
                    var r = n.picUrlList && n.picUrlList.length ? n.picUrlList : [(0, i.ed)()];
                    that.setData({
                        activityNo: a.activityNo,
                        hasEnoughPoint: a.hasEnoughPoint,
                        exchangePoint: a.exchangePoint,
                        exchangeQuantity: a.exchangeQuantity,
                        hasGoodsCoupon: a.hasGoodsCoupon,
                        remainQuantity: a.remainQuantity,
                        currPayPrice: a.currPayPrice,
                        currPayPriceYuan: i.N.price(a.currPayPrice, 100),
                        pointGoodsInfoWithSkuVo: t(
                            t({}, n),
                            {},
                            {
                                priceYuan: i.N.price((0, i.k)(n, 'skuList[0].price'), 100),
                                skuList: n.skuList || [],
                                videoList: n.videoList || [],
                                picUrlList: r,
                                formatPicUrlList: r.map(i.$)
                            }
                        )
                    });
                }
            }
        );
    }),
    computeAuth() {
        var { hasGoodsCoupon: t, hasEnoughPoint: i, remainQuantity: o, authResult: e = {} } = this;
        Object.assign(e, {
            noQuantity: !(o > 0),
            canCreateOrder: !!t,
            canAndShouldExchangeCoupon: !(t || !i),
            notEnoughPoint: !(t || i)
        });
        this.setData({
            authResult: e
        });
    },
    computeConfirmBtnText() {
        var { authResult: t = {} } = this;
        var { confirmBtnText: i } = this;
        t.canCreateOrder ? (i = '立即下单') : t.noQuantity || t.canAndShouldExchangeCoupon ? (i = '立即兑换') : t.notEnoughPoint && (i = '积分不足，去下单赚积分');
        this.setData({
            confirmBtnText: i
        });
    },
    computeConfirmBtnStatus() {
        var { authResult: t = {} } = this;
        this.setData({
            disableConfirmBtn: (t.noQuantity || t.notEnoughPoint) && !t.canCreateOrder
        });
    },
    handleChangeSwiper(t) {
        var { current: o } = (0, i.g)(t);
        this.setData({
            curGoodsPicIndex: o
        });
    },
    previewImage(t) {
        var { index: o } = (0, i.g)(t);
        var { picUrlList: e = [] } = this.pointGoodsInfoWithSkuVo || {};
        uni.previewImage({
            current: (0, i.$)(e[o]),
            urls: e.map(i.$)
        });
    },
    handleConfirm() {
        var { authResult: t } = this;
        t.canCreateOrder
            ? this.navToOrderCheckout()
            : t.noQuantity
            ? (0, i.h)({
                  title: '奖品被兑换完了，去提醒团长添加吧~',
                  icon: 'none'
              })
            : t.canAndShouldExchangeCoupon
            ? this.showExchangeAwardDialog()
            : t.notEnoughPoint
            ? this.navToCaptainHomePage()
            : this.showExchangeAwardDialog();
    },
    navToCaptainHomePage() {
        (0, i.O)({
            url: i.L.captain,
            params: {
                user_no: this.ownerUserNo
            }
        });
    },
    navToOrderCheckout(t) {
        var { isRedirect: o = false } = void 0 === t ? {} : t;
        var { pointGoodsInfoWithSkuVo: e = {}, currPayPrice: a } = this;
        (o ? i.dz : i.O)({
            url: i.L.orderCheckout,
            params: {
                collection_activity_no: this.activityNo
            },
            success: () => {
                i.J.trigger('acceptSkus', [
                    {
                        goodsId: e.goodsId,
                        goodsNum: 1,
                        skuId: (e.skuList[0] || {}).skuId,
                        skuPrice: a
                    }
                ]);
            }
        });
    },
    h5RedirectToOrderCheckout() {
        i.J.trigger('acceptSkus', [
            {
                goodsId: parseInt(this.$query.goods_id, 10),
                goodsNum: 1,
                skuId: parseInt(this.$query.sku_id, 10)
            }
        ]);
        (0, i.dz)({
            url: i.L.orderCheckout,
            params: {
                collection_activity_no: this.$query.collection_activity_no
            }
        });
    },
    showExchangeAwardDialog() {
        this.setData({
            exchangeAwardDialogVisible: true
        });
    },
    hideExchangeAwardDialog() {
        this.setData({
            exchangeAwardDialogVisible: false
        });
    },
    handleExchangeAward: (0, i.t)(
        (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                (0, e.a$)({
                    data: {
                        ownerUserNo: that.ownerUserNo,
                        prizeNo: that.prizeNo
                    }
                }).catch(i.e),
                function (i) {
                    if (i && i.success) {
                        that.hideExchangeAwardDialog();
                        that.navToOrderCheckout({
                            isRedirect: true
                        });
                    }
                }
            );
        }),
        1500
    )
});
</script>
<style>
.fnc {
    position: relative;
}
.fnc .kr {
    height: 750rpx;
}
.fnc .kr .aco {
    display: block;
    height: 100%;
    width: 100%;
}
.fnc .fnd {
    background: rgba(0, 0, 0, 0.36);
    border-radius: 18rpx;
    bottom: 24rpx;
    color: #fff;
    font-size: 24rpx;
    line-height: 1;
    padding: 6rpx 10rpx;
    position: absolute;
    right: 24rpx;
}
.fne {
    background-color: #fff;
    margin-bottom: 24rpx;
    padding: 30rpx 32rpx 32rpx;
}
.fne .fnf {
    justify-content: space-between;
}
.fne .fnf,
.fne .fnf .fng {
    align-items: flex-end;
    display: flex;
}
.fne .fnf .fng,
.fne .fnf .fng .qb {
    transform: translate(0, 2rpx);
}
.fne .fnf .fng .qb {
    color: #ff6722;
    line-height: 1;
}
.fne .fnf .fng .qb .acl {
    font-size: 26rpx;
}
.fne .fnf .fng .qb .dj {
    font-family: ktt-number;
    font-size: 48rpx;
}
.fne .fnf .fng .qb .fnh {
    font-size: 32rpx;
    padding-left: 8rpx;
}
.fne .fnf .fng .fni {
    padding-left: 16rpx;
    text-decoration: line-through;
}
.fne .fnf .fng .fni,
.fne .fnf .fnj {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.fne .fnk {
    padding-top: 10rpx;
}
.fne .fnk .fnl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.fne .fnm {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 46rpx;
    overflow: hidden;
    padding: 24rpx 0 0;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.z_ {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.z_ .fnn {
    font-size: 32rpx;
    line-height: 32rpx;
}
.z_ .fnn,
.z_ .fno {
    color: #151516;
    padding: 32rpx;
}
.z_ .fno {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 28rpx;
    line-height: 40rpx;
}
.z_ .fnp {
    height: 470rpx;
    margin-top: 24rpx;
}
.z_ .fnq image {
    display: block;
    width: 100%;
}
.zu {
    height: 184rpx;
}
.tl {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 99;
}
.tl .btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.tl .btn.b {
    opacity: 0.5;
}
.fnr {
    background-color: #fff;
    border-radius: 20rpx;
    overflow: hidden;
    width: 580rpx;
}
.fnr text {
    color: #ff6722;
}
.fnr .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    padding: 48rpx 0 24rpx;
}
.fnr .dl,
.fnr .t {
    text-align: center;
}
.fnr .dl {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 0 32rpx 48rpx;
}
.fnr .cl5 {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
}
.fnr .cl5 .btn {
    flex: 1;
    font-size: 34rpx;
    height: 100%;
    line-height: 112rpx;
    text-align: center;
}
.fnr .cl5 .btn:not(:first-child) {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
}
.fnr .lm {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.fnr .u6 {
    color: #9c9c9c;
}
</style>
