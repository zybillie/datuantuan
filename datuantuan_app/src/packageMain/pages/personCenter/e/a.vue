<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="menuItem" v-if="false">
            <v @tap.native="Nr($event, { menuId: item.menuId })" class="b4v" :data-menu-id="item.menuId">
                <e useNew :log="ENTRANCE_MAP[item.menuId].elsn" :needObserve="!!ENTRANCE_MAP[item.menuId].elsn" observerClass="ht3">
                    <b4
                        :content="
                            redPointMap[item.menuId] &&
                            (redPointMap[item.menuId].type === BADGE_TYPE.RED_TOAST || redPointMap[item.menuId].type === BADGE_TYPE.NUM) &&
                            (redPointMap[item.menuId].value > 99 ? '99+' : redPointMap[item.menuId].value)
                        "
                        :dot="redPointMap[item.menuId] && redPointMap[item.menuId].type === BADGE_TYPE.DOT"
                    >
                        <g :src="ENTRANCE_MAP[item.menuId].icon" v-if="item.menuId === GOODS_SQUARE_ID || item.menuId === GOODS_SQUARE_SIMPLE_ID"></g>
                        <g :src="item.icon || ENTRANCE_MAP[item.menuId].icon" v-else></g>
                    </b4>
                    <v class="dop">{{ item.title || ENTRANCE_MAP[item.menuId].title }}</v>
                </e>
            </v>
        </block>
        <v class="ck-">
            <v class="dd-">
                <v class="awl">{{ userStatisticData.centerMenuMod === CENTER_MENU_MOD_TYPE.CUSTOMER ? '团员' : '团长' }}功能</v>
                <v class="awm" v-if="!isProxy">
                    <v @tap.native="switchMenuMode" class="ht6">
                        <v class="ht7"></v>
                        切换{{ userStatisticData.centerMenuMod === CENTER_MENU_MOD_TYPE.CUSTOMER ? '团长' : '团员' }}功能
                    </v>
                </v>
            </v>
            <v class="hub" v-if="menuList && menuList.length">
                <!-- parse <template is="menuItem" :data="item:item,redPointInfo:redPointMap[item.menuId],ENTRANCE_MAP_ITEM:ENTRANCE_MAP[item.menuId],BADGE_TYPE:BADGE_TYPE,showGoodsSquareTag:showGoodsSquareTag,GOODS_SQUARE_ID:GOODS_SQUARE_ID,GOODS_SQUARE_SIMPLE_ID:GOODS_SQUARE_SIMPLE_ID" v-for="(item,index) in (menuList)" :key="index"></template> -->
                <block name="menuItem" v-for="(item, index) in menuList" :key="index">
                    <v @tap.native="Nr($event, { menuId: item.menuId })" class="b4v" :data-menu-id="item.menuId">
                        <e useNew :log="ENTRANCE_MAP[item.menuId].elsn" :needObserve="!!ENTRANCE_MAP[item.menuId].elsn" observerClass="ht3">
                            <b4
                                :content="
                                    redPointMap[item.menuId] &&
                                    (redPointMap[item.menuId].type === BADGE_TYPE.RED_TOAST || redPointMap[item.menuId].type === BADGE_TYPE.NUM) &&
                                    (redPointMap[item.menuId].value > 99 ? '99+' : redPointMap[item.menuId].value)
                                "
                                :dot="redPointMap[item.menuId] && redPointMap[item.menuId].type === BADGE_TYPE.DOT"
                            >
                                <g :src="ENTRANCE_MAP[item.menuId].icon" v-if="item.menuId === GOODS_SQUARE_ID || item.menuId === GOODS_SQUARE_SIMPLE_ID"></g>
                                <g :src="item.icon || ENTRANCE_MAP[item.menuId].icon" v-else></g>
                            </b4>
                            <v class="dop">{{ item.title || ENTRANCE_MAP[item.menuId].title }}</v>
                        </e>
                    </v>
                </block>
            </v>
            <e useNew log="10324303" observerClass="ht8" v-if="pickUpNumber && userStatisticData.centerMenuMod === CENTER_MENU_MOD_TYPE.CUSTOMER">
                <v @tap.native="Nw" class="ht9">
                    <g externalClass="ht_" src="https://promotion.pddpic.com/promo/ktt/wx/87d41e.png.slim.png"></g>
                    <v class="ht-">
                        您有
                        <text>{{ pickUpNumber }}个</text>
                        订单待取件，请尽快取件
                    </v>
                    <v class="hua">查看</v>
                </v>
            </e>
        </v>
        <v class="huc" v-if="welfareMenuList.length > 0">
            <v class="t">
                <v class="xz">福利中心</v>
            </v>
            <v class="hud">
                <scroll-view enableFlex scrollX @scroll="Nt" @scrolltolower="Nv" @scrolltoupper="Nu" class="scroll-container" :showScrollbar="false">
                    <!-- parse <template is="menuItem" :data="item:item,redPointInfo:redPointMap[item.menuId],ENTRANCE_MAP_ITEM:ENTRANCE_MAP[item.menuId],BADGE_TYPE:BADGE_TYPE" v-for="(item,index) in (welfareMenuList)" :key="index"></template> -->
                    <block name="menuItem" v-if="false" v-for="(item, index) in welfareMenuList" :key="index">
                        <v @tap.native="Nr($event, { menuId: item.menuId })" class="b4v" :data-menu-id="item.menuId">
                            <e useNew :log="ENTRANCE_MAP[item.menuId].elsn" :needObserve="!!ENTRANCE_MAP[item.menuId].elsn" observerClass="ht3">
                                <b4
                                    :content="
                                        redPointMap[item.menuId] &&
                                        (redPointMap[item.menuId].type === BADGE_TYPE.RED_TOAST || redPointMap[item.menuId].type === BADGE_TYPE.NUM) &&
                                        (redPointMap[item.menuId].value > 99 ? '99+' : redPointMap[item.menuId].value)
                                    "
                                    :dot="redPointMap[item.menuId] && redPointMap[item.menuId].type === BADGE_TYPE.DOT"
                                >
                                    <g :src="ENTRANCE_MAP[item.menuId].icon" v-if="item.menuId === GOODS_SQUARE_ID || item.menuId === GOODS_SQUARE_SIMPLE_ID"></g>
                                    <g :src="item.icon || ENTRANCE_MAP[item.menuId].icon" v-else></g>
                                </b4>
                                <v class="dop">{{ item.title || ENTRANCE_MAP[item.menuId].title }}</v>
                            </e>
                        </v>
                    </block>
                </scroll-view>
            </v>
            <v class="zu">
                <v class="hue" v-if="welfareMenuList.length > 5">
                    <v class="huf" :style="'transform: translateX(' + welfareScrollProgress + '%)'"></v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import b4 from '../../../../e/p/a';
