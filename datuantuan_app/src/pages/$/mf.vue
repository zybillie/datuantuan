<template>
    <view>
        <p show slow @close="handleClose($event, { elSn: trackingInfo.CHECKOUT_PANEL_CLOSE_BTN })" :customIndex="customIndex" :data-el-sn="trackingInfo.CHECKOUT_PANEL_CLOSE_BTN">
            <e
                useNew
                @onImpr="handleImpr($event, { elSn: trackingInfo.MULTI_SKU_CHECKOUT_PANEL })"
                :data-el-sn="trackingInfo.MULTI_SKU_CHECKOUT_PANEL"
                observerClass="br4"
                slot="body"
            >
                <d4 :barrageList="util.getBarrageList(barrageList, promiseList)" @onClose="handleClose" defaultBarrage="跟团购买"></d4>
                <scroll-view scrollWithAnimation scrollY class="scroll-container" id="multiSkuCheckoutScrollView" :scrollIntoView="scrollIntoId">
                    <v class="bj5">
                        <v
                            @tap.native="setDataBooleanChange($event, { path: 'showDroneGoodsDialog' })"
                            class="aye"
                            data-path="showDroneGoodsDialog"
                            v-if="showGoodsInfo.isDroneGoods"
                        >
                            <v class="left">北京市区域内禁止租、售无人驾驶航空器</v>
                            <v class="ayg">详情</v>
                        </v>
                        <v class="bjw" v-else-if="followTips">团长温馨提示：{{ followTips }}</v>
                        <v @tap.native="mB" class="aye" v-else-if="firstOrderServicePromiseText && expressType === EXPRESS_TYPE.express">
                            <v class="left">
                                <a src="wx/2c47" vClass="br8"></a>
                                <text>首单无忧：{{ firstOrderServicePromiseText }}</text>
                            </v>
                            <a src="wx/b64f" vClass="d"></a>
                        </v>
                        <v class="aye" v-else-if="promiseTips && expressType === EXPRESS_TYPE.express">
                            <v class="ayf"></v>
                            {{ promiseTips }}
                        </v>
                    </v>
                    <fz
                        smallSize
                        :addressInfoVo="addressInfoVo"
                        @changeMentionAddress="changeMentionAddress"
                        @changeRelativesAddress="changeRelativesAddress"
                        @chooseAddress="chooseAddress"
                        @removeRelativesAddress="removeRelativesAddress"
                        @change="c4"
                        :cityDeliveryDesc="cityDeliveryDesc"
                        :expressList="expressList"
                        :expressType="expressType"
                        :gapHeightRpx="0"
                        :intraCityDeliveryCostDesc="intraCityDeliveryCostDesc"
                        :relativesAddressInfo="relativesAddressInfo"
                        :selfAddressInfo="selfAddressInfo"
                        :showAddressSelector="showAddressSelector"
                        :subActivityType="activityInfo.subActivityType"
                        :supportBuyForRelatives="supportBuyForRelatives && !isMultiSku"
                        :trackingInfo="trackingInfo"
                    ></fz>
                    <fv @update="dP" :realNameCardInfo="realNameCardInfo" v-if="needIdCard"></fv>
                    <fl
                        smallAddress
                        :addressInfo="selfAddressInfo"
                        @chooseAddress="chooseAddress"
                        @customImgChange="handleCustomImgChange"
                        @inputChange="handleInput"
                        @openCustomSelectPanel="openCustomSelectPanel"
                        :displayCustomList="displayCustomList"
                        :expressType="expressType"
                        externalClass="br6"
                        headTitleClass="br7"
                        :showAddressSelector="showAddressSelector"
                        :trackingInfo="trackingInfo"
                    ></fl>
                    <v class="br9">
                        <v class="br_">
                            <v class="bn9" v-if="relativesSkuGoodsList.length">
                                寄给
                                <v :class="'bmo ' + (selfAddressInfo.name ? '' : 'bn_')">{{ selfAddressInfo.name || '' }}</v>
                                的商品
                            </v>
                            <gf
                                :afterDiscountPriceYuan="relativesSkuGoodsList.length ? '' : afterDiscountPriceYuan"
                                @handlePreviewSkuImage="handlePreviewSkuImage($event, { listName: 'skuGoodsList' })"
                                @onCountChange="handleCountBlur($event, { listName: 'skuGoodsList' })"
                                @onDecrease="handleCountDecrease($event, { listName: 'skuGoodsList' })"
                                @onIncrease="handleCountIncrease($event, { listName: 'skuGoodsList' })"
                                @onShareGoods="mC($event, { listName: 'skuGoodsList' })"
                                data-list-name="skuGoodsList"
                                :goods="skuGoodsList[0]"
                                :goodsInfo="goodsMap[showGoodsInfo.goodsId]"
                                :hasCouponDiscount="hasCouponDiscount"
                                :index="0"
                                :isShare="isShare && canShareGoods"
                                :orderPriceYuan="relativesSkuGoodsList.length ? '' : orderPriceYuan"
                                :pageViewCount="pageViewCount"
                                :participateCount="participateCount"
                                :selectedSkusText="selectedSkusText"
                                :showGoodsInfo="showGoodsInfo"
                            ></gf>
                            <block v-if="relativesSkuGoodsList.length">
                                <v class="bn8"></v>
                                <v class="bn9">
                                    寄给
                                    <v class="bmo">{{ relativesAddressInfo.name || '' }}</v>
                                    的商品
                                </v>
                                <gf
                                    @handlePreviewSkuImage="handlePreviewSkuImage($event, { listName: 'relativesSkuGoodsList' })"
                                    @onCountChange="handleCountBlur($event, { listName: 'relativesSkuGoodsList' })"
                                    @onDecrease="handleCountDecrease($event, { listName: 'relativesSkuGoodsList' })"
                                    @onIncrease="handleCountIncrease($event, { listName: 'relativesSkuGoodsList' })"
                                    @onShareGoods="mC($event, { listName: 'relativesSkuGoodsList' })"
                                    data-list-name="relativesSkuGoodsList"
                                    :goods="item"
                                    :goodsInfo="goodsMap[item.goodsId]"
                                    :hasCouponDiscount="hasCouponDiscount"
                                    :index="index"
                                    :isShare="isShare && canShareGoods"
                                    :pageViewCount="pageViewCount"
                                    :participateCount="participateCount"
                                    :showGoodsInfo="showGoodsInfo"
                                    v-for="(item, index) in relativesSkuGoodsList"
                                    :key="index"
                                ></gf>
                            </block>
                            <gj
                                @handleUpdate="mD"
                                @openFirstRedpacket="openFirstRedpacket"
                                @openSuperiseRedpacket="openSuperiseRedpacket"
                                :mallCouponVO="mallCouponVO"
                                :redPacketInfo="redPacketInfo"
                                :validFirstCoupon="validFirstCoupon"
                                v-if="!isB"
                            ></gj>
                            <gh :displayPromotionList="displayPromotionList" :shippingFeeList="shippingFeeList" :totalPromotionPriceYuan="totalPromotionPriceYuan"></gh>
                        </v>
                        <v @tap.native="mE" class="azh" v-if="skuCertificationList.length">
                            <v class="azi"></v>
                            <v class="azj">
                                商品符合国家标准
                                <text>|</text>
                                已获得产品数字标识
                            </v>
                            <v class="azk"></v>
                        </v>
                        <e useNew :log="trackingInfo.SKU_SELECTOR" v-if="isMultiSku && showGoodsInfo.goodsId">
                            <d0
                                show
                                @onSelectedSkuIdChange="handleSelectedSkuIdChange($event, { tagId: 'sku-spec-selector' })"
                                :goodsInfo="showGoodsInfo"
                                id="sku-spec-selector"
                                :selectedSkuId="selectedSkuId"
                                :skuMap="showSkuMap"
                            ></d0>
                        </e>
                    </v>
                    <v style="margin-bottom: 16rpx" v-if="buyOneMoreSkuInfo && buyOneMoreSkuInfo.skuId && isMultiSku">
                        <gg
                            :activityInfo="buyOneMoreActivityInfo"
                            @switch="dE($event, { tagId: 'buyOneMoreGoodsCard' })"
                            @toggleSelect="dD($event, { tagId: 'buyOneMoreGoodsCard' })"
                            id="buyOneMoreGoodsCard"
                            :isSelected="buyOneMoreSelected"
                            :showSwitchBtn="buyOneMoreSkuList.length > 1"
                            :skuInfo="buyOneMoreSkuInfo"
                            :trackingInfo="trackingInfo"
                        ></gg>
                    </v>
                    <v class="am1" v-if="!pageDisplayInfo.disableRemark">
                        <text>备注</text>
                        <input @input="dS" :cursorSpacing="12" placeholder="请输入您需要备注的内容" placeholderClass="br-" :value="buyerMemo" />
                    </v>
                    <gi
                        isActivityC
                        @downloadVideo="eL"
                        :collectionActivityNo="activityNo"
                        :goodsInfo="showGoodsInfo"
                        :groupVideoDownloadMod="groupVideoDownloadMod"
                        :participateCount="participateCount"
                        :watermark="watermark"
                        v-if="showGoodsInfoDetail"
                    ></gi>
                    <v class="zu"></v>
                </scroll-view>
                <v class="fe">
                    <v @tap.native.stop.prevent="dO" class="bsa" v-if="buyOneMoreSkuInfo && buyOneMoreSkuInfo.skuId && showBuyOneMoreTip && isMultiSku">
                        <e useNew :log="trackingInfo.BUY_ONE_MORE_GUIDE_BTN" observerClass="bsb">
                            <v>
                                <text>顺手带一件，</text>
                                <text class="ep">¥</text>
                                <text class="ep azy">{{ buyOneMoreActivityInfo.goodsMap[buyOneMoreSkuInfo.goodsId].skuMap[buyOneMoreSkuInfo.skuId].fmtSkuPrice }}</text>
                                <text class="ep">元</text>
                                <text>便宜好物</text>
                            </v>
                            <v class="bsc"></v>
                        </e>
                    </v>
                    <v class="gr" v-if="util.showNoExpressTip(expressType, selfAddressInfo, ADDRESS_INVALID_TYPE, EXPRESS_TYPE)">该商品不支持配送到当前地址</v>
                    <v class="gr" v-else-if="util.showNoExpressTip(expressType, relativesAddressInfo, ADDRESS_INVALID_TYPE, EXPRESS_TYPE)">该商品不支持配送到当前地址</v>
                    <v class="gr" v-if="util.showLadderPriceTip(hasLadderPriceGoods)">本订单含参与阶梯价优惠商品，截团后为您退还阶梯价差价</v>
                    <bn @checkboxChange="checkboxChange" :checked="kttIsAgree" :isB="false" wrapStyle="padding: 24rpx"></bn>
                    <f2 isV2 @change="bN" :paymentList="customPaymentList" v-if="customPaymentList.length > 0"></f2>
                    <!-- parse <include src="me.wxml"></include> -->
                    <block>
                        <v class="bsd">
                            <e
                                useNew
                                @onImpr="handleImpr($event, { elSn: trackingInfo.ADD_SHOP_CART })"
                                @tap.native="mA($event, { elSn: trackingInfo.ADD_SHOP_CART })"
                                :data-el-sn="trackingInfo.ADD_SHOP_CART"
                                observerClass="bse"
                                v-if="!showGoodsInfo.goodsGroupPurchase && showShopCart"
                            >
                                <a src="wx/994a" vClass="az6"></a>
                                <v class="az7">加入购物车</v>
                            </e>
                            <e
                                useNew
                                @onImpr="handleImpr($event, { elSn: trackingInfo.CHECKOUT_SUBMIT_BTN })"
                                @tap.native="submit($event, { elSn: trackingInfo.CHECKOUT_SUBMIT_BTN })"
                                :data-el-sn="trackingInfo.CHECKOUT_SUBMIT_BTN"
                                :observerClass="
                                    'lf ' +
                                    ((needIdCard && !realNameCardInfo.cardSnapshotId) ||
                                    (!isZeroSignUpActivity && (!useOrderAmountVO || !orderAmountVO.orderAmount)) ||
                                    (expressType === EXPRESS_TYPE.express &&
                                        (selfAddressInfo.invalidType !== ADDRESS_INVALID_TYPE.VALID || relativesAddressInfo.invalidType !== ADDRESS_INVALID_TYPE.VALID))
                                        ? 'bjs'
                                        : '')
                                "
                                style="flex-grow: 1"
                            >
                                {{ pageDisplayInfo.payBtn }}
                                <v class="bq9" v-if="(useOrderAmountVO && orderAmountVO.orderAmount) || isZeroSignUpActivity">
                                    <dn :price="orderAmountVO.orderAmountYuan"></dn>
                                </v>
                            </e>
                            <v class="bjz" v-if="totalPromotionPrice > 0">
                                <a src="wx/c54a" vClass="gp"></a>
                                <text class="j0">已优惠¥{{ totalPromotionPriceYuan }}</text>
                            </v>
                            <block v-else>
                                <v class="bjz" v-if="skuGoodsList[0] && goodsMap[skuGoodsList[0].goodsId].skuMap[skuGoodsList[0].skuId].quantity <= 20">
                                    <a src="wx/becd" vClass="gp"></a>
                                    <text class="j0">最后{{ goodsMap[skuGoodsList[0].goodsId].skuMap[skuGoodsList[0].skuId].quantity }}件</text>
                                </v>
                                <v
                                    class="bjz"
                                    v-else-if="
                                        skuGoodsList[0] &&
                                        goodsMap[skuGoodsList[0].goodsId].skuMap[skuGoodsList[0].skuId].quantity > 20 &&
                                        goodsMap[skuGoodsList[0].goodsId].skuMap[skuGoodsList[0].skuId].quantity <= 50
                                    "
                                >
                                    <a src="wx/07eb" vClass="gp"></a>
                                    <text class="j0">马上卖完</text>
                                </v>
                                <v class="bjz" v-else-if="showGoodsInfo.goodsShowLabelForOrder[0].text === '即将截团'">
                                    <a src="wx/06f1" vClass="gp"></a>
                                    <text class="j0">即将截团</text>
                                </v>
                                <v class="bjz" v-else-if="groupServicePromiseInfo.deliveryTimeType === 100101 || groupServicePromiseInfo.deliveryTimeType === 100102">
                                    <a src="wx/3145" vClass="gp"></a>
                                    <text class="j0">{{ ExpressTypeMap[groupServicePromiseInfo.deliveryTimeType] }}内发货</text>
                                </v>
                                <v class="bjz" v-else-if="pageViewCount > 500">
                                    <a src="wx/d051" vClass="gp"></a>
                                    <text class="j0">{{ pageViewCount }}在抢</text>
                                </v>
                            </block>
                        </v>
                    </block>
                </v>
                <t bgColor="#fff"></t>
                <v @tap.native.stop.prevent="cX" class="bjt" v-if="showDisableOperateMask"></v>
            </e>
        </p>
        <fx
            :activityNo="activityNo"
            @back="back"
            @close="dr"
            @onShareOrderReport="onShareOrderReport"
            :displayType="displayType"
            :goodsInfo="firstLadderPriceGoods"
            :hasLadderPriceGoods="hasLadderPriceGoods"
            :ownerUserNo="ownerUserNo"
            :subActivityType="subActivityType"
            :subPopExtra="subPopExtra"
            :sucPopConfig="sucPopConfig"
            :wheelStyle="wheelStyle"
            v-if="paySuccessVisible"
        ></fx>
        <fq :activityList="multiActivityPaySuccessPop.activityList" @close="forwardOrderListToC" :tracking="trackingInfo" v-else-if="multiActivityPaySuccessPop.show"></fq>
        <fr @close="closePayTimeoutPop" v-if="payTimeoutVisible"></fr>
        <ft
            @closeOrder="closeOrderToPay"
            @goDetail="goDetailToPay"
            @reCheckout="reCheckoutToPay"
            @rePay="rePayToPay"
            :defaultAvatarList="waitToPaySaleTipMap[activityNo].avatarList"
            :endTime="waitToPayEndTime"
            :salesTip="waitToPaySaleTipMap[activityNo].salesTip"
            :trackingInfo="trackingInfo"
            v-if="showWaitToPayPop"
        ></ft>
        <ft
            @closeOrder="closeOrderToPay"
            @goDetail="goDetailToPay"
            @reCheckout="reCheckoutToPay"
            @rePay="rePayToPay"
            :endTime="waitToPayEndTime"
            :orderActivityList="multiActivityWaitToPayPop.orderActivityList"
            :trackingInfo="trackingInfo"
            :waitToPaySaleTipMap="waitToPaySaleTipMap"
            v-else-if="multiActivityWaitToPayPop.show"
        ></ft>
        <f1 :ownerUserNo="ownerUserNo" v-if="showWholesalerProtocolModal"></f1>
        <fu id="riskBigAmountPanel" :totalAmountYuan="orderAmountVO.orderAmount"></fu>
        <d3 @close="mz" :goodsInfo="showGoodsInfo" :selectedSkuId="skuGoodsList[0].skuId" :skuMap="showSkuMap" v-if="showSkuPreviewDialog"></d3>
        <fs
            @close="closeCustomSelectPanel"
            @selectOptionItem="selectOptionItem"
            :curCustomIndex="curCustomIndex"
            :optionList="curOptionList"
            :show="isShowCustomSelectPanel"
            :title="displayCustomList[curCustomIndex].name"
            :value="displayCustomList[curCustomIndex].value"
            v-if="isShowCustomSelectPanel"
        ></fs>
        <fy @cancel="c2" @confirm="chooseAddress" v-if="showChangeAddress"></fy>
        <a1 @close="hideAuthSignProtocol" @success="X" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
        <f4 @close="mB" :firstOrderPromiseInfo="firstOrderPromiseInfo" :show="showFirstOrderPanel" v-if="showFirstOrderPanel"></f4>
        <d6 @close="mE" :skuCertificationList="skuCertificationList" v-if="showSkuCertificationPanel"></d6>
        <d7 @close="setDataBooleanChange($event, { path: 'showDroneGoodsDialog' })" data-path="showDroneGoodsDialog" v-if="showDroneGoodsDialog"></d7>
        <!-- parse <include src="s.wxml"></include> -->
        <block>
            <d2
                @close="handleOperatePanelClose($event, { type: operatePanelType })"
                @onValueChange="handleOperateChange($event, { type: operatePanelType })"
                :data-type="operatePanelType"
                :disableScroll="operatePanelDisableScroll"
                :itemsClass="'__' + itemsClass"
                :operatePanelTheme="operatePanelTheme"
                :options="operatePanelOptions"
                :show="showOperatePanel"
                :showCancel="operatePanelShowCancel"
                :showGrayBottomLine="!!operatePanelTitle"
                :showSelectIcon="operatePanelSelectIcon"
                :title="operatePanelTitle"
                :value="operatePanelValue"
            ></d2>
        </block>
    </view>
