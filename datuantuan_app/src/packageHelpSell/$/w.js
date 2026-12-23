Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.p = void 0;
var e = require('../../@babel/runtime/w');
var a = require('../../c');
exports.p = (0, a.b$)({
    m: {
        bV: (0, a._)(function (r, t) {
            var that = this;
            var {
                posterShareMenu: { shareImageTempPath: h }
            } = that;
            var { shareScene: n } = r;
            if (h && ![120, 121].includes(n)) {
                return that.bW(h, t);
            }
            var i = e(
                e({}, r.transparentParams || {}),
                {},
                {
                    _x_ref_share_src: (0, a.k)(that, '$currentPage.pageProperties.page_sn') + '_topshare_poster'
                }
            );
            that.$showLoading();
            return (0, a.f)(
                that
                    .$generalSharePoster({
                        data: e(
                            e(
                                {
                                    dataOnly: 0
                                },
                                r
                            ),
                            {},
                            {
                                transparentParams: i
                            }
                        )
                    })
                    .catch(a.e),
                function (e) {
                    var { result: a } = e || {};
                    that.$hideLoading();
                    return that.bW((null == a ? void 0 : a.imageUrl) || '', t);
                }
            );
        }),
        bW(r, t) {
            var s = {};
            if (t) {
                s.needShowEntrance = true;
                s.entrancePath = t;
            }
            return r && r.startsWith('https://')
                ? (0, a.eF)(r)
                      .then(
                          (r) => (
                              this.bX(r.tempFilePath),
                              a.w.showShareImageMenu(
                                  e(
                                      {
                                          path: r.tempFilePath,
                                          style: 'v2'
                                      },
                                      s
                                  )
                              )
                          )
                      )
                      .catch((e) => {
                          var r = String((0, a.k)(e, 'errMsg') || '');
                          var t = r.indexOf('downloadFile') > -1;
                          var s = r.indexOf('showShareImageMenu:fail cancel') > -1;
                          if (!t && !s) {
                              throw e;
                          }
                      })
                : (this.bX(r),
                  a.w
                      .showShareImageMenu(
                          e(
                              {
                                  path: r,
                                  style: 'v2'
                              },
                              s
                          )
                      )
                      .catch((e) => {
                          if (-1 === String((0, a.k)(e, 'errMsg') || '').indexOf('showShareImageMenu:fail cancel')) {
                              throw e;
                          }
                      }));
        },
        bX(e) {
            var {
                posterShareMenu: { shareImageTempPath: a }
            } = this;
            if (e && e !== a) {
                this.setData({
                    'posterShareMenu.shareImageTempPath': e
                });
            }
        }
    },
    d: {
        posterShareMenu: {
            shareImageTempPath: ''
        }
    }
});
