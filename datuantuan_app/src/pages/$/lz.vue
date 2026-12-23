<template>
    <view>
        <v class="bm7 external-class" v-if="(showAddressSelector && expressType !== EXPRESS_TYPE.express) || displayCustomList.length > 0">
            <v class="bm8 head-title-class">
                团长还希望你完成以下信息
                <text>（必填）</text>
            </v>
            <e useNew @onImpr="handleAddressImpr" observerClass="bm4" v-if="showAddressSelector && expressType !== EXPRESS_TYPE.express">
                <fk isCustomAddress :addressInfo="addressInfo" @chooseAddress="chooseAddress" :smallSize="smallAddress"></fk>
            </e>
            <block v-for="(item, index) in displayCustomList" :key="index">
                <v @tap.native="openCustomSelectPanel($event, { index })" class="bm9" :data-index="index" v-if="item.type === CUSTOM_TYPE.OPTION">
                    <v :class="'bm_ ' + (item.value ? '' : 'bm-')">{{ item.value ? item.value : item.name }}</v>
                    <v class="d"></v>
                </v>

                <v class="bna" :data-index="index" v-else-if="item.type === CUSTOM_TYPE.PICTURE">
                    <v class="bnb">{{ item.name }}{{ item.isHidden ? '（图片非公开）' : '' }}</v>
                    <v class="bnc">
                        <f8
                            @change="handleCustomImgChange($event, { customItemIndex: index })"
                            :data-custom-item-index="index"
                            :grap="16"
                            :imgList="item.imageList || []"
                            :isRect="false"
                            :length="3"
                        ></f8>
                    </v>
                </v>

                <v class="custom-info-item" v-else>
                    <input
                        @blur="handleInput"
                        @input="handleInput"
                        class="mz"
                        :data-index="index"
                        maxlength="99"
                        :placeholder="item.name"
                        placeholderClass="c"
                        :type="item.type === CUSTOM_TYPE.PHONE || item.type === CUSTOM_TYPE.NUMBER_FILL_IN ? 'number' : 'text'"
                        :value="item.value"
                    />
                </v>
            </block>
        </v>
    </view>
</template>

<script>
import __wtu_imp_e from '../../e/b1/b';
import f8 from './l3';
import fk from './lx';
import a from '../../e/bv/e';
var e = require('../../c');
var t = require('./k0.js');
(0, e.p)({
    externalClasses: ['external-class', 'head-title-class'],
    properties: {
        showAddressSelector: {
            value: false,
            type: Boolean
        },
        expressType: {
            type: Number
        },
        displayCustomList: {
            type: Array,
            value: []
        },
        addressInfo: {
            type: Object,
            value: {}
        },
        addressId: {
            type: Number
        },
        name: {
            type: String,
            value: ''
        },
        mobile: {
            type: String,
            value: ''
        },
        addressStr: {
            type: String,
            value: ''
        },
        trackingInfo: {
            type: Object,
            value: {}
        },
        smallAddress: {
            type: Boolean,
            value: false
        }
    },
    data: {
        EXPRESS_TYPE: e.bE,
        CUSTOM_TYPE: e.bF
    },
    methods: {
        handleAddressImpr() {
            var e = t.g.call(this, 'ADDRESS_SELECTOR');
            if (e) {
                this.$impr({
                    page_el_sn: e
                });
            }
        },
        chooseAddress() {
            var e = t.g.call(this, 'ADDRESS_SELECTOR');
            if (e) {
                this.$click({
                    page_el_sn: e
                });
            }
            this.$emit('chooseAddress');
        },
        openCustomSelectPanel(t) {
            var { index: s } = (0, e.g)(t);
            this.$emit('openCustomSelectPanel', {
                detail: {
                    index: s
                }
            });
        },
        handleCustomImgChange(t) {
            var { customItemIndex: s, imgList: a } = (0, e.g)(t);
            this.$emit('customImgChange', {
                detail: {
                    customItemIndex: s,
                    imgList: a
                }
            });
        },
        handleInput(e) {
            [...this.displayCustomList][e.currentTarget.dataset.index].value = e.detail.value;
            this.$emit('inputChange', {
                detail: {
                    key: 'displayCustomList[' + e.currentTarget.dataset.index + '].value',
                    value: e.detail.value,
                    customIdx: e.currentTarget.dataset.index
                }
            });
        }
    }
});
</script>
<style>
.bm7 {
    background-color: #fff;
    margin-bottom: 16rpx;
    overflow: hidden;
    padding: 32rpx;
    width: 100%;
}
.bm7 .bm8 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
}
.bm7 .bm8 text {
    color: #ff6722;
    font-weight: 400;
}
.bm7 .bm4 {
    margin-top: 24rpx;
}
.bm7 .custom-info-item {
    align-items: center;
    background-color: #f8f8f8;
    border-radius: 8rpx;
    display: flex;
    height: 72rpx;
    justify-content: flex-start;
    margin-top: 24rpx;
    padding: 0 24rpx;
}
.bm7 .custom-info-item .mz {
    color: #151516;
    font-size: 28rpx;
    width: 100%;
}
.bm7 .custom-info-item .c {
    color: #9c9c9c;
    font-size: 28rpx;
}
.bm7 .bm9 {
    align-items: center;
    background-color: #f8f8f8;
    border-radius: 4rpx;
    display: flex;
    height: 72rpx;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 0 24rpx;
}
.bm7 .bm9 .bm_ {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
}
.bm7 .bm9 .bm_.bm- {
    color: #9c9c9c;
}
.bm7 .bm9 .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 18rpx;
    width: 26rpx;
}
.bm7 .bna .bnb {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
}
.bm7 .bna .bnb,
.bm7 .bna .bnc {
    margin-top: 24rpx;
}
</style>
