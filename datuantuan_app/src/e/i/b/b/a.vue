<template>
    <view>
        <picker-view immediateChange @change="handleChange" class="bs_" :value="selectedIdxs">
            <picker-view-column>
                <v class="bu4" v-for="(item, index) in yearOptions" :key="index">{{ item }}年</v>
            </picker-view-column>
            <picker-view-column>
                <v class="bu4" v-for="(item, index) in monthOptions" :key="index">{{ item }}月</v>
            </picker-view-column>
            <picker-view-column>
                <v class="bu4" v-for="(item, index) in dayOptions" :key="index">{{ item }}日</v>
            </picker-view-column>
        </picker-view>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../bv/e';
var t = require('../../../../c');
require('../../../../n/bh/a');
var e = (t) => ('0' + t).slice(-2);
var i = (t, e) => (e || []).indexOf(t);
(0, t.p)({
    p: {
        initDateStr: [
            0,
            '',
            function () {
                this.init();
            }
        ]
    },
    d: {
        yearOptions: [],
        monthOptions: [],
        dayOptions: [],
        selectedIdxs: [0, 0, 0]
    },
    lifetimes: {
        attached() {
            this.init();
        }
    },
    m: {
        init() {
            var { initDateStr: e } = this;
            var n = e || t.N.formatTime(Date.now(), 'YYYY-MM-dd');
            var s = (0, t.cX)(n);
            var a = s.year;
            var r = s.month + 1;
            var h = s.date;
            var d = Array.from(
                {
                    length: 101
                },
                (t, e) => 2000 + e
            );
            var o = Array.from(
                {
                    length: 12
                },
                (t, e) => e + 1
            );
            var l = Array.from(
                {
                    length: (0, t.cY)(a, r - 1)
                },
                (t, e) => e + 1
            );
            this.s({
                yearOptions: d,
                monthOptions: o,
                dayOptions: l,
                selectedIdxs: [i(a, d), i(r, o), i(h, l)]
            });
        },
        handleChange(i) {
            var { yearOptions: n, monthOptions: s, dayOptions: a } = this;
            var { value: r } = (0, t.g)(i);
            var [h, d, o] = r;
            var l = Array.from(
                {
                    length: (0, t.cY)(n[h], s[d] - 1)
                },
                (t, e) => e + 1
            );
            var c = Math.min(o, l.length - 1);
            if (l.length !== a.length) {
                this.s(
                    {
                        dayOptions: l
                    },
                    () => {
                        this.s({
                            selectedIdxs: [h, d, c]
                        });
                    }
                );
            } else {
                this.s({
                    selectedIdxs: [h, d, c]
                });
            }
            this.t('change', {
                value: n[h] + '-' + e(s[d]) + '-' + e(l[c])
            });
        }
    }
});
</script>
<style></style>
