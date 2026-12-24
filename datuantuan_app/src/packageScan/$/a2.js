Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.u = void 0;
var e = require('../../c');
var n = require('./j3.js');
require('../../n/bh/a');
exports.u = (0, e._)(function (t) {
    var { checkBSignin: r = false, scene: o = 'unknow' } = void 0 === t ? {} : t;
    return (0, e.f)(
        (0, e.kF)().catch((n) => {
            throw (
                (54008 === (0, e.k)(n, 'detail.error_code') ||
                    (0, e.h)({
                        title: '登录繁忙，请稍后重试。',
                        icon: 'none'
                    }),
                (0, e.aJ)({
                    msg: o + ' cLogin fail',
                    e: n
                }),
                n)
            );
        }),
        function (t) {
            var {
                main: { bUserInfo: i = {} }
            } = e.aR.getState && e.aR.getState();
            return (0, e.n)(
                (0, e.o)(
                    function () {
                        return (0, e.D)(function () {
                            return i.mallId ? (0, e.a8)((0, e.bw)(t)) : (0, e.a8)((0, n.c)(t));
                        });
                    },
                    function (n) {
                        (0, e.aJ)({
                            e: n,
                            msg: o + ' bLogin fail',
                            data: {
                                hasMall: !!i.mallId
                            }
                        });
                        if (r) {
                            throw (
                                ((0, e.h)({
                                    title: '登录错误，请稍后重试！',
                                    icon: 'none'
                                }),
                                n)
                            );
                        }
                    }
                ),
                function (n) {
                    (0, e.aB)({
                        msg: o + ' cLogin success',
                        userInfo: t
                    });
                    return t;
                }
            );
        }
    );
});
