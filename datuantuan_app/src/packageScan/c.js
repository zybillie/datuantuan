Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.u =
    exports.t =
    exports.s =
    exports.r =
    exports.q =
    exports.p =
    exports.o =
    exports.n =
    exports.m =
    exports.l =
    exports.k =
    exports.j =
    exports.i =
    exports.h =
    exports.g =
    exports.f =
    exports.e =
    exports.d =
    exports.c =
    exports.b =
    exports.a =
    exports.T =
    exports.P =
    exports.L =
    exports.C =
    exports.A =
        void 0;
var e = require('../c');
var t =
    ((exports.s = {
        page_sn: 68250,
        page_name: 'ktt_pay_scan'
    }),
    (exports.C = {
        page_sn: 100449,
        page_name: 'ktt_collection_manage'
    }),
    (exports.u = {
        page_sn: 100450,
        page_name: 'ktt_pay_scan_init'
    }),
    (exports.o = {
        page_sn: 100454,
        page_name: 'ktt_pay_records'
    }),
    (exports.l = {
        page_sn: 100456,
        page_name: 'ktt_pay_record_detail'
    }),
    (exports.L = {
        page_sn: 125345,
        page_name: 'ktt_local_life_scan'
    }),
    (exports.k = {
        page_sn: 125346,
        page_name: 'ktt_local_life_verify'
    }),
    (exports.j = {
        ENABLE: 0,
        DISABLE: 1
    }));
var s =
    ((exports.P = {
        STOP: 1,
        START: 2
    }),
    (exports.A = [
        {
            icon: (0, e.u)('wx/1274'),
            desc: '转化线下用户为线上团员',
            tips: '用户扫码支付后自动关注团长主页'
        },
        {
            icon: (0, e.u)('wx/ecaa'),
            desc: '手续费远低于同类产品',
            tips: '平台不收取手续费，还补贴千分之三技术服务费'
        },
        {
            icon: (0, e.u)('wx/f7d8'),
            desc: '每笔收款都有清晰记录',
            tips: '时间、金额、收款码一目了然'
        },
        {
            icon: (0, e.u)('wx/d8db'),
            desc: '更多功能持续更新',
            tips: '未来将打通线上线下会员、积分、优惠券等玩法，敬请期待…'
        }
    ]),
    (exports.T = {
        DAILY_OVERVIEW: 0,
        MY_CODE_LIST: 1
    }),
    function (t, s) {
        if (void 0 === t) {
            t = Date.now();
        }
        if (void 0 === s) {
            s = 'YYYY年MM月dd日';
        }
        return e.N.formatTime(t / 1000, s);
    });
exports.t = {
    url: '/api/ktt_order/customer/offline_payment/create_order',
    $c: true,
    $e: true
};
exports.e = {
    url: '/api/ktt_gateway/user/biz/pay_code/detail/add',
    $c: true,
    $s: true
};
exports.m = {
    url: '/api/ktt_gateway/user/biz/pay_code/detail/modify',
    $c: true,
    $s: true
};
exports.p = {
    url: '/api/ktt_gateway/user/biz/pay_code/detail/op',
    $c: true,
    $s: true
};
exports.h = {
    url: '/api/ktt_gateway/user/biz/pay_code/detail/query',
    $c: true,
    $s: true
};
exports.c = {
    url: '/api/ktt_gateway/user/biz/pay_code/list/query',
    $c: true,
    $s: true
};
exports.i = {
    url: '/api/ktt_order/business/offline_payment/today_overview',
    $c: true,
    $s: true
};
exports.q = {
    url: '/api/ktt_order/business/offline_payment/today_flow',
    $c: true,
    $s: true
};
exports.r = {
    url: '/api/ktt_order/business/offline_payment/flow',
    $c: true,
    $s: true
};
exports.n = {
    url: '/api/ktt_order/business/offline_payment/detail',
    $c: true,
    $s: true
};
exports.d = (e) => ((e.isDefault = 1 === e.type), (e.disable = e.status === t.DISABLE), e);
exports.b = (e) => (1 === e.type ? ((e.displayDate = s(e.date)), e) : ((e.dateTimeStr = s(e.date, 'hh:mm:ss')), e));
exports.f = (e) => {
    var [t, s] = e.split('.');
    return {
        before: Number(t).toLocaleString(),
        after: s
    };
};
exports.a = s;
exports.g = () => (0, e.C)();
