Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = function (e) {
    var o;
    var l;
    var s;
    var d;
    var v;
    var p = r(
        r(
            r(
                r({}, i.f1.page_sn, {
                    orderSuccessDialogShareEle: 1339927,
                    CHECKOUT_SUBMIT_BTN: 4974365,
                    QUICK_CHECKOUT_PANEL: 4974325,
                    BUY_FOR_RELATIVE_ADDRESS: 5588351
                }),
                i.f3.page_sn,
                i.a1
            ),
            t.O.page_sn,
            n.t
        ),
        u.M.page_sn,
        a.t
    );
    if (null === (l = null === (o = null == this ? void 0 : this) || void 0 === o ? void 0 : o.trackingInfo) || void 0 === l ? void 0 : l[e]) {
        return null === (d = null === (s = null == this ? void 0 : this) || void 0 === s ? void 0 : s.trackingInfo) || void 0 === d ? void 0 : d[e];
    }
    if (null === (v = null == this ? void 0 : this.$currentPage) || void 0 === v ? void 0 : v.pageProperties) {
        var { page_sn: g } = this.$currentPage.pageProperties;
        return (0, i.k)(p, g + '.' + e) || '';
    }
    return '';
};
exports.l = void 0;
var e = require('../../@babel/runtime/w');
var r = require('../../@babel/runtime/a');
var i = require('../../c');
var t = require('./fy.js');
var u = require('./fx.js');
var n = require('./av.js');
var a = require('./au.js');
var o = require('./ip.js');
exports.l = () =>
    (0, i.b)(e({}, o.g))
        .then((e) => (null == e ? void 0 : e.result))
        .catch(i.e);
