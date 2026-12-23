Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.s = exports.m = void 0;
var i = require('../../@babel/runtime/w');
var r = require('../../@babel/runtime/a');
var e = require('../../c');
require('../../n/bh/a');
var t = {
    positionMoveUp(i) {
        var { path: t, index: a } = (0, e.g)(i);
        var o = (0, e.k)(this, t);
        if (Array.isArray(o)) {
            if (0 === a) {
                return;
            }
            var s = [...o];
            s.splice(a - 1, 0, ...s.splice(a, 1));
            this.setData(r({}, '' + t, s));
        }
    },
    positionMoveDown(i) {
        var { path: t, index: a } = (0, e.g)(i);
        var o = (0, e.k)(this, t);
        if (Array.isArray(o)) {
            var s = [...o];
            s.splice(a + 1, 0, ...s.splice(a, 1));
            this.setData(r({}, '' + t, s));
        }
    },
    positionSetTop(i) {
        var { path: t, index: a } = (0, e.g)(i);
        var o = (0, e.k)(this, t);
        if (Array.isArray(o)) {
            var s = [...o];
            s.splice(0, 0, ...s.splice(a, 1));
            this.setData(r({}, '' + t, s));
        }
    },
    _bv(i) {
        var { path: t, index: a } = (0, e.g)(i);
        var o = (0, e.k)(this, t);
        if (Array.isArray(o)) {
            var s = [...o];
            s.splice(a, 1);
            this.setData(r({}, '' + t, s));
        }
    },
    positionDelete: (0, e._)(function (r) {
        var that = this;
        var { noConfirm: a, customModal: o = {}, confirmMessage: s = '确定删除' } = (0, e.g)(r);
        return a
            ? that._bv(r)
            : (0, e.f)(
                  e.w.showModal(
                      i(
                          {
                              title: s,
                              cancelText: '取消',
                              confirmText: '确定',
                              confirmColor: '#07C160'
                          },
                          o
                      )
                  ),
                  function (i) {
                      if (i.confirm) {
                          that._bv(r);
                      }
                  }
              );
    }),
    positionDeleteWithModal: (0, e._)(function (r) {
        var that = this;
        var { customModal: a = {}, confirmMessage: o = '确定删除' } = (0, e.g)(r);
        return (0, e.f)(
            that.$showModal(
                i(
                    {
                        title: o,
                        cancelText: '取消',
                        confirmText: '确定',
                        confirmColor: '#07C160'
                    },
                    a
                )
            ),
            function (i) {
                if (i.confirm) {
                    that._bv(r);
                }
                return i.confirm;
            }
        );
    })
};
exports.m = i({}, t);
exports.s = (0, e.b$)({
    m: t
});
