<template>
    <view>
        <p show slow @close="close" title="起购规则设置">
            <v class="guc" slot="body">
                <v class="h6">
                    <v @tap.native="handleChangeTab($event, { tab: 'price' })" :class="'a1f ' + (tab === 'price' ? 'lz' : '')" data-tab="price">起购金额</v>
                    <v @tap.native="handleChangeTab($event, { tab: 'piece' })" :class="'a1f ' + (tab === 'piece' ? 'lz' : '')" data-tab="piece">起购数量</v>
                </v>
                <v class="h9" v-if="tab === 'piece'">
                    <v>起购数量 (件)</v>
                    <input
                        @blur="handleStandardBlur"
                        @input="L"
                        class="y4"
                        cursorSpacing="50"
                        data-max="99"
                        data-path="minPiece"
                        data-type="number"
                        placeholder="请输入数量"
                        placeholderStyle="color: #9c9c9c; font-weight: normal"
                        type="number"
                        :value="minPiece || ''"
                    />
                </v>
                <v class="h9" v-if="tab === 'price'">
                    <v>起购金额 (元)</v>
                    <input
                        @blur="agZ"
                        @input="agY"
                        class="y4"
                        cursorSpacing="50"
                        placeholder="请输入金额"
                        placeholderStyle="color: #9c9c9c; font-weight: normal"
                        type="digit"
                        :value="minPriceYuan || ''"
                    />
                </v>
                <v @tap.native="agX($event, { index })" class="h9" :data-index="index" v-for="(item, index) in minPriceData" :key="index">
                    <v>
                        <v class="hoo">{{ item.minPriceType }}</v>
                        <v class="hop" v-if="item.minPriceHint">{{ item.minPriceHint }}</v>
                    </v>

                    <m class="bvs" :select="minPriceTypeIndex === index"></m>
                </v>
                <v class="btn">
                    <v @tap.native="confirm" class="aa">保存</v>
                    <v class="doa" :style="'height: ' + ($appData.areaBottom || 0) + 'rpx'"></v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import m from '../../../../e/b4/c/a';
import p from '../../../../e/b7/c';
import __wtu_imp_a from '../../../../e/bv/e';
var i = require('../../../c');
var e = require('../../../../c');
require('../../../../n/bh/a');
(0, e.p)({
    b: [e.s],
    p: {
        minPriceYuan: [0, ''],
        minPriceType: [1, 2],
        minPiece: [1, 0]
    },
    d: {
        minPriceData: i.c3,
        minPriceTypeIndex: 0,
        tab: 'price'
    },
    attached() {
        var { minPriceType: i, minPriceYuan: e, minPiece: a } = this;
        var c = a || 2 === parseInt(i, 10) ? 0 : 1;
        this.localInfo = {
            piece: 0,
            price: 0
        };
        this.s({
            minPriceTypeIndex: c,
            _minPrice: e
        });
        this.minPiece ? ((this.localInfo.piece = c), this._agW('piece')) : (this.localInfo.price = c);
    },
    m: {
        move() {},
        close() {
            this.t('close');
        },
        _agW(e) {
            this.s({
                tab: e,
                minPriceData: 'piece' === e ? i.c4 : i.c3,
                minPriceTypeIndex: this.localInfo[e]
            });
        },
        handleChangeTab(i) {
            var { tab: a } = (0, e.g)(i);
            this._agW(a);
        },
        agX(i) {
            var { index: a } = (0, e.g)(i);
            this.s({
                minPriceTypeIndex: a
            });
            this.localInfo[this.tab] = a;
        },
        agY(i) {
            var { value: a } = (0, e.g)(i);
            this.s({
                _minPrice: a
            });
        },
        agZ(i) {
            var { value: a } = (0, e.g)(i);
            var c = a.trim() ? e.N.price(100 * a, 100) : '';
            this.s({
                minPriceYuan: c,
                _minPrice: c
            });
            this.ag0(c);
        },
        ag0(i) {
            if (!i) {
                return false;
            }
            var a = new e.bN();
            a.add('strictPrice', i, '价格输入不正确');
            var c = a.validate();
            if (c) {
                (0, e.h)({
                    title: c
                });
            }
            return !c;
        },
        confirm() {
            var { minPriceTypeIndex: i, _minPrice: a, minPriceData: c, tab: r, minPiece: t } = this;
            var n = e.N.price(100 * a, 100);
            var s = '0' === n ? '' : n;
            if ('price' !== r || (s && !this.ag0(s))) {
                if ('piece' === r) {
                    if (i) {
                        return this.$showToast({
                            title: '起购数量 (件)暂不支持仅首次跟团需达到'
                        });
                    }
                    this.t('submit', {
                        minPriceYuan: '',
                        minPiece: t,
                        minPriceType: c[i].minPriceValue
                    });
                }
            } else {
                this.t('submit', {
                    minPriceYuan: s,
                    minPiece: 0,
                    minPriceType: c[i].minPriceValue
                });
            }
        }
    }
});
</script>
<style>
.guc {
    background-color: #fff;
}
.guc .h6 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    margin-left: 32rpx;
    padding: 28rpx 32rpx 28rpx 0;
}
.guc .h6,
.guc .h6 .a1f {
    align-items: center;
    display: flex;
}
.guc .h6 .a1f {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    width: 334rpx;
}
.guc .h6 .a1f.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: #07c160;
}
.guc .h6 .a1f.lz::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bf44.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 30rpx;
    margin-right: 12rpx;
    width: 30rpx;
}
.guc .h9 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
    margin-left: 32rpx;
    min-height: 128rpx;
    padding: 24rpx 32rpx 24rpx 0;
}
.guc .h9 .y4 {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    box-sizing: border-box;
    color: #ff6722;
    height: 80rpx;
    padding-left: 24rpx;
    width: 474rpx;
}
.guc .hoo {
    padding: 10rpx 0;
}
.guc .hop {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 8rpx;
    padding-bottom: 12rpx;
}
.guc .btn {
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.03);
    margin-top: 130rpx;
    padding: 24rpx;
}
.guc .btn .aa {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    text-align: center;
}
</style>
