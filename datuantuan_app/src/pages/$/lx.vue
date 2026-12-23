<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="small-address-info" v-if="false">
            <v class="bml">
                <v class="bmn">
                    <v class="bmo">{{ addressInfo.name }}</v>
                    ，
                    <v class="bmp">{{ addressInfo.mobile }}，{{ addressInfo.address }}</v>
                </v>
                <block v-if="!isCustomAddress">
                    <v class="bms" v-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.NO_SHIPPING">{{ addressInfo.invalidTip || '超出配送范围' }}</v>
                    <v class="bmt" v-else-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.INVALID_VAL">{{ addressInfo.invalidTip || '行政区划有变动，需更新地址信息' }}</v>
                </block>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="address-info" v-if="false">
            <v class="bml">
                <v class="bmm">{{ addressInfo.province }} {{ addressInfo.city }} {{ addressInfo.district }}</v>
                <v class="bmq">{{ addressInfo.address }}</v>
                <v class="bmr">{{ addressInfo.name }} {{ addressInfo.mobile }}</v>
                <block v-if="!isCustomAddress">
                    <v class="bms" v-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.NO_SHIPPING">{{ addressInfo.invalidTip || '超出配送范围' }}</v>
                    <v class="bmt" v-else-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.INVALID_VAL">{{ addressInfo.invalidTip || '行政区划有变动，需更新地址信息' }}</v>
                </block>
            </v>
        </block>
        <block v-if="isRelativesAddr">
            <v class="bmx external-class" v-if="addressInfo.addressId">
                <v :class="'bmy ' + (smallSize ? 'bmz' : '')"></v>
                <v class="bm0">
                    <!-- parse <template is="small-address-info" :data="{addressInfo:addressInfo,ADDRESS_INVALID_TYPE:ADDRESS_INVALID_TYPE}" v-if="smallSize"></template> -->
                    <block name="small-address-info" v-if="smallSize">
                        <v class="bml">
                            <v class="bmn">
                                <v class="bmo">{{ addressInfo.name }}</v>
                                ，
                                <v class="bmp">{{ addressInfo.mobile }}，{{ addressInfo.address }}</v>
                            </v>
                            <block v-if="!isCustomAddress">
                                <v class="bms" v-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.NO_SHIPPING">{{ addressInfo.invalidTip || '超出配送范围' }}</v>
                                <v class="bmt" v-else-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.INVALID_VAL">
                                    {{ addressInfo.invalidTip || '行政区划有变动，需更新地址信息' }}
                                </v>
                            </block>
                        </v>
                    </block>
                    <!-- parse <template is="address-info" :data="{addressInfo:addressInfo,ADDRESS_INVALID_TYPE:ADDRESS_INVALID_TYPE}" v-else></template> -->
                    <block name="address-info" v-else>
                        <v class="bml">
                            <v class="bmm">{{ addressInfo.province }} {{ addressInfo.city }} {{ addressInfo.district }}</v>
                            <v class="bmq">{{ addressInfo.address }}</v>
                            <v class="bmr">{{ addressInfo.name }} {{ addressInfo.mobile }}</v>
                            <block v-if="!isCustomAddress">
                                <v class="bms" v-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.NO_SHIPPING">{{ addressInfo.invalidTip || '超出配送范围' }}</v>
                                <v class="bmt" v-else-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.INVALID_VAL">
                                    {{ addressInfo.invalidTip || '行政区划有变动，需更新地址信息' }}
                                </v>
                            </block>
                        </v>
                    </block>
                </v>
                <v class="z">
                    <v @tap.native="chooseAddress" class="bm1">修改</v>
                    <v @tap.native="removeAddress" class="bm1">移除</v>
                </v>
            </v>
            <v @tap.native="chooseAddress" class="bmx external-class" v-else>
                <v :class="'bmy ' + (smallSize ? 'bmz' : '')"></v>
                <v class="bm2">多买一份送给你爱的人</v>
                <v class="bm3">选择地址</v>
                <v class="ev"></v>
            </v>
        </block>
        <v @tap.native="chooseAddress" class="bm4 external-class" v-else-if="isCustomAddress">
            <v class="ah-" v-if="addressInfo.addressId">
                <!-- parse <template is="small-address-info" :data="{addressInfo:addressInfo,isCustomAddress:isCustomAddress,ADDRESS_INVALID_TYPE:ADDRESS_INVALID_TYPE}" v-if="smallSize"></template> -->
                <block name="small-address-info" v-if="false" v-if="smallSize">
                    <v class="bml">
                        <v class="bmn">
                            <v class="bmo">{{ addressInfo.name }}</v>
                            ，
                            <v class="bmp">{{ addressInfo.mobile }}，{{ addressInfo.address }}</v>
                        </v>
                        <block v-if="!isCustomAddress">
                            <v class="bms" v-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.NO_SHIPPING">{{ addressInfo.invalidTip || '超出配送范围' }}</v>
                            <v class="bmt" v-else-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.INVALID_VAL">
                                {{ addressInfo.invalidTip || '行政区划有变动，需更新地址信息' }}
                            </v>
                        </block>
                    </v>
                </block>
                <!-- parse <template is="address-info" :data="{addressInfo:addressInfo,isCustomAddress:isCustomAddress,ADDRESS_INVALID_TYPE:ADDRESS_INVALID_TYPE}" v-else></template> -->
                <block name="address-info" v-if="false" v-else>
                    <v class="bml">
                        <v class="bmm">{{ addressInfo.province }} {{ addressInfo.city }} {{ addressInfo.district }}</v>
                        <v class="bmq">{{ addressInfo.address }}</v>
                        <v class="bmr">{{ addressInfo.name }} {{ addressInfo.mobile }}</v>
                        <block v-if="!isCustomAddress">
                            <v class="bms" v-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.NO_SHIPPING">{{ addressInfo.invalidTip || '超出配送范围' }}</v>
                            <v class="bmt" v-else-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.INVALID_VAL">
                                {{ addressInfo.invalidTip || '行政区划有变动，需更新地址信息' }}
                            </v>
                        </block>
                    </v>
                </block>
            </v>
            <v class="a9p" v-else>请填写收货地址</v>
            <v class="ev"></v>
        </v>
        <v @tap.native="chooseAddress" :class="'bmu external-class ' + ($isAcgTheme ? 'gc' : '')" v-else>
            <v :class="'bmv ' + (smallSize ? 'bmw' : '')"></v>
            <v class="ah-" v-if="addressInfo.addressId">
                <!-- parse <template is="small-address-info" :data="{addressInfo:addressInfo,ADDRESS_INVALID_TYPE:ADDRESS_INVALID_TYPE}" v-if="smallSize"></template> -->
                <block name="small-address-info" v-if="false" v-if="smallSize">
                    <v class="bml">
                        <v class="bmn">
                            <v class="bmo">{{ addressInfo.name }}</v>
                            ，
                            <v class="bmp">{{ addressInfo.mobile }}，{{ addressInfo.address }}</v>
                        </v>
                        <block v-if="!isCustomAddress">
                            <v class="bms" v-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.NO_SHIPPING">{{ addressInfo.invalidTip || '超出配送范围' }}</v>
                            <v class="bmt" v-else-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.INVALID_VAL">
                                {{ addressInfo.invalidTip || '行政区划有变动，需更新地址信息' }}
                            </v>
                        </block>
                    </v>
                </block>
                <!-- parse <template is="address-info" :data="{addressInfo:addressInfo,ADDRESS_INVALID_TYPE:ADDRESS_INVALID_TYPE}" v-else></template> -->
                <block name="address-info" v-if="false" v-else>
                    <v class="bml">
                        <v class="bmm">{{ addressInfo.province }} {{ addressInfo.city }} {{ addressInfo.district }}</v>
                        <v class="bmq">{{ addressInfo.address }}</v>
                        <v class="bmr">{{ addressInfo.name }} {{ addressInfo.mobile }}</v>
                        <block v-if="!isCustomAddress">
                            <v class="bms" v-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.NO_SHIPPING">{{ addressInfo.invalidTip || '超出配送范围' }}</v>
                            <v class="bmt" v-else-if="addressInfo.invalidType === ADDRESS_INVALID_TYPE.INVALID_VAL">
                                {{ addressInfo.invalidTip || '行政区划有变动，需更新地址信息' }}
                            </v>
                        </block>
                    </v>
                </block>
            </v>
            <v class="a9p" v-else>请填写收货地址</v>
            <v class="ev"></v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var s = require('../../c');
