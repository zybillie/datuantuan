<template>
    <view>
        <p slow @close="hidePanel" :show="show">
            <v class="hom" slot="body">
                <v class="m6">
                    <v class="awl">开奖方式设置</v>
                    <v @tap.native.stop.prevent="hidePanel" class="bq"></v>
                </v>
                <v class="br4">
                    <v class="item">
                        <v
                            @tap.native="handleStandardBlur($event, { path: 'publicType', value: LOTTERY_PUBLIC_TYPE.TIME })"
                            class="c_a"
                            data-path="publicType"
                            :data-value="LOTTERY_PUBLIC_TYPE.TIME"
                        >
                            <m :select="publicType === LOTTERY_PUBLIC_TYPE.TIME"></m>
                            <text class="lj">指定时间开奖</text>
                        </v>
                        <v class="dh_">
                            <text class="lj">开奖时间</text>
                            <v class="lk">
                                <g3
                                    @change="handleStandardBlur($event, { path: 'timeStrMap.' + LOTTERY_PUBLIC_TYPE.TIME })"
                                    customTextColor="#58595b"
                                    :data-path="'timeStrMap.' + LOTTERY_PUBLIC_TYPE.TIME"
                                    :value="timeStrMap[LOTTERY_PUBLIC_TYPE.TIME]"
                                ></g3>
                            </v>
                            <v class="asx"></v>
                        </v>
                    </v>
                    <v class="item">
                        <v
                            @tap.native="handleStandardBlur($event, { path: 'publicType', value: LOTTERY_PUBLIC_TYPE.MEMBER })"
                            class="c_a"
                            data-path="publicType"
                            :data-value="LOTTERY_PUBLIC_TYPE.MEMBER"
                        >
                            <m :select="publicType === LOTTERY_PUBLIC_TYPE.MEMBER"></m>
                            <text class="lj">指定人数开奖</text>
                        </v>
                        <v class="dh_">
                            <text class="lj">抽奖人数满</text>
                            <input
                                @blur="handleStandardBlur"
                                @input="handleStandardBlur"
                                class="lk hon"
                                data-path="publicMemberNum"
                                data-type="number"
                                placeholder="请输入人数"
                                placeholderClass="v4"
                                type="number"
                                :value="publicMemberNum || null"
                            />
                            <text class="v6">人后开奖</text>
                        </v>
                        <v class="dh_">
                            <text class="lj">人数不满指定时间开奖</text>
                            <v class="lk">
                                <g3
                                    @change="handleStandardBlur($event, { path: 'timeStrMap.' + LOTTERY_PUBLIC_TYPE.MEMBER })"
                                    customTextColor="#58595b"
                                    :data-path="'timeStrMap.' + LOTTERY_PUBLIC_TYPE.MEMBER"
                                    :value="timeStrMap[LOTTERY_PUBLIC_TYPE.MEMBER]"
                                ></g3>
                            </v>
                            <v class="asx"></v>
                        </v>
                    </v>
                </v>
                <v class="rv">
                    <v class="rw">
                        <v @tap.native="handleConfirm" class="lm">保存</v>
                    </v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import m from '../../../../e/b4/c/a';
import g3 from '../../../$/ct';
import __wtu_imp_t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/a');
var t = require('../../../../c');
var i = require('../../../$/lk');
var r = require('../../../c');
(0, t.p)({
    b: [t.s],
    p: {
        show: [
            2,
            false,
            function (e) {
                if (!e) {
                    this.resetData();
                }
            }
        ],
        lotterySetData: [
            3,
            {},
            function () {
                this.resetData();
            }
        ]
    },
    d: {
        LOTTERY_PUBLIC_TYPE: r.bn,
        publicType: r.bn.TIME,
        timeStrMap: e(e({}, r.bn.TIME, ''), r.bn.MEMBER, ''),
        publicMemberNum: 0
    },
    m: {
        handleConfirm: (0, t.bV)(function () {
            var { publicType: e, timeStrMap: t, publicMemberNum: b } = this;
            if (e === r.bn.MEMBER && !b) {
                return this.$showToast({
                    title: '抽奖人数不能为空'
                });
            }
            this.t('confirm', {
                lotterySetData: {
                    publicType: e,
                    publicTimeStr: t[e],
                    publicTime: (0, i.f)(t[e]),
                    publicMemberNum: this.formatPublicMemberNum(b, e)
                }
            });
            this.hidePanel();
        }, 200),
        hidePanel() {
            this.t('close');
        },
        resetData() {
            var { publicType: t, publicTimeStr: i = '', publicMemberNum: b = 0 } = this.lotterySetData || {};
            this.s({
                publicType: t || r.bn.TIME,
                publicMemberNum: this.formatPublicMemberNum(b, t),
                timeStrMap: e(e({}, r.bn.TIME, i), r.bn.MEMBER, i)
            });
        },
        formatPublicMemberNum: (e, t) => (t === r.bn.MEMBER ? e : 0)
    }
});
</script>
<style>
.hom {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    width: 750rpx;
}
.m6 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 108rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    position: relative;
}
.m6,
.m6 .awl {
    align-items: center;
    display: flex;
}
.m6 .awl {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
}
.m6 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.br4 {
    padding: 24rpx 32rpx 72rpx;
}
.br4 .item {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 12rpx;
    color: #58595b;
    font-size: 30rpx;
    margin-top: 24rpx;
}
.br4 .item:first-child {
    margin-top: 0;
}
.br4 .c_a,
.br4 .dh_ {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    padding: 0 24rpx;
}
.br4 .c_a .lj {
    color: #151516;
    font-weight: 700;
    margin-left: 16rpx;
}
.br4 .dh_:last-child {
    border-bottom: none;
}
.br4 .dh_ .lj {
    color: #151516;
    flex-grow: 1;
    margin-right: 16rpx;
}
.br4 .dh_ .lk {
    flex-shrink: 0;
}
.br4 .dh_ .v6 {
    flex-shrink: 0;
    margin-left: 8rpx;
}
.br4 .dh_ .hon {
    height: 48rpx;
    line-height: 48rpx;
    text-align: right;
    width: 164rpx;
}
.rv .rw {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.rv .rw .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.asx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/44ef.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.v4 {
    color: #9c9c9c;
}
</style>
