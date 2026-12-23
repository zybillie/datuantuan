Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.c = void 0;
var r = require('../../c');
exports.c = (0, r.b$)({
    d: {
        currentUserInfo: {}
    },
    options: {
        pureDataPattern: /^_/
    },
    b: [
        (0, r.bI)({
            mapState: {
                _proxyUserInfo: r.iX,
                _userInfo: r.bL
            }
        })
    ],
    observers: {
        '_userInfo, _proxyUserInfo': function () {
            this.currentUserInfoEffect();
        }
    },
    p: {},
    m: {
        currentUserInfoEffect: (0, r.t)(function () {
            var e = this.$getCurrentProxyUserNo();
            var t = {};
            if (e) {
                var s = (0, r.ko)(e);
                if (s) {
                    t.currentUserInfo = s;
                } else {
                    this.g().then((r) => {
                        if (e === this.$getCurrentProxyUserNo() && r && r.userNo) {
                            var t = {
                                currentUserInfo: r
                            };
                            this.s(t);
                        }
                    });
                }
            } else {
                t.currentUserInfo = this._userInfo;
            }
            this.s(t);
        })
    }
});
