Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.f = exports.a = void 0;
var o = require('../../@babel/runtime/w');
var e = require('../../c');
var t = {
    triggerFollowSubscribe(o, e) {
        this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
        if (this.followComponent) {
            this.followComponent.setData({
                userNo: o,
                isFollow: e,
                hasFollow: e
            });
            var t = this.followComponent.getSubscribeMsgComp();
            if (t) {
                t.setData({
                    bizData: {
                        groupUserNo: o
                    }
                });
            }
            this.followComponent.handleFollow();
        }
    }
};
exports.f = (0, e.b$)({
    m: t
});
exports.a = o({}, t);
