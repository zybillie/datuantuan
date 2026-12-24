Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.l = exports.a = void 0;
var t = require('../../@babel/runtime/w');
var e = require('../../c');
var o = {};
var n = {
    locationInited: false,
    locationId: null
};
var i = {
    tryGetLocation: (0, e._)(function () {
        var that = this;
        if (!that.locationInited) {
            that.locationInited = true;
            return (0, e.f)((0, e.eU)('scope.userLocation'), function (o) {
                if (true === o) {
                    return new Promise(
                        (0, e._)(function (o) {
                            var n = false;
                            var i = setTimeout(() => {
                                n || ((n = true), o({}));
                            }, 3000);
                            return (0, e.f)(e.w.getLocation({}).catch(e.e), function (r) {
                                var u;
                                return (0, e.d)(
                                    function () {
                                        if ((null == r ? void 0 : r.latitude) && (null == r ? void 0 : r.longitude)) {
                                            return (0, e.f)(
                                                (0, e.eV)({
                                                    lat: null == r ? void 0 : r.latitude,
                                                    lng: null == r ? void 0 : r.longitude,
                                                    coord_type: 1
                                                }).catch(e.e),
                                                function (t) {
                                                    u = t;
                                                }
                                            );
                                        }
                                    },
                                    function () {
                                        that.locationId = u || null;
                                        n || ((n = true), i && clearTimeout(i), o({}));
                                    }
                                );
                            });
                        })
                    );
                }
            });
        }
    })
};
exports.l = t(t(t({}, o), n), i);
exports.a = (0, e.b$)(
    t(
        t({}, o),
        {},
        {
            initProperties: n,
            m: i
        }
    )
);
