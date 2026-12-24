<template>
    <view>
        <block v-if="(switchType === 'typing' && typing) || (switchType === 'external' && (extTyping || !$appData.isAndroid))">
            <input
                :adjustPosition="adjustPosition"
                :alwaysEmbed="alwaysEmbed"
                :autoFocus="innerFocus || (switchType === 'external' && (extTyping || !$appData.isAndroid) && autoFocus)"
                :autoHeight="autoHeight"
                @blur="blur"
                @confirm="confirm"
                @focus="focus"
                @input="input"
                @rendererror="pY"
                class="inputarea-class"
                :cursorSpacing="cursorSpacing"
                :data-type="switchType"
                :disabled="disabled"
                :focus="innerFocus || (switchType === 'external' && (extTyping || !$appData.isAndroid) && focus)"
                :maxlength="maxlength"
                :placeholder="switchType === 'typing' && !disabled ? '' : placeholder"
                :placeholderStyle="placeholderStyle"
                :type="type"
                :value="customInput ? inputValue : initValue"
                v-if="inputType === 'input'"
            />
            <textarea
                :adjustPosition="adjustPosition"
                :autoFocus="innerFocus || (switchType === 'external' && (extTyping || !$appData.isAndroid) && autoFocus)"
                :autoHeight="autoHeight"
                @blur="blur"
                @confirm="confirm"
                @focus="focus"
                @input="input"
                @rendererror="pY"
                class="inputarea-class"
                :cursorSpacing="cursorSpacing"
                :disableDefaultPadding="disableDefaultPadding"
                :disabled="disabled"
                :focus="innerFocus || (switchType === 'external' && (extTyping || !$appData.isAndroid) && focus)"
                :maxlength="maxlength"
                :placeholder="'开始日期'"
                :placeholderStyle="placeholderStyle"
                :style="externalStyle"
                :value="customInput ? inputValue : initValue"
                v-else
            ></textarea>
        </block>
        <v
            @tap.native.stop.prevent="handleType"
            :class="(inputType === 'input' ? 'aeu' : '') + ' inputarea-class'"
            :style="emptyInputValue || (!inputValue && !initValue) ? placeholderStyle : ''"
            v-else
        >
            {{ emptyInputValue || (!inputValue && !initValue) ? placeholder : inputValue || initValue }}
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    externalClasses: ['inputarea-class'],
    p: {
        inputType: [0, 'input'],
        switchType: [0, 'typing'],
        externalStyle: [0, ''],
        extTyping: [2, false],
        customInput: [2, false],
        initValue: [0, ''],
        inputValue: [
            0,
            '',
            function (t) {
                var e = !t;
                if (e !== this.emptyInputValue) {
                    this.s({
                        emptyInputValue: e
                    });
                }
            }
        ],
        placeholder: [0, ''],
        placeholderStyle: [0, ''],
        autoHeight: [2, false],
        cursorSpacing: [1, 0],
        maxlength: [1, 140],
        focus: [2, false],
        autoFocus: [2, false],
        adjustPosition: [2, true],
        type: [0, 'text'],
        disableDefaultPadding: [2, false],
        alwaysEmbed: [2, false],
        disabled: [2, false]
    },
    d: {
        typing: false,
        innerFocus: false,
        emptyInputValue: false
    },
    m: {
        handleType() {
            var { focus: t, autoFocus: e, disabled: a } = this;
            this.t('onTap', {
                disabled: a
            });
            a ||
                this.s({
                    typing: true,
                    innerFocus: e || t
                });
        },
        input(t) {
            var e = t.detail.value;
            this.s({
                inputValue: e,
                emptyInputValue: !e
            });
            this.t('input', {
                value: e
            });
        },
        blur(e) {
            var a = (0, t.dX)(e.detail.value);
            this.s({
                typing: false,
                innerFocus: false
            });
            this.t('blur', {
                value: a
            });
        },
        confirm(e) {
            var a = (0, t.dX)(e.detail.value);
            this.s({
                typing: false,
                innerFocus: false
            });
            this.t('confirm', {
                value: a
            });
        },
        focus(e) {
            var { type: a } = (0, t.g)(e);
            if ('typing' === a) {
                this.s({
                    typing: true
                });
            }
        },
        pY(e) {
            (0, t.az)({
                name: 'textarea_rendererror',
                error: e,
                errorCode: 17799998
            });
        }
    }
});
</script>
<style>
.aeu {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
