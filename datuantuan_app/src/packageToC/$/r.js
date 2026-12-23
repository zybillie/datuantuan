Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.m = exports.a = void 0;
var e = require('../../@babel/runtime/a');
var r = require('../../@babel/runtime/w');
var u = require('../../c');
require('../../n/bh/a');
var i = require('./fd.js');
var t = require('./fc.js');
var s = {
    showSubscribeGuide: false,
    showSubscribeGuidePopup: false,
    mpArticleSrc: '',
    isSubscribeGuideInit: false
};
var a = {
    _bI: (0, u._)(function (s) {
        var that = this;
        if (
            ((e) => {
                if (!e) {
                    return true;
                }
                if (t.M[e] === i.M.HOUR_48) {
                    var r = (0, u.aF)(() => JSON.parse(u.w.getStorageSync('23') || '{}'), {})[e];
                    return !r || r + 172800000 <= new Date().getTime();
                }
                return true;
            })(s)
        ) {
            if (that.$currentPage) {
                var b = that.$currentPage;
                b._hasAddQuerySubsListener ||
                    ((b._hasAddQuerySubsListener = true),
                    that.$onPageShowCallback(() => {
                        if (b.$hasShow) {
                            b._updateQuerySubsPromise = true;
                        }
                    }));
                return (0, u.G)(
                    (0, u.o)(
                        function () {
                            (b._querySubsPromise && !b._updateQuerySubsPromise) || ((b._querySubsPromise = (0, u.b)(r({}, u.ai))), (b._updateQuerySubsPromise = false));
                            return (0, u.f)(b._querySubsPromise, function (b) {
                                if (b && b.success) {
                                    var n = b.result || {};
                                    var c = 0 === n.subscribeStatus && !!n.mpArticleUrl;
                                    var o = ((s, a) => {
                                        if (!s || !a) {
                                            return false;
                                        }
                                        var b = t.M[s];
                                        var n = (0, u.aF)(() => JSON.parse(u.w.getStorageSync('23') || '{}'), {});
                                        var c = n[s];
                                        return b === i.M.ONCE && !c && (u.w.setStorageSync('23', JSON.stringify(r(r({}, n), {}, e({}, s, 1)))), true);
                                    })(s, c);
                                    that.setData(
                                        {
                                            showSubscribeGuide: c,
                                            showSubscribeGuidePopup: o,
                                            mpArticleSrc: n.mpArticleUrl || '',
                                            isSubscribeGuideInit: true
                                        },
                                        () => {
                                            that._bJ();
                                        }
                                    );
                                } else {
                                    (0, u.aB)({
                                        msg: 'getSubscribeInfo fail mpSubscribeGuideBehavior',
                                        data: b
                                    });
                                }
                            });
                        },
                        function () {
                            if (that.$currentPage) {
                                that.$currentPage._querySubsPromise = null;
                            }
                            that.setData(
                                {
                                    showSubscribeGuide: false,
                                    showSubscribeGuidePopup: false,
                                    mpArticleSrc: '',
                                    isSubscribeGuideInit: true
                                },
                                () => {
                                    that._bJ();
                                }
                            );
                        }
                    )
                );
            }
            if ('prod' !== u.aC.env) {
                throw new Error('this.$currentPage为空，检查是否使用了pddComponent');
            }
        }
    }),
    _bJ() {},
    _bK: (0, u._)(function () {
        var that = this;
        return new Promise((r) => {
            var { mpArticleSrc: i } = that;
            if (i) {
                (0, u.O)({
                    url: u.L.web,
                    params: {
                        src: i
                    }
                });
            }
            if (that.$currentPage && that.getSubscribeInfo) {
                that.$currentPage.$addNextShowCallback(
                    (0, u._)(function () {
                        var i = that.getSubscribeInfo;
                        return (0, u.f)(
                            i && that.getSubscribeInfo(),
                            function (e) {
                                r({});
                            },
                            !i
                        );
                    })
                );
            } else {
                r({});
            }
        });
    }),
    _bL(s) {
        if (s) {
            var a = t.M[s];
            var b = (0, u.aF)(() => JSON.parse(u.w.getStorageSync('23') || '{}'), {});
            if (a === i.M.HOUR_48) {
                u.w.setStorageSync('23', JSON.stringify(r(r({}, b), {}, e({}, s, new Date().getTime()))));
                this.setData({
                    showSubscribeGuide: false,
                    showSubscribeGuidePopup: false,
                    mpArticleSrc: ''
                });
            }
        }
    }
};
exports.m = (0, u.b$)({
    d: s,
    m: a
});
exports.a = r(
    {
        data: s
    },
    a
);
