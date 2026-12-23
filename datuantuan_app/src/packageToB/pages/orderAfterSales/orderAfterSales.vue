<template>
    <view>
        <r style="display: contents">
            <el usePlace title="售后详情"></el>
            <v class="grq">
                <v class="after-sales-result" v-if="fetchSuccess">
                    <v @tap.native.stop.prevent="V1" class="b9e" v-if="orderInfo.platformTakeBackAmount > 0">
                        <v class="dd">
                            依据活动规则，该笔订单已回收{{ orderInfo.platformTakeBackAmountStr }}元。
                            <text class="bxs">费用疑问?</text>
                        </v>
                    </v>
                    <v class="grr" v-if="afterSalesDesc && subActivityType !== 9">
                        本单{{ afterSalesDesc }}，如对退款金额有疑问，可
                        <text @tap.stop.prevent="VZ" class="cmk">查看钱款去向</text>
                    </v>
                    <v class="grs" v-if="headerText">
                        <v class="df7">{{ headerText }}</v>
                        <v class="h1" v-if="subTitle">
                            {{ subTitle }}
                            <v @tap.native="iI" class="grt" v-if="isB && afterSalesInfo.afterSalesStatus === AFTER_SALES_STATUS.RETURN_GOODS_WAITING"></v>
                        </v>
                        <v class="gru" v-if="isBeforeSixMonth && isB">6个月前的订单</v>
                        <v class="h1" v-if="!isB && nextOperationExpireTime">
                            <text>请在</text>
                            <ug @onTimeEnd="handleCountDownEnd" :endTime="nextOperationExpireTime"></ug>
                            <text>内填写物流单号</text>
                            <text>，</text>
                            <text class="an6">超时未填写将关闭售后</text>
                        </v>
                        <v class="grv" v-if="isB && promiseAfterSale">
                            <v class="ayf"></v>
                            <v class="dx1">{{ promiseAfterSale }}售后</v>
                            <v @tap.native.stop.prevent="iJ" class="dux"></v>
                        </v>
                        <v class="grw" v-if="!isB && afterSalesInfo.afterSalesStatus === AFTER_SALES_STATUS.RETURN_GOODS_WAITING && afterSalesInfo.operationExtension.description">
                            <o :content="'退货说明：' + afterSalesInfo.operationExtension.description" :fontSizeRpx="26" :lineHeightRpx="34"></o>
                        </v>
                        <v class="grx" v-if="!isB && afterSalesInfo.afterSalesStatus === AFTER_SALES_STATUS.REFUSE && afterSalesInfo.operationExtension.description">
                            <o :fontSizeRpx="26" :lineHeightRpx="34">
                                <v slot="content" style="display: inline">
                                    <text class="gry">拒绝理由：</text>
                                    <v style="display: inline">{{ afterSalesInfo.operationExtension.description }}</v>
                                </v>
                                <v slot="content-observer" style="display: inline">
                                    <text class="gry">拒绝理由：</text>
                                    <v style="display: inline">{{ afterSalesInfo.operationExtension.description }}</v>
                                </v>
                            </o>
                        </v>
                    </v>
                    <uh
                        :afterSalesInfo="afterSalesInfo"
                        @addReturnExpress="addReturnExpress"
                        @clickPickUpCreate="clickPickUpCreate"
                        @clickPickUpDetail="clickPickUpDetail"
                        :pickUpInfo="pickUpInfo"
                        v-if="!isB && pickUpInfo.showPickUp"
                    ></uh>
                    <v class="grz" v-if="showAfterSalesDetail">
                        <v class="gr1 ciu" v-if="afterSalesInfo.returnGoodsLogisticsList.length || orderInfo.orderLogistics.length">
                            <v class="t">物流信息</v>
                            <v class="dd">
                                <block v-if="afterSalesInfo.returnGoodsLogisticsList.length">
                                    <v @tap.native.stop.prevent="V2" class="gr2">
                                        <v class="gr3">退货物流</v>
                                        <v class="gr4">
                                            查看
                                            <v class="ev"></v>
                                        </v>
                                    </v>
                                    <v @tap.native.stop.prevent="V2" class="gr5">
                                        <v class="gr6" v-for="(item, index) in afterSalesInfo.returnGoodsLogisticsList" :key="index">
                                            <v class="gr7">
                                                <v class="a27">
                                                    <v class="f1s">{{ item.company || '无配送方' }}：</v>
                                                    <v class="zi">{{ item.trackNo }}</v>
                                                </v>
                                                <v class="am2"></v>
                                                <v @tap.native.stop.prevent="V3($event, { trackNo: item.trackNo })" class="aj4" :data-track-no="item.trackNo"></v>
                                            </v>

                                            <v class="gr8">
                                                <v class="gr9">{{ (item.latestTrace && item.latestTrace.statusName) || '已发货' }}</v>
                                                <v class="am2"></v>
                                                <v class="gr_">
                                                    <v class="gr-">{{ (item.latestTrace && item.latestTrace.description) || '暂无物流信息' }}</v>
                                                    <v class="gsa" v-if="item.latestTrace && item.latestTrace.operationTime">{{ item.latestTrace.operationTime }}</v>
                                                </v>
                                            </v>
                                        </v>
                                    </v>
                                </block>
                                <v class="gsb" v-if="afterSalesInfo.returnGoodsLogisticsList.length && orderInfo.orderLogistics.length"></v>
                                <block v-if="orderInfo.orderLogistics.length">
                                    <v @tap.native.stop.prevent="V4" class="gr2">
                                        <v class="gr3">发货物流</v>
                                        <v
                                            @tap.native.stop.prevent="V5"
                                            class="zs"
                                            v-if="afterSalesInfo.returnGoodsLogisticsList.length && orderInfo.orderLogistics.length && !orderLogisticsExpend"
                                        >
                                            展开
                                            <v class="hy"></v>
                                        </v>
                                        <v class="gr4" v-else>
                                            查看
                                            <v class="ev"></v>
                                        </v>
                                    </v>
                                    <v @tap.native.stop.prevent="V4" class="gr5" v-if="orderLogisticsExpend || !afterSalesInfo.returnGoodsLogisticsList.length">
                                        <v class="gr6" v-for="(item, index) in orderInfo.orderLogistics" :key="index">
                                            <v class="gr7">
                                                <v class="a27">
                                                    <v class="f1s">{{ item.shippingCompany || '无配送方' }}：</v>
                                                    <v class="zi">{{ item.shippingNo }}</v>
                                                </v>
                                                <v class="am2"></v>
                                                <v @tap.native.stop.prevent="V3($event, { trackNo: item.shippingNo })" class="aj4" :data-track-no="item.shippingNo"></v>
                                            </v>

                                            <v class="gr8" v-if="isB ? orderInfo.showExpressTraceConfigOn : !orderInfo.logisticTraceShowStatus">
                                                <v class="gr9">{{ item.showTrace ? item.traceStatusName : '已发货' }}</v>
                                                <v class="am2"></v>
                                                <v class="gr_">
                                                    <v class="gr-">{{ item.description || '暂无物流信息' }}</v>
                                                    <v class="gsa" v-if="item.operationTime">{{ item.operationTime }}</v>
                                                </v>
                                            </v>
                                        </v>
                                    </v>
                                </block>
                            </v>
                        </v>
                        <v class="after-sales-suggest-handle ciu" v-if="afterSalesInfo.afterSalesStatus === AFTER_SALES_STATUS.HELP_SELL_AGREE && isB && subActivityType !== 9">
                            <v class="t">帮卖团长已同意</v>
                            <v class="dd">
                                <v class="ao5">
                                    <v class="d5p">退款金额：</v>
                                    <v class="cml aqw">￥{{ afterSalesInfo.operationExtension.refundAmountStr }}</v>
                                </v>
                                <v class="ao5" v-if="afterSalesInfo.operationExtension.description">
                                    <v class="d5p">退款说明：</v>
                                    <v class="cml">{{ afterSalesInfo.operationExtension.description }}</v>
                                </v>
                                <v class="ao5">
                                    <v class="d5p">处理时间：</v>
                                    <v class="cml">{{ afterSalesInfo.operationTimeStr }}</v>
                                </v>
                            </v>
                        </v>
                        <v class="after-sales-suggest-handle ciu" v-if="afterSalesInfo.afterSalesStatus === AFTER_SALES_STATUS.HELP_SELL_AGREE && isB && subActivityType === 9">
                            <v class="t">帮卖团长已同意</v>
                            <v class="dd">
                                <v class="ao5">
                                    <v class="d5p">申请商品：</v>
                                    <v class="cml">
                                        <v class="f1p" v-for="(item, index) in afterSalesInfo.acgOperationExtension.subExtensions" :key="index">
                                            <v class="f1q">
                                                {{ item.goodsName }}
                                                <text v-if="item.spec">({{ item.spec }}x{{ item.cancelNumber }}件)</text>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                                <v class="ao5" v-if="afterSalesInfo.operationExtension.description">
                                    <v class="d5p">退款说明：</v>
                                    <v class="cml">{{ afterSalesInfo.operationExtension.description }}</v>
                                </v>
                                <v class="ao5">
                                    <v class="d5p">处理时间：</v>
                                    <v class="cml">{{ afterSalesInfo.operationTimeStr }}</v>
                                </v>
                            </v>
                        </v>
                        <v class="f1o ciu" v-if="subActivityType !== 9">
                            <v class="t">团员申请{{ afterSalesInfo.applyType === REFUND_APPLY_TYPE.RETURN_GOODS ? '退货退款' : '退款' }}</v>
                            <v class="dd">
                                <v class="ao5">
                                    <v class="d5p">退款金额：</v>
                                    <v class="cml aqw">￥{{ afterSalesInfo.applyExtension.refundAmountStr }}</v>
                                </v>
                                <v class="ao5" v-if="afterSalesInfo.applyExtension.subExtensions && afterSalesInfo.applyExtension.subExtensions.length > 0">
                                    <v class="d5p">退款明细：</v>
                                    <v class="cml">
                                        <v class="f1p" v-for="(item, index) in afterSalesInfo.applyExtension.subExtensions" :key="index">
                                            <v class="f1q">
                                                {{ item.goodsName }}
                                                <text v-if="item.spec">({{ item.spec }})</text>
                                            </v>

                                            <v class="f1r">退款￥{{ item.refundGoodsAmountStr }}</v>
                                        </v>
                                        <v class="f1p" v-if="afterSalesInfo.applyExtension.refundShippingAmount">
                                            <v class="f1q">运费</v>
                                            <v class="f1r">退款￥{{ afterSalesInfo.applyExtension.refundShippingAmountStr }}</v>
                                        </v>
                                    </v>
                                </v>
                                <v class="ao5" v-if="afterSalesInfo.applyExtension.reason">
                                    <v class="d5p">申请原因：</v>
                                    <v class="cml">{{ afterSalesInfo.applyExtension.reason }}</v>
                                </v>
                                <v class="ao5" v-if="afterSalesInfo.applyExtension.description">
                                    <v class="d5p">补充说明：</v>
                                    <v class="cml">
                                        <v class="gdn">{{ afterSalesInfo.applyExtension.description }}</v>
                                        <v class="gdo" v-if="afterSalesInfo.applyExtension.imageList.length > 0">
                                            <v
                                                @tap.native="handleTapImg($event, { url, urlList: afterSalesInfo.applyExtension.imageList })"
                                                class="e9"
                                                :data-url="url"
                                                :data-url-list="afterSalesInfo.applyExtension.imageList"
                                                v-for="(url, index) in afterSalesInfo.applyExtension.imageList"
                                                :key="index"
                                            >
                                                <j externalClass="uz" mode="aspectFill" :src="url"></j>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                                <v class="ao5">
                                    <v class="d5p">申请时间：</v>
                                    <v class="cml">{{ afterSalesInfo.applyTimeStr }}</v>
                                </v>
                                <v class="ao5" v-if="orderInfo.payTimeStr">
                                    <v class="d5p">下单时间：</v>
                                    <v class="cml">{{ orderInfo.payTimeStr }}</v>
                                </v>
                            </v>
                            <v class="s-" v-if="isB && afterSalesInfo.starInfo && afterSalesInfo.starInfo.showChatEntrance">
                                <ul @end="iK" externalClass="gr0" :parentOrderSn="afterSalesInfo.parentOrderSn" :starInfo="afterSalesInfo.starInfo"></ul>
                            </v>
                        </v>
                        <v class="f1o ciu" v-if="subActivityType === 9">
                            <v class="t">团员申请撤排</v>
                            <v class="dd">
                                <v class="ao5" v-if="afterSalesInfo.acgApplyExtension.subExtensions && afterSalesInfo.acgApplyExtension.subExtensions.length > 0">
                                    <v class="d5p">申请商品：</v>
                                    <v class="cml">
                                        <v class="f1p" v-for="(item, index) in afterSalesInfo.acgApplyExtension.subExtensions" :key="index">
                                            <v>
                                                {{ item.goodsName }}
                                                <text style="color: #9c9c9c" v-if="item.spec">({{ item.spec }}共{{ item.cancelNumber }}件)</text>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                                <v class="ao5" v-if="afterSalesInfo.applyExtension.reason">
                                    <v class="d5p">申请原因：</v>
                                    <v class="cml">{{ afterSalesInfo.applyExtension.reason }}</v>
                                </v>
                                <v class="ao5" v-if="afterSalesInfo.applyExtension.description">
                                    <v class="d5p">补充说明：</v>
                                    <v class="cml">
                                        <v class="gdn">{{ afterSalesInfo.applyExtension.description }}</v>
                                        <v class="gdo" v-if="afterSalesInfo.applyExtension.imageList.length > 0">
                                            <v
                                                @tap.native="handleTapImg($event, { url, urlList: afterSalesInfo.applyExtension.imageList })"
                                                class="e9"
                                                :data-url="url"
                                                :data-url-list="afterSalesInfo.applyExtension.imageList"
                                                v-for="(url, index) in afterSalesInfo.applyExtension.imageList"
                                                :key="index"
                                            >
                                                <j externalClass="uz" mode="aspectFill" :src="url"></j>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                                <v class="ao5">
                                    <v class="d5p">申请时间：</v>
                                    <v class="cml">{{ afterSalesInfo.applyTimeStr }}</v>
                                </v>
                                <v class="ao5" v-if="orderInfo.payTimeStr">
                                    <v class="d5p">下单时间：</v>
                                    <v class="cml">{{ orderInfo.payTimeStr }}</v>
                                </v>
                            </v>
                            <v class="s-" v-if="isB && afterSalesInfo.starInfo && afterSalesInfo.starInfo.showChatEntrance">
                                <ul @end="iK" externalClass="gr0" :parentOrderSn="afterSalesInfo.parentOrderSn" :starInfo="afterSalesInfo.starInfo"></ul>
                            </v>
                        </v>
                    </v>
                    <v class="f1i">
                        <v class="f1h">
                            <v class="left">售后历史</v>
                        </v>
                        <ue :TRACKING_DATA="TRACKING_DATA" :canFold="showAfterSalesDetail" id="log-list" :isB="isB" :orderSn="orderSn"></ue>
                    </v>
                    <v class="fe">
                        <v class="gsc" v-if="btnList.length">
                            <v
                                @tap.native.stop.prevent="handleBtnClick($event, { btn })"
                                :class="'btn fh7 __' + btn.class"
                                :data-btn="btn"
                                v-for="(btn, index) in btnList"
                                :key="index"
                            >
                                <v class="d-5" v-if="btn.icon">
                                    <g externalClass="gsd" :src="btn.icon"></g>
                                </v>

                                {{ btn.title }}

                                <v class="gse" v-if="btn.isMore && isSupplyOrderBtnInMoreBtnList">点击查看进货单</v>
                            </v>
                        </v>
                        <t></t>
                    </v>
                </v>
            </v>
            <v class="zu">
                <t></t>
            </v>
            <an id="_wxModal"></an>
            <d2 show @cancel="F0" @chooseChange="F1" :options="moreBtnList" v-if="moreOperationPanelVisible"></d2>
            <ui @close="V0" :isB="isB" :item="orderInfo" v-if="refundProgressVisible"></ui>
            <uk @close="iV" @onConfirmRefuseRefund="iW" :parentOrderSn="orderSn" v-if="refuseDialogVisible"></uk>
            <um @close="iS" @onConfirmRefuseRefund="iT" :parentOrderSn="orderSn" v-if="refuseAcgDialogVisible"></um>
            <un @close="iP" @onConfirmRefuseRefund="iQ" :parentOrderSn="orderSn" v-if="agreeAcgDialogVisible"></un>
            <uj @close="i4" @onDrivingRefund="i4" :item="orderInfo" v-if="suggestRefundDialogVisible"></uj>
            <d2 show @cancel="i1" @chooseChange="i2" :options="refundBtnList" v-if="chooseRefundDialogVisible"></d2>
            <uf :afterSalesInfo="afterSalesInfo" @close="iN" :item="orderInfo" v-if="copyAfterSalesPanelVisible"></uf>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var i = require('../../../@babel/runtime/w');
