<template>
    <view>
        <v :class="'auf ' + (transparent ? 'aup' : '') + ' ' + (shoppingCartVisible ? 'ej' : '') + ' ' + (isB ? 'auq' : '') + ' auh'">
            <v class="aug"></v>
            <v class="aui">
                <v @tap.native="goActivityOwnerHome" class="auj" v-if="showCaptainEntry">
                    <g externalClass="auk" src="https://promotion.pddpic.com/promo/ktt/wx/d82d.png.slim.png"></g>
                    <v class="aut">主页</v>
                </v>
                <v @tap.native="goToMyOrderListOfActivity" :class="'auj ' + (isLocalLivingActivity ? 'aur' : '')" v-if="showOrderEntry">
                    <g externalClass="auk" src="https://promotion.pddpic.com/promo/ktt/wx/1d48.png.slim.png"></g>
                    <v class="aut">订单</v>
                </v>
                <v class="avz" v-if="showShopCartEntry">
                    <v @tap.native="toggleShoppingCart" class="auj shop-cart-external-class auw">
                        <g externalClass="auk" src="https://promotion.pddpic.com/promo/ktt/wx/7b44.png.slim.png"></g>
                        <v class="aut">购物车</v>
                        <v :class="'__count-tag count-tag-external-calss ' + (totalCount ? '' : 'auu') + ' ' + (totalCount > 99 ? 'auv' : '')">
                            {{ totalCount > 99 ? '99+' : totalCount }}
                        </v>
                    </v>
                </v>
                <v @tap.native="handleAcgSchedule" class="auj" v-if="isAcgActivity && !isB">
                    <g externalClass="auk" src="https://promotion.pddpic.com/promo/ktt/wx/e1a5.png.slim.png"></g>
                    <v class="aut">排表</v>
                </v>
                <block v-if="status === ActivityStatus.DOING">
                    <v
                        @tap.native="handleSubmit"
                        :class="'aux ' + (hasDoubleElevenActivity ? 'avw' : '') + ' ' + (isAcgActivity ? 'avx' : '')"
                        :style="recMoreisDisableBtn ? 'opacity:0.55' : ''"
                        v-if="isActivityC"
                    >
                        <v class="avy" v-if="hasDoubleElevenActivity"></v>
                        <v
                            class="auz"
                            v-if="
                                participateCount >= 6 &&
                                avatarPool &&
                                avatarPool.length > 0 &&
                                !recMoreisDisableBtn &&
                                !tools.isOverMaxLength(couponPrice ? payPrice : currentPrice, couponPrice)
                            "
                        >
                            <dm :avatarPool="avatarPool" :collectionActivityNo="collectionActivityNo" maxLoopNums="6" :showAnimation="showAnimation"></dm>
                        </v>
                        <v :class="'aum ' + (participateCount < 6 ? 'au0' : '')">
                            <v class="au9" v-if="totalCount">
                                <v class="au-" v-if="minPrice && needsCheckMinPrice && currentPrice < minPrice">
                                    <dn :price="currentPrice"></dn>
                                </v>
                                <block v-else>
                                    <v class="au_" v-if="couponPrice">券后</v>
                                    <v class="au-">
                                        <dn :price="couponPrice ? payPrice : currentPrice"></dn>
                                    </v>
                                    <v class="ava" v-if="couponPrice">共优惠¥{{ couponPrice }}</v>
                                </block>
                            </v>
                            <v class="au9" v-else-if="beforePayPrice">
                                <v class="au_">券后</v>
                                <v class="au-">
                                    <dn :price="beforePayPrice / 100"></dn>
                                </v>
                            </v>
                            <v class="au1">
                                <v :class="'aun ' + (totalCount || beforePayPrice ? 'j5' : '') + ' '">
                                    <e useNew @onImpr="se">
                                        <block v-if="isAcgActivity">跟团下单</block>
                                        <block v-else-if="couponPrice && totalCount">立即抢购</block>
                                        <text :class="submitButtonText === '选商品跟团' && (hotSaleCnt || tools.isLess24Hr(endTime, serverTime)) ? 'auo' : ''" v-else>
                                            {{ submitButtonText }}
                                        </text>
                                    </e>
                                </v>
                                <block v-if="!isAcgActivity">
                                    <v class="au4" v-if="hotSaleCnt">今日热卖{{ tools.getFmtSaleStr(hotSaleCnt) }}件</v>
                                    <v class="au3 au6" v-else-if="tools.isLess24Hr(endTime, serverTime)">
                                        还剩
                                        <q @activityStop="handleActivityEnd" :endTime="endTime" secAccuracy="1" timeWrapStyle="au7"></q>
                                    </v>
                                    <block v-else-if="participateCount >= 3">
                                        <v class="au3" v-if="totalCount">
                                            <text class="ka">{{ tools.getFmtSaleStr(participateCount) }}</text>
                                            人跟团
                                        </v>
                                        <v class="au4" v-else-if="beforePayPrice">{{ tools.getFmtSaleStr(participateCount) }}人跟团</v>
                                    </block>
                                </block>
                            </v>
                            <v class="au2" v-if="!totalCount && participateCount >= 3 && !recMoreisDisableBtn && !beforePayPrice">
                                {{ tools.getFmtSaleStr(participateCount) }}人已跟团
                            </v>
                        </v>
                    </v>
                    <v @tap.native="handleSubmit" :class="'avb ' + (hasDoubleElevenActivity ? 'avw' : '') + ' ' + (isAcgActivity ? 'avx' : '')" v-else>
                        <v class="avy" v-if="hasDoubleElevenActivity"></v>
                        <v class="avc" v-else-if="orderTagAtmosphereInfo">{{ orderTagAtmosphereInfo }}</v>
                        <v class="avj" v-if="ableRecMoreActivity">
                            <e useNew log="8579443">查看更多好团</e>
                        </v>
                        <block v-else>
                            <v :class="'avd ' + (couponPrice ? 'ave' : '')" v-if="showTotalAmount">
                                <block v-if="minPrice && needsCheckMinPrice && currentPrice < minPrice">
                                    <v class="b5">¥{{ currentPrice }}</v>
                                    <v class="avh">起购价¥{{ minPrice }}</v>
                                </block>
                                <block v-else>
                                    <v class="avf" v-if="couponPrice">券后</v>
                                    <v class="b5">¥{{ couponPrice ? payPrice : currentPrice }}</v>
                                    <v class="avg" v-if="couponPrice">({{ hasDoubleElevenActivity ? '立减' : '已优惠' }}¥{{ couponPrice }})</v>
                                </block>
                            </v>
                            <v class="avj">
                                <e useNew @onImpr="se">
                                    <block v-if="isAcgActivity">跟团下单</block>
                                    <block v-else-if="hasDoubleElevenActivity || couponPrice">立即抢购</block>
                                    <block v-else>{{ submitButtonText }}</block>
                                </e>
                            </v>
                        </block>
                    </v>
                </block>
                <v @tap.native="parseEventDynamicCode($event, lessThan3Minutes ? '' : 'subscribeActivityStart')" class="avb" v-else>
                    <v class="avk">
                        <v class="avl">距开始</v>
                        <q notStart @activityStart="handleActivityStart" :endTime="endTime" :startTime="startTime" stressStyle="_n" timeWrapStyle="avm"></q>
                    </v>
                    <v :class="'avn ' + (lessThan3Minutes ? 'avp' : '')">
                        <v class="avo" v-if="lessThan3Minutes">未开始</v>
                        <v :class="'avq ' + (isSubscribed ? 'avr' : '')" v-else>
                            <v :class="'avt ' + (isSubscribed ? 'has-remind-info' : '')">
                                <v class="avv" v-if="!isSubscribed"></v>
                                <v class="avu">{{ isSubscribed ? '已提醒' : '提醒我' }}</v>
                            </v>
                            <text class="avs" v-if="isB">{{ subscribedNum }}人已订阅</text>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_e from '../../e/b1/b';
