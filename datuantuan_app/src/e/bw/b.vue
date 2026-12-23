<template>
    <view>
        <v class="aec" :style="markStyle">{{ markText }}</v>
    </view>
</template>

<script>
import __wtu_imp_a from '../bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../@babel/runtime/y');
var r = require('../../c');
var a = ['markStyle', 'imgWidthRpx'];
var i = function (e) {
    var r = void 0 === e ? {} : e;
    var { markStyle: i = '', imgWidthRpx: m } = r;
    var l = t(r, a);
    var n = i.split(';').reduce((e, t) => {
        var r = t.split(':').map((e) => e.trim());
        if (2 === r.length) {
            e[r[0]] = r[1];
        }
        return e;
    }, l || {});
    if (m && 160 !== m) {
        var o = m / 160;
        n.transform = (n.transform || '') + ' scale(' + o + ', ' + o + ')';
    }
    return Object.keys(n).reduce((e, t) => (n[t] ? e + (t + ':') + n[t] + ';' : e), '');
};
(0, r.p)({
    p: {
        imgWidthRpx: [1, 184],
        markInfo: [
            3,
            {},
            function () {
                this.init();
            }
        ],
        defaultMarkInfo: [3, {}],
        defaultThemeInfo: [3, {}]
    },
    d: {
        markText: '',
        markStyle: ''
    },
    lifetimes: {
        attached() {
            this.init();
        }
    },
    m: {
        init() {
            var t;
            var a;
            var { imgWidthRpx: m, markInfo: l, defaultMarkInfo: n, defaultThemeInfo: o } = this;
            var { markType: u, markText: d, defaultText: k, markStyle: f, fontColor: s, bgColor: h, markImg: c } = e(e(e({}, n), o), l);
            u === r.dW.OFFICIAL
                ? this.s({
                      markStyle: i({
                          markStyle: f,
                          imgWidthRpx: m,
                          'background-image': c ? 'url(' + (0, r.u)(c) + ')' : ''
                      }),
                      markText: ''
                  })
                : this.s({
                      markStyle: i({
                          markStyle: f,
                          imgWidthRpx: m,
                          color: s || '',
                          'background-image': c
                              ? ((t = c), (a = h), t && a ? 'url("' + t.replace("fill=''", "fill='" + encodeURIComponent(a) + "'") + '")' : 'url("' + t + '")')
                              : ''
                      }),
                      markText: d || k || ''
                  });
        }
    }
});
</script>
<style></style>
