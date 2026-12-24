Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.s = void 0;
var e = require('../../c');
var t = require('./im.js');
require('../../n/bh/a');
var i = require('./f1.js');
var s = {
    subscribeActivityStart: (0, e._)(function () {
        var that = this;
        return (0, e.f)(that.e2(), function () {
            var { isSubscribed: s, notStartActivity: c } = that;
            return (0, e.f)((0, e.F)(c), function (r) {
                var { allAuth: u, allAccept: a, canUseRequestSubscribeFunc: n, mainSwitch: b } = r;
                var o = that.zpSelectComponent('#authRejectSubscribeGuide');
                if (((u && !a) || !b) && o && !s) {
                    o.setTemplateList(c);
                    that.setData({
                        showRejectGuide: true,
                        rejectGuideType: i.R.GROUP_START
                    });
                    return void (that.$currentPage && (that.$currentPage.showSubscribeType = i.R.GROUP_START));
                }
                s ||
                    ((0, e.dK)({
                        canUseRequestSubscribeFunc: n,
                        mainSwitch: b
                    }),
                    u
                        ? that.subscribeMessage()
                        : that.setData({
                              subscribeGuideVisible: true
                          }));
            });
        });
    }),
    e2: (0, e._)(function () {
        var that = this;
        return (0, e.f)(e.cA.getInstance(), function (i) {
            var s = (0, e.k)((i = i || {}), 'templateVoMap.notStartActivity') || [];
            that.setData({
                notStartActivity: s
            });
            s.length ||
                (0, e.h)({
                    title: '请稍后重试',
                    icon: 'none'
                });
        });
    }),
    changeSubscribeGuide(t) {
        var { showSubscribeGuide: i } = (0, e.g)(t);
        this.setData({
            showRejectGuide: i
        });
        if (this.$currentPage && !i) {
            this.$currentPage.showSubscribeType = 0;
        }
    },
    subscribeMessage: (0, e._)(function () {
        var that = this;
        return (0, e.f)(that.e2(), function () {
            var { collectionActivityNo: s, subscribedNum: c, notStartActivity: r = [] } = that;
            (0, e.cz)({
                templateList: r,
                scene: 'activityStart',
                activityNo: s,
                onSuccess(t) {
                    var { allAuth: i } = t;
                    i || (0, e.by)();
                },
                onAcceptSuccess: (0, e._)(function () {
                    return (0, e.G)(
                        (0, e.o)(function () {
                            return (0, e.f)(
                                (0, t.s)({
                                    data: {
                                        activityNo: s
                                    }
                                }),
                                function () {
                                    (0, e.h)({
                                        title: '开启活动提醒，活动前3分钟通知你',
                                        icon: 'none'
                                    });
                                    that.setData({
                                        isSubscribed: true,
                                        subscribedNum: c + 1
                                    });
                                }
                            );
                        }, e.q)
                    );
                })
            });
        });
    }),
    hideSubscribeGuide() {
        this.setData({
            subscribeGuideVisible: false
        });
    }
};
exports.s = (0, e.b$)({
    d: {
        subscribeGuideVisible: false
    },
    m: s
});
