<template>
    <view>
        <v class="hnw">
            <v class="fo">
                <text class="t">设置会员等级及权益</text>
                <v @tap.native.stop.prevent="getRecommendLevel" class="right" v-if="canRecommend">
                    <icon color="#07C160" :size="18" type="success" v-if="useRecommend"></icon>
                    <v class="gu" v-else></v>
                    <text>使用智能推荐分组</text>
                </v>
                <v class="gir" v-else-if="isReset">设置多个等级可激励用户消费</v>
            </v>
            <v :class="'hnx __' + ('vip-' + item.level)" v-for="(item, index) in vipList" :key="index">
                <v @tap.native.stop.prevent="decreaseVIPLevel" class="bq" v-if="index === vipList.length - 1 && vipList.length !== 1">
                    <a src="/static/packageCenter/pages/setMembersRank/c/wx/9e8f.png"></a>
                </v>

                <v class="j2">VIP{{ index + 1 }}</v>

                <v class="nd">
                    <v class="vy jv">
                        <text>达到</text>
                        <input
                            @blur="E0"
                            @input="setVIPValue"
                            class="y4 hny"
                            :data-index="index"
                            placeholder="请输入"
                            placeholderClass="c"
                            type="number"
                            :value="item.groupValue"
                        />
                        <text class="epg">成长值</text>
                    </v>
                    <v class="vy an2">
                        <text>享</text>
                        <input
                            @blur="E1"
                            @input="setVIPDiscount"
                            class="y4 hnz"
                            :data-index="index"
                            :placeholder="index ? '请输入' : '如9.9'"
                            placeholderClass="c"
                            type="digit"
                            :value="item.discount"
                        />
                        <text class="epg">折</text>
                    </v>
                </v>
            </v>
            <v @tap.native.stop.prevent="addVIPLevel" class="hn0" v-if="vipList.length < 10">
                <a src="/static/packageCenter/pages/setMembersRank/c/wx/4560.png"></a>
                <text>新增会员等级</text>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../c');
