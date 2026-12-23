Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.d = function (e) {
    return function (t) {
        if (Object.prototype.hasOwnProperty.call(this, 'currentUserInfo')) {
            var s = this.$getCurrentProxyUserNo();
            if (s) {
                var n = (0, r.ko)(s);
                if (n) {
                    t.currentUserInfo = n;
                } else {
                    this.g().then((r) => {
                        if (s === this.$getCurrentProxyUserNo() && r && r.userNo) {
                            var t = {
                                currentUserInfo: r
                            };
                            this.setData(e ? e.call(this, t) : t);
                        }
                    });
                }
            } else {
                t.currentUserInfo = (0, r.c7)();
            }
        }
        return Object.assign(t, e && e.call(this, t));
    };
};
var r = require('../../c');
