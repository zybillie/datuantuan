<template>
    <view>
        <p overHeader show slow @close="close" title="筛选">
            <v class="v7" slot="body">
                <v class="cw_">
                    <v class="t">统计时间</v>
                    <v class="ekx">
                        <v
                            @tap.native="selectTime($event, { index })"
                            :class="'eky ' + (showFilterSelector.timeLimitIndex === index ? 'lz' : '')"
                            :data-index="index"
                            v-for="(item, index) in TIME_LIMIT_ARRAY"
                            :key="index"
                        >
                            {{ item.text }}
                        </v>
                    </v>
                </v>
                <v class="cw_">
                    <v class="t">{{ limitPriceText }}</v>
                    <v class="ekx">
                        <v
                            @tap.native="HC($event, { index })"
                            :class="'eky ' + (showFilterSelector.priceLimitIndex === index ? 'lz' : '')"
                            :data-index="index"
                            v-for="(item, index) in PRICE_LIMIR_ARRAY"
                            :key="index"
                        >
                            {{ item.text }}
                        </v>
                    </v>
                    <v class="bpp">
                        <input
                            alwaysEmbed
                            @blur="handlePriceChange"
                            @input="L"
                            class="y3"
                            cursorSpacing="24"
                            data-path="showFilterSelector.minPriceYuan"
                            placeholder="最小金额"
                            placeholderClass="c"
                            placeholderStyle="color: #9C9C9C;"
                            type="digit"
                            :value="showFilterSelector.minPriceYuan"
                        />
                        -
                        <input
                            alwaysEmbed
                            @blur="handlePriceChange"
                            @input="L"
                            class="y3"
                            cursorSpacing="24"
                            data-path="showFilterSelector.maxPriceYuan"
                            placeholder="最大金额"
                            placeholderClass="c"
                            type="digit"
                            :value="showFilterSelector.maxPriceYuan"
                        />
                    </v>
                </v>
                <v class="ekz">
                    <button @tap="handleConfirm" class="lf">确定</button>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import __wtu_imp_t from '../../../e/b4/a/a';
import p from '../../../e/b7/c';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var i = require('../../../c');
var t = require('..');
(0, i.p)({
    b: [i.s, t.f],
    p: {
        filterSelector: [3, t.d],
        limitPriceText: [0, '帮卖金额']
    },
    d: {
        TIME_LIMIT_ARRAY: t.T,
        PRICE_LIMIR_ARRAY: t.P
    },
    lifetimes: {
        attached() {
            var { filterSelector: i } = this;
            this.s({
                showFilterSelector: e(e({}, t.d), i)
            });
        }
    },
    m: {
        selectTime(e) {
            var { index: t } = (0, i.g)(e);
            this.s({
                'showFilterSelector.timeLimitIndex': t
            });
        },
        HC(e) {
            var { index: t } = (0, i.g)(e);
            this.s({
                'showFilterSelector.priceLimitIndex': t,
                'showFilterSelector.minPriceYuan': '',
                'showFilterSelector.maxPriceYuan': ''
            });
        },
        handlePriceChange(e) {
            this.handleStandardBlur(e);
            var { path: t } = (0, i.g)(e);
            var {
                showFilterSelector: { minPriceYuan: r, maxPriceYuan: s }
            } = this;
            var a = {};
            if (s && r && parseFloat(s) - parseFloat(r) < 0) {
                if ('showFilterSelector.maxPriceYuan' === t) {
                    Object.assign(a, {
                        'showFilterSelector.minPriceYuan': ''
                    });
                } else {
                    Object.assign(a, {
                        'showFilterSelector.maxPriceYuan': ''
                    });
                }
            }
            '' !== r || '' !== s
                ? Object.assign(a, {
                      'showFilterSelector.priceLimitIndex': -1
                  })
                : Object.assign(a, {
                      'showFilterSelector.priceLimitIndex': 0
                  });
            this.s(a);
        },
        handleConfirm() {
            var { showFilterSelector: t, limitPriceText: r } = this;
            var { minPriceYuan: s, maxPriceYuan: a } = t;
            var l = new i.bN();
            if (s) {
                l.add('strictPrice', s, '请输入正确的最小金额');
            }
            if (a) {
                l.add('strictPrice', a, '请输入正确的最大金额');
            }
            var c = l.validate();
            c
                ? this.$showToast({
                      title: c
                  })
                : (this.close(),
                  this.t('confirm', {
                      filterSelector: e(
                          e({}, t),
                          {},
                          {
                              limitText: this.getLimitText(t, r),
                              visible: false
                          }
                      )
                  }));
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.v7 {
    background-color: #fff;
}
.v7 .cw_ {
    padding: 32rpx 32rpx 0;
}
.v7 .cw_ .t {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
}
.v7 .cw_ .ekx {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 16rpx;
}
.v7 .cw_ .ekx .eky {
    height: 64rpx;
    margin-top: 32rpx;
    width: 152rpx;
}
.v7 .cw_ .ekx .eky:not(:nth-child(4n)) {
    margin-right: 26rpx;
}
.v7 .cw_ .ekx .eky {
    background: #f8f8f8;
    border-radius: 6px;
    color: #58595b;
    font-size: 28rpx;
    line-height: 64rpx;
    text-align: center;
}
.v7 .cw_ .ekx .eky.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.v7 .cw_ .bpp {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    justify-content: space-between;
    margin-bottom: 32rpx;
    padding-top: 16rpx;
}
.v7 .cw_ .y3 {
    background-color: #f8f8f8;
    border-radius: 8rpx;
    color: #58595b;
    height: 64rpx;
    line-height: 64rpx;
    text-align: center;
    width: 302rpx;
}
.v7 .ekz {
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.v7 .ekz .lf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    overflow: hidden;
}
</style>
