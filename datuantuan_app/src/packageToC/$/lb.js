Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.a = function (o) {
    if (!(0, e.aE)(o.reminded_goods_id_set) || void 0 !== o.show_activity_feeds_list) {
        return o;
    }
};
exports.f = function (e) {
    var o;
    var i;
    var t;
    var l;
    var s =
        (null === (o = null == e ? void 0 : e.goods_info_with_sku_vo_list) || void 0 === o ? void 0 : o.length) ||
        (null === (i = null == e ? void 0 : e.goodsInfoWithSkuVoList) || void 0 === i ? void 0 : i.length);
    if (s > 1) {
        delete e.goods_info_with_sku_vo_list;
        delete e.goodsInfoWithSkuVoList;
        e.goods_info_with_sku_vo_list_len = s;
    } else if (1 === s) {
        var _ = ((null == e ? void 0 : e.goods_info_with_sku_vo_list) || (null == e ? void 0 : e.goodsInfoWithSkuVoList))[0];
        var d = ((null == _ ? void 0 : _.sku_list) || (null == _ ? void 0 : _.skuList)).length;
        if (d > 5) {
            delete _.sku_list;
            delete _.skuList;
            _.sku_list_len = d;
        }
    }
    var n =
        (null === (t = null == e ? void 0 : e.image_text_vos) || void 0 === t ? void 0 : t.length) ||
        (null === (l = null == e ? void 0 : e.imageTextVos) || void 0 === l ? void 0 : l.length);
    if (n > 0) {
        delete e.image_text_vos;
        delete e.imageTextVos;
        e.image_text_vos_len = n;
    }
    return e;
};
var e = require('../../c');
require('../../n/bh/a');
