<template>
    <view>
        <p overHeader slow @close="close" :show="show" :title="panelTitle">
            <v class="hzb" slot="body">
                <scroll-view scrollY class="h5j" v-if="showExportPanel && !showDatePanel">
                    <v class="gr">
                        批量导出订单，前往快团团电脑端操作
                        <v @tap.native="Xr" class="bh3">复制网址</v>
                    </v>
                    <v class="fqf" v-if="conditionList.length > 0">
                        <v class="lj">筛选条件</v>
                        <v class="h5k">
                            <v class="dkj" v-for="(item, index) in conditionList" :key="index">
                                <v class="d4">{{ item.text }}</v>

                                <v @tap.native="jh($event, { id: item.id })" class="h5l" :data-id="item.id"></v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="Xc" class="h5m">
                        <v class="lj">筛选范围</v>
                        <v :class="'ad3 ' + (!dateDisplayLabel && 'h5n')">{{ dateDisplayLabel || '近3个月' }}</v>
                    </v>
                    <v class="bf4"></v>
                    <v class="h5p" v-if="isCommunity">
                        <v class="h5q">选择导出方式</v>
                        <v class="h5r">
                            <v @tap.native.stop.prevent="Xt($event, { type: COMMUNITY_EXPORT_TYPES.ONLINE })" class="fl1" :data-type="COMMUNITY_EXPORT_TYPES.ONLINE">
                                <m :select="communityExportType === COMMUNITY_EXPORT_TYPES.ONLINE"></m>
                                <v class="hoo">在线查看</v>
                            </v>
                            <v @tap.native.stop.prevent="Xt($event, { type: COMMUNITY_EXPORT_TYPES.DOWNLOAD })" class="fl1" :data-type="COMMUNITY_EXPORT_TYPES.DOWNLOAD">
                                <m :select="communityExportType === COMMUNITY_EXPORT_TYPES.DOWNLOAD"></m>
                                <v class="hoo">下载链接</v>
                            </v>
                            <v @tap.native.stop.prevent="Xt($event, { type: COMMUNITY_EXPORT_TYPES.EMAIL })" class="fl1" :data-type="COMMUNITY_EXPORT_TYPES.EMAIL">
                                <m :select="communityExportType === COMMUNITY_EXPORT_TYPES.EMAIL"></m>
                                <v class="hoo">导出到邮箱</v>
                            </v>
                        </v>
                        <v class="fe">
                            <v @tap.native.stop.prevent="Xu" class="h5s">确定</v>
                        </v>
                    </v>
                    <v class="a6n" v-else>
                        <v
                            @tap.native="Xf($event, { index, type: item.type })"
                            class="h5o"
                            :data-index="index"
                            :data-type="item.type"
                            v-for="(item, index) in orderInfoOptions"
                            :key="index"
                        >
                            <v class="left">
                                <v class="lj">{{ item.title }}</v>
                            </v>

                            <v class="ev"></v>
                        </v>
                    </v>
                </scroll-view>
                <v class="bs6" v-if="!showExportPanel && showDatePanel">
                    <v class="wv">
                        <v class="ww">
                            <v
                                @tap.native="selectDefaultTime($event, { index, selected: item.selected })"
                                :class="'wx ' + (!isSelectOrderSn && item.selected && !isCustomTime ? 'lz' : '')"
                                :data-index="index"
                                :data-selected="item.selected"
                                v-for="(item, index) in defaultDateOptions"
                                :key="index"
                            >
                                {{ item.title }}
                            </v>
                        </v>
                        <v class="wy">
                            <v class="t">自定义时间:</v>
                            <v class="wz">
                                <v :class="'w0 ' + (!isSelectOrderSn && startDate && isCustomTime ? 'lz' : '')">
                                    <g3
                                        @change="changeStartDate"
                                        :customTextColor="isCustomTime ? '#fff' : '#9c9c9c'"
                                        :showText="isCustomTime ? '' : '开始时间'"
                                        :value="startDate"
                                    ></g3>
                                </v>
                                <v class="w5"></v>
                                <v :class="'w1 ' + (!isSelectOrderSn && endDate && isCustomTime ? 'lz' : '')">
                                    <g3
                                        @change="changeEndDate"
                                        :customTextColor="isCustomTime ? '#fff' : '#9c9c9c'"
                                        :showText="isCustomTime ? '' : '结束时间'"
                                        :value="endDate"
                                    ></g3>
                                </v>
                            </v>
                            <v class="t">自定义跟团号:</v>
                            <v class="wz">
                                <v :class="'w0 w2 ' + (startOrderSn && isSelectOrderSn ? 'lz' : '')">
                                    <input
                                        @blur="Xo"
                                        @focus="Xj"
                                        @input="Xn"
                                        @tap="Xi"
                                        class="w4"
                                        cursorSpacing="10"
                                        placeholder="开始跟团号"
                                        placeholderClass="w3"
                                        type="number"
                                        :value="startOrderSn"
                                    />
                                </v>
                                <v class="w5"></v>
                                <v :class="'w1 w2 ' + (endOrderSn && isSelectOrderSn ? 'lz' : '')">
                                    <input
                                        @blur="Xq"
                                        @focus="Xj"
                                        @input="Xp"
                                        @tap="Xi"
                                        class="w4"
                                        cursorSpacing="10"
                                        placeholder="结束跟团号"
                                        placeholderClass="w3"
                                        type="number"
                                        :value="endOrderSn"
                                    />
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="w6">
                        <button @tap="submitDate" class="lf">确定</button>
                    </v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import __wtu_imp_p from '../../../../e/b7/c';
