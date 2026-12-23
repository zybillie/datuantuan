Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.t = exports.a = void 0;
var t = require('../../@babel/runtime/w');
var a = require('../../c');
class i {
    constructor() {
        this.toastList = [];
        this.toastLock = false;
        this.loadingWait = null;
    }
    _execToast() {
        var that = this;
        return (0, a.A)(function () {
            return that.toastLock
                ? (0, a.f)()
                : ((that.toastLock = true),
                  (0, a.f)(
                      (0, a.n)(
                          (0, a.eT)(
                              function () {
                                  return that.toastList.length > 0;
                              },
                              void 0,
                              function () {
                                  var i = that.toastList.shift();
                                  return (0, a.f)(i && i(), function (t) {}, !i);
                              }
                          ),
                          function () {
                              that.toastLock = false;
                              if (that.loadingWait) {
                                  that.loadingWait();
                              }
                              if (that.allToastEndCb) {
                                  that.allToastEndCb();
                              }
                          }
                      )
                  ));
        });
    }
    showToast(t) {
        var that = this;
        return (0, a.A)(function () {
            if (that.loadingWait) {
                that.loadingWait = null;
            }
            that.toastList.push(
                (0, a._)(function () {
                    var { duration: i = 1500 } = t || {};
                    (0, a.h)(t);
                    return (0, a.a8)((0, a.cP)(i));
                })
            );
            return (0, a.f)((0, a.a8)(that._execToast()));
        });
    }
    showLoading(t) {
        this.toastLock ? (this.loadingWait = () => (0, a.i)(t)) : (0, a.i)(t);
    }
    hideLoading(t, i) {
        if (this.loadingWait) {
            this.loadingWait = null;
        }
        this.toastLock || (0, a.j)(t, i);
    }
    onAllToastEnd() {
        if (this.toastLock) {
            return new Promise((t) => {
                this.allToastEndCb = () => {
                    this.allToastEndCb = null;
                    t();
                };
            });
        }
    }
}
var o = {
    data: {
        showDisableOperateMask: false
    }
};
var s = {
    cV() {
        this.toastLoadingHandle = new i();
        this.toastTitleList = [];
    },
    __showToast(t) {
        var a;
        null === (a = this.toastLoadingHandle) || void 0 === a || a.showToast(t);
        if (this.toastTitleList) {
            this.toastTitleList.push(t.title);
        }
    },
    __showLoading(t) {
        var a;
        null === (a = this.toastLoadingHandle) || void 0 === a || a.showLoading(t);
    },
    __hideLoading(t, a) {
        var i;
        null === (i = this.toastLoadingHandle) || void 0 === i || i.hideLoading(t, a);
    },
    __executeWithLoading: (0, a._)(function (t, i) {
        var that = this;
        that.__showLoading(t);
        return (0, a.o)(
            function () {
                return (0, a.f)(
                    i && i(),
                    function (t) {
                        that.__hideLoading();
                    },
                    !i
                );
            },
            function (t) {
                that.__hideLoading(true);
                return Promise.reject(t);
            }
        );
    }),
    __allToastEnd() {
        var t;
        return null === (t = this.toastLoadingHandle) || void 0 === t ? void 0 : t.onAllToastEnd();
    },
    __uploadToastLog() {
        if (this.toastTitleList && this.toastTitleList.length) {
            (0, a.aB)({
                msg: 'checkout toast',
                data: this.toastTitleList
            });
        }
    },
    cW() {
        this.setData({
            showDisableOperateMask: true,
            showSkuPreviewDialog: false
        });
    },
    cX() {
        this.setData({
            showDisableOperateMask: false
        });
    }
};
exports.a = t(t({}, o), s);
exports.t = (0, a.b$)(
    t(
        t({}, o),
        {},
        {
            m: s
        }
    )
);
