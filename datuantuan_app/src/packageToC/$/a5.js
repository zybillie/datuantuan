Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.p = function (o) {
    if (void 0 === o) {
        o = {};
    }
    delete (o = (0, a.m)(o, [...(o.mixins || []), r.kH, r.kI])).mixins;
    var { onPullDownRefresh: i, onCurrentProxyChange: n, pageProperties: u = {}, data: p = {}, globalProxySync: l, dataObservers: h } = o || {};
    var d = e(
        e(
            e(
                e(
                    e(
                        e({}, o),
                        {},
                        {
                            store: r.aR,
                            data: e(
                                e({}, p),
                                {},
                                {
                                    $shareInfoMessageMap: {},
                                    $shareInfoPosterMap: {},
                                    $shareConfig: {
                                        type: 'default',
                                        show: false
                                    },
                                    $appData: null == app ? void 0 : app.globalData.$appData,
                                    $isGroupAdmin: false
                                }
                            )
                        },
                        r.kJ
                    ),
                    r.kK
                ),
                r.kL
            ),
            (0, r.kM)(o)
        ),
        {},
        {
            $signImmediately: l,
            $logInfoList: [],
            $nextSharePageQuery: {},
            $nextPageQuery: {},
            $showSwitchProxy: true,
            pageProperties: u,
            dataObservers: (0, t.d)(h),
            onPullDownRefresh() {
                (0, r.kN)(this);
                if ('function' == typeof i) {
                    i.call(this);
                }
            },
            onCurrentProxyChange() {
                this.$subscribeStore();
                r.b0.refreshInit();
                this.$injectGray();
                if (n) {
                    n.call(this);
                }
            }
        }
    );
    (0, a.p)(d);
    return d;
};
var e = require('../../@babel/runtime/w');
var r = require('../../c');
var t = require('./m3.js');
var a = require('./a6.js');
var app = getApp();
