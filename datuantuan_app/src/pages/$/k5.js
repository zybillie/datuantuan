Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.c = void 0;
var e = require('../../@babel/runtime/w');
var r = require('../../c');
var t = require('./iq.js');
exports.c = (u) =>
    (0, r.b)(
        e(
            e({}, t.g),
            {},
            {
                data: {
                    parentOrderSn: u
                }
            }
        )
    )
        .then((e) => {
            var r;
            return null === (r = null == e ? void 0 : e.result) || void 0 === r ? void 0 : r.success;
        })
        .catch(() => true);
