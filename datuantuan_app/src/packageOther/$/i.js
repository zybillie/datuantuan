Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.e = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var a = require('./gb.js');
var o = require('./ga.js');
var i = {
    $gray: {
        exclusivePacketAmountLimit: {
            packetMaxAmount: 5000,
            packetMinAmount: 1,
            maxCouponPeriod: 30
        }
    }
};
var r = {
    lP(e) {
        var { couponType: o, couponThreshold: i } = this;
        var { packetMaxAmount: r, packetMinAmount: u } = this.$gray.exclusivePacketAmountLimit;
        r /= 100;
        u /= 100;
        var n = new t.bN();
        n.add('required', e, '请输入红包金额');
        n.add('shouldBePrice', e, '红包金额输入不正确');
        n.add('minValue', e, u, '红包金额不能小于' + u + '元');
        n.add('maxValue', e, r, '红包金额不能大于' + r + '元，如需提额请联系客服');
        if (o === a.E.reduce && i) {
            n.add('maxValue', e, i, '红包金额必须小于满减金额');
        }
        var c = n.validate();
        if (c) {
            this.$showToast({
                title: c
            });
        }
        return !c;
    },
    lQ(e) {
        var { couponType: o, componAmount: i } = this;
        var r = new t.bN();
        if (o === a.E.reduce) {
            r.add('required', e, '请输入满减金额');
            r.add('shouldBePrice', e, '满减金额输入不正确');
            r.add('moreThan', e, i, '满减金额必须大于红包金额');
        }
        var u = r.validate();
        if (u) {
            this.$showToast({
                title: u
            });
        }
        return !u;
    },
    lR(e) {
        var { maxCouponPeriod: a } = this.$gray.exclusivePacketAmountLimit;
        var o = new t.bN();
        o.add('required', e, '请输入有效期');
        o.add('onlyPositiveNumber', e, '有效期必须是正整数');
        o.add('maxValue', e, a, '有效期最多' + a + '天，如需延长请联系客服');
        var i = o.validate();
        if (i) {
            this.$showToast({
                title: i
            });
        }
        return !i;
    },
    lS: (0, t._)(function () {
        var that = this;
        if (that.validateExclusiveCoupon() && !that.isCreating) {
            that.isCreating = true;
            (0, t.i)({
                title: '创建中'
            });
            var {
                couponType: i,
                componAmount: r,
                couponThreshold: u,
                couponPeriod: n,
                packetUserList: c,
                userLimit: s = 1,
                sceneType: d = o.E.normal,
                noCreatedToast: l,
                clickPageElSn: p,
                couponRange: v,
                COUPON_RANGE: m,
                couponActivity: _,
                currentActivityNo: h
            } = that;
            that.$click({
                page_el_sn: p
            });
            var x = {
                event_type: i,
                coupon_amount: Math.round(100 * parseFloat(r + '')),
                coupon_period: +n,
                user_no_list: c,
                is_auto_send: true,
                user_limit: s,
                scene_type: d
            };
            if (i === a.E.reduce) {
                x.coupon_threshold = Math.round(100 * parseFloat(u + ''));
            }
            if (m && v === m.PART) {
                Object.assign(x, {
                    activity_no: _.activityNo
                });
            }
            if (h) {
                Object.assign(x, {
                    activity_no: h
                });
            }
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/platform_subsidy/v2/exclusive_red_packet/create_exclusive_packet',
                        $c: true,
                        data: x
                    })
                    .catch(() => (0, t.j)(true)),
                function (a) {
                    that.isCreating = false;
                    return (0, t.D)(function () {
                        if (null == a ? void 0 : a.success) {
                            (0, t.j)();
                            return (0, t.d)(
                                function () {
                                    if (!l) {
                                        return (0, t.a8)(
                                            (0, t.aj)({
                                                title: '创建成功'
                                            })
                                        );
                                    }
                                },
                                function () {
                                    if (that.exclusiveCouponCreatedCallback) {
                                        that.exclusiveCouponCreatedCallback(a.result || {});
                                    }
                                }
                            );
                        }
                    });
                }
            );
        }
    })
};
exports.e = (0, t.b$)({
    d: i,
    m: r
});
exports.a = e(
    {
        data: i
    },
    r
);
