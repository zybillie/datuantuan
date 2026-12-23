Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.l = exports.a = void 0;
var t = require('../../@babel/runtime/w');
var o = require('../../c');
require('../../n/bh/a');
var i = require('./gz.js');
var r = {
    1: {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/d2f9.png.slim.png',
        label: '商品新上架'
    },
    2: {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/8c8e.gif',
        label: '讲解中'
    }
};
var e = {
    goodsStatusTipList: [],
    showShareTips: false,
    currentNotice: {},
    currentIntroGoodsInfo: {}
};
var s = {
    bw(e) {
        var s;
        var a;
        switch (
            (this.$info({
                msg: 'ktt live socket msg',
                data: e
            }),
            e.bizScene)
        ) {
            case 'live_show_billboard_info_push':
                var n = (0, o.k)(e, 'bizData.billboardVo');
                var l = (0, o.k)(e, 'bizData.alterType');
                var p = null;
                if (n) {
                    p = {};
                    var c = i.r[n.billboardId - 1];
                    p = t(t(t({}, n), c), n.billboardInfoVo);
                    this.$impr({
                        page_el_sn: 6428797
                    });
                    (0, o.K)({
                        type: 'living_notice_board',
                        tags: {
                            living_notice_board: 'isc'
                        }
                    });
                }
                this.setData({
                    currentNotice: l ? p : null
                });
                break;
            case 'live_show_goods_box_hint_push':
                try {
                    var { bizData: d, bizSn: h } = e;
                    if (h === (null === (s = this.options) || void 0 === s ? void 0 : s.liveShowId)) {
                        var { hintType: u, goodsInfoList: b, activityNo: v } = d;
                        var _ = (b || []).map((i) => {
                            var { price: e, picUrl: s } = i;
                            return t(
                                t({}, i),
                                {},
                                {
                                    fmtPrice: o.N.price(e, 100),
                                    hintInfo: r[u],
                                    picUrl: s || (0, o.ed)(),
                                    hintType: u
                                }
                            );
                        });
                        var g = {};
                        if (2 === u) {
                            g = t(
                                {
                                    activityNo: v
                                },
                                _[0]
                            );
                        }
                        3 === u
                            ? (this.setData({
                                  goodsStatusTipList: [],
                                  showGoodsTips: false,
                                  currentIntroGoodsInfo: {}
                              }),
                              null === (a = this.checkNeedShowIntroEndTips) || void 0 === a || a.call(this))
                            : this.setData({
                                  goodsStatusTipList: _,
                                  showShareTips: false,
                                  showGoodsTips: true,
                                  currentIntroGoodsInfo: g
                              });
                    }
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    this.$error({
                        msg: 'ktt live push socket error',
                        data: e
                    });
                }
        }
    }
};
exports.l = t(
    {
        data: e
    },
    s
);
exports.a = (0, o.b$)({
    d: e,
    m: s
});
