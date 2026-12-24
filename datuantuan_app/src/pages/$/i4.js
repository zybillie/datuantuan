Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.q = function (t) {
    if (void 0 === t) {
        t = {};
    }
    return (0, r.b)(
        e(
            e(
                {
                    url: '/api/ktt_shop/shop_query/weak_auth/query_shop_for_customer'
                },
                t
            ),
            {},
            {
                $c: true,
                $s: true,
                pathParam: true,
                $e: true
            }
        )
    )
        .then(function (e) {
            if (void 0 === e) {
                e = {};
            }
            return e.result;
        })
        .catch(
            (0, r._)(function (e) {
                var { errorCode: t, errorMsg: n } = e;
                return (0, r.d)(
                    function () {
                        if (41005 === t && n) {
                            return (0, r.f)(
                                (0, r.eQ)({
                                    content: n,
                                    showCancel: false,
                                    confirmText: '知道了'
                                }),
                                function (e) {
                                    if (e.confirm) {
                                        (0, r.bk)({
                                            url: r.L.index
                                        });
                                    }
                                }
                            );
                        }
                        (0, r.h)({
                            title: n || '网络异常，请重试~'
                        });
                    },
                    function () {
                        return Promise.reject(e);
                    }
                );
            })
        );
};
var e = require('../../@babel/runtime/w');
var r = require('../../c');