import m from '../../../../e/b4/c/a';
import __wtu_imp_t from '../../../../e/b4/a/a';
import g3 from '../../../$/ct';
import __wtu_imp_a from '../../../../e/bv/e';
var t;
var e;
var a;
var i = require('../../../../@babel/runtime/w');
var s = require('../../../../c');
var n = require('../../../c');
var r = require('../../../$/f2');
var l = [
    {
        title: '订单数据表格',
        type: n.aD.ORDER
    },
    {
        title: '商品汇总单',
        type: n.aD.GOODS
    },
    {
        title: '自提点商品汇总单',
        type: n.aD.MENTION_GOODS
    },
    {
        title: '自提点订单',
        type: n.aD.MENTION_ORDER
    },
    {
        title: '订单小票',
        type: n.aD.ORDER_RECEIPT
    }
];
var d = {
    ALL: 0,
    TODAY: 1,
    YESTERDAY: 2,
    THIS_WEEK: 3
};
var o = [
    {
        title: '近3个月',
        displayLabel: '近3个月',
        type: d.ALL,
        selected: true
    },
    {
        title: '今日',
        displayLabel: '今日',
        type: d.TODAY,
        selected: false
    },
    {
        title: '昨日',
        displayLabel: '昨日',
        type: d.YESTERDAY,
        selected: false
    },
    {
        title: '本周',
        displayLabel: '本周',
        type: d.THIS_WEEK,
        selected: false
    }
];
var D = [s.cE.ALL, s.cE.GROUP_BUY_ONGOING, s.cE.GROUP_BUY_SUCCESS, s.cE.GROUP_BUY_FAIL];
var c = {
    ONLINE: 'online',
    DOWNLOAD: 'download',
    EMAIL: 'email'
};
var h = (0, s.b$)({
    p: {
        helpsellActivity: [
            3,
            {},
            function () {
                this.initConditionList();
            }
        ],
        express: [
            3,
            {},
            function () {
                this.initConditionList();
            }
        ],
        skuIdList: [
            4,
            [],
            function (t) {
                var { skuNameList: e } = this;
                this.jg(t, e);
            }
        ],
        skuNameList: [
            4,
            [],
            function (t) {
                var { skuIdList: e } = this;
                this.jg(e, t);
            }
        ],
        currentTab: [
            3,
            {},
            function () {
                this.initConditionList();
            }
        ],
        searchValue: [
            0,
            '',
            function () {
                this.initConditionList();
            }
        ]
    },
    d: {
        conditionList: [],
        skuList: []
    },
    m: {
        jg(t, e) {
            if (e.length === t.length) {
                this.s({
                    skuList: t.map((t, a) => ({
                        skuId: t || '',
                        name: e[a] || ''
                    }))
                });
                this.initConditionList();
            }
        },
        initConditionList: (0, s.bV)(function () {
            var { show: t } = this;
            if (t) {
                var e = [];
                var { helpsellActivity: a, express: i, skuList: s, currentTab: r, searchValue: l } = this;
                var d = (t, a, i) => {
                    e.push({
                        id: Math.random(),
                        originalData: t,
                        type: a,
                        text: i
                    });
                };
                if (a && a.label && a.label !== n.D) {
                    d(a, n.cQ.HELP_SELL, a.label);
                }
                if (i && i.expressType) {
                    d(i, n.cQ.EXPRESS, i.displayName);
                }
                if (s.length > 0) {
                    s.forEach((t) => {
                        d(t, n.cQ.SKU_ITEM, t.name);
                    });
                }
                if (D.indexOf(r.id) <= -1) {
                    d(r, n.cQ.ORDER_STATUS, r.title);
                }
                if (l) {
                    d(l, n.cQ.SEARCH_VALUE, l);
                }
                this.s({
                    conditionList: e
                });
                this.updateFilterCondition({
                    conditionList: e
                });
                return null;
            }
        }, 50),
        jh(t) {
            var { conditionList: e } = this;
            var a = (0, s.g)(t, 'id');
            var i = -1;
            e.find((t, e) => t.id === a && ((i = e), true));
            if (!(i < 0)) {
                var n = e.slice(0, i).concat(e.slice(i + 1));
                this.s({
                    conditionList: n
                });
                this.updateFilterCondition({
                    conditionList: n
                });
            }
        },
        updateFilterCondition(t) {
            this.t('updateFilterCondition', t);
        },
        ji() {
            this.s({
                conditionList: []
            });
        }
    }
});
var p = 86400000;
(0, s.p)({
    b: [h, n.cI],
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    this.initConditionList();
                }
            }
        ],
        collectionActivityNo: [0, ''],
        isMention: [
            2,
            true,
            function () {
                this.Xb();
            }
        ],
        isCommunity: Boolean,
        orderExportFilterCondition: [
            3,
            {
                startDate: (0, n.cn)(),
                endDate: 0
            }
        ]
    },
    lifetimes: {
        attached() {
            this.s({
                realStartDateStamp: (0, n.cn)(),
                realEndDateStamp: new Date().getTime() + p
            });
        }
    },
    d: i(
        i(
            {
                orderInfoOptions: l,
                defaultDateOptions: o,
                titleConfig: {
                    exportPanel: {
                        title: '导出订单',
                        type: 0
                    },
                    datePanel: {
                        title: '选择日期',
                        type: 1
                    }
                },
                panelType: 'exportPanel',
                panelTitle: '导出订单',
                showExportPanel: true,
                showDatePanel: false,
                communityExportType: c.ONLINE,
                COMMUNITY_EXPORT_TYPES: c,
                realStartDateStamp: (0, n.cn)(),
                realEndDateStamp: new Date().getTime() + p
            },
            ((t = s.N.formatTime(Date.now() / 1000, 'YYYY-MM-dd') + ' 00:00'),
            (e = (0, s.bW)(t).getTime()),
            (a = s.N.formatTime(Date.now() / 1000, 'YYYY-MM-dd') + ' 23:59'),
            {
                startDate: t,
                startDateStamp: e,
                endDate: a,
                endDateStamp: (0, s.bW)(a).getTime()
            })
        ),
        {},
        {
            isCustomTime: false,
            selectedDefaultDateItem: {},
            customizeOrderInfoPanelVisible: false,
            dateDisplayLabel: '',
            startOrderSn: '',
            endOrderSn: '',
            isSelectOrderSn: false,
            isSelectAllDate: true
        }
    ),
    lockClick: false,
    pollingLock: false,
    m: {
        Xb() {
            var { orderInfoOptions: t, isMention: e } = this;
            if (e) {
                this.s({
                    orderInfoOptions: l
                });
            } else {
                var a = [n.aD.MENTION_GOODS, n.aD.MENTION_ORDER];
                var i = t.filter((t) => !a.includes(t.type));
                this.s({
                    orderInfoOptions: i
                });
            }
        },
        close() {
            this.t('hide');
            this.ji();
            this.Xd();
        },
        Xc() {
            this.s({
                showExportPanel: false,
                showDatePanel: true
            });
        },
        Xd() {
            this.s({
                showExportPanel: true,
                showDatePanel: false,
                panelTitle: '导出订单'
            });
        },
        changeStartDate(t) {
            var { value: e } = (0, s.g)(t);
            var a = {};
            var i = (0, s.bW)(e).getTime();
            if (i > this.endDateStamp) {
                a.endDateStamp = i + p - 1;
                a.endDate = e;
            }
            a.startDate = e;
            a.startDateStamp = i;
            var n = this.defaultDateOptions.concat();
            n.forEach((t) => {
                t.selected = false;
            });
            a.defaultDateOptions = n;
            a.isCustomTime = true;
            a.isSelectAllDate = false;
            this.s(a);
            this.Xl();
        },
        changeEndDate(t) {
            var { value: e } = (0, s.g)(t);
            var a = {};
            var i = (0, s.bW)(e).getTime();
            if (i < this.startDateStamp) {
                a.startDateStamp = i;
                a.startDate = e;
            }
            a.endDate = e;
            a.endDateStamp = i;
            var n = this.defaultDateOptions.concat();
            n.forEach((t) => {
                t.selected = false;
            });
            a.defaultDateOptions = n;
            a.isCustomTime = true;
            a.isSelectAllDate = false;
            this.s(a);
            this.Xl();
        },
        selectDefaultTime(t) {
            var { index: e } = (0, s.g)(t);
            var a = {};
            var i = this.defaultDateOptions.concat();
            i.forEach((t) => {
                t.selected = false;
            });
            i[e].selected = !i[e].selected;
            a.defaultDateOptions = i;
            a.selectedDefaultDateItem = i[e];
            a.isCustomTime = false;
            a.isSelectAllDate = i[e].type === d.ALL;
            this.s(a);
            this.Xl();
        },
        submitDate() {
            if (this.isSelectOrderSn) this.Xe();
            else if (this.isCustomTime) {
                var { startDate: t, endDate: e, startDateStamp: a, endDateStamp: i } = this;
                this.chooseDate({
                    startDate: a,
                    endDate: i + 60000 - 1,
                    dateItem: {
                        displayLabel: t + ' ~ ' + e
                    },
                    isSelectAllDate: false
                });
            } else {
                var { type: s = d.ALL } = this.selectedDefaultDateItem;
                var { startDate: n, endDate: r } = this.getDefaultDateRange(s);
                this.chooseDate({
                    startDate: n,
                    endDate: r,
                    dateItem: this.selectedDefaultDateItem,
                    isSelectAllDate: s === d.ALL
                });
            }
        },
        Xe() {
            var { startOrderSn: t = '', endOrderSn: e = '' } = this;
            var a = new s.bN();
            a.add('onlyNumber', t.trim(), '开始跟团号必须是正整数');
            a.add('onlyNumber', e.trim(), '结束跟团号必须是正整数');
            a.add('required', t, '开始跟团号不得为空');
            a.add('required', e, '结束跟团号不得为空');
            a.add('minValue', e, t, '开始跟团号不得大于结束跟团号');
            var i = a.validate();
            if (i) {
                this.$showToast({
                    title: i
                });
            } else {
                this.Xd();
                this.s({
                    dateDisplayLabel: '跟团号' + t + '~' + e
                });
                this.updateFilterCondition({
                    startOrderSn: t,
                    endOrderSn: e,
                    isSelectOrderSn: true,
                    isSelectAllDate: false
                });
            }
        },
        chooseDate(t) {
            var { startDate: e, endDate: a, dateItem: i, isSelectAllDate: s } = t;
            var n = {};
            n.dateDisplayLabel = i.displayLabel;
            n.realStartDateStamp = e;
            n.realEndDateStamp = a;
            this.s(n);
            this.Xd();
            this.updateFilterCondition({
                startDate: e,
                endDate: a,
                isSelectOrderSn: false,
                isSelectAllDate: s
            });
        },
        getDefaultDateRange(t) {
            switch (t) {
                case d.ALL:
                    return {
                        startDate: (0, n.cn)(),
                        endDate: Date.now() + p
                    };
                case d.TODAY:
                    var e = (0, s.dC)();
                    return {
                        startDate: e,
                        endDate: e + p - 1
                    };
                case d.YESTERDAY:
                    var a = (0, s.dC)() - p;
                    return {
                        startDate: a,
                        endDate: a + p - 1
                    };
                case d.THIS_WEEK:
                    var i = (0, s.dC)();
                    var r = (0, s.cX)().day || 7;
                    return {
                        startDate: i - (r - 1) * p,
                        endDate: i + (7 - r) * p + p - 1
                    };
                default:
                    var l = (0, s.dC)();
                    return {
                        startDate: l,
                        endDate: l
                    };
            }
        },
        openEmailDialog(t) {
            if (void 0 === t) {
                t = n.aD.ORDER;
            }
            this.t('openEmailDialog', {
                type: t,
                startDate: this.realStartDateStamp,
                endDate: this.realEndDateStamp
            });
        },
        Xf: (0, s._)(function (t) {
            var that = this;
            that.Xs(t);
            if (!that.lockClick) {
                that.lockClick = true;
                var { type: a, index: i } = (0, s.g)(t);
                that.lockClick = false;
                if (0 === i) {
                    that.t('openCustomizePanel');
                } else {
                    a === n.aD.ORDER_RECEIPT ? that.Xg() : that.openEmailDialog(a);
                }
                return (0, s.f)();
            }
        }),
        Xg() {
            var { collectionActivityNo: t, realStartDateStamp: e, realEndDateStamp: a, conditionList: i, isSelectOrderSn: n, startOrderSn: r, endOrderSn: l } = this;
            s.J.trigger(116, {
                collectionActivityNo: t,
                startDate: e,
                endDate: a,
                filterCondition: i,
                isSelectOrderSn: n,
                startOrderSn: r,
                endOrderSn: l
            });
            (0, s.O)({
                url: s.L.customPrint
            });
        },
        Xh() {
            this.t('closeCustomizePanel');
        },
        Xi() {
            this.Xk();
        },
        Xj() {
            this.Xk();
        },
        Xk() {
            var { defaultDateOptions: t } = this;
            var e = (t = t.map((t) =>
                i(
                    i({}, t),
                    {},
                    {
                        selected: t.type === d.ALL
                    }
                )
            ))[0];
            this.s({
                defaultDateOptions: t,
                selectedDefaultDateItem: e,
                isSelectOrderSn: true,
                isCustomTime: false,
                isSelectAllDate: false
            });
        },
        Xl() {
            this.s({
                isSelectOrderSn: false,
                startOrderSn: '',
                endOrderSn: ''
            });
        },
        Xm() {
            var { defaultDateOptions: t } = this;
            var e = (t = t.map((t) =>
                i(
                    i({}, t),
                    {},
                    {
                        selected: t.type === d.ALL
                    }
                )
            ))[0];
            this.s({
                defaultDateOptions: t,
                selectedDefaultDateItem: e,
                isSelectOrderSn: false,
                isSelectAllDate: true,
                isCustomTime: false
            });
        },
        Xn(t) {
            this.Xk();
            this.s({
                startOrderSn: t.detail.value
            });
        },
        Xo(t) {
            var e = t.detail.value;
            var { endOrderSn: a } = this;
            this.s({
                startOrderSn: e
            });
            e || a || this.Xm();
        },
        Xp(t) {
            this.Xk();
            this.s({
                endOrderSn: t.detail.value
            });
        },
        Xq(t) {
            var e = t.detail.value;
            var { startOrderSn: a } = this;
            this.s({
                endOrderSn: e
            });
            a || e || this.Xm();
        },
        Xr: (0, s._)(function () {
            return (0, s.a8)(
                (0, s.P)({
                    data: 'https://ktt.pinduoduo.com'
                }).catch(s.e)
            );
        }),
        Xs(t) {
            var { type: e } = (0, s.g)(t);
            var { orderExport: a } = n.cl;
            var i = 0;
            switch (e) {
                case n.aD.ORDER_RECEIPT:
                    i = a.ordersReceiptsBtn;
                    break;
                case n.aD.GOODS:
                    i = a.summaryListOfGoodsBtn;
                    break;
                case n.aD.ORDER:
                    i = a.exportOrderTableBtn;
            }
            if (i) {
                this.$click({
                    page_el_sn: i
                });
            }
        },
        Xt(t) {
            var { type: e } = (0, s.g)(t);
            this.s({
                communityExportType: e
            });
        },
        Xu() {
            var { communityExportType: t } = this;
            var { collectionActivityNo: e, orderExportFilterCondition: a } = this;
            var i = this.jf({
                activityNo: e,
                orderExportFilterCondition: a
            });
            t === c.ONLINE
                ? this.W7(n.co.ONLINE, i)
                : t === c.DOWNLOAD
                ? this.W7(n.co.COPY, i)
                : this.t('openEmailDialog', {
                      postData: i,
                      type: n.aD.ORDER
                  });
        },
        W7: (0, s._)(function (t, e) {
            var that = this;
            return (0, s.f)(that.jd(t, e), function (e) {
                if (e) {
                    var { result: i, url: s } = e;
                    var n = i === r.E.SUCCESS ? r.E.NONE : i;
                    that.t('onSetExportOrderTableInfo', {
                        status: n,
                        url: s,
                        previewType: t
                    });
                    if (i === r.E.ONGOING) {
                        that.t('onExportOnGoing');
                    }
                }
            });
        })
    }
});
</script>
<style>
.hzb {
    background-color: #fff;
    overflow: hidden;
}
.hzb .h5j {
    max-height: 70vh;
    overflow-y: scroll;
}
.hzb .h5j .lj {
    color: #151516;
    font-size: 34rpx;
    line-height: 1;
}
.hzb .h5j .gr {
    align-items: center;
    background-color: #fff9e4;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    line-height: 34rpx;
    padding: 14rpx 24rpx;
}
.hzb .h5j .gr .bh3 {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    line-height: 1;
    padding: 8rpx 12rpx;
}
.hzb .h5j .fqf {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 32rpx 0;
}
.hzb .h5j .fqf .lj {
    margin-bottom: 24rpx;
}
.hzb .h5j .fqf .h5k {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
}
.hzb .h5j .fqf .h5k .dkj {
    background-color: rgba(7, 193, 96, 0.11);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: 26rpx;
    line-height: 26rpx;
    margin: 0 24rpx 24rpx 0;
    max-width: 100%;
    padding: 16rpx 24rpx;
    position: relative;
}
.hzb .h5j .fqf .h5k .dkj .d4 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hzb .h5j .fqf .h5k .dkj .h5l {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d14a.png.slim.png');
    background-size: 100% 100%;
    height: 32rpx;
    position: absolute;
    right: -16rpx;
    top: -16rpx;
    width: 32rpx;
}
.hzb .h5j .h5m {
    align-items: center;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    margin: 0 40rpx;
}
.hzb .h5j .h5m .ad3 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 28rpx;
    margin-right: 24rpx;
    position: relative;
}
.hzb .h5j .h5m .ad3::after {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/c33a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: block;
    height: 24rpx;
    position: absolute;
    right: -24rpx;
    top: 50%;
    transform: translate(0, -50%);
    width: 12rpx;
}
.hzb .h5j .h5m .ad3.h5n {
    color: #9c9c9c;
}
.hzb .h5j .bf4 {
    background-color: #f1f1f1;
    height: 16rpx;
}
.hzb .h5j .a6n .h5o {
    align-items: center;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    margin: 0 40rpx;
}
.hzb .h5j .a6n .h5o:not(:last-child) {
    border-bottom: 1rpx solid #ececec;
}
.hzb .h5j .a6n .h5o .left {
    align-items: center;
    display: flex;
    flex: 1;
}
.hzb .h5j .a6n .h5o .right {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-right: 8rpx;
}
.hzb .h5j .a6n .h5o .ev {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/c33a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    width: 12rpx;
}
.hzb .bs6 .wv {
    padding: 32rpx 32rpx 0;
}
.hzb .bs6 .wv .ww {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    margin-bottom: 32rpx;
}
.hzb .bs6 .wv .ww .wx {
    background: #f8f8f8;
    border-radius: 6px;
    color: #000;
    font-size: 28rpx;
    height: 64rpx;
    line-height: 64rpx;
    text-align: center;
    width: 152rpx;
}
.hzb .bs6 .wv .ww .wx.lz {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.hzb .bs6 .wv .wy {
    color: #9c9c9c;
    font-size: 28rpx;
}
.hzb .bs6 .wv .wy .t {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 30rpx;
    margin-bottom: 32rpx;
}
.hzb .bs6 .wv .wy .wz {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 32rpx;
}
.hzb .bs6 .wv .wy .wz .w0,
.hzb .bs6 .wv .wy .wz .w1 {
    background-color: #f8f8f8;
    border-radius: 8rpx;
    flex: none;
    height: 64rpx;
    line-height: 64rpx;
    text-align: center;
    width: 302rpx;
}
.hzb .bs6 .wv .wy .wz .w0.lz,
.hzb .bs6 .wv .wy .wz .w1.lz {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.hzb .bs6 .wv .wy .wz .w0.w2,
.hzb .bs6 .wv .wy .wz .w1.w2 {
    align-items: center;
    display: flex;
}
.hzb .bs6 .wv .wy .wz .w0 .w3,
.hzb .bs6 .wv .wy .wz .w1 .w3 {
    color: #9c9c9c;
}
.hzb .bs6 .wv .wy .wz .w0 .w4,
.hzb .bs6 .wv .wy .wz .w1 .w4 {
    font-size: 28rpx;
    line-height: 28rpx;
}
.hzb .bs6 .wv .wy .wz .w5 {
    background-color: #9c9c9c;
    height: 1px;
    width: 10px;
}
.hzb .bs6 .w6 {
    border-top: 1px solid #ededed;
    padding: 24rpx;
}
.hzb .bs6 .w6 .lf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    overflow: hidden;
}
.hzb button,
.hzb button::after {
    border: none;
    border-right: 0;
}
.h5p {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
    padding-top: 38rpx;
}
.h5p .h5q {
    margin-bottom: 24rpx;
    padding: 0 32rpx;
}
.h5p .h5r {
    justify-content: space-between;
    padding: 0 32rpx;
}
.h5p .h5r,
.h5p .h5r .fl1 {
    align-items: center;
    display: flex;
}
.h5p .h5r .fl1 .hoo {
    margin-left: 8rpx;
}
.h5p .fe {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 300rpx;
    padding: 24rpx;
}
.h5p .fe .h5s {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
</style>
