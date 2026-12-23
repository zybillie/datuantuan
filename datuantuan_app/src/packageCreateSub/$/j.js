Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.f = exports.a = void 0;
exports.i = o;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var n = require('./kk.js');
var r = {
    featuredMaterialList: [],
    parentGroupMomentsList: [],
    xcSenceTagSettingList: [],
    newParentMoments: 0
};
function o(e) {
    return ![1, 2, 3].includes((null == e ? void 0 : e.tag) || 0);
}
var i = {
    loadFeaturedMaterial: (0, t._)(function (r) {
        var i;
        var { activityNo: a = '', needParent: s, loadFinishCb: u } = r;
        var that = this;
        var { collectionActivityNo: l } = that;
        return (0, t.f)(
            that
                .$baseRequest(
                    e(
                        e({}, n.q),
                        {},
                        {
                            data: {
                                activityNo: l || a,
                                recursive: false,
                                needParent: s
                            }
                        }
                    )
                )
                .catch(t.e),
            function (e) {
                var { result: { momentsInfoList: t = [], parentGroupMomentsList: n = [], newParentMoments: r } = {} } = e || {};
                var a = that.formatMomentsInfoList(t);
                var s = that.formatMomentsInfoList(n);
                var l = a.filter(o);
                that.setData({
                    parentGroupMomentsList: s,
                    xcSenceTagSettingList: l,
                    newParentMoments: r,
                    featuredMaterialList: a,
                    relatedMmpMoments: !!(null === (i = a.concat(s)) || void 0 === i ? void 0 : i.length)
                });
                if (u) {
                    u();
                }
                return {
                    featuredMaterialList: a,
                    parentGroupMomentsList: n,
                    xcSenceTagSettingList: l
                };
            }
        );
    }),
    formatMomentsInfoList: (e) => (
        void 0 === e && (e = []),
        (function (e) {
            if (void 0 === e) {
                e = [];
            }
            return e.map((e) => {
                var t;
                var n;
                var { momentsResourceList: r = [] } = e;
                var o = r.map((e) => {
                    var { type: t, coverUrl: n } = e;
                    if (1 === t) {
                        e.url = n;
                    }
                    return e;
                });
                e.momentsResourceList = o;
                if (o.length > 0) {
                    e.coverUrl = o[0].url;
                }
                if (e.momentsId) {
                    e.id = e.momentsId;
                }
                if (null === (t = null == e ? void 0 : e.momentsDesc) || void 0 === t ? void 0 : t.content) {
                    e.content = null === (n = null == e ? void 0 : e.momentsDesc) || void 0 === n ? void 0 : n.content;
                }
                return e;
            });
        })(e)
    )
};
exports.f = e(
    {
        data: r
    },
    i
);
exports.a = (0, t.b$)({
    d: r,
    m: i
});
