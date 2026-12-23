<template>
    <view>
        <v class="f5n">
            <v class="fkp">
                <v @tap.native="os" class="cly" v-if="moreOperationList.length > 0">更多操作</v>
                <v @tap.native.stop.prevent="handleBtnClick($event, { btn })" :class="'cly __' + btn.class" :data-btn="btn" v-for="(btn, index) in btnList" :key="index">
                    <v class="d-5" :style="'background-image: url(' + btn.icon + ');'" v-if="btn.icon"></v>

                    <text>{{ btn.title }}</text>

                    <v
                        class="hea"
                        v-if="
                            operationControl.refundDescInteractive &&
                            orderDescText &&
                            !showAfterSalesDetailBtn &&
                            (btn.key === BTN_TYPE.REFUND_DETAIL || btn.key === BTN_TYPE.PROCESS_REFUND)
                        "
                    ></v>
                </v>
            </v>
            <v @tap.native="oq" :class="'hd- ' + (operationControl.handleAfterSales ? 'lz' : '')" v-if="orderDescText && !showAfterSalesDetailBtn">
                <v class="a27">{{ orderDescText }}</v>
                <v class="a3d">
                    <v class="grv" v-if="operationControl.handleAfterSales && promiseAfterSaleText">{{ promiseAfterSaleText }}</v>
                    <v class="am8" v-if="operationControl.refundDescInteractive"></v>
                </v>
            </v>
        </v>
        <wi @cancel="ot" @choose="ou" :item="item" :operationList="moreOperationList" v-if="moreOperationPanelVisible"></wi>
        <wh @close="ox" :item="item" v-if="copyOrderPanelVisible"></wh>
    </view>
</template>

<script>
import wh from '../../../../mainAsy/a/cb';
import wi from '../../../../mainAsy/a/b7';
import an from '../../../ep/b';
import __wtu_imp_a from '../../../bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var r = {
    more_operation: {
        title: '更多操作',
        sort: 0
    },
    order_detail: {
        title: '订单详情',
        sort: 1
    },
    operation_log: {
        title: '操作记录',
        sort: 2
    },
    supply_order: {
        title: '进货单',
        sort: 3
    },
    copy_order: {
        title: '复制订单',
        sort: 4
    },
    cancel_order: {
        title: '取消订单',
        sort: 5
    },
    refund: {
        title: '退款',
        sort: 6
    },
    process_refund: {
        title: '处理售后',
        sort: 7,
        class: 'green'
    },
    refund_detail: {
        title: '售后详情',
        sort: 8
    },
    ACG_NOTICE_PAYMENT: {
        title: '通知收款',
        sort: 9
    },
    ACG_PAID: {
        key: 'ACG_PAID',
        title: '改为已支付',
        class: 'green',
        sort: 10
    }
};
var a = (t) =>
    Object.keys(t)
        .filter((e) => t[e])
        .map((t) =>
            e(
                {
                    key: t
                },
                r[t]
            )
        )
        .sort((e, t) => e.sort - t.sort);
