<template>
    <view>
        <v class="s1" :style="wrapStyle" v-if="showStaus || (noFilter && checkItems.length)">
            <v @tap.native="checkboxChange" class="gs">
                <v class="gt" v-if="!checked && !hasChecked && toast">{{ toast }}</v>
                <v :class="'r8 ' + (checked ? '' : 's4') + ' ' + (bigClass ? 's3' : '')" :style="checkboxStyle"></v>
                <v :class="'s2 ' + (bigClass ? 's3' : '')" :style="agreementTextStyle">
                    <text style="color: #9b9b9b">我已阅读并同意</text>
                    <text
                        @tap.stop.prevent="read"
                        :data-type="item"
                        style="color: #07c160"
                        v-if="noFilter || !protocolStaus[item]"
                        v-for="(item, index) in checkItems"
                        :key="index"
                    >
                        {{ PROTOCOL_NAME[item] }}
                    </text>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    b: [e.a4],
    p: {
        checkItems: [
            4,
            e.c9,
            function (e, t) {
                (e.length === t.length && (e || []).every((e) => (t || []).includes(e))) || this.updateStatus();
            }
        ],
        noFilter: [2, false],
        wrapStyle: [0, ''],
        checkboxStyle: [0, ''],
        agreementTextStyle: [0, ''],
        checked: [2, false],
        bigClass: [2, false],
        noNeedProxy: [2, false],
        isB: [2, true]
    },
    d: {
        protocolStaus: {},
        showStaus: false,
        PROTOCOL_NAME: e.cv,
        toast: '',
        hasChecked: false
    },
    lifetimes: {
        attached() {
            this.updateStatus();
        }
    },
    m: {
        updateStatus: (0, e._)(function () {
            var that = this;
            if (that.$currentPage) {
                var { checkItems: a, noNeedProxy: s, isB: c } = that;
                return (0, e.f)(s ? (0, e.cx)() : that.getBUserDataInfo(), function (s) {
                    that.bUserInfo = s;
                    if (!a || 0 === a.length || !that.bUserInfo) {
                        that.s({
                            showStaus: false
                        });
                        return void that._checkboxChange(true);
                    }
                    var h = {};
                    a.forEach((a) => {
                        var s = !!(0, e.k)(that.bUserInfo, e.cw[a] + '.' + [c ? 'statusForB' : 'statusForC']);
                        h[a] = s;
                    });
                    var o = Object.values(h).some((e) => !e);
                    that.s({
                        protocolStaus: h,
                        showStaus: o,
                        toast: ''
                    });
                    that._checkboxChange(!o);
                });
            }
        }),
        read(t) {
            var { type: a } = (0, e.g)(t);
            (0, e.a5)(a);
        },
        checkboxChange() {
            var e = !this.checked;
            this.s({
                checked: e,
                hasChecked: true
            });
            this._checkboxChange(e);
        },
        _checkboxChange(t) {
            var { checkItems: a } = this;
            var s = (0, e.a7)(a, this.bUserInfo, this.isB);
            this.t('checkboxChange', {
                value: t,
                notAgreeToast: '请阅读并同意' + e.cv[s[0]] + (s.length > 1 ? '等' : ''),
                needAgreeProtocols: s
            });
        }
    }
});
</script>
<style></style>
