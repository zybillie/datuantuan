<template>
    <view>
        <v
            @tap.native="agR($event, { editKey: EDIT_CONFIG.canEditFollowTip })"
            :class="editControl[EDIT_CONFIG.showShareOtherHelperSaleList] ? ' dot d0q d0t' : '  dot d0q d0t ibg'"
            :data-edit-key="EDIT_CONFIG.canEditFollowTip"
        >
            <v class="d0u">
                <v class="d0v">跟团提示</v>
                <input
                    @blur="onShowTipsBlur"
                    @focus="agS"
                    @input="onChangeShowTips"
                    @tap.stop.prevent="ignoreClick"
                    class="d0w"
                    :cursorSpacing="34"
                    :disabled="!editControl[EDIT_CONFIG.canEditFollowTip]"
                    :focus="focus"
                    :maxlength="-1"
                    placeholder="输入提醒，用户跟团时可见提醒"
                    placeholderClass="c dzx"
                    placeholderStyle="font-size: 30rpx"
                    :value="followTips"
                />
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../../e/bv/e';
var e = require('../../../../../c');
var t = require('../../../../c');
(0, e.p)({
    p: {
        followTips: [0, ''],
        editControl: [3, {}],
        EDIT_CONFIG: [3, {}],
        editControlMessage: [3, {}],
        disabled: [2, false],
        inHotFocusGray: [2, false]
    },
    d: {
        focus: false
    },
    m: {
        ignoreClick() {},
        setInputFocus() {
            if (this.inHotFocusGray) {
                this.s({
                    focus: true
                });
            }
        },
        agQ() {
            if (this.inHotFocusGray) {
                this.s({
                    focus: false
                });
            }
        },
        agR: (0, e.bV)(function (e) {
            this.$click({
                page_el_sn: t.a_.followTipEle
            });
            this.checkAllowedByEvent(e);
            this.setInputFocus();
        }),
        agS() {
            this.$click({
                page_el_sn: t.a_.followTipEle
            });
        },
        onShowTipsBlur(t) {
            var { value: s } = (0, e.g)(t);
            this.agQ();
            this.t('blur', {
                value: s
            });
        },
        onChangeShowTips(t) {
            var { value: s } = (0, e.g)(t);
            this.t('input', {
                value: s
            });
        },
        checkAllowedByEvent(t) {
            var { editKey: s, message: i } = (0, e.g)(t);
            this.t('checkAllowedByEvent', {
                editKey: s,
                message: i
            });
        },
        agT() {
            var { editControl: e, EDIT_CONFIG: s, editControlMessage: i } = this;
            return (0, t.c2)(s.canEditFollowTip, {
                editControl: e,
                editControlMessage: i
            });
        }
    }
});
</script>
<style>
.dot {
    align-items: flex-start;
    background: #fff;
    display: flex;
    justify-content: space-between;
    min-height: 92rpx;
    padding: 25rpx 20rpx;
    position: relative;
}
.dot:not(.ibg)::after {
    background-color: #f4f4f4;
    bottom: 1rpx;
    content: '';
    height: 2rpx;
    left: 0rpx;
    position: absolute;
    width: 100%;
}
.dot.d0q {
    padding: 0;
    position: relative;
}
.dot.d0q,
.dot.d0q .right {
    align-items: center;
    height: 94rpx;
}
.dot.d0q .right {
    display: flex;
    justify-content: flex-end;
    width: 400rpx;
}
.dot.d0q .right .btn {
    border-radius: 4rpx;
    color: #58505b;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 40rpx;
    margin-right: 20rpx;
    position: relative;
    text-align: center;
    transition: all 0.5s;
    width: 72rpx;
}
.dot.d0q .right .btn:not(.b4-)::after {
    border: 2rpx solid #58505b;
    border-radius: 8rpx;
    box-sizing: border-box;
    content: '';
    height: 200%;
    left: 0;
    position: absolute;
    top: 0;
    transform: scale(0.5);
    transform-origin: 0 0;
    width: 200%;
}
.dot.d0q .right input {
    color: #ff6722;
    margin-right: 4rpx;
    text-align: right;
    width: 500rpx;
}
.dot.d0q .right text {
    color: #ff6722;
    font-size: 28rpx;
    line-height: 94rpx;
}
.dot.d0t {
    height: 94rpx;
}
.dot.d0t,
.dot.d0t .d0u {
    align-items: center;
    display: flex;
}
.dot.d0t .d0u {
    height: 100%;
    justify-content: space-between;
    width: 100%;
}
.dot.d0t .d0u .c {
    color: #9c9c9c;
    font-size: 28rpx;
}
.dot.d0t .d0v {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 96rpx;
    line-height: 96rpx;
}
.dot.d0t .d0w {
    color: #58595b;
    font-size: 30rpx;
    text-align: right;
    width: 452rpx;
}
</style>
