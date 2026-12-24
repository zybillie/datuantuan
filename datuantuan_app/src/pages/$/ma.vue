<template>
    <view>
        <v class="bq- external-class">
            <v class="bra" v-if="!hideTopTitle">请填写以下信息</v>
            <gd class="d3c" :idx="index" :itemInfo="item" :showHideText="showHideText" v-for="(item, index) in signUpCustomList" :key="index">
                <v class="brb" v-if="item.type === SIGN_UP_INFO_TYPE.TEXT">
                    <f3
                        customInput
                        focus
                        @input="handleTextChange($event, { customItem: item })"
                        :data-custom-item="item"
                        :inputValue="signUpCustomValMap[item.customId]"
                        inputareaClass="ans"
                        placeholder="请输入"
                        placeholderStyle="color:#9c9c9c"
                    ></f3>
                </v>

                <v class="brd" v-else-if="item.type === SIGN_UP_INFO_TYPE.RADIO">
                    <v
                        @tap.native="l_($event, { customItem: item, optionIdx })"
                        :class="'bre ' + (signUpCustomValMap[item.customId] === optionIdx ? 'h7' : '')"
                        :data-custom-item="item"
                        :data-option-idx="optionIdx"
                        v-for="(optionStr, optionIdx) in item.optionList || []"
                        :key="optionIdx"
                    >
                        <v class="ld"></v>

                        <v class="brf">{{ optionStr }}</v>
                    </v>
                </v>

                <v class="brg" v-else-if="item.type === SIGN_UP_INFO_TYPE.MUL_RADIO">
                    <v
                        @tap.native="ma($event, { customItem: item, optionIdx })"
                        :class="'brh ' + (signUpCustomValMap[item.customId][optionIdx].selected ? 'h7' : '')"
                        :data-custom-item="item"
                        :data-option-idx="optionIdx"
                        v-for="(optionStr, optionIdx) in item.optionList || []"
                        :key="optionIdx"
                    >
                        <v class="r8"></v>

                        <v class="bri">{{ optionStr }}</v>
                    </v>
                </v>

                <f8
                    @change="mb($event, { customItem: item })"
                    :data-custom-item="item"
                    :grap="24"
                    :imgList="signUpCustomValMap[item.customId]"
                    :isRect="false"
                    :length="9"
                    v-else-if="item.type === SIGN_UP_INFO_TYPE.THUMB"
                ></f8>

                <v @tap.native="mc($event, { customItem: item })" class="brj" :data-custom-item="item" v-else-if="item.type === SIGN_UP_INFO_TYPE.POSITION">
                    <v class="brk">
                        <v :class="'brl ' + (signUpCustomValMap[item.customId] ? '' : 'brm')">
                            {{ signUpCustomValMap[item.customId] ? signUpCustomValMap[item.customId].name : '点击获取定位' }}
                        </v>
                    </v>
                    <v class="brn">
                        <v class="bro"></v>
                    </v>
                </v>

                <ge
                    @change="md($event, { customItem: item })"
                    :data-custom-item="item"
                    :value="signUpCustomValMap[item.customId]"
                    v-else-if="item.type === SIGN_UP_INFO_TYPE.AUDIO"
                ></ge>

                <cb
                    @change="me($event, { customItem: item })"
                    :data-custom-item="item"
                    :value="signUpCustomValMap[item.customId] ? signUpCustomValMap[item.customId].dateStr : ''"
                    v-else-if="item.type === SIGN_UP_INFO_TYPE.DATE"
                >
                    <v class="brp">
                        <v class="brq">
                            <v :class="'brr ' + (signUpCustomValMap[item.customId] ? '' : 'brs')">
                                {{ signUpCustomValMap[item.customId] ? signUpCustomValMap[item.customId].dateStr : '请选择日期' }}
                            </v>
                        </v>
                        <v class="brt">
                            <v class="bro"></v>
                        </v>
                    </v>
                </cb>
            </gd>
        </v>
    </view>
</template>

