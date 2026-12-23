<template>
    <view>
        <v @touchend.native.stop.prevent="doNothing" class="eko">
            <v class="gk">
                <v :class="'b1m ' + (lineCount < 2 ? 's_' : '')">
                    <textarea
                        autoHeight
                        holdKeyboard
                        fixed
                        :adjustPosition="false"
                        @blur="onBlur"
                        @confirm="onConfirm"
                        @focus="onFocus"
                        @input="onInput"
                        @keyboardheightchange="HA"
                        @linechange="HB"
                        class="ekp"
                        confirmType="send"
                        cursorSpacing="8px"
                        :focus="focus"
                        :maxlength="maxlength"
                        :placeholder="'开始日期'"
                        placeholderStyle="color: #9C9C9C;"
                        :showConfirmBar="false"
                        :value="chatMsg"
                    ></textarea>
                </v>
                <v @tap.native.stop.prevent="sendMsg" class="ekr" v-if="chatMsg">发送</v>
            </v>
            <v class="ekq" :style="'height: ' + keyboardHeight + 'rpx;'" v-if="keyboardHeight"></v>
            <t v-else></t>
        </v>
    </view>
</template>

<script>
import __wtu_imp_t from '../../../e/b4/a/a';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    p: {
        placeholder: [0, '输入回复'],
        initMessage: [
            0,
            '',
            function (e) {
                if (e) {
                    this.s({
                        chatMsg: e
                    });
                }
            }
        ],
        focus: [2, false],
        maxlength: [1, 200]
    },
    eventHandler: null,
    d: {
        chatMsg: '',
        keyboardHeight: 0,
        lineCount: 0
    },
    lifetimes: {
        attached() {
            this.eventHandler = e.J.listenOnce(212, () => {
                setTimeout(() => {
                    this.hide();
                }, 0);
            });
        },
        detached() {
            if (this.eventHandler) {
                this.eventHandler();
            }
        },
        ready() {
            if (uni.canIUse('offKeyboardHeightChange')) {
                this.onKeyBoardChange();
            }
        }
    },
    m: {
        onBlur(e) {
            var t = e.detail.value;
            this.s({
                chatMsg: t
            });
        },
        onInput(e) {
            var t = e.detail.value;
            this.s({
                chatMsg: t
            });
        },
        onConfirm(e) {
            var { value: t } = e.detail;
            this.s({
                keyboardHeight: 0
            });
            this.t('handleSend', {
                value: t
            });
        },
        onFocus(e) {
            this.keyboardHeight || this.HA(e);
        },
        HA(t) {
            var { height: a } = (0, e.g)(t);
            if (a !== this.keyboardHeight) {
                this.s({
                    keyboardHeight: (0, e.ab)(a)
                });
            }
        },
        onKeyBoardChange() {
            uni.onKeyboardHeightChange((t) => {
                var { height: a } = t;
                if (a && a !== this.keyboardHeight) {
                    this.s({
                        keyboardHeight: (0, e.ab)(a)
                    });
                }
            });
        },
        HB(t) {
            var { lineCount: a } = (0, e.g)(t);
            this.s({
                lineCount: a
            });
        },
        sendMsg() {
            this.t('handleSend', {
                value: this.chatMsg
            });
        },
        doNothing() {},
        hide() {
            this.t('hide', {
                chatMsg: this.chatMsg
            });
        }
    }
});
</script>
<style>
.eko {
    background: #f6f6f6;
    bottom: 0;
    left: 0;
    padding: 16rpx 24rpx;
    position: fixed;
    width: 750rpx;
    z-index: 99;
}
.eko .gk {
    align-items: flex-end;
    display: flex;
}
.eko .b1m {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-grow: 1;
    padding: 10rpx 24rpx;
}
.eko .b1m.s_ {
    height: 80rpx;
    padding: 0 24rpx;
}
.eko .ekp {
    color: #151516;
    font-size: 32rpx;
    line-height: 40rpx;
    max-height: 240rpx;
}
.eko .ekp,
.eko .ekq {
    width: 100%;
}
.eko .ekr {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    flex-shrink: 0;
    font-size: 30rpx;
    height: 30px;
    line-height: 30px;
    margin-left: 24rpx;
    text-align: center;
    width: 110rpx;
}
</style>