import dm from './cb';
import q from '../../e/eg/b';
import dn from './d1';
import g from '../../e/bz/d';
import a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    externalClasses: ['shop-cart-external-class', 'count-tag-external-calss'],
    b: [t.cj],
    hasCpAutoEmit: false,
    p: {
        shoppingCartVisible: [2, false],
        totalCount: [1, 0],
        currentPrice: [1, 0],
        minPrice: [1, 0],
        needsCheckMinPrice: [2, false],
        recMoreisDisableBtn: [2, false],
        submitButtonText: [0, '跟团购买'],
        status: [1, t.M.DOING],
        endTime: [1, 0],
        startTime: [1, 0],
        serverTime: [1, 0],
        lessThan3Minutes: [2, false],
        isSubscribed: [2, false],
        isB: [2, false],
        subscribedNum: [1, 0],
        shopCartBarEmptyText: [0, ''],
        transparent: [
            2,
            false,
            function (t, i) {
                if (t && !i) {
                    this.se();
                }
            }
        ],
        showOrderEntry: [2, false],
        showShopCartEntry: [2, false],
        showCaptainEntry: [2, true],
        couponPrice: [1, 0],
        payPrice: [1, 0],
        orderPrice: [1, 0],
        purchasedNum: [1, 0],
        showTotalAmount: [2, true],
        isActivityC: [2, false],
        isLocalLivingActivity: [2, false],
        orderTagAtmosphereInfo: [0, ''],
        hasDoubleElevenActivity: [2, false],
        hotSaleCnt: [1, 0],
        participateCount: [1, 0],
        inActivity: [2, false],
        ableRecMoreActivity: [2, false],
        showAnimation: [2, true],
        collectionActivityNo: [0, ''],
        followOrderChainList: [
            4,
            [],
            function (t) {
                var i = t.map((t) => t.avatar).filter((t) => !!t);
                if (i.length > 0) {
                    this.s({
                        avatarPool: i
                    });
                }
            }
        ],
        organizer: [
            3,
            void 0,
            function (t) {
                if (t && t.avatar) {
                    this.s({
                        avatarHome: t.avatar
                    });
                }
            }
        ],
        subActivityType: [
            1,
            t.S.NORMAL,
            function (i) {
                this.s({
                    isAcgActivity: i === t.S.ACG_GOODS
                });
            }
        ],
        groupFmtPrice: String,
        totalGoodsCnt: Number,
        goodsCalDiscountPriceInfo: [
            3,
            {},
            function (i) {
                var e = (0, t.k)(i, 'priceInfo.payPrice');
                this.s({
                    beforePayPrice: e
                });
            }
        ]
    },
    d: {
        ActivityStatus: t.M,
        drawInvalidList: ['已完成购买', '已参与抽奖', '未抽中购买资格', '未参与'],
        lotteryText: '',
        showNewStyle: true,
        avatarPool: [],
        avatarHome: '',
        isAcgActivity: false,
        beforePayPrice: 0
    },
    m: {
        goToMyOrderListOfActivity() {
            this.t('goToMyOrderListOfActivity');
        },
        goActivityOwnerHome() {
            this.t('goActivityOwnerHome');
        },
        toggleShoppingCart() {
            this.t('toggleShoppingCart', {
                isFromBar: true
            });
        },
        handleSubmit() {
            this.t('handleSubmit');
        },
        handleActivityStart() {
            this.t('handleActivityStart');
        },
        subscribeActivityStart() {
            this.t('subscribeActivityStart');
        },
        handleActivityEnd() {
            this.t('activityStop', {
                endTime: this.endTime
            });
        },
        se() {
            var { transparent: i, isActivityC: e } = this;
            if (!i && e) {
                this.$impr({
                    page_el_sn: 2544664,
                    extParams: {
                        activity_no: (0, t.k)(this.$currentPage, '$query.collection_activity_no')
                    }
                });
            }
        },
        handleAcgSchedule() {
            this.t('handleAcgSchedule');
        }
    }
});
</script>
<style>
.auf {
    background-color: #fff;
}
.auf .aug {
    background-color: rgba(0, 0, 0, 0.03);
    height: 1px;
    position: absolute;
    top: 0;
    width: 212rpx;
}
.auf.auh .aui .auj {
    width: 94rpx;
}
.auf.auh .aui .auj .auk {
    height: 48rpx;
    width: 48rpx;
}
.auf.auh .aum .aun {
    font-size: 34rpx;
    font-weight: 500;
}
.auf.auh .aum .aun.j5 {
    color: hsla(0, 0%, 100%, 0.85);
    font-size: 24rpx !important;
    font-weight: 500;
}
.auf.auh .aum .aun .auo {
    font-size: 30rpx !important;
}
.aup {
    bottom: 138rpx;
    display: none;
    opacity: 0;
    position: absolute;
}
.aup.auq {
    bottom: 116rpx;
}
.aup {
    left: 0;
    pointer-events: none;
    width: 100vw;
}
.aup.ej {
    bottom: 0;
}
.aui {
    display: flex;
    height: 108rpx;
}
.aui .auj {
    align-items: center;
    display: flex;
    flex-direction: column;
    position: relative;
    width: 100rpx;
}
.aui .auj.aur {
    width: 200rpx;
}
.aui .auj .auk {
    background-size: contain;
    height: 40rpx;
    margin-top: 18rpx;
    width: 40rpx;
}
.aui .auj .aut {
    color: #58595b;
    font-size: 26rpx;
    line-height: 44rpx;
}
.aui .auj .__count-tag {
    align-items: center;
    background: #fa5151;
    border: 1px solid #fff;
    border-radius: 40rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    justify-content: center;
    left: 50%;
    line-height: 24rpx;
    min-width: 40rpx;
    padding: 6rpx 8rpx;
    position: absolute;
    text-align: center;
    top: 0;
}
.aui .auj .__count-tag.auu {
    opacity: 0;
}
.aui .auj .__count-tag.auv {
    left: unset;
    right: 0;
}
.aui .auw {
    margin-right: 8rpx;
}
.aui .aux {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    display: flex;
    flex-grow: 1;
    justify-content: center;
    position: relative;
}
.aui .aux .auz {
    flex-shrink: 0;
    margin-right: 16rpx;
}
.aui .aux .aum.au0 {
    flex-direction: column;
    justify-content: center;
}
.aui .aux .aum .au1,
.aui .aux .aum.au0 {
    align-items: center;
    display: flex;
}
.aui .aux .aum .aun {
    flex-shrink: 0;
    font-size: 36rpx;
    line-height: 1;
}
.aui .aux .aum .aun.j5 {
    font-size: 28rpx;
}
.aui .aux .aum .au2 {
    color: hsla(0, 0%, 100%, 0.8);
    font-size: 28rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.aui .aux .aum .au3 {
    align-items: center;
    display: inline-flex;
    line-height: 24rpx;
    margin-left: 8rpx;
    padding: 4rpx;
}
.aui .aux .aum .au3,
.aui .aux .aum .au4 {
    background: #ff8f2e;
    border-radius: 4rpx;
    color: #fff;
    font-size: 22rpx;
}
.aui .aux .aum .au4 {
    height: 30rpx;
    line-height: 30rpx;
    margin-left: 12rpx;
    padding-left: 4rpx;
    padding-right: 4rpx;
    text-align: center;
}
.aui .aux .aum .au6 {
    min-width: 168rpx;
}
.aui .aux .aum .au6 .au7 {
    color: #fff;
    display: flex;
    font-size: 22rpx;
    justify-content: center;
    line-height: 24rpx;
}
.aui .aux .aum .au9 {
    align-items: baseline;
    color: #fff;
    display: flex;
    margin-bottom: 12rpx;
}
.aui .aux .aum .au9 .au_ {
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-right: 4rpx;
    transform: translateY(-2rpx);
}
.aui .aux .aum .au9 .au- {
    align-items: flex-end;
    display: flex;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 1;
}
.aui .aux .aum .au9 .ava {
    color: #fff;
    font-size: 24rpx;
    font-weight: 500;
    line-height: 1;
    margin-left: 4rpx;
    transform: translateY(-2rpx);
}
.aui .aux .aum .ka {
    font-family: ktt-number;
    font-weight: 700;
}
.aui .avb {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: center;
    position: relative;
}
.aui .avb .avc {
    background-color: #ff7622;
    border-bottom-left-radius: 14rpx;
    color: #fff;
    font-size: 20rpx;
    line-height: 1;
    padding: 8rpx;
    pointer-events: none;
    position: absolute;
    right: 0;
    top: 0;
}
.aui .avb .avd {
    display: flex;
    margin-bottom: 8rpx;
}
.aui .avb .avd.ave {
    align-items: baseline;
    margin-bottom: 12rpx;
}
.aui .avb .avd.ave .b5 {
    position: relative;
    top: 1px;
}
.aui .avb .avd .avf {
    color: #fff;
    font-size: 28rpx;
    line-height: 1;
}
.aui .avb .avd .avg {
    color: #fff;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.aui .avb .avd .b5 {
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 36rpx;
}
.aui .avb .avd .avh {
    font-size: 20rpx;
    line-height: 20rpx;
    margin-left: 4rpx;
    margin-top: 12rpx;
}
.aui .avb .avj {
    font-size: 34rpx;
    line-height: 34rpx;
}
.aui .avb .avk {
    display: flex;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-bottom: 8rpx;
}
.aui .avb .avk .avl {
    margin-right: 8rpx;
}
.aui .avb .avk ._n,
.aui .avb .avk .avm {
    color: #fff;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 28rpx;
}
.aui .avb .avk ._n {
    min-width: 34rpx;
}
.aui .avb .avn {
    align-items: center;
    display: flex;
    justify-content: center;
}
.aui .avb .avn .avo {
    color: #fff;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 34rpx;
}
.aui .avb .avn .avp {
    background: var(--theme-color-green, #07c160);
    opacity: 0.3;
}
.aui .avb .avn .avp .avo {
    color: #fff;
}
.aui .avb .avn .avq {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-right: 8rpx;
}
.aui .avb .avn .avq.avr .avs,
.aui .avb .avn .avq.avr .avt .avu {
    opacity: 0.6;
}
.aui .avb .avn .avq .avv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/353b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-right: 4rpx;
    width: 48rpx;
}
.aui .avb .avn .avq .avs {
    background-color: #06a652;
    border-radius: 4rpx;
    color: #fff;
    font-size: 20rpx;
    font-weight: 400;
    line-height: 26rpx;
    margin-left: 8rpx;
    margin-top: 8rpx;
    padding: 0 4rpx;
}
.aui .avb .avn .avq .avt {
    align-items: center;
    display: flex;
}
.aui .avb .avn .avq .avt .avu {
    color: #fff;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 34rpx;
}
.aux.avw,
.avb.avw {
    background: linear-gradient(#ff1239, #ff9500);
    background-image: linear-gradient(140deg, #ff1239, #ff9500);
}
.aux.avx,
.avb.avx {
    background: linear-gradient(#bc8eff, #7b4eff);
    background-image: linear-gradient(90deg, #bc8eff 3%, #7b4eff);
}
.aux .avy,
.avb .avy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/mht/5ebd07.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 68rpx;
}
.avz {
    position: relative;
}
</style>