<script>
import gd from './ne';
import f8 from './l3';
import ge from './nd';
import cb from './cp';
import f3 from './de';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    externalClasses: ['external-class'],
    p: {
        signUpCustomList: [4, []],
        signUpCustomValMap: [3, {}],
        hideTopTitle: [2, false],
        showHideText: [2, true]
    },
    d: {
        SIGN_UP_INFO_TYPE: t.bU
    },
    m: {
        handleTextChange: (0, t.bV)(function (e) {
            var { customItem: a, value: s } = (0, t.g)(e);
            var { customId: u } = a;
            this.t('change', {
                customId: u,
                value: s
            });
        }),
        l_(e) {
            var { customItem: a, optionIdx: s } = (0, t.g)(e);
            var { customId: u } = a;
            var { signUpCustomValMap: m } = this;
            this.t('change', {
                customId: u,
                value: m[u] === s ? null : s
            });
        },
        ma(e) {
            var { customItem: a, optionIdx: s } = (0, t.g)(e);
            var { customId: u } = a;
            var { signUpCustomValMap: m } = this;
            m[u][s].selected = !m[u][s].selected;
            this.t('change', {
                customId: u,
                value: m[u]
            });
        },
        mb(e) {
            var { customItem: a, imgList: s } = (0, t.g)(e);
            var { customId: u } = a;
            this.t('change', {
                customId: u,
                value: s
            });
        },
        mc: (0, t._)(function (e) {
            var that = this;
            var { customItem: s } = (0, t.g)(e);
            var { customId: u } = s;
            var m = that.signUpCustomValMap[u];
            return (0, t.f)(
                t.w
                    .chooseLocation(
                        m
                            ? {
                                  latitude: m.latitude,
                                  longitude: m.longitude
                              }
                            : {}
                    )
                    .catch(t.e),
                function (t) {
                    that.t('change', {
                        customId: u,
                        value: (null == t ? void 0 : t.name) ? t : null
                    });
                }
            );
        }),
        md(e) {
            var { customItem: a, value: s } = (0, t.g)(e);
            var { customId: u } = a;
            this.t('change', {
                customId: u,
                value: s
            });
        },
        me(e) {
            var { customItem: a, value: s } = (0, t.g)(e);
            var { customId: u } = a;
            var m = (0, t.bW)(s).getTime();
            this.t('change', {
                customId: u,
                value: {
                    dateStr: s,
                    date: m
                }
            });
        }
    }
});
</script>
<style>
.bq- {
    background-color: #fff;
    margin-bottom: 16rpx;
    padding-bottom: 16rpx;
    width: 100%;
}
.bq- .bra {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    padding: 0 32rpx;
}
.bq- .bra,
.bq- .brb {
    height: 96rpx;
    width: 100%;
}
.bq- .brb {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    padding: 0 24rpx;
}
.bq- .brb .ans {
    color: #58595b;
    font-size: 30rpx;
    height: 100%;
    line-height: 96rpx;
    width: 100%;
}
.bq- .brd {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    padding: 12rpx 32rpx;
}
.bq- .brd .bre {
    display: flex;
    padding: 20rpx 0;
    width: 100%;
}
.bq- .brd .bre .ld {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bcab.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 36rpx;
    margin-right: 24rpx;
    width: 36rpx;
}
.bq- .brd .bre .brf {
    color: #58585b;
    font-size: 30rpx;
    line-height: 36rpx;
    word-break: break-all;
}
.bq- .brd .bre.h7 .ld {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7778.png.slim.png');
}
.bq- .brd .bre:last-child {
    margin-bottom: 0;
}
.bq- .brg {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    padding: 12rpx 32rpx;
}
.bq- .brg .brh {
    display: flex;
    padding: 20rpx 0;
    width: 100%;
}
.bq- .brg .brh .r8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5914.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 36rpx;
    margin-right: 24rpx;
    width: 36rpx;
}
.bq- .brg .brh .bri {
    color: #58585b;
    font-size: 30rpx;
    line-height: 36rpx;
    word-break: break-all;
}
.bq- .brg .brh.h7 .r8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2351.png.slim.png');
}
.bq- .brg .brh:last-child {
    margin-bottom: 0;
}
.bq- .brj {
    align-items: stretch;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 96rpx;
    width: 100%;
}
.bq- .brj .brk {
    flex-grow: 1;
    overflow: hidden;
    padding-left: 24rpx;
}
.bq- .brj .brk .brl {
    color: #151516;
    font-size: 30rpx;
    height: 100%;
    line-height: 96rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.bq- .brj .brk .brm {
    color: #9c9c9c;
}
.bq- .brj .brn {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    padding: 0 24rpx;
}
.bq- .brj .brn .bro {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b4eb.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-right: 4rpx;
    width: 40rpx;
}
.bq- .brp {
    align-items: stretch;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 96rpx;
    width: 100%;
}
.bq- .brp .brq {
    flex-grow: 1;
    overflow: hidden;
    padding-left: 24rpx;
}
.bq- .brp .brq .brr {
    color: #151516;
    font-size: 30rpx;
    height: 100%;
    line-height: 96rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.bq- .brp .brq .brs {
    color: #9c9c9c;
}
.bq- .brp .brt {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    padding: 0 24rpx;
}
.bq- .brp .brt .bro {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8adb.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-right: 4rpx;
    width: 40rpx;
}
</style>
