Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.h = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var i = require('../../c');
var t = [1201, 1202, 1203, 1204, 1205];
var r = [1206, 1207, 1208];
var s = [1209, 1210];
var a = {
    baseList: [],
    coreList: [],
    serviceList: []
};
var o = {
    cq() {
        var { baseList: e, coreList: i, serviceList: t } = this;
        return {
            supplyRepuDataShowType: [...e, ...i, ...t].map((e) => e.id)
        };
    },
    cr(i) {
        var a = i.reduce(
            (i, t) => (
                (i[t.id] = (function (i) {
                    var t = parseFloat(i.num || '') || 0;
                    var r = '';
                    var s = i.baseUnit;
                    t < 10000 ||
                        (t < 100000000
                            ? ((t = parseInt(String(t / 10000))), (r = '万'), 1202 === i.id && t >= 10 && (s += '+'))
                            : ((t = parseFloat((t / 100000000).toFixed(2))), (r = '亿')));
                    return e(
                        e({}, i),
                        {},
                        {
                            suffixNum: '' + (i.numPrefix || '') + t,
                            suffixUnit: r + s
                        }
                    );
                })(t)),
                i
            ),
            {}
        );
        this.originBaseList = t.map((e) => a[e]).filter((e) => !!e);
        this.originCoreList = r.map((e) => a[e]).filter((e) => !!e);
        this.originServiceList = s.map((e) => a[e]);
        var o = this.originBaseList.filter((e) => !!e.selected);
        var n = this.originCoreList.filter((e) => !!e.selected);
        var c = this.originServiceList.filter((e) => !!e).filter((e) => !!e.selected);
        this.setData({
            baseList: o,
            coreList: n,
            serviceList: c
        });
    }
};
exports.h = e(
    {
        data: a
    },
    o
);
exports.a = (0, i.b$)({
    d: a,
    initProperties: {
        originBaseList: [],
        originCoreList: [],
        originServiceList: []
    },
    m: o
});
