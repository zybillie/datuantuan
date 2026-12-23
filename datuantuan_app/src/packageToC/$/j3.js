Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.c = void 0;
var e = require('../../@babel/runtime/w');
var r = require('../../c');
require('../../n/bh/a');
var t = require('./ja.js');
exports.c = (0, r._)(function (o) {
    return (0, r.o)(
        function () {
            r.J.trigger('protocolDialogAction', true);
            return (0, r.f)(
                (0, r.b)(
                    e(
                        e({}, r.ht),
                        {},
                        {
                            noNeedProxy: true
                        }
                    )
                ).catch((e) => Promise.reject(e)),
                function (e) {
                    return (0, r.f)(
                        (0, r.b)(t.b).catch(() => ({})),
                        function (t) {
                            var o = Object.assign({}, e.result || {}, t.result || {});
                            if (o && o.token) {
                                r.J.trigger('bSignIn', {
                                    token: o.token,
                                    hasMall: true,
                                    mallId: o.mallId || ''
                                });
                            }
                        }
                    );
                }
            );
        },
        function (e) {
            if (400030 === e.errorCode) {
                var {
                    main: { userInfo: t = {} }
                } = r.aR.getState && r.aR.getState();
                var n = o || {
                    access_token: t.access_token
                };
                return (0, r.bw)(n);
            }
            var i = 54003 === e.errorCode ? '系统繁忙，请联系客服' : e.errorMsg || '发布失败，请联系客服';
            (0, r.h)({
                title: i,
                icon: 'none'
            });
            return Promise.reject(e);
        }
    );
});
