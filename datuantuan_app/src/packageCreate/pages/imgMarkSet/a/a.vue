<template>
    <view>
        <c @close="handleClose" :showClose="false">
            <v class="gk">
                <v class="t">自定义</v>
                <v class="hpf">
                    <v class="d8v">
                        <j>
                            <a mode="aspectFill" :src="goodsImg" vClass="fj"></a>
                        </j>
                        <ch
                            :defaultMarkInfo="markMap[tempMarkInfo.markId]"
                            :defaultThemeInfo="themeMap[tempMarkInfo.themeId]"
                            :imgWidthRpx="184"
                            :markInfo="tempMarkInfo"
                            v-if="tempMarkInfo.markId"
                        ></ch>
                    </v>
                </v>
                <v class="hpg">选择标签颜色</v>
                <v class="hph">
                    <v
                        @tap.native="ag2($event, { themeId: item })"
                        :class="'hpi ' + (tempMarkInfo.themeId === item ? 'h7' : '')"
                        :data-theme-id="item"
                        :style="'background-color: ' + themeMap[item].bgColor + '; color: ' + themeMap[item].fontColor"
                        v-for="(item, index) in themeIds"
                        :key="index"
                    >
                        <v class="hpj">{{ themeMap[item].desc }}</v>
                    </v>
                </v>
                <v class="hpk">
                    <v class="ckq">
                        <input
                            @input="ag3"
                            @tap="handleInputClick"
                            class="mz"
                            :cursorSpacing="84"
                            placeholder="请输入自定义文案"
                            placeholderClass="c"
                            type="text"
                            :value="tempMarkInfo.markText"
                        />
                    </v>
                    <v @tap.native="ag4" class="bq" v-if="customTextLen"></v>
                    <v class="hpl">
                        <text>{{ customTextLen }}</text>
                        /{{ MAX_TEXT_LEN }}
                    </v>
                </v>
                <v @tap.native="handleConfirm" class="lm">确认</v>
                <v @tap.native="handleClose" class="fp"></v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import j from '../../../../e/b6/b';
import ch from '../../../../e/bw/b';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var a = require('../../../c');
(0, t.p)({
    p: {
        goodsImg: [0, ''],
        themeIds: [4, []],
        themeMap: [3, {}],
        markMap: [3, {}],
        selectedMarkInfo: [3, {}]
    },
    d: {
        MAX_TEXT_LEN: 4,
        tempMarkInfo: {},
        customTextLen: 0
    },
    lifetimes: {
        attached() {
            var { selectedMarkInfo: t } = this;
            this.s({
                tempMarkInfo: e({}, t),
                customTextLen: Math.min((t.markText || '').length, 4)
            });
        }
    },
    m: {
        handleClose() {
            this.t('close');
        },
        ag2(e) {
            var { themeId: n } = (0, t.g)(e);
            this.$click({
                page_el_sn: a.cS.CUSTOM_DIALOG_THEME_ITEM,
                extParams: {
                    id: n
                }
            });
            this.s({
                'tempMarkInfo.themeId': n
            });
        },
        ag3: (0, t.bV)(function (e) {
            var { value: a } = (0, t.g)(e);
            var n = a.trim();
            this.s({
                'tempMarkInfo.markText': (0, t.eK)(n, 4),
                customTextLen: Math.min((n || '').length, 4)
            });
        }),
        ag4: (0, t.bV)(function () {
            this.s({
                'tempMarkInfo.markText': '',
                customTextLen: 0
            });
        }),
        handleConfirm: (0, t.bV)(function () {
            this.$click({
                page_el_sn: a.cS.CUSTOM_DIALOG_CONFIRM_BTN
            });
            if (this.tempMarkInfo.markText) {
                this.t('confirm', {
                    markInfo: this.tempMarkInfo
                });
                this.handleClose();
            } else {
                (0, t.h)({
                    title: '自定义文案不能为空',
                    icon: 'none'
                });
            }
        }),
        handleInputClick() {
            this.$click({
                page_el_sn: a.cS.CUSTOM_DIALOG_INPUT
            });
        }
    }
});
</script>
<style>
.gk {
    background: #fff;
    border-radius: 16rpx;
    padding: 48rpx 32rpx;
    position: relative;
    width: 590rpx;
}
.gk .fp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2858.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx 48rpx;
    height: 96rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 96rpx;
}
.t {
    color: #151516;
    font-size: 34rpx;
    line-height: 1;
    margin-bottom: 32rpx;
    text-align: center;
}
.hpf {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-bottom: 48rpx;
}
.hpf .d8v {
    border-radius: 8rpx;
    overflow: hidden;
    position: relative;
}
.hpf .d8v,
.hpf .d8v .fj {
    height: 248rpx;
    width: 248rpx;
}
.hpf .d8v .fj {
    display: block;
}
.hpg {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-bottom: 24rpx;
}
.hph {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 32rpx;
}
.hph .hpi {
    border-radius: 8rpx;
    height: 48rpx;
    margin-right: 32rpx;
    width: 48rpx;
}
.hph .hpi .hpj {
    align-items: center;
    border-radius: 4rpx;
    display: flex;
    font-size: 24rpx;
    font-weight: 700;
    height: 100%;
    justify-content: center;
    width: 100%;
}
.hph .hpi.h7 {
    border: 3rpx solid var(--theme-color-green, #07c160);
}
.hph .hpi.h7 .hpj {
    border: 1px solid #fff;
}
.hpk {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 80rpx;
    margin-bottom: 46rpx;
    width: 100%;
}
.hpk .ckq {
    flex-grow: 1;
}
.hpk .ckq .mz {
    color: #58595b;
    font-size: 32rpx;
    line-height: 80rpx;
}
.hpk .ckq .c {
    color: #9c9c9c;
}
.hpk .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a88c.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 40rpx;
    margin: 0 24rpx;
    width: 40rpx;
}
.hpk .hpl {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 28rpx;
}
.hpk .hpl text {
    color: #58595b;
}
.lm {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
</style>