require('../../../../n/bh/a');
(0, e.p)({
    p: {
        isReset: [2, false],
        vipList: [4, []],
        useRecommend: [2, false],
        canRecommend: [2, true]
    },
    m: {
        closeMemberDialog() {
            this.t('close');
        },
        setVIPValue(t) {
            var { value: i, index: s } = (0, e.g)(t);
            this.t('setVIPValue', {
                index: s,
                value: i
            });
        },
        E0(t) {
            var { value: i, index: s } = (0, e.g)(t);
            var { vipList: a } = this;
            var l = '';
            if (/^\+?[1-9]\d*$/.test(i)) {
                if (s > 0) {
                    var { groupValue: v } = a[s - 1];
                    if ((Number(i) || 0) <= (Number(v) || 0)) {
                        l = '本等级成长值的设定要比上一个更高';
                    }
                }
            } else {
                l = '请输入整数成长值';
            }
            if (l) {
                (0, e.h)({
                    title: l,
                    icon: 'none'
                });
            }
            this.t('setVIPValue', {
                index: s,
                value: i
            });
        },
        setVIPDiscount(t) {
            var { value: i, index: s } = (0, e.g)(t);
            this.t('setVIPDiscount', {
                index: s,
                value: i
            });
        },
        E1(t) {
            var { value: i, index: s } = (0, e.g)(t);
            var a = '';
            var { vipList: l } = this;
            if (/^((0\.[1-9]{1})|(([1-9]{1})(\.\d{1})?))$/.test(i)) {
                if (s > 0) {
                    var { discount: v, level: n } = l[s - 1];
                    var { discount: d } = l[s + 1] || {};
                    var u = parseFloat(i) || 0;
                    var r = parseFloat(v || 0) || 0;
                    var o = parseFloat(d || 0) || 0;
                    if (r) {
                        if (u >= r) {
                            a = '本等级要比上一个更优惠';
                        } else {
                            if (o && u <= o) {
                                a = '本等级不能比下一个更优惠';
                            }
                        }
                    } else {
                        a = '请填写VIP' + n + '折扣';
                    }
                }
            } else {
                a = '请输入10以下的数字作为折扣，如9.9折';
            }
            if (a) {
                (0, e.h)({
                    title: a,
                    icon: 'none'
                });
            }
            this.t('setVIPDiscount', {
                index: s,
                value: i
            });
        },
        getRecommendLevel() {
            this.t('getRecommendLevel');
        },
        addVIPLevel() {
            var { vipList: e } = this;
            (e || []).length >= 10 || this.t('addVIPLevel');
        },
        decreaseVIPLevel() {
            this.t('decreaseVIPLevel');
        }
    }
});
</script>
<style>
.hnw {
    background: #fff;
    margin-top: 24rpx;
    padding: 32rpx;
    width: 100%;
}
.hnw .fo {
    align-items: center;
    display: flex;
    height: 36rpx;
    justify-content: space-between;
    margin-bottom: 32rpx;
}
.hnw .fo text {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
}
.hnw .fo .right {
    align-items: center;
    display: flex;
    height: 36rpx;
}
.hnw .fo .right .gu {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 50%;
    height: 36rpx;
    width: 36rpx;
}
.hnw .fo .right text {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    margin-left: 16rpx;
}
.hnw .fo .gir {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
}
.hnw .hnx {
    background: linear-gradient(135deg, #9cb1ba, #8b9da6);
    border-radius: 8rpx;
    margin-bottom: 24rpx;
    padding-bottom: 38rpx;
    position: relative;
}
.hnw .hnx.__vip--1 {
    background: linear-gradient(135deg, #cacaca, #b4b4b4);
}
.hnw .hnx.__vip-0 {
    background: linear-gradient(135deg, #9cb1ba, #8b9da6);
}
.hnw .hnx.__vip-1 {
    background: linear-gradient(135deg, #7accaa, #4dbf8f);
}
.hnw .hnx.__vip-2 {
    background: linear-gradient(135deg, #7ac5cc, #49aeb8);
}
.hnw .hnx.__vip-3 {
    background: linear-gradient(135deg, #8fa8cc, #698dbf);
}
.hnw .hnx.__vip-4 {
    background: linear-gradient(135deg, #9a95cc, #7973bf);
}
.hnw .hnx.__vip-5 {
    background: linear-gradient(135deg, #b095cc, #9973bf);
}
.hnw .hnx.__vip-6 {
    background: linear-gradient(135deg, #d49bcf, #c777c0);
}
.hnw .hnx.__vip-7 {
    background: linear-gradient(135deg, #d998ad, #cc708f);
}
.hnw .hnx.__vip-8 {
    background: linear-gradient(135deg, #db9f9a, #cf7972);
}
.hnw .hnx.__vip-9 {
    background: linear-gradient(135deg, #e6b08a, #d99362);
}
.hnw .hnx.__vip-10 {
    background: linear-gradient(135deg, #f2ca79, #e6ab45);
}
.hnw .hnx .bq {
    padding: 20rpx;
    position: absolute;
    right: -20rpx;
    top: -20rpx;
}
.hnw .hnx .bq image {
    height: 42rpx;
    width: 42rpx;
}
.hnw .hnx .j2 {
    border-bottom: 1px solid hsla(0, 0%, 100%, 0.12);
    color: #fff;
    font-size: 32rpx;
    font-weight: 500;
    height: 80rpx;
    line-height: 80rpx;
    padding-left: 24rpx;
}
.hnw .hnx .nd {
    align-items: center;
    display: flex;
    margin-top: 40rpx;
    padding: 0 24rpx;
}
.hnw .hnx .nd .vy {
    align-items: center;
    background: #fff;
    border-radius: 8rpx;
    display: flex;
    flex: auto;
    height: 86rpx;
    padding: 0 16rpx;
}
.hnw .hnx .nd .vy.an2 {
    margin-left: 8rpx;
}
.hnw .hnx .nd .vy text {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
}
.hnw .hnx .nd .vy .y4 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 86rpx;
    padding: 28rpx 0;
    text-align: right;
}
.hnw .hnx .nd .vy .y4.hny {
    margin-left: 28rpx;
    width: 194rpx;
}
.hnw .hnx .nd .vy .y4.hnz {
    margin-left: 20rpx;
    width: 98rpx;
}
.hnw .hnx .nd .vy .c {
    color: #9c9c9c;
}
.hnw .hnx .nd .vy .epg {
    margin-left: 8rpx;
}
.hnw .hn0 {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 4px;
    display: flex;
    height: 90rpx;
    justify-content: center;
    margin-top: 32rpx;
    width: 686rpx;
}
.hnw .hn0 image {
    height: 26rpx;
    margin-right: 8rpx;
    width: 26rpx;
}
.hnw .hn0 text {
    color: #07c160;
    font-size: 30rpx;
    font-weight: 400;
}
</style>
