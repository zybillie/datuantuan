Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.r = exports.l = exports.a = exports.B = void 0;
var e = require('../../@babel/runtime/w');
var r = require('../../@babel/runtime/a');
var i = require('../../c');
var t = require('./jw.js');
var n = require('./j1.js');
var o = require('./a1.js');
var u = (exports.a = {
    ACTIVITY: 1,
    ORDER_CHECKOUT: 2
});
var a = (exports.B = {
    VISIT: 1,
    ADD_TO_CART: 2,
    CHECKOUT: 3,
    SUBSCRIBE: 4,
    POSTER_ORDER: 5
});
var l = r(r(r(r({}, a.VISIT, '查看团购'), a.ADD_TO_CART, '参与团购'), a.CHECKOUT, '跟团下单'), a.SUBSCRIBE, '');
exports.l = (0, i._)(function (r, n) {
    var a;
    var v;
    var d;
    var c;
    var _;
    var s;
    var b;
    var p;
    var { bubbleScene: T = u.ACTIVITY, needCutName: f = false } = void 0 === n ? {} : n;
    var that = this;
    if (r) {
        return (0, i.f)((0, i.cP)(2000), function () {
            var n = {
                scene_type: T,
                activity_no: r
            };
            if (
                (null === (v = null === (a = that.$currentPage) || void 0 === a ? void 0 : a.$query) || void 0 === v ? void 0 : v._x_open_g_id) &&
                'undefined' !== (null === (c = null === (d = that.$currentPage) || void 0 === d ? void 0 : d.$query) || void 0 === c ? void 0 : c._x_open_g_id)
            ) {
                n.gid = null === (s = null === (_ = that.$currentPage) || void 0 === _ ? void 0 : _.$query) || void 0 === s ? void 0 : s._x_open_g_id;
            }
            return (0, i.f)(
                (0, i.b)(
                    e(
                        e({}, t.q),
                        {},
                        {
                            data: n
                        }
                    )
                ).catch(i.e),
                function (r) {
                    if (null === (b = null == r ? void 0 : r.result) || void 0 === b ? void 0 : b.bubbles) {
                        var t = Math.floor((null === (p = null == r ? void 0 : r.result) || void 0 === p ? void 0 : p.serverTime) / 1000);
                        that.setData({
                            bubbleList: (r.result.bubbles || []).map((r) => {
                                var n = ((r, t) => {
                                    var { actionType: n, timeMillis: o, userInfo: u } = r || {};
                                    var a = i.N.timeSpan(Math.floor((o || 1000) / 1000), t) || '';
                                    a = '0秒' === a ? '1秒' : a;
                                    return e(
                                        e({}, r),
                                        {},
                                        {
                                            avatar: (u && u.avatar) || '',
                                            nickname: (u && u.nickname) || '',
                                            timeStr: a,
                                            actionStr: l[n] || ''
                                        }
                                    );
                                })(r, t);
                                if (f) {
                                    Object.assign(n, {
                                        cutNickName: (0, o.g)(n.nickname, 3.5)
                                    });
                                }
                                return n;
                            })
                        });
                    }
                }
            );
        });
    }
});
exports.r = (0, i._)(function (r) {
    if (r) {
        return (0, i.a8)(
            (0, i.b)(
                e(
                    e({}, n.r),
                    {},
                    {
                        data: {
                            action_type: a.ADD_TO_CART,
                            activity_no: r
                        }
                    }
                )
            ).catch(i.e)
        );
    }
});
