<template>
    <view>
        <v class="gk">
            <v @tap.native="handleType" :class="'dn9 input-class ' + (value ? '' : 'aam')" :style="value ? '' : placeholderStyle" v-if="!focus && !typing && !extTyping">
                {{ viewValue === '' || viewValue === null ? placeholder : viewValue }}
            </v>
            <input
                @blur="handleBlur"
                @confirm="handleConfirm"
                @focus="handleFocus"
                @input="handleInput"
                @tap="handleBeforeFocus"
                class="dn9 input-class"
                :cursorSpacing="cursorSpacing"
                :disabled="disabled"
                :focus="focus"
                :maxlength="maxlength"
                :placeholder="'开始日期'"
                placeholderClass="aam"
                :placeholderStyle="placeholderStyle"
                :type="type"
                :value="startDate"
                v-else
            />
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
require('../../../n/bh/a');
(0, t.p)({
    b: [
        {
            data() {
                return {
                    typing: false
                };
            },
            props: {
                focus: {
                    type: Boolean,
                    value: false
                },
                placeholderStyle: {
                    type: String,
                    value: ''
                },
                value: {
                    type: String,
                    value: '',
                    observer(e) {
                        this.setData({
                            viewValue: e
                        });
                    }
                },
                placeholder: {
                    type: String,
                    value: ''
                },
                disabled: {
                    type: Boolean,
                    value: false
                },
                disableMessage: {
                    type: String,
                    value: ''
                },
                maxlength: {
                    type: Number,
                    value: 140
                },
                type: {
                    type: String,
                    value: 'text'
                },
                cursorSpacing: {
                    type: Number,
                    value: 40
                }
            },
            methods: {
                handleInput(e) {
                    var a = e.detail;
                    (0, t.c5)(this, 'viewValue', a.value);
                    this.$emit('input', {
                        detail: a
                    });
                },
                handleBlur(e) {
                    this.setData({
                        typing: false,
                        viewValue: e.detail.value,
                        focus: false
                    });
                    this.$emit('blur', {
                        detail: e.detail
                    });
                },
                handleConfirm(e) {
                    this.$emit('confirm', {
                        detail: e.detail
                    });
                },
                handleFocus(e) {
                    this.setData({
                        typing: true
                    });
                    this.$emit('focus', {
                        detail: e.detail
                    });
                },
                handleType() {
                    var { disableMessage: e, disabled: a } = this;
                    if (a) {
                        if (e) {
                            (0, t.h)({
                                title: e,
                                icon: 'none'
                            });
                        }
                    } else {
                        this.setData({
                            focus: true
                        });
                    }
                },
                handleBeforeFocus() {
                    var { disableMessage: e, disabled: a } = this;
                    if (a && e) {
                        (0, t.h)({
                            title: e,
                            icon: 'none'
                        });
                    }
                }
            }
        }
    ],
    externalClasses: ['input-class'],
    p: {
        extTyping: [2, true],
        type: [0, 'text']
    },
    d: {},
    m: {
        handleBlur(t) {
            var a = t.detail;
            var i = a.value;
            var l = i;
            var { type: s } = this;
            if ('number' === s && i) {
                l = parseInt(i, 10);
            }
            this.s({
                typing: false,
                focus: false
            });
            this.t(
                'blur',
                e(
                    e({}, a),
                    {},
                    {
                        value: l,
                        originValue: i
                    }
                )
            );
        }
    }
});
</script>
<style>
.gk {
    height: 1.4em;
    width: 100%;
}
.dn9 {
    height: 100%;
    line-height: 1.6;
    overflow: hidden;
    white-space: nowrap;
}
.aam {
    color: #9c9c9c;
    line-height: 1.4;
}
</style>
