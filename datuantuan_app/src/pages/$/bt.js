Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.s = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var a = require('../../@babel/runtime/a');
var t = require('../../c');
var l = a(a(a(a(a(a(a({}, t.bU.TEXT, ''), t.bU.THUMB, []), t.bU.AUDIO, null), t.bU.POSITION, null), t.bU.RADIO, null), t.bU.MUL_RADIO, []), t.bU.DATE, null);
var u = {
    data: {
        signUpCustomList: [],
        signUpCustomValMap: {}
    }
};
var r = {
    du(e) {
        this.setData({
            signUpCustomList: e || [],
            signUpCustomValMap: (e || []).reduce(
                (e, a) => (
                    a.type === t.bU.MUL_RADIO
                        ? (e[a.customId] = (a.optionList || []).map(() => ({
                              selected: false
                          })))
                        : (e[a.customId] = l[a.type]),
                    e
                ),
                {}
            )
        });
    },
    dv(e) {
        var { customId: l, value: u } = (0, t.g)(e);
        this.setData(a({}, 'signUpCustomValMap.' + l, u));
    },
    dw() {
        var { signUpCustomList: e, signUpCustomValMap: a } = this;
        var l = new t.bN();
        return 0 === e.length
            ? ''
            : ((e || []).forEach((e) => {
                  var { customId: u, type: r, required: i, name: s, optionList: n } = e;
                  var d = a[u];
                  switch (r) {
                      case t.bU.TEXT:
                          d = d || null;
                          if (i) {
                              l.add('required', d, s + '必填');
                          }
                          break;
                      case t.bU.THUMB:
                          d =
                              d.map((e) => {
                                  var { url: a } = e;
                                  return a;
                              }) || [];
                          if (i) {
                              l.add('minLength', d, 1, s + '至少上传一张');
                          }
                          break;
                      case t.bU.AUDIO:
                          d = (null == d ? void 0 : d.url)
                              ? {
                                    url: d.url,
                                    length: d.duration
                                }
                              : null;
                          if (i) {
                              l.add('required', d, s + '必填');
                          }
                          break;
                      case t.bU.POSITION:
                          d = d || null;
                          if (i) {
                              l.add('required', d, s + '必填');
                          }
                          break;
                      case t.bU.RADIO:
                          d = (null == n ? void 0 : n[d]) || null;
                          if (i) {
                              l.add('required', d, s + '必选');
                          }
                          break;
                      case t.bU.MUL_RADIO:
                          d = (d || [])
                              .map((e, a) => {
                                  var { selected: t } = e;
                                  return t ? (null == n ? void 0 : n[a]) : '';
                              })
                              .filter((e) => !!e);
                          if (i) {
                              l.add('minLength', d, 1, s + '至少选择一个');
                          }
                          break;
                      case t.bU.DATE:
                          d = null == d ? void 0 : d.date;
                          if (i) {
                              l.add('required', d, s + '必选');
                          }
                  }
              }),
              l.validate());
    },
    dx() {
        var { signUpCustomList: e, signUpCustomValMap: a } = this;
        var l = [];
        (e || []).forEach((e) => {
            var { customId: u, type: r, name: i, optionList: s } = e;
            var n = a[u];
            var d = {
                id: u,
                name: i,
                type: r,
                uniqueId: u
            };
            switch (r) {
                case t.bU.TEXT:
                    d.value = n || null;
                    break;
                case t.bU.POSITION:
                    d.location = (null == n ? void 0 : n.name)
                        ? {
                              name: n.name,
                              address: n.address,
                              latitude: String(n.latitude),
                              longitude: String(n.longitude)
                          }
                        : null;
                    break;
                case t.bU.AUDIO:
                    d.audio = (null == n ? void 0 : n.url)
                        ? {
                              url: n.url,
                              length: n.duration
                          }
                        : null;
                    break;
                case t.bU.RADIO:
                    d.value = (null == s ? void 0 : s[n]) || null;
                    break;
                case t.bU.THUMB:
                    d.imageList = (n || []).map((e) => {
                        var { url: a } = e;
                        return a;
                    });
                    break;
                case t.bU.MUL_RADIO:
                    d.optionList = (n || [])
                        .map((e, a) => {
                            var { selected: t } = e;
                            return t ? (null == s ? void 0 : s[a]) : '';
                        })
                        .filter((e) => !!e);
                    break;
                case t.bU.DATE:
                    d.date = (null == n ? void 0 : n.date) || null;
            }
            if (d.value || 0 !== (d.optionList || []).length || 0 !== (d.imageList || []).length || d.location || d.audio || d.date) {
                l.push(d);
            }
        });
        return l.length > 0 ? l : null;
    }
};
exports.a = e(e({}, u), r);
exports.s = (0, t.b$)(
    e(
        e({}, u),
        {},
        {
            m: r
        }
    )
);
