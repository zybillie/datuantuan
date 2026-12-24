Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.c = function (r) {
    var { name: a } = r;
    if (!a) {
        throw new Error('`name` is a required option for createSlice');
    }
    var n;
    var o = 'function' == typeof r.initialState ? r.initialState : c((n = r.initialState)) ? (0, t.createNextState)(n, () => {}) : n;
    var i = r.reducers || {};
    var u = Object.keys(i);
    var f = {};
    var d = {};
    var s = {};
    function l(a) {
        var [n = {}, i = [], c] =
            'function' == typeof r.extraReducers
                ? (function (e, t) {
                      var r;
                      var a = {};
                      var n = [];
                      var o = {
                          addCase(e, t) {
                              var r = 'string' == typeof e ? e : e.type;
                              if (r in a) {
                                  throw new Error('addCase cannot be called with two reducers for the same action type');
                              }
                              a[r] = t;
                              return o;
                          },
                          addMatcher: (e, t) => (
                              n.push({
                                  matcher: e,
                                  reducer: t
                              }),
                              o
                          ),
                          addDefaultCase: (e) => ((r = e), o)
                      };
                      e(o, t);
                      return [a, n, r];
                  })(r.extraReducers, a)
                : [r.extraReducers];
        var u = e(e({}, n), d);
        return (0, t.createReducer)(o, (e) => {
            for (var t in d) {
                e.addCase(a + '/' + t, u[t]);
            }
            for (var r in n) {
                e.addCase(r, u[r]);
            }
            for (var o of i) {
                e.addMatcher(o.matcher, o.reducer);
            }
            if (c) {
                e.addDefaultCase(c);
            }
        });
    }
    u.forEach((e) => {
        var r;
        var n;
        var o = i[e];
        var c = a + '/' + e;
        'reducer' in o ? ((r = o.reducer), (n = o.prepare)) : (r = o);
        f[e] = r;
        d[c] = r;
        var u = function (e) {
            return n ? (0, t.createAction)(e + '/' + c, n) : (0, t.createAction)(e + '/' + c);
        };
        u.isPageAction = true;
        s[e] = u;
    });
    var p = {};
    return {
        name: a,
        makeReducer: (e) =>
            function (t, r) {
                p[e] || (p[e] = l(e));
                return p[e](t, r);
            },
        makeActions: s,
        caseReducers: f,
        getInitialState: (e) => (p[e] || (p[e] = l(e)), p[e].getInitialState(e)),
        getStaticInitialState: () => ('function' == typeof o ? o() : o),
        isPageReducer: true
    };
};
var e = require('../../@babel/runtime/w');
var t = require('@ktt/redux-kit');
var r = 'undefined' != typeof Symbol && 'symbol' == typeof Symbol('x');
var a = Object.prototype.constructor.toString();
var n = r ? Symbol.for('immer-draftable') : '__$immer_draftable';
var o = 'undefined' != typeof Map;
var i = 'undefined' != typeof Set;
function c(e) {
    var t;
    return (
        !!e &&
        ((function (e) {
            if (!e || 'object' != typeof e) {
                return false;
            }
            var t = Object.getPrototypeOf(e);
            if (null === t) {
                return true;
            }
            var r = Object.hasOwnProperty.call(t, 'constructor') && t.constructor;
            return r === Object || ('function' == typeof r && Function.toString.call(r) === a);
        })(e) ||
            Array.isArray(e) ||
            !!e[n] ||
            !!(null === (t = e.constructor) || void 0 === t ? void 0 : t[n]) ||
            (o && e instanceof Map) ||
            (function (e) {
                return i && e instanceof Set;
            })(e))
    );
}