(0, t.p)({
    p: {
        item: [
            3,
            {},
            function (e) {
                if (e.parentOrderSn) {
                    this.update();
                    this.on();
                }
            }
        ],
        operationControl: [
            3,
            {},
            function () {
                this.on();
            }
        ],
        showCancelFirstLevel: [
            2,
            false,
            function () {
                this.on();
            }
        ],
        showDetail: [
            2,
            true,
            function () {
                this.on();
            }
        ],
        showAfterSalesDetailBtn: [2, false],
        trackingData: [3, {}],
        showDetailFirstLevel: [2, false],
        enableMoreBtnCount: [1, 2],
        index: Number
    },
    b: [t.cD],
    showOrderOperationPanelLock: false,
    d: {
        orderDescText: '',
        moreOperationPanelVisible: false,
        moreOperationList: [],
        copyOrderPanelVisible: false,
        promiseAfterSaleText: '',
        btnList: [],
        BTN_TYPE: {
            REFUND_DETAIL: 'refund_detail',
            PROCESS_REFUND: 'process_refund'
        },
        hasNoticePayment: false
    },
    hasAttached: false,
    showCopyOrderPanelLock: false,
    lifetimes: {
        attached() {
            this.hasAttached = true;
            this.update();
            this.on();
        }
    },
    m: {
        on() {
            if (this.hasAttached) {
                var { operationControl: e, showCancelFirstLevel: r, showDetail: s, showDetailFirstLevel: o, enableMoreBtnCount: i } = this;
                var { orderDescText: n } = this.oo();
                var c = {};
                var d = {};
                if (e.handleAfterSales) {
                    c.process_refund = true;
                } else {
                    if (n && e.afterSalesDetail) {
                        c.refund_detail = true;
                    }
                }
                if (e.showDriveRefund) {
                    c.refund = true;
                }
                if (e.showCancel) {
                    if (r) {
                        c.cancel_order = true;
                    } else {
                        d.cancel_order = true;
                    }
                }
                if (e.showCopy) {
                    c.copy_order = true;
                }
                if (s) {
                    o ? (c.order_detail = true) : (d.order_detail = true);
                }
                if (e.showOperationLog) {
                    d.operation_log = true;
                }
                if (e.showSupplyPurchaseOrder) {
                    c.supply_order = true;
                }
                if (e.showAcgPaid) {
                    c.ACG_PAID = true;
                    c.ACG_NOTICE_PAYMENT = !e.hideAcgNoticePayment;
                }
                var l = a(c);
                var h = a(d);
                if (l.length > i) {
                    h = h.concat(l.splice(0, l.length - 2));
                }
                (0, t.d2)(
                    {
                        btnList: l,
                        moreOperationList: h
                    },
                    this
                ) ||
                    this.s({
                        btnList: l,
                        moreOperationList: h
                    });
            }
        },
        oo() {
            var { item: e } = this;
            return {
                orderDescText: (0, t.dp)(e)
            };
        },
        op() {
            var { item: e } = this;
            var r = '';
            if (e.isLogistics) {
                var a = ((0, t.k)(e, 'servicePromise.promiseTagList') || []).find((e) => e.key === t.di.AFTER_SALE_TIME);
                if (a && t.dq[a.value]) {
                    r = t.dq[a.value] + '售后';
                }
            }
            return {
                promiseAfterSaleText: r
            };
        },
        update() {
            if (this.hasAttached) {
                var e = Object.assign(this.oo(), this.op());
                (0, t.d2)(e, this) || this.s(e);
            }
        },
        oq() {
            var { operationControl: e } = this;
            if (e.refundDescInteractive) {
                this.$click({
                    page_el_sn: 5189063
                });
                this.t('showAfterSalesDetail');
            }
        },
        or() {
            var { trackingData: e } = this;
            if (e.copyOrderInfoBtn) {
                this.$click({
                    page_el_sn: e.copyOrderInfoBtn
                });
            }
            this.ow();
        },
        os() {
            if (!this.showOrderOperationPanelLock) {
                var { trackingData: e } = this;
                if (e.moreOperationBtn) {
                    this.$click({
                        page_el_sn: e.moreOperationBtn
                    });
                }
                this.showOrderOperationPanelLock = true;
                this.checkAndRetry(t.al.orderOperationPanel, {
                    wxIf: 'moreOperationPanelVisible',
                    showLoading: true,
                    success: () => {
                        this.showOrderOperationPanelLock = false;
                    },
                    fail: () => {
                        this.showOrderOperationPanelLock = false;
                    },
                    showError: true
                });
            }
        },
        ot() {
            this.s({
                moreOperationPanelVisible: false
            });
        },
        ou(e) {
            if (void 0 === e) {
                e = {};
            }
            var { idx: r } = (0, t.g)(e);
            var { trackingData: a, moreOperationList: s } = this;
            var o = s[r];
            switch (o.key) {
                case 'cancel_order':
                    break;
                case 'order_detail':
                    if (a.orderDetailBtn) {
                        this.$click({
                            page_el_sn: a.orderDetailBtn
                        });
                    }
            }
            this.doOperation(o.key || '');
        },
        processRefund() {
            this.$click({
                page_el_sn: 5189062
            });
            this.t('processRefund');
        },
        doOperation(e) {
            switch (e) {
                case 'copy_order':
                    this.or();
                    break;
                case 'cancel_order':
                    this.cancel();
                    break;
                case 'refund':
                    this.refund();
                    break;
                case 'process_refund':
                    this.processRefund();
                    break;
                case 'refund_detail':
                    this.oq();
                    break;
                case 'supply_order':
                    this.ov();
                    break;
                case 'order_detail':
                    this.toDetail();
                    break;
                case 'operation_log':
                    this.oy();
                    break;
                case 'ACG_PAID':
                    this.eG();
                    break;
                case 'ACG_NOTICE_PAYMENT':
                    this.oz();
            }
        },
        handleBtnClick(e) {
            var { btn: r } = (0, t.g)(e);
            if (r) {
                var a = r.key;
                this.doOperation(a);
            }
        },
        ov() {
            var { item: e, trackingData: r } = this;
            if (r.supplyPurchaseOrderBtn) {
                this.$click({
                    page_el_sn: r.supplyPurchaseOrderBtn
                });
            }
            (0, t.O)({
                url: t.L.supplyPurchaseOrder,
                params: {
                    parent_order_sn: e.parentOrderSn
                }
            });
        },
        refund() {
            if ((0, t.dr)('cancel_order_refund')) {
                this.t('refund');
            }
        },
        cancel() {
            if ((0, t.dr)('cancel_order_refund')) {
                this.t('cancel');
            }
        },
        toDetail(e) {
            if (void 0 === e) {
                e = {};
            }
            this.t('toDetail', e);
        },
        emptyFunction() {},
        ow() {
            this.showCopyOrderPanelLock ||
                ((this.showCopyOrderPanelLock = true),
                this.checkAndRetry(t.al.copyOrderPanel, {
                    wxIf: 'copyOrderPanelVisible',
                    showLoading: true,
                    success: () => {
                        this.showCopyOrderPanelLock = false;
                    },
                    fail: () => {
                        this.showCopyOrderPanelLock = false;
                    },
                    showError: true
                }));
        },
        ox() {
            this.s({
                copyOrderPanelVisible: false
            });
        },
        oy() {
            var { item: e } = this;
            (0, t.T)({
                pageName: 'ktt_order_operation_log',
                params: {
                    order_sn: e.parentOrderSn,
                    sub_activity_type: e.subActivityType
                }
            });
        },
        eG() {
            this.t('confirmAcgPaid');
        },
        oz: (0, t.bM)(
            (0, t._)(function () {
                var that = this;
                var { item: r, hasNoticePayment: a } = that;
                if (!a) {
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_order/business/send_message/acg_ask_pay',
                                $c: true,
                                data: {
                                    parent_order_sn: r.parentOrderSn
                                }
                            })
                            .catch(t.e),
                        function (t) {
                            if (null == t ? void 0 : t.success) {
                                that.s({
                                    hasNoticePayment: true
                                });
                                that.$showToast({
                                    title: '通知成功'
                                });
                            }
                        }
                    );
                }
                that.$showToast({
                    title: '通知成功'
                });
            })
        )
    }
});
</script>
<style></style>
