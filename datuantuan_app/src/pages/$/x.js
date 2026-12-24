Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.p = void 0;
var t = require('../../@babel/runtime/w');
var e = require('../../c');
var o = require('./kz.js');
var i = require('./al.js');
exports.p = (0, e.b$)({
    d: {},
    m: {
        bY: (0, e._)(function (i) {
            var that = this;
            return (0, e.D)(function () {
                if (i) {
                    return (0, e.f)((0, o.g)(i), function (e) {
                        var { result: o = {} } = e;
                        var { posEvalRto: i = 0, shpRto: s = 0, nickname: a = '', scoreLabelInfo: n, markExtInfo: f, weightedCrtAfsRto: l = 0 } = o;
                        var { labelList: p, hasNoScoreList: u, minDisplayLabelCount: c } = n || {};
                        var d = (p || []).map((t) => ((t.showCount = t.count >= c), t));
                        var R = {
                            posEvalRto: i ? parseFloat((100 * i).toFixed(1)) : 0,
                            shpRto: s ? parseFloat((100 * s).toFixed(1)) : 0,
                            weightedCrtAfsRto: parseFloat((100 * l).toFixed(1))
                        };
                        that.setData(
                            t(
                                t(
                                    {
                                        publicPraiseInfo: t(
                                            t({}, R),
                                            {},
                                            {
                                                isComputed: true,
                                                nickname: a,
                                                markExtInfo: f
                                            }
                                        )
                                    },
                                    R
                                ),
                                {},
                                {
                                    hasNoScoreList: u,
                                    bubbleList: d
                                }
                            )
                        );
                        if (d.length && that.initBubbleInterval) {
                            that.initBubbleInterval();
                        }
                    });
                }
            });
        }),
        loadExrcsInfo: function () {
            var that = this;
            return (0, e.A)(i.q, function (e) {
                if (e && e.success) {
                    var i = e.result || {};
                    var {
                        ngtiveScrRto: r = 0,
                        ngtiveScrRtoDiff: s,
                        scrCntDiff: a,
                        shpRto: n,
                        shpRtoDiff: f,
                        womLvl: l = 0,
                        weightedCrtAfsRtoDiff: p = 0,
                        weightedCrtAfsRto: u = 0
                    } = i;
                    var c = {
                        shpRto: n,
                        weightedCrtAfsRto: u,
                        posEvalRto: r >= 0 ? (100 * (1 - r)).toFixed(1) : 0
                    };
                    that.setData({
                        reputationData: t(
                            t(
                                {
                                    ngtiveScrRto: r,
                                    scrCntDiff: a
                                },
                                c
                            ),
                            {},
                            {
                                ngtiveScrRtoDiff: s ? (100 * s).toFixed(1) : 0,
                                shpRtoDiff: f ? (100 * f).toFixed(1) : 0,
                                isUnlk: l > 0,
                                weightedCrtAfsRtoDiff: parseFloat((100 * p).toFixed(1))
                            }
                        ),
                        shpRto: n ? parseFloat((100 * n).toFixed(1)) : 0,
                        posEvalRto: r >= 0 ? (100 * (1 - r)).toFixed(1) : 0,
                        weightedCrtAfsRto: parseFloat((100 * u).toFixed(1))
                    });
                }
            });
        }
    }
});