var t = require('../../../c');
require('../../../n/bh/a');
var r = require('../../c');
var a = require('../../$/hh');
var s = require('../../$/kl');
var n = (e) =>
    i(
        i({}, e),
        {},
        {
            operationExtension: (() => {
                if (e.operationExtension) {
                    var { refundAmount: r } = e.operationExtension;
                    return i(
                        i({}, e.operationExtension),
                        {},
                        {
                            refundAmountStr: t.N.price(r, 100)
                        }
                    );
                }
                return null;
            })(),
            applyExtension: (() => {
                if (e.applyExtension) {
                    var { refundAmount: r, refundShippingAmount: a, subExtensions: s } = e.applyExtension;
                    return i(
                        i({}, e.applyExtension),
                        {},
                        {
                            refundAmountStr: t.N.price(r, 100),
                            refundShippingAmountStr: a ? t.N.price(a, 100) : '',
                            subExtensions: (s || []).map((e) =>
                                i(
                                    i({}, e),
                                    {},
                                    {
                                        refundGoodsAmountStr: t.N.price(e.refundGoodsAmount, 100)
                                    }
                                )
                            )
                        }
                    );
                }
                return null;
            })(),
            starInfo: (0, t.ju)(e.starInfo),
            applyTimeStr: e.applyTime ? t.N.formatTime(e.applyTime / 1000, 'YYYY/M/d hh:mm:ss') : '',
            operationTimeStr: e.operationTime ? t.N.formatTime(e.operationTime / 1000, 'YYYY/M/d hh:mm:ss') : ''
        }
    );
