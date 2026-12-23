<template>
    <view>
        <p overHeader slow @close="close" :show="show" title="导出订单数据表格">
            <v class="h4z" slot="body">
                <v class="h40">
                    <v
                        @tap.native="handleChangeTab($event, { tabtype: item.tabType })"
                        :class="'cn6 ' + (item.tabType === lastChoice ? 'b8a' : '')"
                        :data-tabtype="item.tabType"
                        v-for="(item, index) in ORDER_TITLE"
                        :key="index"
                    >
                        {{ item.title }}
                    </v>
                </v>
                <scroll-view scrollY class="a6q">
                    <v class="h41" v-if="lastChoice === TAB_TYPE.CUSTIOMIZE">
                        <scroll-view scrollY style="height: 286rpx">
                            <v class="h43">
                                <v class="h44" v-for="(titleItem, titleIndex) in CATEGORY_TITLE" :key="titleIndex">
                                    <v class="h45">{{ titleItem }}</v>

                                    <v class="h46">
                                        <v
                                            @tap.native="W8($event, { array: item.typeArray || [], type: item.type })"
                                            class="h47"
                                            :data-array="item.typeArray || []"
                                            :data-type="item.type"
                                            v-for="(item, index) in tools.getRenderData(tableData, titleIndex, isAcgActivity)"
                                            :key="index"
                                        >
                                            <m
                                                :disabled="
                                                    (item.type === CUSTOMIZE_TYPE.PRIVATE_REMARK && isHelpDistributionActivity) ||
                                                    (item.type === CUSTOMIZE_TYPE.GOODS_SUPPLY_PRICE && !isDistributionFreePricing)
                                                "
                                                :select="item.isCustomizeDefaultSelected"
                                            ></m>

                                            <v :class="'h48 __' + (item.textClass || '')">{{ isAcgActivity ? item.title : item.specialName || item.title }}</v>

                                            <v @tap.native.stop.prevent="W9($event, { tip: item.tip })" class="dux" :data-tip="item.tip" v-if="item.tip"></v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </scroll-view>
                        <v class="h42"></v>
                    </v>
                    <v class="h49">
                        <v class="d-7">表格示例</v>
                        <v class="h4_">
                            <v class="a4w">
                                <scroll-view scrollX style="height: 200rpx">
                                    <v class="mj">
                                        <v class="h4-">
                                            <v class="h5a" v-if="tools.isVisible(TAB_TYPE, lastChoice, item, isAcgActivity)" v-for="(item, index) in tableData" :key="index">
                                                {{ item.title }}
                                            </v>
                                        </v>
                                        <v class="h4-">
                                            <v
                                                :class="'h5a ' + (tools.isMultiline(item.content) ? 'h5b' : '')"
                                                v-if="tools.isVisible(TAB_TYPE, lastChoice, item, isAcgActivity)"
                                                v-for="(item, index) in tableData"
                                                :key="index"
                                            >
                                                <block v-if="tools.isMultiline(item.content)">
                                                    <v v-for="(line, index1) in tools.splitLines(item.content)" :key="index1">{{ line }}</v>
                                                </block>

                                                <block v-else>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</block>
                                            </v>
                                        </v>
                                    </v>
                                </scroll-view>
                            </v>
                        </v>
                    </v>
                    <v class="e0u">
                        <v class="cp5" v-if="lastChoice !== TAB_TYPE.COMPLETE">
                            <v class="t">合并下单人和收货信息相同的订单</v>
                            <v class="deu">
                                <switch @change="handleSwitch" :checked="mergeCustomer" color="#07C160" data-filtername="mergeCustomer" style="scale: 0.8"></switch>
                            </v>
                        </v>
                        <v class="cp5" v-if="lastChoice !== TAB_TYPE.COMPLETE">
                            <v class="t">商品列排展示</v>
                            <v class="deu">
                                <switch @change="handleSwitch" :checked="goodsInRow" color="#07C160" data-filtername="goodsInRow" style="scale: 0.8"></switch>
                            </v>
                        </v>
                        <v :class="'cp5 ' + (!goodsInRow && mergeCustomer && filterCanceledOrder ? 'h5c' : '')" v-if="lastChoice !== TAB_TYPE.COMPLETE">
                            <v class="t">隐藏已取消订单</v>
                            <v class="deu">
                                <switch
                                    @change="handleSwitch"
                                    :checked="filterCanceledOrder"
                                    color="#07C160"
                                    data-filtername="filterCanceledOrder"
                                    :disabled="mergeCustomer && !goodsInRow && filterCanceledOrder"
                                    style="scale: 0.8"
                                ></switch>
                            </v>
                        </v>
                        <v class="cp5" v-else>
                            <v class="t">隐藏已取消订单</v>
                            <v class="deu">
                                <switch @change="handleSwitch" :checked="filterCanceledOrder" color="#07C160" data-filtername="filterCanceledOrder" style="scale: 0.8"></switch>
                            </v>
                        </v>
                        <v class="cp5">
                            <v class="t">导出拼团中的订单</v>
                            <v @tap.native.stop.prevent="W_" class="deu">
                                <switch disabled :checked="exportInGameplay" color="#07C160" style="scale: 0.8"></switch>
                            </v>
                        </v>
                    </v>
                </scroll-view>
                <v class="fe">
                    <v @tap.native="W6($event, { previewType: PREVIEW_EXPORT_ORDER_TABLE_TYPE.ONLINE })" class="h5d" :data-preview-type="PREVIEW_EXPORT_ORDER_TABLE_TYPE.ONLINE">
                        <v class="h5e"></v>
                        <v class="h5h">在线查看</v>
                    </v>
                    <v @tap.native="W6($event, { previewType: PREVIEW_EXPORT_ORDER_TABLE_TYPE.COPY })" class="c2u" :data-preview-type="PREVIEW_EXPORT_ORDER_TABLE_TYPE.COPY">
                        <v class="h5f"></v>
                        <v class="h5g">下载链接</v>
                    </v>
                    <v @tap.native="submit" class="h5i">导出到邮箱</v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import __wtu_imp_p from '../../../../e/b7/c';
