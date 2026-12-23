Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.l = void 0;
var e = require('../../@babel/runtime/w');
var l = require('../../c');
var a = {
    cs: (0, l._)(function (a, t) {
        if (void 0 === t) {
            t = false;
        }
        var that = this;
        return (0, l.G)(
            (0, l.o)(function () {
                return (0, l.f)(
                    (0, l.b)({
                        url: '/api/ktt_gameplay/lucky_wheel/cus/player/query',
                        method: 'GET',
                        $c: true,
                        data: {
                            wheel_id: a
                        }
                    }),
                    function (l) {
                        var { result: r } = l;
                        var { orderIncrChance: o, showType: w, rotateChance: s, wheelStatus: h } = r;
                        var { showLwPopDialog: c } = that;
                        if (t && 1 === w) {
                            w = 2;
                        } else {
                            if ((o && 2 !== h) || c || that.$query.show_lw_pop_dialog) {
                                w = 1;
                            }
                        }
                        var n = {};
                        if (1 === w && 0 === s) {
                            n.firstShowLwDialog = true;
                            n.lwCurPrize = {
                                noChance: true,
                                prizeLevel: 0
                            };
                        }
                        that.setData(
                            e(
                                {
                                    wheelId: a,
                                    lwDisplayType: w,
                                    wheelStyle: r.wheelStyle,
                                    lwStatus: r.wheelStatus,
                                    lwChance: r.rotateChance,
                                    lwPrizelist: r.sectorList,
                                    lwOrderChance: r.orderIncrChance,
                                    showLwPopDialog: false
                                },
                                n
                            )
                        );
                        that.$query.show_lw_pop_dialog = '';
                        that.cy();
                    }
                );
            }, l.q)
        );
    }),
    rollingEnd(e) {
        var { lwChance: a } = this;
        var t = (0, l.k)(e, 'detail');
        if (a) {
            a--;
        }
        this.setData({
            lwDisplayType: 2,
            lwDialog: true,
            lwCurPrize: t,
            lwChance: a
        });
        this.cy();
    },
    ct: (0, l._)(function (e) {
        var that = this;
        var { fromOrderChance: t } = (0, l.g)(e);
        return (0, l.f)(that.cx(that.wheelId), function () {
            var e = {
                lwDisplayType: 2,
                lwPrizeDialog: true
            };
            if (t) {
                e.fromOrderChance = true;
                delete e.lwDisplayType;
            }
            that.setData(e);
            that.cy();
        });
    }),
    cu(e) {
        var { fromOrderChance: a } = (0, l.g)(e);
        var t = {
            lwDisplayType: 1,
            lwPrizeDialog: false,
            lwDialog: false
        };
        if (a) {
            delete t.lwDisplayType;
            delete t.lwDialog;
            t.fromOrderChance = false;
        }
        this.setData(t);
    },
    openLuckyWheel(e) {
        var { lwChance: a } = this;
        var t = {};
        var { log: i } = (0, l.g)(e);
        if (i) {
            this.$click({
                page_el_sn: i
            });
        }
        if (a > 0) {
            t.lwDisplayType = 1;
        } else {
            (t.lwDialog = true),
                (t.lwCurPrize = {
                    noChance: true,
                    prizeLevel: 0
                });
        }
        this.setData(t);
    },
    cv(e) {
        var { orderChance: a } = (0, l.g)(e);
        var { lwDisplayType: t, firstShowLwDialog: i } = this;
        if (a && this.activityComponent) {
            this.activityComponent.scrollToGoodsAction(true);
        }
        var r = {
            lwDialog: false
        };
        if (1 === t && true === i) {
            r.firstShowLwDialog = false;
            r.lwDisplayType = 2;
        }
        this.setData(r);
        this.cy();
    },
    cw() {
        this.setData({
            lwDisplayType: 2
        });
        this.cy();
    },
    cx: (0, l._)(function (e) {
        var that = this;
        return (0, l.f)(
            (0, l.b)({
                url: '/api/ktt_gameplay/lucky_wheel/cus/my/win/record',
                method: 'GET',
                $c: true,
                data: {
                    page: 1,
                    size: 30,
                    wheel_id: e
                }
            }).catch(l.e),
            function (e) {
                var l = e ? e.result : {};
                that.setData({
                    lwMyPrize: null == l ? void 0 : l.myPrizeList
                });
            }
        );
    }),
    cy() {
        var { lwDisplayType: e, lwOrderChance: l, lwChance: a } = this;
        if (2 === e && (l > 0 || a > 0) && this.fixedIconShow) {
            this.fixedIconShow({
                detail: {
                    lwWidget: true
                }
            });
        }
    }
};
exports.l = (0, l.b$)({
    d: {
        status: 1,
        wheelId: '',
        lwDisplayType: 0,
        lwChance: 0,
        lwStatus: 0,
        lwPrizelist: [],
        lwOrderChance: 0,
        lwMyPrize: [],
        wheelStyle: 0,
        lwCurPrize: {},
        lwDialog: false,
        lwPrizeDialog: false,
        showLwPopDialog: false,
        firstShowLwDialog: false
    },
    m: e({}, a)
});
