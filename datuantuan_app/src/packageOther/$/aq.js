Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.i = function (i, n) {
    return (0, a.b$)({
        definitionFilter(e) {
            if (!(0, a.aE)(i)) {
                for (var t = {}, r = Object.keys(i), s = 0; s < r.length; s++) {
                    var c = r[s];
                    if (i[c].isPageReducer) {
                        t[c] = i[c].getStaticInitialState();
                    }
                }
                e.initialState = t;
            }
            if (!(0, a.aE)(n)) {
                for (var o = {}, u = Object.keys(n), h = 0; h < u.length; h++) {
                    var d = u[h];
                    o[n[d].name] = n[d].getInitialState();
                }
                e.initialSliceState = o;
            }
        },
        lifetimes: {
            attached() {
                if (this.pageProperties && this.isPageV2) {
                    if (!(0, a.aE)(i)) {
                        for (var s = this.wxPageId, c = {}, o = Object.keys(i), u = 0; u < o.length; u++) {
                            var h = o[u];
                            if (i[h].isPageReducer) {
                                var d = i[h].makeReducer;
                                c[h] = d(s);
                            } else {
                                c[h] = i[h];
                            }
                        }
                        if (o.length) {
                            a.aR.batchInjectReducer(e({}, s, (0, t.combineReducers)(c)));
                        }
                    }
                    if (!(0, a.aE)(n)) {
                        for (var l = Object.keys(n), v = {}, g = 0; g < l.length; g++) {
                            var p = l[g];
                            var f = n[p].name;
                            v[f] = n[p].reducer;
                            var b = r[f];
                            if (b) {
                                b.push(this.pageProperties.page_name);
                            } else {
                                r[f] = [this.pageProperties.page_name];
                            }
                        }
                        if (l.length) {
                            a.aR.batchInjectReducer(v, true);
                        }
                    }
                }
            },
            detached() {
                if (this.pageProperties && this.isPageV2) {
                    var e = this.wxPageId;
                    Object.keys(this._reduxConnectionMap).forEach((e) => {
                        var t;
                        var a = this._reduxConnectionMap[e];
                        null === (t = null == a ? void 0 : a.connections) ||
                            void 0 === t ||
                            t.forEach((e) => {
                                if (e && e.subscribed) {
                                    e.unsubscribe();
                                }
                            });
                    });
                    this._reduxConnectionMap = {};
                    var t = [e];
                    if (!(0, a.aE)(n)) {
                        var i = Object.keys(n).map((e) => {
                            var { name: t, stale: a } = n[e];
                            return {
                                name: t,
                                stale: a
                            };
                        });
                        for (var { name: s, stale: c } of i) {
                            var o = r[s];
                            o.pop();
                            0 !== o.length || c || t.push(s);
                        }
                    }
                    a.aR.batchRemoveReducerByKeys(t);
                }
            }
        },
        d: {
            injected: 1
        }
    });
};
var e = require('../../@babel/runtime/a');
var t = require('@ktt/redux-kit');
var a = require('../../c');
require('../../n/bh/a');
var r = {};
