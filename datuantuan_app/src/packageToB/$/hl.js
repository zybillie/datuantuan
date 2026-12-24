Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.P = void 0;
var P = require('../../@babel/runtime/a');
var e = require('./hk.js');
exports.P = P(
    P(
        P(
            P(
                P(
                    P(
                        P(P(P({}, e.P.WAIT_SUPPLY_HANDLE, '待团长审核'), e.P.WAIT_SUPPLY_RETURN_GOODS, '供货商同意退货，待退货'), e.P.WAIT_SUPPLIER_HANDLE, '待供货商处理'),
                        e.P.RETURN_WAIT_SUPPLIER_HANDLE,
                        '已退货，待供货商处理'
                    ),
                    e.P.REFUNDING,
                    '退款中'
                ),
                e.P.REFUND_SUCCESS,
                '已退款'
            ),
            e.P.CANCELED,
            '退款已被团长撤销'
        ),
        e.P.REFUSED,
        '退款已被供货商拒绝'
    ),
    e.P.REFUND_REFUSED,
    '退款已被团长驳回'
);