var l = {
    promiseAfterSale: '',
    copyAfterSalesPanelVisible: false,
    refuseDialogVisible: false,
    chooseRefundDialogVisible: false,
    suggestRefundDialogVisible: false,
    refuseAcgDialogVisible: false,
    agreeAcgDialogVisible: false,
    refundBtnList: [
        i(
            {
                key: r.bW.ONLY_REFUND
            },
            r.bX[r.bW.ONLY_REFUND]
        ),
        i(
            {
                key: r.bW.CANCEL_AND_REFUND
            },
            r.bX[r.bW.CANCEL_AND_REFUND]
        )
    ]
};
var o = {
    iF() {
        var { orderSn: e } = this;
        return this.$baseRequest(
            i(
                i({}, r.F),
                {},
                {
                    convertRequestToSnake: true,
                    data: {
                        parentOrderSn: e
                    }
                }
            )
        ).then((e) => {
            r = null == e ? void 0 : e.result;
            return i(
                i({}, (0, t.cM)(r)),
                {},
                {
                    payTimeStr: r.payTime ? t.N.formatTime(r.payTime / 1000, 'YYYY/M/d hh:mm:ss') : ''
                }
            );
            var r;
        });
    },
    iG() {
        var { orderSn: e } = this;
        return this.$baseRequest(
            i(
                i({}, t.fj),
                {},
                {
                    noErrorToast: true,
                    data: {
                        parentOrderSn: e,
                        afterSalesBizSn: e
                    }
                }
            )
        )
            .then((e) => n(null == e ? void 0 : e.result))
            .catch(t.e);
    },
    iH() {
        var e;
        var { orderInfo: i, isB: r } = this;
        if (r) {
            var a = '';
            var s = ((null === (e = null == i ? void 0 : i.servicePromise) || void 0 === e ? void 0 : e.promiseTagList) || []).find((e) => e.key === t.di.AFTER_SALE_TIME);
            if (s && t.dq[s.value]) {
                a = t.dq[s.value];
            }
            return {
                promiseAfterSale: a
            };
        }
    },
    iI() {
        this.$showModal({
            title: '特殊情况说明',
            content: '团员使用上门取件功能，若存在进行中的寄件单，超时退货将不会关闭申请',
            showCancel: false,
            confirmText: '我知道了',
            isInPage: true
        });
    },
    iJ() {
        var { promiseAfterSale: e, isB: i } = this;
        if (i) {
            var t = '帮卖团长同意售后以后' + e + '内供货团长操作处理售后';
            this.$showModal({
                content: t,
                showCancel: false,
                confirmText: '我知道了',
                isInPage: true
            });
        }
    },
    iK() {
        var e;
        this.setData({
            'afterSalesInfo.starInfo': i(
                i({}, null === (e = this.afterSalesInfo) || void 0 === e ? void 0 : e.starInfo),
                {},
                {
                    chatEntranceCountDown: 0
                }
            )
        });
    },
    iL() {
        var { orderSn: e } = this;
        this.$click({
            page_el_sn: r.bV.SUPPLY_ORDER
        });
        (0, t.O)({
            url: t.L.supplyPurchaseOrder,
            params: {
                parent_order_sn: e
            }
        });
    },
    iM() {
        this.setData({
            copyAfterSalesPanelVisible: true
        });
    },
    iN() {
        this.setData({
            copyAfterSalesPanelVisible: false
        });
    },
    iO() {
        this.setData({
            agreeAcgDialogVisible: true
        });
    },
    iP() {
        this.setData({
            agreeAcgDialogVisible: false
        });
    },
    iQ() {
        var e;
        this.iP();
        null === (e = this.refreshPage) || void 0 === e || e.call(this);
    },
    iR() {
        this.setData({
            refuseAcgDialogVisible: true
        });
    },
    iS() {
        this.setData({
            refuseAcgDialogVisible: false
        });
    },
    iT() {
        var e;
        this.iS();
        null === (e = this.refreshPage) || void 0 === e || e.call(this);
    },
    iU() {
        this.setData({
            refuseDialogVisible: true
        });
    },
    iV() {
        this.setData({
            refuseDialogVisible: false
        });
    },
    iW() {
        var e;
        this.iV();
        null === (e = this.refreshPage) || void 0 === e || e.call(this);
    },
    iX() {
        var e;
        var { orderSn: i } = this;
        (0, t.O)({
            url: t.L.agreeReturnGoods,
            params: {
                order_sn: i
            }
        });
        null === (e = this.refreshPage) || void 0 === e || e.call(this, true);
    },
    iY: (0, t._)(function () {
        var that = this;
        var { orderInfo: i } = that;
        return (0, t.D)(function () {
            if (null == i ? void 0 : i.isCancelFromB) {
                return (0, t.f)(
                    (0, t.aj)({
                        duration: 2000,
                        title: '暂无可取消的商品，将为您跳转仅退款处理退款'
                    }),
                    function () {
                        that.iZ();
                    }
                );
            }
            that.iZ({
                can_cancel: 1
            });
        });
    }),
    iZ: (0, t._)(function (e) {
        if (void 0 === e) {
            e = {};
        }
        var i = false;
        var that = this;
        var { afterSalesInfo: a } = that;
        return (0, t.d)(
            function () {
                if (a && 6 === a.afterSalesStatus) {
                    return (0, t.f)(
                        that.$showModal({
                            title: '用户尚未完成退货物流信息填写，您确认要继续操作吗？',
                            cancelText: '确认退款',
                            confirmText: '先不处理',
                            isInPage: true
                        }),
                        function (e) {
                            if (e.confirm) {
                                i = true;
                            }
                        }
                    );
                }
            },
            function (t) {
                if (i) {
                    return t;
                }
                that.i0(e);
            }
        );
    }),
    i0(e) {
        var r;
        if (void 0 === e) {
            e = {};
        }
        var { orderSn: a } = this;
        (0, t.O)({
            url: t.L.orderRefund,
            params: i(
                {
                    order_sn: a
                },
                e
            )
        });
        null === (r = this.refreshPage) || void 0 === r || r.call(this, true);
    },
    ep: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that.$showModal({
                title: '退款前，请确保已验收退货商品',
                cancelText: '取消',
                confirmText: '确定',
                isInPage: true
            }),
            function (i) {
                if (null == i ? void 0 : i.confirm) {
                    that.setData({
                        chooseRefundDialogVisible: true
                    });
                }
            }
        );
    }),
    i1() {
        this.setData({
            chooseRefundDialogVisible: false
        });
    },
    i2(e) {
        var i;
        var { idx: r } = (0, t.g)(e);
        var { refundBtnList: a } = this;
        null === (i = this.doOperation) || void 0 === i || i.call(this, a[r]);
        this.i1();
    },
    i3() {
        this.setData({
            suggestRefundDialogVisible: true
        });
    },
    i4(e) {
        var i;
        var { success: t } = e.detail || {};
        if (t) {
            null === (i = this.refreshPage) || void 0 === i || i.call(this);
        }
        this.setData({
            suggestRefundDialogVisible: false
        });
    },
    i5: (0, t._)(function () {
        var that = this;
        var { orderInfo: i } = that;
        var r = {
            o: null == i ? void 0 : i.parentOrderSn
        };
        return (0, t.f)(
            that.$showModal({
                title: '无法再次申请售后',
                content: '此订单不支持再次申请售后，建议联系团长协商处理，如有疑问可联系快团团官方客服',
                cancelText: '知道了',
                confirmText: '联系团长',
                isInPage: true
            }),
            function (a) {
                var s = {
                    orderItem: i
                };
                if (null == a ? void 0 : a.confirm) {
                    t.J.trigger(181, s);
                    t.gr.call(that, {
                        toUserNo: null == i ? void 0 : i.ownerUserNo,
                        contactUrlParams: r,
                        enterpriseExtParams: t.jg.call(that, {
                            orderSn: null == i ? void 0 : i.parentOrderSn,
                            orderAmountStr: t.N.price(null == i ? void 0 : i.orderAmount, 100),
                            thumbUrl: (0, t.k)(null == i ? void 0 : i.subOrderList, '0.thumbUrl') || t.ar[0],
                            activityTitle: null == i ? void 0 : i.activityTitle
                        }),
                        extraParams: {
                            is_need_auto_send: 1
                        }
                    });
                }
            }
        );
    }),
    forwardOfficialCustomer() {
        (0, t.es)();
    }
};
var d = (0, t.b$)({
    d: l,
    m: o
});
var u = {
    i6() {
        var { orderSn: e } = this;
        return this.$baseRequest(
            i(
                i({}, t.fy),
                {},
                {
                    convertRequestToSnake: true,
                    data: {
                        parentOrderSn: e
                    }
                }
            )
        ).then((e) => {
            var r;
            return ((e) => {
                var r = (0, t.ec)(e);
                return i(
                    i({}, r),
                    {},
                    {
                        orderLogistics: r.logisticsList,
                        payTimeStr: e.confirmAt ? t.N.formatTime(e.confirmAt / 1000, 'YYYY/M/d hh:mm:ss') : ''
                    }
                );
            })(null === (r = null == e ? void 0 : e.result) || void 0 === r ? void 0 : r.order);
        });
    },
    i7() {
        var { orderSn: e } = this;
        return this.$baseRequest(
            i(
                i({}, s.a),
                {},
                {
                    noErrorToast: true,
                    data: {
                        parentOrderSn: e,
                        afterSalesBizSn: e
                    }
                }
            )
        )
            .then((e) => n(null == e ? void 0 : e.result))
            .catch(t.e);
    },
    i8() {
        var e;
        var t;
        var { isB: a, afterSalesInfo: s } = this;
        if (!a) {
            var n = i(
                i({}, null == s ? void 0 : s.mailOrder),
                {},
                {
                    showPickUp:
                        !!(null === (e = null == s ? void 0 : s.mailOrder) || void 0 === e ? void 0 : e.showEntrance) ||
                        !!(null === (t = null == s ? void 0 : s.mailOrder) || void 0 === t ? void 0 : t.mailOrderSn)
                }
            );
            if (null == n ? void 0 : n.showPickUp) {
                this.$impr({
                    page_el_sn: r.bV.PICK_UP_INTRODUCTION
                });
                if (n.showEntrance) {
                    this.$impr({
                        page_el_sn: r.bV.GO_PICK_UP
                    });
                }
                if (n.mailOrderSn) {
                    this.$impr({
                        page_el_sn: r.bV.PICK_UP_DETAIL
                    });
                }
            }
            return {
                pickUpInfo: n
            };
        }
    },
    i9() {
        var { afterSalesInfo: e, isB: i } = this;
        if (!i) {
            var t = 0;
            if (e) {
                var { afterSalesStatus: r, nextOperationExpireMilliSeconds: a = 0 } = e;
                if (6 === r && a > 0) {
                    t = a + Date.now();
                }
            }
            return {
                nextOperationExpireTime: t
            };
        }
    },
    i_() {
        var that = this;
        this.isB ||
            t.cA.getInstance().then(function (i) {
                if (void 0 === i) {
                    i = {};
                }
                var { pickUpCode: r } = (0, t.k)(i, 'templateVoMap') || {};
                that.setData({
                    templateList: r || []
                });
            });
    },
    clickPickUpCreate() {
        this.$click({
            page_el_sn: r.bV.GO_PICK_UP
        });
        var { templateList: e } = this;
        e.length ? this.guideAndSubscribe() : this.ja();
    },
    guideAndSubscribe: (0, t._)(function () {
        var that = this;
        var { templateList: i } = that;
        return (0, t.f)((0, t.F)(i), function (i) {
            var { mainSwitch: t, canUseRequestSubscribeFunc: r } = i;
            r && t ? that.subscribeMessage() : that.ja();
        });
    }),
    subscribeMessage() {
        var { templateList: e, orderSn: i } = this;
        (0, t.cz)({
            templateList: e,
            orderSn: i,
            scene: 'orderAfterSalesPickUp',
            directLog: true,
            onAbort: () => {
                this.ja();
            },
            onComplete: () => {
                this.ja();
            }
        });
    },
    ja() {
        var e;
        var { pickUpInfo: i } = this;
        (0, t.O)({
            url: t.L.web,
            params: {
                src: i.entranceUrl
            }
        });
        null === (e = this.refreshPage) || void 0 === e || e.call(this, true);
    },
    addReturnExpress() {
        var e;
        var i;
        var r;
        var { orderSn: a, afterSalesInfo: s } = this;
        var n = null == s ? void 0 : s.returnGoodsLogisticsList;
        if (n && n.length) {
            null === (i = null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$eventChannel) ||
                void 0 === i ||
                i.emitPromise(245, {
                    logisticsList: n
                });
        }
        (0, t.O)({
            url: t.L.addAfterSalesExpress,
            params: {
                order_sn: a
            }
        });
        null === (r = this.refreshPage) || void 0 === r || r.call(this, true);
    },
    clickPickUpDetail() {
        var e;
        var { pickUpInfo: i } = this;
        this.$click({
            page_el_sn: r.bV.PICK_UP_DETAIL
        });
        (0, t.O)({
            url: t.L.web,
            params: {
                src: i.mailOrderPageUrl
            }
        });
        null === (e = this.refreshPage) || void 0 === e || e.call(this, true);
    },
    jb() {
        var e;
        var { orderSn: i } = this;
        (0, t.O)({
            url: t.L.orderRefundToC,
            params: {
                order_sn: i
            }
        });
        null === (e = this.refreshPage) || void 0 === e || e.call(this, true);
    },
    jc: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that.$showModal({
                title: '确定撤销退款申请吗？',
                cancelText: '取消',
                confirmText: '确定撤销',
                isInPage: true
            }),
            function (a) {
                if (a.confirm) {
                    var { orderSn: s } = that;
                    that.$baseRequest(
                        i(
                            i({}, r.bY),
                            {},
                            {
                                data: {
                                    parentOrderSn: s,
                                    afterSalesBizSn: s
                                }
                            }
                        )
                    )
                        .then((i) => {
                            var t;
                            if (null == i ? void 0 : i.success) {
                                that.$showToast({
                                    title: '撤销成功'
                                });
                                null === (t = that.refreshPage) || void 0 === t || t.call(that);
                            }
                        })
                        .catch(t.e);
                }
            }
        );
    })
};
(0, t.f_)({
    pageProperties: r.bZ,
    behaviors: [
        d,
        (0, t.b$)({
            d: {
                pickUpInfo: {},
                nextOperationExpireTime: 0,
                templateList: []
            },
            m: u
        })
    ],
    data: {
        isB: false,
        orderSn: '',
        headerText: '',
        subTitle: '',
        fetchSuccess: false,
        orderInfo: null,
        afterSalesInfo: null,
        showAfterSalesDetail: false,
        btnList: [],
        moreBtnList: [],
        isSupplyOrderBtnInMoreBtnList: false,
        afterSalesDesc: '',
        orderLogisticsExpend: false,
        AFTER_SALES_STATUS: {
            RETURN_GOODS_WAITING: 6,
            REFUSE: 4
        },
        TRACKING_DATA: r.bV,
        REFUND_APPLY_TYPE: a.R,
        isBeforeSixMonth: false,
        showContactBtn: false,
        subActivityType: ''
    },
    initProperties: {
        hasImpr: false
    },
    methods: {
        onSignIn() {
            var e;
            var { is_b: i, order_sn: t = '' } = this.$query;
            this.s({
                isB: !!i,
                orderSn: t
            });
            this.initData();
            null === (e = this.i_) || void 0 === e || e.call(this);
        },
        initData: (0, t._)(function () {
            var e;
            var r;
            var a;
            var that = this;
            return (0, t.f)(Promise.all([that.VQ(), that.VR()]), function (t) {
                var [n, l] = t;
                if (n) {
                    var { applyTime: o } = l || {};
                    var { payTime: d = 0, subActivityType: u } = n;
                    that.s({
                        fetchSuccess: true,
                        orderInfo: n || null,
                        afterSalesInfo: l || null,
                        showAfterSalesDetail: !!(null == l ? void 0 : l.displayable),
                        isBeforeSixMonth: !!o && !!d && (o - d) / 1000 > 15552000,
                        subActivityType: u
                    });
                    that.s(
                        i(
                            i(
                                i(i(i(i({}, that.VT()), that.VU()), that.VV()), null === (e = that.i8) || void 0 === e ? void 0 : e.call(that)),
                                null === (r = that.i9) || void 0 === r ? void 0 : r.call(that)
                            ),
                            null === (a = that.iH) || void 0 === a ? void 0 : a.call(that)
                        )
                    );
                    that.VW();
                    that.VS();
                }
            });
        }),
        VQ() {
            var e;
            var i;
            return this.isB ? (null === (e = this.iF) || void 0 === e ? void 0 : e.call(this)) : null === (i = this.i6) || void 0 === i ? void 0 : i.call(this);
        },
        VR() {
            var e;
            var i;
            var { isB: t } = this;
            return t ? (null === (e = this.iG) || void 0 === e ? void 0 : e.call(this)) : null === (i = this.i7) || void 0 === i ? void 0 : i.call(this);
        },
        VS() {
            var e;
            var i;
            null === (i = null === (e = this.zpSelectComponent('#log-list')) || void 0 === e ? void 0 : e.getOperationList) || void 0 === i || i.call(e);
        },
        VT() {
            var { isB: e, orderInfo: i, afterSalesInfo: t } = this;
            var { subActivityType: r } = i || {};
            var { afterSalesStatus: a } = t || {};
            var s = '';
            if (9 === r && (2 === a && (s = '团长同意撤排'), 4 === a && (s = '团长拒绝撤排'), 10 === a && (s = '已申请撤排'), s)) {
                return {
                    headerText: s
                };
            }
            if (null == i ? void 0 : i.refundingAmount) s = '退款中';
            else if (null == i ? void 0 : i.refundAmount) s = '已退款';
            else if (t) {
                var n = t.afterSalesStatus;
                4 === n
                    ? (s = '团长已拒绝')
                    : 5 === n
                    ? (s = e ? '待供货团长处理' : '待团长处理')
                    : 6 === n
                    ? (s = '待团员退货')
                    : 7 === n
                    ? (s = '团员已退货')
                    : 8 === n
                    ? (s = '团员已撤销')
                    : 9 === n
                    ? (s = '售后关闭')
                    : t.displayable && (s = '待团长处理');
            }
            return {
                headerText: s
            };
        },
        VU() {
            var { afterSalesInfo: e, isB: i } = this;
            var t = '';
            if (!e) {
                return {
                    subTitle: t
                };
            }
            var { afterSalesStatus: r, nextOperationExpired: a, nextOperationExpireMilliSeconds: s = 0 } = e;
            i
                ? (9 === r && (t = '团员逾期未处理，售后关闭'), 6 === r && (s || a) && (t = a ? '团员7日内未完成退货' : '团员有7天时间完成退货，若超时未退货此申请关闭'))
                : 9 === r && (t = '团员逾期未处理，售后关闭，若有问题再次申请');
            return {
                subTitle: t
            };
        },
        VV() {
            var { orderInfo: e, isB: i } = this;
            return {
                afterSalesDesc: i ? (0, t.jz)(e) : (0, t.jA)(e)
            };
        },
        VW: (0, t._)(function () {
            var that = this;
            var { isB: n, orderInfo: l, afterSalesInfo: o, pickUpInfo: d } = that;
            var { subActivityType: u } = l || {};
            var h = (null == o ? void 0 : o.availableActionList) || [];
            var c = {};
            return (0, t.A)(t.aX, function (f) {
                var { applyTime: v = 0 } = o || {};
                if (n) {
                    var p = o ? o.afterSalesStatus : null == l ? void 0 : l.afterSalesStatusV2;
                    var b = (0, t.jB)({
                        item: l
                    });
                    var _ = ((e) => {
                        var i = {
                            showRefund: false,
                            showDirectRefund: false,
                            showSuggestRefund: false,
                            handleReturnGoods: false
                        };
                        if (!e) {
                            return i;
                        }
                        var t = e.applyType;
                        var r = e.afterSalesStatus;
                        var s = 3 === r || 5 === r;
                        t === a.R.RETURN_GOODS
                            ? (s && ((i.handleReturnGoods = true), (i.showDirectRefund = true)), (7 !== r && 6 !== r) || (i.showRefund = true))
                            : s && (i.showRefund = true);
                        if (3 === r) {
                            i.showSuggestRefund = true;
                        }
                        return i;
                    })(o);
                    Object.keys(_).forEach((e) => {
                        b[e] = b[e] && _[e];
                    });
                    if (0 !== p) {
                        c[r.bW.COPY_INFO] = true;
                        that.VX();
                    }
                    if (b.handleReturnGoods) {
                        c[r.bW.AGREE_RETURN] = true;
                    }
                    if (b.showDirectRefund) {
                        c[r.bW.DIRECT_REFUND] = true;
                    }
                    if (b.showRefund) {
                        c[r.bW.CANCEL_AND_REFUND] = true;
                        c[r.bW.ONLY_REFUND] = true;
                    }
                    if (b.showRefuse && h.includes(r.b_.CAN_REJECT)) {
                        c[r.bW.REFUSE] = true;
                    }
                    if (b.showSuggestRefund) {
                        c[r.bW.AGREE_REFUND] = true;
                    }
                    if (b.showSupplyPurchaseOrder) {
                        c[r.bW.SUPPLY_ORDER] = true;
                    }
                    if (9 === Number(u)) {
                        var S = c[r.bW.COPY_INFO];
                        c = e({}, r.bW.COPY_INFO, S);
                        if (h.includes(r.b_.CAN_APPROVE_CANCEL)) {
                            c[r.bW.REFUSE_ACG_RETURN] = true;
                            c[r.bW.AGREE_ACG_RETURN] = true;
                        }
                    }
                } else {
                    if (d.showEntrance || d.mailOrderSn) {
                        c[r.bW.ADD_EXPRESS] = false;
                        c[r.bW.MODIFY_EXPRESS] = false;
                    }
                    {
                        h.forEach((e) => {
                            if (r.b$[e]) {
                                c[r.b$[e]] = true;
                                if (r.b$[e] === r.bW.REFUND_AGAIN) {
                                    that.$impr({
                                        page_el_sn: r.bV.REFUND_AGAIN
                                    });
                                }
                            }
                        });
                        if (!(null == l ? void 0 : l.refundingAmount) && !(null == l ? void 0 : l.refundAmount) && o) {
                            var E = o.afterSalesStatus;
                            (5 !== E && 3 !== E) ||
                                (f - v > 259200000 &&
                                    ((c[r.bW.CONTACT_CUSTOMER_SERVICE] = true),
                                    that.$impr({
                                        page_el_sn: r.bV.CONTACT_CUSTOMER_SERVICE
                                    })));
                        }
                    }
                }
                if ((null == l ? void 0 : l.refundAmount) || (null == l ? void 0 : l.refundingAmount)) {
                    c[r.bW.REFUND_MONEY] = true;
                }
                var m = Object.keys(c)
                    .filter((e) => c[e])
                    .map((e) =>
                        i(
                            {
                                key: e
                            },
                            r.bX[e]
                        )
                    )
                    .sort((e, i) => e.sort - i.sort);
                var R = [];
                if (m.length > 3) {
                    R = m.slice(0, m.length - 3);
                    var g = r.bX[r.bW.MORE];
                    m = [
                        i(
                            {
                                key: r.bW.MORE,
                                isMore: true
                            },
                            g
                        ),
                        ...m.slice(m.length - 3)
                    ];
                }
                var A = !!R.find((e) => e.key === r.bW.SUPPLY_ORDER);
                that.s({
                    btnList: m,
                    moreBtnList: R,
                    isSupplyOrderBtnInMoreBtnList: A
                });
            });
        }),
        VX() {
            this.hasImpr ||
                ((this.hasImpr = true),
                this.$impr({
                    page_el_sn: r.bV.COPY_INFO
                }));
        },
        handleCountDownEnd() {
            setTimeout(() => {
                this.initData();
            }, 2000);
        },
        doOperation(e) {
            var i;
            var t;
            var a;
            var s;
            var n;
            var l;
            var o;
            var d;
            var u;
            var h;
            var c;
            var f;
            var v;
            var p;
            var b;
            var _;
            switch (e.key) {
                case r.bW.MORE:
                    this.VY();
                    break;
                case r.bW.REFUND_MONEY:
                    this.VZ();
                    break;
                case r.bW.COPY_INFO:
                    this.$click({
                        page_el_sn: r.bV.COPY_INFO
                    });
                    null === (i = this.iM) || void 0 === i || i.call(this);
                    break;
                case r.bW.REFUSE:
                    this.$click({
                        page_el_sn: r.bV.REFUSE_REFUND
                    });
                    null === (t = this.iU) || void 0 === t || t.call(this);
                    break;
                case r.bW.AGREE_RETURN:
                    null === (a = this.iX) || void 0 === a || a.call(this);
                    break;
                case r.bW.CANCEL_AND_REFUND:
                    this.$click({
                        page_el_sn: r.bV.CANCEL_AND_REFUND
                    });
                    null === (s = this.iY) || void 0 === s || s.call(this);
                    break;
                case r.bW.ONLY_REFUND:
                    this.$click({
                        page_el_sn: r.bV.ONLY_REFUND
                    });
                    null === (n = this.iZ) || void 0 === n || n.call(this);
                    break;
                case r.bW.DIRECT_REFUND:
                    null === (l = this.ep) || void 0 === l || l.call(this);
                    break;
                case r.bW.AGREE_REFUND:
                    null === (o = this.i3) || void 0 === o || o.call(this);
                    break;
                case r.bW.SUPPLY_ORDER:
                    null === (d = this.iL) || void 0 === d || d.call(this);
                    break;
                case r.bW.REFUSE_ACG_RETURN:
                    null === (u = this.iR) || void 0 === u || u.call(this);
                    break;
                case r.bW.AGREE_ACG_RETURN:
                    null === (h = this.iO) || void 0 === h || h.call(this);
                    break;
                case r.bW.MODIFY_APPLY:
                    null === (c = this.jb) || void 0 === c || c.call(this);
                    break;
                case r.bW.REVOKE_APPLY:
                    this.$click({
                        page_el_sn: r.bV.REVOKE_APPLY
                    });
                    null === (f = this.jc) || void 0 === f || f.call(this);
                    break;
                case r.bW.ADD_EXPRESS:
                    null === (v = this.addReturnExpress) || void 0 === v || v.call(this);
                    break;
                case r.bW.MODIFY_EXPRESS:
                    null === (p = this.addReturnExpress) || void 0 === p || p.call(this);
                    break;
                case r.bW.REFUND_AGAIN:
                    null === (b = this.i5) || void 0 === b || b.call(this);
                    this.$click({
                        page_el_sn: r.bV.REFUND_AGAIN
                    });
                    break;
                case r.bW.CONTACT_CUSTOMER_SERVICE:
                    null === (_ = this.forwardOfficialCustomer) || void 0 === _ || _.call(this);
                    this.$click({
                        page_el_sn: r.bV.CONTACT_CUSTOMER_SERVICE
                    });
            }
        },
        handleBtnClick(e) {
            var { btn: i } = (0, t.g)(e);
            if (i) {
                this.doOperation(i);
            }
        },
        VY() {
            this.s({
                moreOperationPanelVisible: true
            });
        },
        F1(e) {
            var { idx: i } = (0, t.g)(e);
            var { moreBtnList: r } = this;
            this.doOperation(r[i]);
            this.F0();
        },
        F0() {
            this.s({
                moreOperationPanelVisible: false
            });
        },
        VZ() {
            this.s({
                refundProgressVisible: true
            });
        },
        V0() {
            this.s({
                refundProgressVisible: false
            });
        },
        V1() {
            this.$showModal({
                title: '费用疑问',
                content:
                    '活动期间内满足活动条件后会活动一定返现的金额，若参与返现的订单发生售后退款，则平台会追回用户已经领取的返现奖励（回收所有未使用的优惠券，从微信账户中扣回所有已使用的优惠券的等额钱款）',
                showCancel: false,
                confirmText: '知道了',
                isInPage: true
            });
        },
        V2() {
            var { orderSn: e, isB: i } = this;
            (0, t.O)({
                url: t.L.orderExpressDetail,
                params: {
                    after_sales_biz_sn: e,
                    is_b: i ? 1 : ''
                }
            });
        },
        refreshPage(e) {
            var i;
            if (void 0 === e) {
                e = false;
            }
            e
                ? null === (i = this.$addNextShowCallback) ||
                  void 0 === i ||
                  i.call(this, () => {
                      setTimeout(() => {
                          var e;
                          null === (e = this.initData) || void 0 === e || e.call(this);
                      }, 600);
                  })
                : setTimeout(() => {
                      var e;
                      null === (e = this.initData) || void 0 === e || e.call(this);
                  }, 600);
        },
        handleTapImg(e) {
            var { url: i, urlList: r } = (0, t.g)(e);
            t.w.previewImage({
                current: i,
                urls: r
            });
        },
        V3(e) {
            var { trackNo: i } = (0, t.g)(e);
            (0, t.P)({
                data: i
            });
        },
        V4() {
            var { isB: e, orderSn: i, orderInfo: r } = this;
            this.refreshPage(true);
            (0, t.O)(
                e
                    ? {
                          url: t.L.orderExpressDetail,
                          params: {
                              order_sn: i,
                              is_b: 1
                          }
                      }
                    : {
                          url: t.L.orderExpressDetail,
                          params: {
                              order_sn: i,
                              collection_activity_no: (null == r ? void 0 : r.activityNo) || ''
                          }
                      }
            );
        },
        V5() {
            this.s({
                orderLogisticsExpend: true
            });
        }
    }
});
</script>
<style>
.grq .b9e {
    align-items: center;
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    justify-content: space-between;
    padding: 16rpx 32rpx;
}
.grq .b9e .dd {
    font-size: 26rpx;
    line-height: 34rpx;
}
.grq .b9e .dd .bxs {
    color: #317bb7;
}
.grq .grr {
    background-color: #fff9e4;
    color: #58595b;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.grq .grr .cmk {
    color: var(--theme-color-green, #07c160);
}
.grq .grs {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-bottom: 24rpx;
    padding: 48rpx 0;
}
.grq .grs .df7 {
    color: #151516;
    font-size: 48rpx;
    font-weight: 700;
    line-height: 1;
}
.grq .grs .h1 {
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 24rpx;
}
.grq .grs .h1 .grt {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c21f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    width: 26rpx;
}
.grq .grs .h1 .an6 {
    color: #ff6722;
}
.grq .grs .gru {
    font-size: 28rpx;
    text-align: center;
}
.grq .grs .gru,
.grq .grs .grv {
    color: #ff6722;
    line-height: 1;
    margin-top: 24rpx;
}
.grq .grs .grv {
    align-items: center;
    display: flex;
    font-size: 26rpx;
}
.grq .grs .grv .ayf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e823.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 30rpx;
    margin-right: 8rpx;
    width: 30rpx;
}
.grq .grs .grv .dx1 {
    align-items: center;
    display: flex;
}
.grq .grs .grv .dux {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7e49.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-left: 4rpx;
    width: 28rpx;
}
.grq .grs .grw {
    background-color: rgba(0, 0, 0, 0.03);
}
.grq .grs .grw,
.grq .grs .grx {
    border-radius: 8rpx;
    margin: 24rpx 0 0;
    padding: 16rpx;
    width: calc(100% - 64rpx);
}
.grq .grs .grx {
    background-color: #fff9e4;
}
.grq .grs .grx .gry {
    color: #ff6722;
}
.grq .f1h {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    line-height: 40rpx;
    padding: 32rpx;
}
.grq .f1h .left {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.grq .f1i,
.grz .ciu {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.grz .ciu .t {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    padding: 0 32rpx;
}
.grz .ciu .dd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 24rpx 32rpx;
}
.grz .ciu .dd .ao5 {
    display: flex;
    margin-bottom: 28rpx;
}
.grz .ciu .dd .ao5:last-child {
    margin-bottom: 0;
}
.grz .ciu .dd .ao5 .d5p {
    white-space: nowrap;
    width: 140rpx;
}
.grz .ciu .dd .ao5 .d5p.f1s {
    width: auto;
}
.grz .ciu .dd .ao5 .cml {
    color: #151516;
    flex: 1;
    overflow: hidden;
    white-space: pre-line;
    word-break: break-all;
}
.grz .ciu .dd .ao5 .aqw {
    color: #ff6722;
    font-size: 36rpx;
    font-weight: 700;
}
.grz .ciu .s- {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: flex-end;
    padding: 24rpx 32rpx;
}
.grz .ciu .s- .gr0 {
    font-size: 26rpx !important;
    height: 42rpx !important;
    padding: 0 12rpx !important;
}
.grz .f1o .f1p {
    display: flex;
    justify-content: space-between;
    margin-bottom: 12rpx;
    overflow: hidden;
}
.grz .f1o .f1p:last-child {
    margin-bottom: 0;
}
.grz .f1o .f1p .f1q {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    max-height: 80rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.grz .f1o .f1p .f1r {
    flex-shrink: 0;
    margin-left: 40rpx;
}
.grz .f1o .gdo {
    column-gap: 8rpx;
    display: flex;
    display: grid;
    flex-wrap: wrap;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 16rpx;
    padding-bottom: 8rpx;
    row-gap: 8rpx;
}
.grz .f1o .gdo .e9 {
    padding-bottom: 100%;
    position: relative;
    width: 100%;
}
.grz .f1o .gdo .e9 .uz {
    border-radius: 4rpx;
    height: 100%;
    overflow: hidden;
    position: absolute;
    width: 100%;
}
.gr1 .dd {
    padding: 0 32rpx !important;
}
.gr1 .gr2 {
    align-items: center;
    display: flex;
    height: 92rpx;
    justify-content: space-between;
}
.gr1 .gr2 .gr3 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.gr1 .gr2 .zs {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 92rpx;
}
.gr1 .gr2 .zs .hy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0399.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 18rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.gr1 .gr2 .gr4 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    height: 100%;
    line-height: 1;
}
.gr1 .gr2 .gr4 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9582.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.gr1 .gr5 {
    margin-top: -4rpx;
    padding-bottom: 32rpx;
}
.gr1 .gr5 .gr6:not(:first-child) {
    margin-top: 28rpx;
}
.gr1 .gr5 .gr6 .gr7 {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    white-space: nowrap;
}
.gr1 .gr5 .gr6 .gr7,
.gr1 .gr5 .gr6 .gr7 .a27 {
    align-items: center;
    display: flex;
    overflow: hidden;
}
.gr1 .gr5 .gr6 .gr7 .a27 .f1s {
    flex-shrink: 0;
    overflow: hidden;
}
.gr1 .gr5 .gr6 .gr7 .a27 .zi {
    flex-grow: 1;
    min-width: 0;
    overflow: hidden;
}
.gr1 .gr5 .gr6 .gr7 .am2 {
    background-color: rgba(0, 0, 0, 0.06);
    flex-shrink: 0;
    height: 26rpx;
    margin: 0 16rpx;
    width: 1px;
}
.gr1 .gr5 .gr6 .gr7 .aj4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7f47.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 34rpx;
    width: 34rpx;
}
.gr1 .gr5 .gr6 .gr8 {
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 14rpx;
    overflow: hidden;
}
.gr1 .gr5 .gr6 .gr8 .gr9 {
    flex-shrink: 0;
}
.gr1 .gr5 .gr6 .gr8 .am2 {
    background-color: rgba(0, 0, 0, 0.16);
    flex-shrink: 0;
    height: 22rpx;
    margin: 6rpx 12rpx 0;
    width: 1px;
}
.gr1 .gr5 .gr6 .gr8 .gr_ {
    flex-grow: 1;
    overflow: hidden;
}
.gr1 .gr5 .gr6 .gr8 .gr_ .gr- {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.gr1 .gr5 .gr6 .gr8 .gr_ .gsa {
    font-size: 22rpx;
    line-height: 1;
    margin-top: 8rpx;
}
.gr1 .gsb {
    background-color: rgba(0, 0, 0, 0.03);
    height: 1px;
    width: 100%;
}
.zu {
    padding-top: 112rpx;
    width: 100%;
}
.fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    z-index: 10;
}
.fe .gsc {
    color: #9c9c9c;
    font-size: 28rpx;
    height: 112rpx;
    justify-content: flex-end;
    padding: 0 24rpx;
}
.fe .gsc,
.fe .gsc .btn {
    align-items: center;
    display: flex;
}
.fe .gsc .btn {
    border-radius: 8rpx;
    height: 60rpx;
    justify-content: center;
    margin-left: 16rpx;
    padding: 0 16rpx;
    position: relative;
}
.fe .gsc .btn:first-child {
    margin-left: 0;
}
.fe .gsc .btn .d-5 {
    margin-right: 4rpx;
    overflow: hidden;
}
.fe .gsc .btn .d-5,
.fe .gsc .btn .d-5 .gsd {
    height: 32rpx;
    width: 32rpx;
}
.fe .gsc .fh7 {
    border: 1px solid rgba(0, 0, 0, 0.16);
    color: #151516;
}
.fe .gsc .__red {
    border: 1px solid #e04848;
    color: #e04848;
}
.fe .gsc .__green {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.fe .gsc .gse {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.8);
    border-radius: 6rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    left: -20rpx;
    line-height: 24rpx;
    padding: 8rpx;
    position: absolute;
    top: -16rpx;
    transform: translate3d(0, -100%, 0);
    white-space: nowrap;
}
.fe .gsc .gse::after {
    border: 6rpx solid transparent;
    border-top-color: rgba(0, 0, 0, 0.8);
    content: '';
    display: block;
    height: 0;
    position: absolute;
    right: 45%;
    top: 100%;
    width: 0;
}
</style>