</template>

<script>
import __wtu_imp_p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import bn from '../../d/o/a';
import fz from './l4';
import fx from './l6';
import fr from './l7';
import fl from './lz';
import f1 from './mc';
import fu from './l9';
import __wtu_imp_e from '../../e/b1/b';
import ft from './mb';
import gf from './ni';
import gg from './ng';
import fq from './m6';
import gh from './nf';
import d3 from './ei';
import d2 from '../../e/cs/a';
import fs from './l0';
import fy from './lw';
import a1 from '../../mainAsy/a/d';
import f2 from './cn';
import d0 from './mv';
import gi from './md';
import f4 from './by';
import dn from './d1';
import gj from './nj';
import d4 from './dv';
import d6 from './mt';
import d7 from './mq';
import fv from './l8';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var s = require('../../c');
var o = require('./fr.js');
var i = require('./f.js');
var t = require('./mp.js');
var r = require('./bp.js');
var a = require('./bq.js');
var l = require('./br.js');
var d = require('./lv.js');
var n = require('./bu.js');
var u = require('./lo.js');
var c = require('./bt.js');
var h = require('./bn.js');
var S = require('./ls.js');
var _ = require('./lr.js');
var p = require('./u.js');
var I = require('./y.js');
var O = require('./bo.js');
var E = require('./ht.js');
var k = require('./hu.js');
var g = {
    MULTI_SKU_CHECKOUT_PANEL: 8259537,
    CHECKOUT_PANEL_CLOSE_BTN: 8259674,
    CHECKOUT_SUBMIT_BTN: 8259676,
    ADD_SHOP_CART: 8259675,
    SKU_SELECTOR: 8259540,
    COUNT_EDITOR: 8259539,
    ADDRESS_SELECTOR: 8259538,
    orderSuccessDialogEle: 8259813,
    orderSuccessDialogShareEle: 8259814,
    paySuccessDialogCloseBtn: 8259828,
    TO_PAY_DIALOG: 8259829,
    TO_PAY_DIALOG_CANCEL: 8259831,
    TO_PAY_DIALOG_CONFIRM: 8259830,
    BUY_ONE_MORE_PROMOTION_BAR: 8496250,
    BUY_ONE_MORE_SELECTOR: 8496249,
    BUY_ONE_MORE_SERVER_RESPONSE: 8568791,
    BUY_ONE_MORE_SWITCH_BTN: 8672233,
    BUY_ONE_MORE_GUIDE_BTN: 8761129
};
(0, s.p)({
    b: [
        (0, s.bI)({
            mapState: {
                bUserInfo: s.bY
            }
        }),
        i.o,
        t.d,
        a.d,
        l.g,
        d.m,
        n.s,
        S.t,
        u.p,
        c.s,
        r.q,
        p.p,
        h.b,
        _.t,
        I.q,
        O.b,
        s.a
    ],
    p: {
        activityNo: [0, ''],
        lwOrderChance: [1, 0],
        wheelStyle: [1, o.W.wheel],
        barrageList: [4, []],
        participateCount: [1, 0],
        hasCouponDiscount: [2, false],
        pageViewCount: [1, 0],
        watermark: [3, {}],
        groupVideoDownloadMod: [2, false],
        servicePromiseInfo: [
            3,
            {},
            function (e) {
                var { groupServicePromiseInfo: s = {} } = e || {};
                this.s({
                    groupServicePromiseInfo: s
                });
            }
        ],
        redPacketInfo: [3, {}],
        mallCouponVO: [3, {}],
        endTime: [1, 0],
        startTime: [1, 0],
        canShareGoods: Boolean,
        showShopCart: Boolean,
        validFirstCoupon: Boolean,
        isB: Boolean
    },
    groupUserNo: '',
    recUniversalSrc: '',
    orderInfo: {},
    renderTk: {},
    d: {
        trackingInfo: g,
        selectedSkuId: '',
        selectedSkusText: '',
        useNewApi: true,
        groupServicePromiseInfo: {},
        showFirstOrderPanel: false,
        showGoodsInfo: {},
        customIndex: {
            'z-index': 9995
        },
        ExpressTypeEnum: E.E,
        ExpressTypeMap: k.E,
        showSkuCertificationPanel: false
    },
    attached() {
        var e;
        null === (e = this.init) || void 0 === e || e.call(this);
    },
    detached() {
        var e;
        null === (e = this.destroy) || void 0 === e || e.call(this);
    },
    m: {
        handleImpr(e) {
            var { elSn: o } = (0, s.g)(e);
            var { showGoodsInfo: i } = this;
            if (o) {
                this.$impr({
                    page_el_sn: o,
                    extParams: {
                        goods_list: [i.goodsId]
                    }
                });
            }
            if (o === g.MULTI_SKU_CHECKOUT_PANEL) {
                this.$impr({
                    page_el_sn: g.CHECKOUT_PANEL_CLOSE_BTN
                });
            }
        },
        handleClose() {
            s.J.triggerOnce(215);
        },
        mz(e) {
            var { skuId: o } = (0, s.g)(e);
            var i = {
                showSkuPreviewDialog: false
            };
            if (o) {
                Object.assign(i, {
                    selectedSkuId: o
                });
                this.handleSelectedSkuIdChange(e);
            }
            this.s(i);
        },
        handlePreviewSkuImage() {
            this.$click({
                page_el_sn: 9925430
            });
            this.s({
                showSkuPreviewDialog: true
            });
        },
        refreshSkuSelector() {
            var e;
            var s;
            null === (s = null === (e = this.zpSelectComponent('#sku-spec-selector')) || void 0 === e ? void 0 : e.initData) ||
                void 0 === s ||
                s.call(e, {
                    targetSelectSpecMap: {}
                });
        },
        handleSelectedSkuIdChange: (0, s._)(function (e) {
            var o;
            var that = this;
            var { selectedSkuId: t, selectedSkusText: r } = (0, s.g)(e);
            var { showGoodsInfo: a, skuGoodsList: l } = that;
            that.$click({
                page_el_sn: g.SKU_SELECTOR
            });
            if (!t || t !== that.selectedSkuId) {
                that.s({
                    selectedSkuId: t,
                    selectedSkusText: r,
                    skuGoodsList: t
                        ? [
                              {
                                  skuId: t,
                                  goodsId: a.goodsId,
                                  goodsNum: (0, s.k)(l, '0.goodsNum') || 1
                              }
                          ]
                        : []
                });
                return (0, s.D)(function () {
                    if (t) {
                        that.$showLoading();
                        return (0, s.f)(that.initLoadOcOrderInfo().catch(s.e), function () {
                            that.$hideLoading();
                        });
                    }
                    null === (o = that.clearSkuSelect) || void 0 === o || o.call(that, false);
                });
            }
        }),
        clearSkuSelect(s) {
            var o;
            var i;
            var t;
            if (void 0 === s) {
                s = true;
            }
            this.s(
                e(
                    e(
                        e(
                            {
                                selectedSkuId: ''
                            },
                            null === (o = this.formatTotalAmountData) || void 0 === o ? void 0 : o.call(this)
                        ),
                        null === (i = this.dh) || void 0 === i ? void 0 : i.call(this)
                    ),
                    null === (t = this.dB) || void 0 === t ? void 0 : t.call(this)
                ),
                () => {
                    var e;
                    if (s) {
                        null === (e = this.refreshSkuSelector) || void 0 === e || e.call(this);
                    }
                }
            );
        },
        mA() {
            var { skuGoodsList: s } = this;
            var { goodsId: o, skuId: i, goodsNum: t } = s[0] || {};
            this.$click({
                page_el_sn: g.ADD_SHOP_CART,
                extParams: e({}, this.getPayTrackingInfo())
            });
            i
                ? (this.handleClose(),
                  this.t('onSelectSku', {
                      selectedSkuId: i,
                      count: t,
                      goodsId: o,
                      clearBallAnimation: true
                  }))
                : this.$showToast({
                      title: '请选择商品规格'
                  });
        },
        mB() {
            this.s({
                showFirstOrderPanel: !this.showFirstOrderPanel
            });
        },
        mC() {
            this.t('onGoodsShare', {
                value: this.showGoodsInfo
            });
        },
        openSuperiseRedpacket() {
            this.t('openSuperiseRedpacket');
        },
        openFirstRedpacket() {
            this.t('openFirstRedpacket');
        },
        mD() {
            this.updateOrderAmount();
        },
        mE() {
            this.s({
                showSkuCertificationPanel: !this.showSkuCertificationPanel
            });
        }
    }
});
</script>
<style>
.br4 {
    background-color: #f0f0f0;
    position: relative;
    width: 100%;
}
.br4 .observer-line {
    background-color: #fff;
}
.br4 .scroll-container {
    height: calc(70vh - 108rpx);
    position: relative;
    width: 100%;
}
.br4 .scroll-container .bjw {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 1.5;
    overflow: hidden;
    padding: 18rpx 32rpx;
}
.br4 .scroll-container .br6 {
    margin-bottom: 0;
    position: relative;
}
.br4 .scroll-container .br6::before {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 2rpx;
    left: 32rpx;
    position: absolute;
    top: 0;
    width: 718rpx;
}
.br4 .scroll-container .br7 {
    font-size: 28rpx;
    font-weight: 400;
}
.br4 .scroll-container .aye {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 1;
    padding: 0 32rpx;
}
.br4 .scroll-container .aye .ayf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/998e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.br4 .scroll-container .aye .left {
    align-items: center;
    display: flex;
    flex-grow: 1;
}
.br4 .scroll-container .aye .left .br8 {
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.br4 .scroll-container .aye .left text {
    color: #ff6722;
    font-size: 26rpx;
    max-width: 628rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.br4 .scroll-container .aye .d {
    height: 26rpx;
    width: 26rpx;
}
.br4 .scroll-container .aye .ayg {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    width: 76rpx;
}
.br4 .scroll-container .azh {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.br4 .scroll-container .azh .azi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/391a66.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.br4 .scroll-container .azh .azj {
    color: #58595b;
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.br4 .scroll-container .azh .azj text {
    color: #d6d6d6;
}
.br4 .scroll-container .azh .azk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a53a1b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 28rpx;
}
.br4 .scroll-container .br9 {
    background-color: #fff;
    margin: 16rpx 0;
    width: 100%;
}
.br4 .scroll-container .br9 .br_ {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 0;
}
.br4 .scroll-container .br9 .bn9 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #151516;
    display: inline-flex;
    font-size: 28rpx;
    height: 52rpx;
    line-height: 1;
    margin-bottom: 24rpx;
    margin-left: 32rpx;
    padding: 0 16rpx;
}
.br4 .scroll-container .br9 .bn9 .bmo {
    font-weight: 700;
    margin: 0 8rpx;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.br4 .scroll-container .br9 .bn9 .bmo.bn_ {
    width: 2em;
}
.br4 .scroll-container .br9 .bn8 {
    background: rgba(0, 0, 0, 0.05);
    height: 2rpx;
    margin: 32rpx 0 32rpx 32rpx;
    width: 718rpx;
}
.br4 .scroll-container .am1 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: calc(100rpx * var(--ktt-font-scale, 1));
    justify-content: flex-start;
    line-height: calc(100rpx * var(--ktt-font-scale, 1));
    margin-bottom: 16rpx;
    padding-left: 30rpx;
    width: 100%;
}
.br4 .scroll-container .am1 text {
    color: #151516;
    font-size: calc(30rpx * var(--ktt-font-scale, 1));
    line-height: calc(100rpx * var(--ktt-font-scale, 1));
}
.br4 .scroll-container .am1 input {
    color: #58595b;
    font-size: calc(30rpx * var(--ktt-font-scale, 1));
    line-height: calc(50rpx * var(--ktt-font-scale, 1));
    margin-left: 30rpx;
    width: 548rpx;
}
.br4 .scroll-container .am1 .br- {
    color: #9c9c9c;
}
.br4 .scroll-container .zu {
    height: 1px;
    margin-top: 16rpx;
    width: 100%;
}
.br4 .fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    position: relative;
    width: 100%;
}
.br4 .fe .bsa {
    background-color: rgba(0, 0, 0, 0.7);
    border-radius: 8rpx;
    left: 50%;
    position: absolute;
    top: -32rpx;
    transform: translate(-50%, -100%);
}
.br4 .fe .bsa .bsb {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 54rpx;
    padding: 0 24rpx;
    white-space: nowrap;
}
.br4 .fe .bsa .ep {
    color: #ff6722;
    font-weight: 700;
}
.br4 .fe .bsa .ep.azy {
    font-family: ktt-number;
    font-weight: 400;
}
.br4 .fe .bsa .bsc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b068.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.br4 .fe .gr {
    background-color: rgba(255, 243, 206, 0.98);
    color: #ff6722;
    font-size: 26rpx;
    font-weight: 400;
    height: 58rpx;
    line-height: 58rpx;
    padding-left: 32rpx;
}
.br4 .bjt {
    background-color: initial;
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    z-index: 10;
}
.bsd {
    align-items: stretch;
    display: flex;
    height: 108rpx;
    position: relative;
}
.bsd .bjz {
    align-items: center;
    background: #ffef85;
    border-radius: 0 285.72rpx 285.72rpx 0;
    display: flex;
    position: absolute;
    right: 24rpx;
    top: -16rpx;
    z-index: 9;
}
.bsd .bjz .j0 {
    color: #ff6722;
    font-family: PingFangSC-Medium;
    font-size: 28rpx;
    height: 40rpx;
    line-height: 40rpx;
    padding-left: 4rpx;
    padding-right: 8rpx;
}
.bsd .bjz .gp {
    height: 40rpx;
    left: -36rpx;
    position: absolute;
    top: 0;
    width: 40rpx;
    z-index: 2;
}
.bsd .bse {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 100%;
    padding-top: 16rpx;
    width: 212rpx !important;
}
.bsd .bse .az6 {
    height: 40rpx;
    margin-bottom: 12rpx;
    width: 40rpx;
}
.bsd .bse .az7 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
}
.bsd .lf {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    display: flex;
    flex-grow: 1;
    font-size: 34rpx;
    font-weight: 700;
    height: 100%;
    justify-content: center;
    line-height: 1;
}
.bsd .lf.bjs {
    opacity: 0.5;
}
.bsd .lf .bq9 {
    margin-left: 8rpx;
}
</style>
