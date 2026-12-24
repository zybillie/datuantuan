<template>
    <view>
        <v class="a93" :style="'top: ' + kttHeader.navBarHeight + 'px'">
            <v class="gm">
                <v @tap.native="handleTapTab($event, { tab: item })" class="tab-item" :data-tab="item" v-for="(item, index) in orderTabList" :key="index">
                    <v :class="'bvn ' + (item.id === currentTab.id && 'lz')">
                        <b4 pureText :content="tabBadgeMap[item.id] || ''">{{ item.title }}</b4>
                    </v>
                </v>
            </v>
        </v>
        <scroll-view scrollX class="bvt" v-if="currentTab.hasSubTab">
            <v class="bvu">
                <v
                    @tap.native="handleTapSubTab($event, { tab: subTabItem })"
                    :class="'a9- ' + (currentTab.subId === subTabItem.subId ? 'lz' : '')"
                    :data-tab="subTabItem"
                    v-for="(subTabItem, index) in currentTab.subTabList"
                    :key="index"
                >
                    {{ subTabItem.title }}

                    <block v-if="toRefundCount > 0 && subTabItem.toRefund">({{ tabBadgeMap[C_ORDER_TAB_MAP.TO_REFUND] }})</block>

                    <block v-else-if="orderTabNumMap[subTabItem.subId]">{{ util.formatCount(orderTabNumMap[subTabItem.subId]) }}</block>
                </v>
            </v>
        </scroll-view>
        <swiper
            autoplay
            circular
            vertical
            class="bvq"
            :indicatorDots="false"
            :interval="3000"
            v-if="currentTab.id === C_ORDER_TAB_MAP.ALL && ((unPaidCount > 0 && !hideUnPaidTab) || pickUpNumber)"
        >
            <swiper-item class="bvq" v-if="unPaidCount > 0 && !hideUnPaidTab">
                <v @tap.native.stop.prevent="qY" class="bvr">
                    <v class="d4">您有{{ unPaidCount }}笔待支付订单，请尽快完成支付</v>
                    <v class="bvs">查看</v>
                </v>
            </swiper-item>
            <swiper-item class="bvq" v-if="pickUpNumber">
                <v @tap.native.stop.prevent="qZ" class="bvr">
                    <v class="d4">您有{{ pickUpNumber }}个订单待取件，请尽快取件</v>
                    <v class="bvs">查看</v>
                </v>
            </swiper-item>
        </swiper>
    </view>
</template>

<script>
import b4 from '../../p/a';
import __wtu_imp_a from '../../bv/e';
var e = require('../../../@babel/runtime/w');
var a = require('../../../@babel/runtime/a');
var t = require('../../../c');
var i = [
    {
        subId: t.e5.ACG_TO_SCHEDULING,
        id: t.e5.AFTER_SALES,
        title: '待撤排',
        fetchParams: {}
    },
    {
        subId: t.e5.ACG_CANCEL,
        id: t.e5.AFTER_SALES,
        title: '已取消',
        fetchParams: {}
    }
];
var s = a(
    a(
        a(
            a(
                a(a(a(a(a(a({}, t.e5.ALL, 5470374), t.e5.TO_PAY, 5476043), t.e5.LOGISTICS, 5476044), t.e5.TO_SHIP, 5476045), t.e5.PART_SHIP, 5476046), t.e5.SHIP, 5476044),
                t.e5.RECEIVED,
                5715260
            ),
            t.e5.AFTER_SALES,
            5476047
        ),
        t.e5.TO_REFUND,
        5476048
    ),
    t.e5.REFUND,
    5476049
);
var b = (e) => (e <= 0 ? '' : e <= 99 ? e + '' : '99+');
(0, t.p)({
    b: [t.Z],
    p: {
        currentTab: [3, t.e6],
        toRefundCount: [
            1,
            0,
            function (e) {
                if (e) {
                    this.qW();
                }
            }
        ],
        hideUnPaidTab: [
            2,
            false,
            function (e) {
                var a = e ? [...t.e7].filter((e) => e.id !== t.e5.TO_PAY) : [...t.e7];
                if (a.length !== this.orderTabList.length) {
                    this.s({
                        orderTabList: a
                    });
                }
            }
        ],
        unPaidCount: [
            1,
            0,
            function (e) {
                if (e) {
                    this.qW();
                }
            }
        ],
        pickUpNumber: [
            1,
            0,
            function (e) {
                if (e) {
                    this.qW();
                }
            }
        ],
        orderTabNumMap: [3, {}]
    },
    d: {
        orderTabList: [],
        C_ORDER_TAB_MAP: t.e5,
        tabBadgeMap: {}
    },
    lifetimes: {
        attached() {
            this.qX();
        }
    },
    m: {
        qW() {
            var { toRefundCount: e, pickUpNumber: i, unPaidCount: s } = this;
            var d = b(e);
            var r = b(s);
            this.s({
                tabBadgeMap: a(a(a(a({}, t.e5.AFTER_SALES, d), t.e5.TO_REFUND, d), t.e5.LOGISTICS, i > 0 ? '新待取' : ''), t.e5.TO_PAY, r)
            });
        },
        qX() {
            var a = [];
            t.e7.forEach((s) => {
                var b = e({}, s);
                if (s.id === t.e5.AFTER_SALES) {
                    var { subTabList: d = [] } = b;
                    var r = [...d];
                    b.subTabList = [...r, ...i];
                    a.push(b);
                } else {
                    a.push(b);
                }
            });
            this.s({
                orderTabList: a
            });
        },
        handleTapTab(i) {
            var b = {};
            var d = (0, t.g)(i, 'tab');
            Object.assign(b, d);
            if (d.hasSubTab && d.subTabList) {
                b.subId = d.subTabList[0].subId;
            }
            if (b.id === t.e5.LOGISTICS) {
                this.s(a({}, 'tabBadgeMap.' + t.e5.LOGISTICS, ''));
            }
            this.$click({
                page_el_sn: s[b.id]
            });
            var r = t.e8[b.subId || b.id];
            this.t(
                'onTabChange',
                e(
                    e({}, b),
                    {},
                    {
                        fetchParams: r
                    }
                )
            );
        },
        handleTapSubTab(a) {
            var i = (0, t.g)(a, 'tab');
            var { orderTabList: b } = this;
            var d = b.find((e) => e.id === i.id);
            d.subId = i.subId;
            this.$click({
                page_el_sn: s[d.subId]
            });
            var r = t.e8[d.subId];
            this.t(
                'onTabChange',
                e(
                    e({}, d),
                    {},
                    {
                        fetchParams: r
                    }
                )
            );
        },
        qY() {
            var a = t.e7.find((e) => e.id === t.e5.TO_PAY);
            if (a) {
                var i = t.e8[a.id];
                this.t(
                    'onTabChange',
                    e(
                        e({}, a),
                        {},
                        {
                            fetchParams: i
                        }
                    )
                );
            }
        },
        qZ() {
            var { orderTabList: a } = this;
            var i = a.find((e) => e.id === t.e5.LOGISTICS);
            if (i) {
                i.subId = t.e5.PICK_UP;
                var s = t.e8[t.e5.PICK_UP];
                this.t(
                    'onTabChange',
                    e(
                        e({}, i),
                        {},
                        {
                            fetchParams: s
                        }
                    )
                );
            }
        }
    }
});
</script>
<style></style>