import m from '../../../../e/b4/c/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../@babel/runtime/a');
var r = require('../../../../c');
require('../../../../n/bh/a');
var i = require('../../../c');
var o = require('../../../$/f2');
var { orderExport: a } = i.cl;
var { exportOrderTable: n } = a;
(0, r.p)({
    p: {
        show: [2, false],
        collectionActivityNo: [0, ''],
        isHelpDistributionActivity: Boolean,
        isDistributionFreePricing: Boolean,
        orderExportFilterCondition: [
            3,
            {
                startDate: (0, i.cn)(),
                endDate: 0,
                isSelectOrderSn: false,
                startOrderSn: '',
                endOrderSn: '',
                conditionList: []
            }
        ],
        exportOrderTableInfo: [
            3,
            {
                status: o.E.NONE,
                url: '',
                previewType: i.co.ONLINE
            }
        ],
        hasPassword: [2, false],
        isAcgActivity: [2, false]
    },
    b: [i.cI, r.cj],
    d: {
        ORDER_TITLE: i.cJ,
        CATEGORY_TITLE: i.cK,
        TAB_TYPE: i.cL,
        CUSTOMIZE_TYPE: i.cM,
        tableData: i.cN,
        lastChoice: i.cL.COMPLETE,
        filterCanceledOrder: 0,
        mergeCustomer: 0,
        goodsInRow: 0,
        exportInGameplay: 0,
        PREVIEW_EXPORT_ORDER_TABLE_TYPE: i.co,
        freqShowStore: {
            adminOrderExportPwd: false
        }
    },
    pollingLock: false,
    lifetimes: {
        attached() {
            this.init();
        }
    },
    m: {
        init: (0, r._)(function () {
            var that = this;
            return (0, r.n)(
                (0, r.o)(function () {
                    return (0, r.A)(i.cO, function (t) {
                        var { columnSet: o = [], filterCanceledOrder: a = 0, mergeCustomer: n = 0, goodsInRow: c = 0, lastChoice: l = i.cL.COMPLETE } = t.result || {};
                        var { tableData: s, isDistributionFreePricing: d, isHelpDistributionActivity: u, isAcgActivity: E } = that;
                        var { conditionList: p = [] } = that.orderExportFilterCondition || {};
                        var f = E ? s.concat(i.cP) : s;
                        if (o.includes(i.cM.SHIPMENT_FEE)) {
                            o.push(i.cM.DISCOUNT);
                        }
                        var C = l === i.cL.SIMPLE ? 'isSimpleDefaultSelected' : 'isCustomizeDefaultSelected';
                        f.forEach((e) => {
                            if (e.type !== i.cM.GOODS_SUPPLY_PRICE || d) {
                                (e.type === i.cM.PRIVATE_REMARK && u) ||
                                    (l !== i.cL.COMPLETE && (e[C] = o.includes(e.type)),
                                    e.type === i.cM.PRIVATE_REMARK &&
                                        p.find((e) => {
                                            var t;
                                            return (null === (t = e.originalData) || void 0 === t ? void 0 : t.subId) === r.cE.PRIVATE_REMARK;
                                        }) &&
                                        (e.isCustomizeDefaultSelected = true));
                            }
                        });
                        that.s({
                            filterCanceledOrder: a,
                            mergeCustomer: n,
                            goodsInRow: c,
                            tableData: f,
                            lastChoice: l
                        });
                    });
                }, r.q),
                function () {
                    that.checkFrequencyShow('adminOrderExportPwd');
                }
            );
        }),
        close() {
            this.t('close');
        },
        handleChangeTab(e) {
            var { tabtype: t = i.cL.COMPLETE } = (0, r.g)(e);
            var o = 0;
            switch (t) {
                case i.cL.COMPLETE:
                    o = n.completeExport;
                    break;
                case i.cL.SIMPLE:
                    o = n.retrenchExport;
                    break;
                case i.cL.CUSTIOMIZE:
                    o = n.customExport;
            }
            if (o) {
                this.$click({
                    page_el_sn: o
                });
            }
            this.s({
                lastChoice: t
            });
        },
        W6: (0, r._)(function (e) {
            var that = this;
            var a = (0, r.g)(e, 'previewType');
            that.$click({
                page_el_sn: a === i.co.ONLINE ? n.viewOnline : n.downloadLink
            });
            var { exportOrderTableInfo: c } = that;
            if (c.status === o.E.ONGOING) {
                var { previewType: l } = c;
                (0, r.h)({
                    title: '正在生成' + (l === i.co.ONLINE ? '在线查看订单数据' : '下载链接') + '\n请耐心等待',
                    icon: 'none'
                });
                return void that.t('onExportOnGoing');
            }
            that.pollingLock = false;
            return (0, r.f)(that.Xa(), function () {
                that.W7(a);
            });
        }),
        W7: (0, r._)(function (e) {
            var that = this;
            var {
                lastChoice: i,
                tableData: a,
                collectionActivityNo: n,
                orderExportFilterCondition: c,
                mergeCustomer: l,
                goodsInRow: s,
                filterCanceledOrder: d,
                exportInGameplay: u
            } = that;
            var E = that.jf({
                tableData: a,
                lastChoice: i,
                activityNo: n,
                mergeCustomer: l,
                goodsInRow: s,
                filterCanceledOrder: d,
                exportInGameplay: u,
                orderExportFilterCondition: c
            });
            return (0, r.f)(that.jd(e, E), function (r) {
                if (r) {
                    var { result: i, url: a } = r;
                    var n = i === o.E.SUCCESS ? o.E.NONE : i;
                    that.t('onSetExportOrderTableInfo', {
                        status: n,
                        url: a,
                        previewType: e
                    });
                    if (i === o.E.ONGOING) {
                        that.t('onExportOnGoing');
                    }
                }
            });
        }),
        W8(e) {
            var { type: t = 1, array: o = [] } = (0, r.g)(e);
            var { tableData: a, isHelpDistributionActivity: n, isDistributionFreePricing: c } = this;
            if ((t !== i.cM.PRIVATE_REMARK || !n) && (t !== i.cM.GOODS_SUPPLY_PRICE || c)) {
                if (o.length > 0)
                    a.forEach((e) => {
                        if (o.includes(e.type)) {
                            e.isCustomizeDefaultSelected = !e.isCustomizeDefaultSelected;
                        }
                    });
                else if (t) {
                    var l = a.findIndex((e) => e.type === t);
                    if (l >= 0) {
                        a[l].isCustomizeDefaultSelected = !a[l].isCustomizeDefaultSelected;
                    }
                    var s = a[l].isCustomizeDefaultSelected;
                    if (t === i.cM.GOODS_PROFIT && s) {
                        var d = a.findIndex((e) => e.type === i.cM.GOODS_COST);
                        a[d].isCustomizeDefaultSelected = true;
                    }
                }
                this.s({
                    tableData: a
                });
            }
        },
        W9(e) {
            var { tip: t = '' } = (0, r.g)(e);
            this.$showModal({
                content: t,
                showCancel: false,
                confirmText: '我知道了',
                isInPage: true
            });
        },
        handleSwitch(e) {
            var { filtername: i = '', value: o } = (0, r.g)(e);
            var { goodsInRow: a, mergeCustomer: n } = this;
            if (('mergeCustomer' === i && !a) || ('goodsInRow' === i && n)) {
                this.s({
                    filterCanceledOrder: 1
                });
            }
            this.s(t({}, i, +o));
        },
        W_: (0, r._)(function () {
            var that = this;
            var { exportInGameplay: t } = that;
            return (0, r.D)(function () {
                if (!t) {
                    return (0, r.f)(
                        that.$showModal({
                            title: '若未开启免拼，24小时后拼团失败将自动退款',
                            isInPage: true
                        }),
                        function (t) {
                            if (t.confirm) {
                                that.s({
                                    exportInGameplay: 1
                                });
                            }
                        }
                    );
                }
                that.s({
                    exportInGameplay: 0
                });
            });
        }),
        submit: (0, r._)(function () {
            var that = this;
            that.$click({
                page_el_sn: n.exportToMailbox
            });
            var {
                lastChoice: o,
                tableData: a,
                collectionActivityNo: c,
                orderExportFilterCondition: l,
                mergeCustomer: s,
                goodsInRow: d,
                filterCanceledOrder: u,
                exportInGameplay: E
            } = that;
            var p = that.jf({
                tableData: a,
                lastChoice: o,
                activityNo: c,
                mergeCustomer: s,
                goodsInRow: d,
                filterCanceledOrder: u,
                exportInGameplay: E,
                orderExportFilterCondition: l
            });
            var f = p.columnSet.find((e) => e === i.cM.PRIVATE_REMARK) ? '所选报表类型包含私密备注' : '';
            return (0, r.f)(that.Xa(), function () {
                that.t('openEmailDialog', {
                    postData: e(
                        e({}, p),
                        {},
                        {
                            warningTip: f
                        }
                    ),
                    type: i.aD.ORDER
                });
            });
        }),
        Xa: (0, r._)(function () {
            var that = this;
            var { hasPassword: t, freqShowStore: i } = that;
            return (0, r.D)(function () {
                if (that.$getCurrentProxyUserNo() && t && i.adminOrderExportPwd) {
                    return (0, r.f)(
                        that.$showModal({
                            title: '导出的报表若含有收件人、电话、详细地址，需使用密码查看。如您是管理员请联系团长获取密码。',
                            content: '密码可在团长账号「个人中心-设置-订单设置-导出设置」查看',
                            confirmText: '我知道了',
                            showCancel: false,
                            isInPage: true
                        }),
                        function () {
                            that.hideFrequencyShow('adminOrderExportPwd');
                        }
                    );
                }
            });
        })
    }
});
</script>
<style>
.h4z {
    background-color: #fff;
    padding-bottom: 138rpx;
}
.h4z .a6q {
    height: 716rpx;
}
.h4z .h40 {
    align-items: center;
    box-shadow: 0-2rpx 0 0 rgba(0, 0, 0, 0.3);
    display: flex;
    height: 80rpx;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 0 72rpx 0 74rpx;
}
.h4z .h40 .cn6 {
    color: #151516;
    font-size: 30rpx;
    line-height: 32rpx;
    padding: 26rpx 0 22rpx;
    position: relative;
}
.h4z .h40 .cn6.b8a {
    color: var(--theme-color-green, #07c160);
}
.h4z .h40 .cn6.b8a::after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 90rpx;
}
.h4z .h41 {
    height: 286rpx;
    position: relative;
}
.h4z .h41 .h42 {
    background: linear-gradient(hsla(0, 0%, 100%, 0), #fff);
    bottom: 0;
    height: 60rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.h4z .h43 {
    padding: 0 0 30rpx 32rpx;
}
.h4z .h43 .h44 .h45 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 42rpx;
    margin-bottom: 16rpx;
}
.h4z .h43 .h44 .h46 {
    display: flex;
    flex-wrap: wrap;
}
.h4z .h43 .h44 .h47 {
    align-items: center;
    display: flex;
    margin-bottom: 20rpx;
    min-width: 33.33%;
}
.h4z .h43 .h44 .h47 .h48 {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.h4z .h43 .h44 .h47 .h48.__red {
    color: #e02e24;
}
.h4z .h43 .h44 .h47 .dux {
    flex-shrink: 0;
    height: 30rpx;
    margin-left: 4rpx;
    position: relative;
    width: 28rpx;
}
.h4z .h43 .h44 .h47 .dux::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.h4z .h43 .h44 .h47 .dux {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7e49.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
}
.h4z .h49 .d-7 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 42rpx;
    padding: 0 0 16rpx 32rpx;
}
.h4z .h49 .h4_ {
    height: 172rpx;
    margin-bottom: 32rpx;
    overflow-y: hidden;
}
.h4z .h49 .a4w {
    height: 200rpx;
    margin-left: 32rpx;
    width: 718rpx;
}
.h4z .h49 .mj {
    border-collapse: collapse;
    display: table;
    font-size: 28rpx;
}
.h4z .h49 .mj .h4- {
    background: rgba(0, 0, 0, 0.05);
    display: table-row;
    height: 72rpx;
    white-space: nowrap;
}
.h4z .h49 .mj .h4-:last-child {
    background: #fff;
    color: #58595b;
    height: 98rpx;
}
.h4z .h49 .mj .h5a {
    border: 2rpx solid #ebebeb;
    display: table-cell;
    padding: 0 24rpx;
    text-align: center;
    vertical-align: middle;
}
.h4z .h49 .mj .h5b {
    line-height: 32rpx;
}
.h4z .e0u {
    border-top: 24rpx solid #ededed;
}
.h4z .e0u .cp5 {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 100rpx;
    justify-content: space-between;
    margin: 0 30rpx 0 32rpx;
}
.h4z .e0u .cp5 .t {
    font-size: 28rpx;
}
.h4z .e0u .h5c {
    opacity: 0.5;
}
.h4z .fe {
    background: #fff;
    bottom: 0;
    display: flex;
    left: 0;
    padding: 24rpx 24rpx 24rpx 34rpx;
    position: fixed;
}
.h4z .fe .c2u,
.h4z .fe .h5d {
    width: 88rpx;
}
.h4z .fe .h5d {
    margin-right: 34rpx;
}
.h4z .fe .c2u {
    margin-right: 36rpx;
}
.h4z .fe .h5e,
.h4z .fe .h5f {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.h4z .fe .h5g,
.h4z .fe .h5h {
    color: #828282;
    font-size: 22rpx;
    line-height: 24rpx;
}
.h4z .fe .h5e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9d77.png.slim.png');
    height: 48rpx;
    margin: 4rpx auto 10rpx;
    width: 48rpx;
}
.h4z .fe .h5f {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/314d.png.slim.png');
    height: 36rpx;
    margin: 10rpx auto 16rpx;
    width: 36rpx;
}
.h4z .fe .h5i {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 446rpx;
}
@media only screen and (min-device-height: 812px) {
    .h4z {
        padding-bottom: 206rpx;
    }
    .h4z .fe {
        padding-bottom: 68rpx;
    }
    .h4z .a6q {
        height: 872rpx;
    }
}
</style>
