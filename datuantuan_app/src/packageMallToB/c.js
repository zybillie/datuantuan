Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.h = exports.g = exports.f = exports.e = exports.d = exports.c = exports.b = exports.a = exports.M = exports.D = void 0;
exports.i = function (e) {
    if (!Array.isArray(e)) {
        return false;
    }
    var t = e.filter((e) => 1 === e.expressStatus);
    return !!t.length && 10 === t[0].expressType && 1 === t.length;
};
exports.u = exports.k = exports.j = void 0;
var e = require('../c');
exports.D = {
    page_sn: 77671,
    page_name: 'ktt_distribution_setting'
};
exports.f = {
    page_sn: 77673,
    page_name: 'ktt_mymall_manage'
};
exports.d = {
    page_sn: 77672,
    page_name: 'ktt_mymall_detail'
};
exports.c = {
    page_sn: 77676,
    page_name: 'ktt_mymall_goods_manage'
};
exports.g = {
    page_sn: 82851,
    page_name: 'ktt_mall_share_manage'
};
exports.e = {
    page_sn: 89063,
    page_name: 'ktt_mall_landing'
};
exports.M = {
    page_sn: 90615,
    page_name: 'ktt_mall_category'
};
exports.j = {
    page_sn: 122422,
    page_name: 'ktt_mall_decoration'
};
exports.k = {
    page_sn: 122426,
    page_name: 'ktt_mall_mockup'
};
exports.a = {
    page_sn: 87550,
    page_name: 'ktt_mall_discount_edit'
};
exports.b = {
    page_sn: 87548,
    page_name: 'ktt_mall_discount_list'
};
exports.h = (0, e._)(function (t) {
    var { errorCode: r, errorMsg: a } = t;
    return (0, e.D)(function () {
        if (41009 === r && a) {
            return (0, e.f)(
                (0, e.eQ)({
                    content: a,
                    showCancel: false,
                    confirmText: '知道了'
                }),
                function (t) {
                    if (t.confirm) {
                        if (getCurrentPages().length > 1) {
                            (0, e.dy)();
                        } else {
                            (0, e.bk)({
                                url: e.L.index
                            });
                        }
                    }
                }
            );
        }
        (0, e.dP)(t);
    });
});
exports.u = (0, e._)(function (t) {
    return (0, e.f)(
        (0, e.b)({
            url: '/api/ktt_shop/shop_operate/modify_style_type',
            $s: true,
            $c: true,
            data: t
        }),
        function (e) {
            return (null == e ? void 0 : e.result) || {};
        }
    );
});