var e = require('./f4.js');
(0, s.p)({
    externalClasses: ['external-class'],
    p: {
        addressInfo: [3, {}],
        isRelativesAddr: [2, false],
        isCustomAddress: [2, false],
        smallSize: [2, false]
    },
    d: {
        ADDRESS_INVALID_TYPE: e.A
    },
    m: {
        chooseAddress() {
            this.t('chooseAddress');
        },
        removeAddress() {
            this.t('removeAddress');
        }
    }
});
</script>
<style>
.bml .bmm {
    color: #9c9c9c;
}
.bml .bmm,
.bml .bmn {
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    line-height: calc(40rpx * var(--ktt-font-scale, 1));
}
.bml .bmn {
    color: #151516;
    display: flex;
}
.bml .bmn .bmo {
    flex-shrink: 0;
    max-width: 5em;
}
.bml .bmn .bmo,
.bml .bmn .bmp {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bml .bmn .bmp {
    flex-shrink: 1;
}
.bml .bmq {
    font-size: calc(32rpx * var(--ktt-font-scale, 1));
    font-weight: 700;
    line-height: calc(44rpx * var(--ktt-font-scale, 1));
    word-break: break-all;
}
.bml .bmq,
.bml .bmr {
    color: #151516;
    margin-top: 8rpx;
}
.bml .bmr {
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    line-height: calc(40rpx * var(--ktt-font-scale, 1));
}
.bml .bms {
    color: #e02e24;
    font-size: 24rpx;
    line-height: 36rpx;
    margin-top: 8rpx;
}
.bml .bmt {
    color: #ff6722;
    font-size: 8rpx;
    font-size: 24rpx;
    line-height: 36rpx;
}
.bmu {
    align-items: center;
    background-color: #fff;
    display: flex;
    min-height: 92rpx;
    overflow: hidden;
    padding: 24rpx 32rpx;
}
.bmu.gc .bmv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/97c4.png.slim.png') !important;
}
.bmu .bmv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1e43.png.slim.png');
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.bmu .bmv,
.bmu .bmv.bmw {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.bmu .bmv.bmw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6329.png.slim.png');
    height: 36rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
.bmu .ah- {
    flex-grow: 1;
    margin-right: 16rpx;
    overflow: hidden;
}
.bmu .a9p {
    color: #151516;
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 1;
}
.bmu .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5941.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 32rpx;
    width: 32rpx;
}
.bmx {
    align-items: center;
    background-color: #fff;
    display: flex;
    min-height: 92rpx;
    overflow: hidden;
    padding: 24rpx 32rpx;
    width: 100%;
}
.bmx .bmy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/174d.png.slim.png');
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.bmx .bmy,
.bmx .bmy.bmz {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.bmx .bmy.bmz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c4bb.png.slim.png');
    height: 36rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
.bmx .bm0 {
    flex-grow: 1;
    margin-right: 16rpx;
    overflow: hidden;
}
.bmx .z {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    position: relative;
}
.bmx .z:after {
    background-color: rgba(0, 0, 0, 0.08);
    content: '';
    height: 20rpx;
    left: 50%;
    pointer-events: none;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 1px;
}
.bmx .z .bm1 {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 2;
}
.bmx .z .bm1:first-child {
    margin-right: 32rpx;
}
.bmx .bm2 {
    color: #151516;
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 1;
}
.bmx .bm3 {
    color: #9c9c9c;
    font-size: 28rpx;
    margin-right: 8rpx;
}
.bmx .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5941.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 32rpx;
    width: 32rpx;
}
.bm4 {
    align-items: center;
    background-color: #f8f8f8;
    border-radius: 8rpx;
    display: flex;
    min-height: 72rpx;
    padding: 18rpx 24rpx;
}
.bm4,
.bm4 .ah- {
    overflow: hidden;
}
.bm4 .ah- {
    flex-grow: 1;
    margin-right: 16rpx;
}
.bm4 .ah- .bml .bmq {
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    line-height: calc(40rpx * var(--ktt-font-scale, 1));
    margin-top: 4rpx;
}
.bm4 .ah- .bml .bmr {
    margin-top: 4rpx;
}
.bm4 .a9p {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 1;
}
.bm4 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5941.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 32rpx;
    width: 32rpx;
}
@import '@/pages/$/lx.css';
</style>
