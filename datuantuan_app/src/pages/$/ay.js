Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.c = function (i) {
    var { otherIsB: n = true, userNo: u = '' } = i;
    return (0, r.b)(
        e(
            e({}, t.g),
            {},
            {
                data: {
                    specified_user_no: u,
                    specified_user_type: n ? 9 : 10
                }
            }
        )
    ).then((e) => e.result);
};
exports.g = void 0;
var e = require('../../@babel/runtime/w');
var r = require('../../c');
var t = require('./jm.js');
exports.g = (0, r._)(function (e, t) {
    var that = this;
    if (!that.p) {
        throw new Error('请调用callThis');
    }
    var n = (0, r.g5)();
    return (0, r.d)(
        function () {
            if ((n && n !== e) || (!n && e !== t)) {
                that.p(e);
                return (0, r.a8)(
                    (0, r.aj)({
                        title: '已为您切换为当前团长的身份',
                        icon: 'none',
                        image: '',
                        duration: 2000
                    })
                );
            }
        },
        function () {
            (0, r.O)({
                url: r.L.chatCenter
            });
        }
    );
});
