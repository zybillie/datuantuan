Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.p = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var r = require('../../c');
var t = {
    data: {
        kttIsAgree: false,
        bUserInfo: {}
    }
};
var o = {
    cY: (0, r._)(function () {
        var that = this;
        var { kttIsAgree: t } = that;
        return (0, r.f)(
            !t && that.checkProtocol(true, r.c9, false),
            function (r) {
                return !((!t && !r) || (that.signProtocol(true, true), 0));
            },
            !!t
        );
    })
};
exports.a = e(
    e(
        {
            mixins: [r.fZ]
        },
        t
    ),
    o
);
exports.p = (0, r.b$)(
    e(
        e(
            {
                b: [r.f$]
            },
            t
        ),
        {},
        {
            m: o
        }
    )
);
