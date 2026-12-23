<template>
    <view>
        <v class="dp external-class">
            <text class="other-wrapper-class" v-if="preText">{{ preText }}</text>
            <slot name="preText"></slot>
            <block v-if="showTime">
                <text class="d1 a1y time-wrapper-class" v-if="showDay && day">{{ day }}天</text>
                <block v-if="showHour">
                    <text class="d1 hhe time-wrapper-class">{{ showDay ? hour : allHour }}</text>
                    <text class="v0 other-wrapper-class">:</text>
                </block>
                <text class="d1 hhf time-wrapper-class">{{ min }}</text>
                <text class="v0 other-wrapper-class">:</text>
                <text class="d1 epg time-wrapper-class">{{ sec }}</text>
            </block>
            <text v-if="afterText">{{ afterText }}</text>
        </v>
    </view>
</template>

<script>import __wtu_imp_a from '../bv/e';
var e = require('../../c');
function t(e) {
    return Object.prototype.toString.call(e);
}
function r(e, a, s, o, i) {
    var n = t(e);
    if (n === t(a)) {
        if (e !== a) {
            if (
                1 === i ||
                ['[object Object]', '[object Array]'].indexOf(n) < 0 ||
                ('[object Object]' === n && Object.keys(a).length < 1) ||
                ('[object Array]' === n && a.length < 1)
            )
                o[s] = a;
            else if ('[object Object]' === n)
                for (var c = Object.keys(a), l = 0; l < c.length; l++) {
                    var h = c[l];
                    if (h) {
                        r(e[h], a[h], s + '.' + h, o, i - 1);
                    }
                }
            else if ('[object Array]' === n) {
                if (a.length < e.length) {
                    return void (o[s] = a);
                }
                for (var f = 0; f < e.length; f++) {
                    r(e[f], a[f], s + '[' + f + ']', o, i - 1);
                }
                for (; f < a.length; f++) {
                    o[s + '[' + f + ']'] = a[f];
                }
            }
        }
    } else {
        o[s] = a;
    }
}
function a(e) {
    var t = (function (e, t) {
        for (var a = Object.keys(e), s = Object.keys(t), o = {}, i = 0; i < a.length; i++) {
            var n = a[i];
            var c = e[n];
            var l = t[n];
            if (n && s.indexOf(n) > -1 && l !== c) {
                r(c, l, n, o, 2);
            }
        }
        return Object.keys(o).length > 0 && o;
    })(this, e);
    if (t) {
        this.setData(t);
    }
}
(0, e.p)({
    options: {
        multipleSlots: true
    },
    b: [e.du],
    externalClasses: ['external-class', 'time-wrapper-class', 'other-wrapper-class'],
    p: {
        showDay: [2, false],
        showHour: [2, true],
        customTexts: [4, []]
    },
    d: {
        showTime: true,
        preText: '',
        afterText: '',
        customMax: 1 / 0
    },
    m: {
        handleTimeChange(t) {
            var { milliSeconds: r } = t;
            var { customTexts: s, customMax: o } = this;
            if (s && s.length) {
                for (var i = 0, n = s.length; i < n; i++) {
                    var { min: c = 0, max: l = 1 / 0, preText: h = '', afterText: f = '', showTime: m = false, formatTime: u = '' } = s[i];
                    if (r >= c && r < l) {
                        if (o !== l) {
                            this.t('onCustomTimeChange', {
                                milliSeconds: r
                            });
                        }
                        return void a.call(this, {
                            preText: '' + h + (0, e.dv)(r / 1000, u),
                            afterText: f,
                            showTime: m,
                            customMax: l
                        });
                    }
                }
                a.call(this, {
                    preText: '',
                    afterText: '',
                    showTime: true
                });
            }
        }
    }
});
</script>
<style></style>