import __wtu_imp_e from '../../../../e/b1/b';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        menuList: [4, []],
        welfareMenuList: [
            4,
            [],
            function (e, t) {
                if (e.length > 0 && e.length !== t.length) {
                    this.Ns();
                }
            }
        ],
        redPointMap: [3, {}],
        userStatisticData: [3, {}],
        isProxy: [2, false]
    },
    d: {
        CENTER_MENU_MOD_TYPE: e.iQ,
        ENTRANCE_MAP: e.iR,
        BADGE_TYPE: e.iS,
        welfareScrollProgress: 0,
        welfareScrollViewWidth: 0,
        GOODS_SQUARE_ID: 55,
        GOODS_SQUARE_SIMPLE_ID: 56,
        pickUpNumber: 0
    },
    observers: {
        'userStatisticData.centerMenuMod': function (t) {
            if (t === e.iQ.CUSTOMER) {
                this.qL();
            }
        }
    },
    attached() {
        this.Nt = (0, e.t)(this.Nt, 200);
    },
    m: {
        qL: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_order/customer/query/order_number',
                        $c: true,
                        data: {
                            page_size: 1,
                            page_number: 1,
                            logistics_status: 1
                        }
                    })
                    .catch(e.e),
                function (e) {
                    if (null == e ? void 0 : e.result) {
                        var { orderNumber: r } = e.result;
                        that.s({
                            pickUpNumber: r
                        });
                    }
                }
            );
        }),
        switchMenuMode() {
            this.t('switchMenuMode');
        },
        Nr(t) {
            var { menuId: r } = (0, e.g)(t);
            this.t('itemClick', {
                menuId: r,
                userNo: this.userStatisticData.userNo
            });
        },
        Ns: (0, e._)(function () {
            var that = this;
            if (!(that.welfareScrollViewWidth > 0)) {
                return (0, e.f)(
                    (0, e.eW)({
                        $this: that,
                        selector: '.scroll-container',
                        field: 'width'
                    }),
                    function (e) {
                        if (e) {
                            that.s({
                                welfareScrollViewWidth: e
                            });
                        }
                    }
                );
            }
        }),
        Nt(t) {
            var { scrollLeft: r, scrollWidth: i } = (0, e.g)(t);
            var { welfareScrollViewWidth: s } = this;
            this.s({
                welfareScrollProgress: Math.max(Math.min((100 * r) / (i - s), 100), 0)
            });
        },
        Nu() {
            this.s({
                welfareScrollProgress: 0
            });
        },
        Nv() {
            this.s({
                welfareScrollProgress: 100
            });
        },
        Nw() {
            this.$click({
                page_el_sn: 10324303
            });
            e.J.trigger(144, {
                pageType: 'c',
                pageTab: e.e5.PICK_UP
            });
            (0, e.dz)({
                url: e.L.complexOrderList
            });
        }
    }
});
</script>
<style>
@import '@/packageMain/pages/personCenter/e/a.css';
</style>
