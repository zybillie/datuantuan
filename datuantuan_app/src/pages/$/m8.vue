<template>
    <view>
        <p slow @close="close" :show="show" title="备注">
            <v class="dns" slot="body">
                <v class="aq6">
                    <f3
                        customInput
                        disableDefaultPadding
                        @blur="handleInput"
                        @input="handleInput"
                        cursorSpacing="200"
                        :extTyping="show"
                        inputType="textarea"
                        :inputValue="remark"
                        inputareaClass="aq7"
                        placeholder="请输入你需要备注的内容"
                        placeholderStyle="color:#9c9c9c"
                        switchType="external"
                        v-if="panelHasShow"
                    ></f3>
                    <v class="bs-">{{ remark.length }}/{{ MAX_REMARK_LEN }}</v>
                </v>
                <v class="fe">
                    <v @tap.native="confirm" class="lm">确定</v>
                    <t></t>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import t from '../../e/b4/a/a';
import f3 from './de';
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        show: [
            2,
            false,
            function (e) {
                if (e && !this.panelHasShow) {
                    this.s({
                        panelHasShow: true
                    });
                }
                this.s({
                    remark: this.buyerMemo
                });
            }
        ],
        buyerMemo: [0, '']
    },
    d: {
        panelHasShow: false,
        MAX_REMARK_LEN: 100,
        remark: ''
    },
    lifetimes: {},
    m: {
        close() {
            this.t('close');
        },
        confirm() {
            this.t('change', {
                buyerMemo: this.remark
            });
        },
        handleInput(a) {
            var { value: s } = (0, e.g)(a);
            this.s({
                remark: (s || '').slice(0, 100)
            });
        }
    }
});
</script>
<style>
.dns {
    background-color: #fff;
    display: flex;
    flex-direction: column;
    padding: 32rpx 32rpx 0;
}
.dns,
.dns .aq6 {
    overflow: hidden;
    position: relative;
    width: 100%;
}
.dns .aq6 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-bottom: 32rpx;
    padding: 18rpx 24rpx;
}
.dns .aq6 .aq7 {
    color: #151516;
    font-size: 30rpx;
    height: calc(50vh - 108rpx - 308rpx);
    line-height: 42rpx;
    width: 100%;
}
.dns .aq6 .bs- {
    bottom: 24rpx;
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    pointer-events: none;
    position: absolute;
    right: 24rpx;
}
.dns .fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    flex-shrink: 0;
    padding: 24rpx;
    width: 100%;
}
.dns .fe .lm {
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
