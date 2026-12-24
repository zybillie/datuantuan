<template>
    <view>
        <p show slow @close="close" title="预约卡券使用时间">
            <v class="gk" slot="body">
                <v class="m2">
                    <v class="gp"></v>
                    <v>选择时间后需团长审核，有问题请与团长沟通</v>
                </v>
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
                <v class="bu5">
                    <v @tap.native="qt" class="btn">确定申请</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import __wtu_imp_p from '../../b7/c';
import __wtu_imp_t from '../../b4/a/a';
import __wtu_imp_a from '../../bv/e';
var t = require('../../../c');
require('../../../n/bh/a');
var e = (t, e) => (e || []).indexOf(t);
var n = () => {
    var e = (0, t.cX)();
    return {
        year: e.year,
        month: e.month + 1,
        day: e.date
    };
};
(0, t.p)({
    p: {
        parentOrderSn: [0, '']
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
            var { year: r, month: a, day: s } = n();
            var i = Array.from(
                {
                    length: 50
                },
                (t, e) => r + e
            );
            var o = Array.from(
                {
                    length: 13 - a
                },
                (t, e) => a + e
            );
            var d = Array.from(
                {
                    length: (0, t.cY)(r, a - 1) - s
                },
                (t, e) => s + e + 1
            );
            this.s({
                yearOptions: i,
                monthOptions: o,
                dayOptions: d,
                selectedIdxs: [e(r, i), e(a, o), e(s + 1, d)]
            });
        },
        close() {
            this.t('close');
        },
        handleChange(e) {
            var r;
            var a;
            var { year: s, month: i, day: o } = n();
            var { yearOptions: d, monthOptions: h } = this;
            var { value: l } = (0, t.g)(e);
            var [m, p, y] = l || {};
            var c = d[m] === s;
            a =
                (r = c
                    ? Array.from(
                          {
                              length: 13 - i
                          },
                          (t, e) => i + e
                      )
                    : Array.from(
                          {
                              length: 12
                          },
                          (t, e) => e + 1
                      ))[p] === i && c
                    ? Array.from(
                          {
                              length: (0, t.cY)(s, i - 1) - o
                          },
                          (t, e) => o + e + 1
                      )
                    : Array.from(
                          {
                              length: (0, t.cY)(d[m], h[p] - 1)
                          },
                          (t, e) => e + 1
                      );
            var u = Math.min(y, a.length - 1);
            var O = Math.min(p, r.length - 1);
            this.s(
                {
                    dayOptions: a,
                    monthOptions: r
                },
                () => {
                    this.s({
                        selectedIdxs: [m, O, u]
                    });
                }
            );
        },
        qs: (0, t._)(function (e) {
            var that = this;
            var { parentOrderSn: r } = that || {};
            return (0, t.f)(
                that.$baseRequest({
                    url: '/api/ktt_order/customer/modify/apply_appointment_time',
                    $c: true,
                    $s: true,
                    data: {
                        parentOrderSn: r,
                        endTime: e
                    }
                }),
                function (t) {
                    if (null == t ? void 0 : t.success) {
                        that.t('update', {
                            parentOrderSn: r
                        });
                        that.$showToast({
                            title: '申请成功'
                        });
                    }
                }
            );
        }),
        qt: (0, t._)(function () {
            var that = this;
            var { yearOptions: n, monthOptions: r, dayOptions: a, selectedIdxs: s } = that || {};
            var [i, o, d] = s || [];
            var h = null == n ? void 0 : n[i];
            var l = null == r ? void 0 : r[o];
            var m = null == a ? void 0 : a[d];
            if ((0, t.e2)(h) && (0, t.e2)(l) && (0, t.e2)(m)) {
                var p = (0, t.dA)(h, l - 1, m);
                return (0, t.f)(that.qs('' + p), function () {
                    that.t('close');
                });
            }
        })
    }
});
</script>
<style></style>
