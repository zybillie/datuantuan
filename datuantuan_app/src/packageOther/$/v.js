Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.p = exports.m = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
require('../../n/bh/a');
var n = {
    supply: 1,
    helpSell: 2,
    bindNew: 3
};
var r = {
    sceneTypeMp: n
};
var o = {
    url: '/api/ktt_gateway/user/biz/contact/query',
    $c: true,
    $e: true
};
var i = {
    bQ(e) {
        var { phone: n, contactMsg: r, tracking: o } = (0, t.g)(e);
        if (n) {
            if (o) {
                this.$click({
                    page_el_sn: o
                });
            }
            if (r) {
                this.bR(r);
            } else {
                uni.makePhoneCall({
                    phoneNumber: n
                });
            }
        } else {
            (0, t.h)({
                title: '电话号码不存在',
                icon: 'none'
            });
        }
    },
    bR(e) {
        var t = {
            title: '团长休息中，请稍后联系',
            content: e,
            showCancel: false,
            confirmText: '我知道了',
            isInPage: true
        };
        this.$showModal(t);
    },
    bS: (0, t._)(function () {
        return this.$showModal({
            title: '手机号码保护中',
            content: '快团团提供号码保护，您与对方联系均为虚拟号码',
            confirmText: '呼出',
            cancelText: '取消',
            isInPage: true
        });
    }),
    bT: (0, t._)(function () {
        return this.$showModal({
            title: '手机号码保护中',
            content:
                '根据《中华人民共和国反电信网络诈骗法》相关规定，通讯运营商要求手机号必须先进行实名报备才可加密呼出，否则无法拨通。（快团团提供号码保护，对方看不见您的真实手机号）',
            confirmText: '已报备呼出',
            cancelText: '去实名报备',
            isInPage: true,
            showClose: true
        });
    }),
    bU: (0, t._)(function (r) {
        var that = this;
        var { sceneType: a, userNo: c } = (0, t.g)(r);
        if (c) {
            that.standardLogClick(r);
            return (0, t.f)(
                (0, t.b)({
                    url: '/api/ktt_gateway/user/biz/vm/called_auth_check',
                    $c: true,
                    $e: true,
                    data: {
                        user_no: c,
                        scene: a || n.supply
                    }
                }),
                function (r) {
                    var s;
                    var u = false;
                    var { mobileAuthStatus: l } = r.result;
                    return (0, t.d)(
                        function () {
                            return l
                                ? (0, t.f)(that.bS(), function (e) {
                                      s = e;
                                  })
                                : (0, t.f)(that.bT(), function (e) {
                                      if ((s = e).cancel) {
                                          (0, t.O)({
                                              url: t.L.phoneNumberAuthentication,
                                              params: {
                                                  contact_tel_authentication: 1
                                              }
                                          });
                                          u = true;
                                      }
                                  });
                        },
                        function (r) {
                            return u
                                ? r
                                : (0, t.f)(
                                      (0, t.b)(
                                          e(
                                              e({}, o),
                                              {},
                                              {
                                                  data: {
                                                      user_no: c,
                                                      scene: a || n.supply
                                                  }
                                              }
                                          )
                                      ).catch((e) => {
                                          var { errorCode: n, errorMsg: r } = e;
                                          44029 === n
                                              ? that.bR(r)
                                              : (0, t.h)({
                                                    title: r,
                                                    icon: 'none'
                                                });
                                      }),
                                      function (e) {
                                          if (e && e.result) {
                                              var { mobile: t } = e.result;
                                              if (s.confirm) {
                                                  uni.makePhoneCall({
                                                      phoneNumber: t
                                                  });
                                              }
                                          }
                                      }
                                  );
                        }
                    );
                }
            );
        }
        (0, t.h)({
            title: '未查询到手机号，请稍后再拨~',
            icon: 'none'
        });
    })
};
exports.p = (0, t.b$)({
    b: [t.cd],
    d: r,
    m: i
});
exports.m = e(
    {
        mixins: [t.hh],
        data: r
    },
    i
);
