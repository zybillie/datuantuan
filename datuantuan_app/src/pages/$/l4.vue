<template>
    <view>
        <v class="bom">
            <v class="bon" v-if="expressList.length > 1">
                <v class="t">请选择合适的物流方式</v>
                <v class="boo" :style="'grid-template-columns:repeat(' + expressList.length + ', 1fr)'">
                    <v
                        @tap.native.stop.prevent="c4($event, { index, item })"
                        :class="'y_ ' + (expressType === item.expressType ? 'lz' : '')"
                        :data-index="index"
                        :data-item="item"
                        v-for="(item, index) in expressList"
                        :key="index"
                    >
                        {{ item.expressName }}
                    </v>
                </v>
            </v>
            <v class="bop" :style="'margin-bottom: ' + gapHeightRpx + 'rpx'" v-if="expressType === EXPRESS_TYPE.express && showAddressSelector">
                <e useNew @onImpr="handleAddressImpr">
                    <fk :addressInfo="selfAddressInfo" @chooseAddress="chooseAddress" :smallSize="smallSize"></fk>
                </e>
                <block v-if="supportBuyForRelatives && relativesAddressInfo">
                    <v class="h9"></v>
                    <e useNew @onImpr="l4">
                        <fk isRelativesAddr :addressInfo="relativesAddressInfo" @chooseAddress="l5" @removeAddress="removeRelativesAddress" :smallSize="smallSize"></fk>
                    </e>
                </block>
            </v>
            <v class="bou" :style="'margin-bottom: ' + gapHeightRpx + 'rpx'" v-else-if="expressType === EXPRESS_TYPE.mention">
                <f9 :addressInfoVo="addressInfoVo" @changeMentionAddress="changeMentionAddress" :smallSize="smallSize" :subActivityType="subActivityType"></f9>
            </v>
            <v class="boq" :style="'margin-bottom: ' + gapHeightRpx + 'rpx'" v-else-if="expressType === EXPRESS_TYPE.local && (cityDeliveryDesc || intraCityDeliveryCostDesc)">
                <v class="bor" v-if="smallSize">
                    配送说明：{{ cityDeliveryDesc }}
                    <text v-if="intraCityDeliveryCostDesc">
                        <block v-if="cityDeliveryDesc">（{{ intraCityDeliveryCostDesc }}）</block>
                        <block v-else>{{ intraCityDeliveryCostDesc }}</block>
                    </text>
                </v>
                <block v-else>
                    <v class="t">配送说明</v>
                    <v class="bos" v-if="cityDeliveryDesc">{{ cityDeliveryDesc }}</v>
                    <v class="bot" v-if="intraCityDeliveryCostDesc">{{ intraCityDeliveryCostDesc }}</v>
                </block>
            </v>
            <v class="bov" v-else-if="expressList.length > 1"></v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_e from '../../e/b1/b';
import fk from './lx';
import f9 from './l5';
import a from '../../e/bv/e';
var e = require('../../c');
var s = require('./k0.js');
var i = require('./f4.js');
(0, e.p)({
    p: {
        expressList: [4, []],
        expressType: [1, 0],
        showAddressSelector: [2, false],
        addressInfoVo: [3, {}],
        cityDeliveryDesc: [0, ''],
        intraCityDeliveryCostDesc: [0, ''],
        supportBuyForRelatives: [2, false],
        relativesAddressInfo: [3, {}],
        selfAddressInfo: [3, {}],
        subActivityType: [1, e.S.NORMAL],
        trackingInfo: [3, {}],
        smallSize: [2, false],
        gapHeightRpx: [1, 16]
    },
    d: {
        EXPRESS_TYPE: e.bE,
        ADDRESS_INVALID_TYPE: i.A,
        SUB_ACTIVITY_TYPE: e.S
    },
    m: {
        c4(s) {
            var { item: i, index: t } = (0, e.g)(s);
            this.t('change', {
                item: i,
                index: t
            });
        },
        handleAddressImpr() {
            var e = s.g.call(this, 'ADDRESS_SELECTOR');
            if (e) {
                this.$impr({
                    page_el_sn: e
                });
            }
        },
        chooseAddress() {
            var e = s.g.call(this, 'ADDRESS_SELECTOR');
            if (e) {
                this.$click({
                    page_el_sn: e
                });
            }
            this.t('chooseAddress');
        },
        changeMentionAddress() {
            this.t('changeMentionAddress');
        },
        l4() {
            var e = s.g.call(this, 'BUY_FOR_RELATIVE_ADDRESS');
            if (e) {
                this.$impr({
                    page_el_sn: e
                });
            }
        },
        l5() {
            var e = s.g.call(this, 'BUY_FOR_RELATIVE_ADDRESS');
            if (e) {
                this.$click({
                    page_el_sn: e
                });
            }
            this.t('changeRelativesAddress');
        },
        removeRelativesAddress() {
            var e = s.g.call(this, 'BUY_FOR_RELATIVE_ADDRESS');
            if (e) {
                this.$click({
                    page_el_sn: e
                });
            }
            this.t('removeRelativesAddress');
        }
    }
});
</script>
<style>
.bom,
.bom .bon {
    background: #fff;
}
.bom .bon {
    padding: 32rpx 32rpx 0;
    width: 100%;
}
.bom .bon .t {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    margin-bottom: 24rpx;
}
.bom .bon .boo {
    column-gap: 16rpx;
    display: grid;
}
.bom .bon .boo .y_ {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
}
.bom .bon .boo .y_.lz {
    background-color: rgba(7, 193, 96, 0.08);
    border: 1px solid #07c160;
    color: #07c160;
    font-weight: 700;
    position: relative;
}
.bom .bon .boo .y_.lz:after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1984.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    content: '';
    height: 16px;
    position: absolute;
    right: -1px;
    top: -1px;
    width: 16px;
}
.bom .bop {
    background-color: #fff;
    width: 100%;
}
.bom .bop .h9 {
    background-color: rgba(0, 0, 0, 0.03);
    height: 2rpx;
    margin: 0 32rpx;
}
.bom .boq {
    background-color: #fff;
    padding: 24rpx 32rpx;
}
.bom .boq .bor {
    color: #151516;
    font-size: 28rpx;
    line-height: 40rpx;
}
.bom .boq .bor text {
    color: #ff6722;
}
.bom .boq .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 44rpx;
}
.bom .boq .bos {
    color: #151516;
    margin-top: 12rpx;
}
.bom .boq .bos,
.bom .boq .bot {
    font-size: 28rpx;
    line-height: 40rpx;
}
.bom .boq .bot {
    color: #ff6722;
    margin-top: 16rpx;
    padding-top: 24rpx;
    position: relative;
}
.bom .boq .bot::before {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 2rpx;
    left: 0;
    position: absolute;
    top: -2rpx;
    width: 718rpx;
}
.bom .bou {
    background: #fff;
    width: 100%;
}
.bom .bov {
    height: 24rpx;
    width: 100%;
}
</style>
