$gwx7_XC_63 = (function (
    _,
    _v,
    _n,
    _p,
    _s,
    _wp,
    _wl,
    $gwn,
    $gwl,
    $gwh,
    wh,
    $gstack,
    $gwrt,
    gra,
    grb,
    TestTest,
    wfor,
    _ca,
    _da,
    _r,
    _rz,
    _o,
    _oz,
    _1,
    _1z,
    _2,
    _2z,
    _m,
    _mz,
    nv_getDate,
    nv_getRegExp,
    nv_console,
    nv_parseInt,
    nv_parseFloat,
    nv_isNaN,
    nv_isFinite,
    nv_decodeURI,
    nv_decodeURIComponent,
    nv_encodeURI,
    nv_encodeURIComponent,
    $gdc,
    nv_JSON,
    _af,
    _gv,
    _ai,
    _grp,
    _gd,
    _gapi,
    $ixc,
    _ic,
    _w,
    _ev,
    _tsd
) {
    return function (path, global) {
        if (typeof global === 'undefined') {
            if (typeof __GWX_GLOBAL__ === 'undefined') {
                global = {};
            } else {
                global = __GWX_GLOBAL__;
            }
        }
        if (typeof __WXML_GLOBAL__ === 'undefined') {
            __WXML_GLOBAL__ = {};
        }
        __WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
        var e_ = {};
        if (typeof global.entrys === 'undefined') {
            global.entrys = {};
        }
        e_ = global.entrys;
        var d_ = {};
        if (typeof global.defines === 'undefined') {
            global.defines = {};
        }
        d_ = global.defines;
        var f_ = {};
        if (typeof global.modules === 'undefined') {
            global.modules = {};
        }
        f_ = global.modules || {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_63 || [];
        function gz$gwx7_XC_63_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_63_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_63_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_63_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择通知对象']);
                Z([3, 'glp']);
                Z([3, 'aw2']);
                Z([3, 'showSelectGoodsPanel']);
                Z([3, 'glq note-people']);
                Z([3, 't']);
                Z([3, '商品名称']);
                Z([3, 'glr']);
                Z([3, 'cqk']);
                Z([a, [[7], [3, 'goodsDisplayLabel']]]);
                Z([3, 'd']);
                Z([3, 'showSelectDateTime']);
                Z([3, 'glq note-datetime']);
                Z(z[6]);
                Z([3, '订单时间']);
                Z(z[8]);
                Z(z[9]);
                Z([a, [[7], [3, 'dateDisplayLabel']]]);
                Z(z[11]);
                Z([3, 'showSelectOrderTypePanel']);
                Z([3, 'glq']);
                Z(z[6]);
                Z([3, '订单状态']);
                Z(z[8]);
                Z(z[9]);
                Z([a, [[6], [[6], [[7], [3, 'buyersListMap']], [[7], [3, 'shipStatus']]], [3, 'labelText']]]);
                Z(z[11]);
                Z([[7], [3, 'isJoinOrderRecordExist']]);
                Z(z[21]);
                Z([3, 'glu']);
                Z(z[6]);
                Z([3, '过滤拼团未成功的订单']);
                Z([3, 'm2']);
                Z([3, '开启后，拼团未成功的团员不会显示在通知对象中']);
                Z([3, 'glv']);
                Z([3, 'onSwitchFilterGroupBuyOrder']);
                Z([[7], [3, 'filterGroupingOrder']]);
                Z([3, 'deu']);
                Z([3, '#07C160']);
                Z([[6], [[6], [[7], [3, 'buyersListMap']], [[7], [3, 'shipStatus']]], [3, 'loading']]);
                Z([3, 'checkboxChange']);
                Z([3, 'getDeliveryInformList']);
                Z([[7], [3, 'buyersListMap']]);
                Z([[7], [3, 'shipStatus']]);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'buyersListMap']], [[7], [3, 'shipStatus']]], [3, 'hasLoad']],
                    [
                        [2, '==='],
                        [[6], [[6], [[6], [[7], [3, 'buyersListMap']], [[7], [3, 'shipStatus']]], [3, 'membersList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无数据']);
                Z([3, 'bis']);
                Z([3, 'ha']);
                Z([3, 'dd']);
                Z([3, 'handleSelectAll']);
                Z([3, 'c3w']);
                Z([
                    a,
                    [3, 'vr '],
                    [
                        [2, '?:'],
                        [[6], [[6], [[7], [3, 'buyersListMap']], [[7], [3, 'shipStatus']]], [3, 'selectAll']],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([3, '全选']);
                Z([3, 'handleSubmit']);
                Z([
                    a,
                    [3, 'hk '],
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [[6], [[6], [[7], [3, 'buyersListMap']], [[7], [3, 'shipStatus']]], [3, 'curNoticeCount']],
                            [1, 0]
                        ],
                        [1, 'c9p'],
                        [1, '']
                    ]
                ]);
                Z([a, [3, ' 确定(已选'], [[6], [[6], [[7], [3, 'buyersListMap']], [[7], [3, 'shipStatus']]], [3, 'curNoticeCount']], [3, '人) ']]);
                Z([[7], [3, 'allOrderSelectedTimeData']]);
                Z([3, 'hideDateTimeContainer']);
                Z([3, 'confirmDateTimeContainer']);
                Z([[7], [3, 'showDateTimeContainer']]);
                Z([3, 'hideSelectGoodsPanel']);
                Z([3, 'handleSearchGoods']);
                Z([3, 'handleGoodsSelect']);
                Z([3, 'handleSelectAllGoods']);
                Z([3, 'selectedGoodsSubmit']);
                Z([3, 'handleTapSelectAllShowGoods']);
                Z([[7], [3, 'goodsSearchInput']]);
                Z([[7], [3, 'selectAllGoods']]);
                Z([[7], [3, 'selectAllShowGoods']]);
                Z([[7], [3, 'goodsList']]);
                Z([[7], [3, 'showGoodsListPanle']]);
                Z([[7], [3, 'showGoodsIdMap']]);
                Z([[7], [3, 'selectOrderStatusPanelVisible']]);
                Z([3, 'hideSelectOrderTypePanel']);
                Z([3, 'handleSelectOrderStatus']);
                Z([[7], [3, 'ORDER_STATUS_KEY_LIST']]);
                Z(z[44]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_63_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_63_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_63 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_63 = true;
        var x = ['./packageToB/pages/expressNotifyList/expressNotifyList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_63_1();
            var o06F = _n('r');
            _rz(z, o06F, 'style', 0, e, s, gg);
            var fC7F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o06F, fC7F);
            var cD7F = _n('v');
            _rz(z, cD7F, 'class', 2, e, s, gg);
            var hE7F = _n('v');
            _rz(z, hE7F, 'class', 3, e, s, gg);
            var cG7F = _mz(z, 'v', ['bind:tap', 4, 'class', 1], [], e, s, gg);
            var oH7F = _n('v');
            _rz(z, oH7F, 'class', 6, e, s, gg);
            var lI7F = _oz(z, 7, e, s, gg);
            _(oH7F, lI7F);
            _(cG7F, oH7F);
            var aJ7F = _n('v');
            _rz(z, aJ7F, 'class', 8, e, s, gg);
            var tK7F = _n('v');
            _rz(z, tK7F, 'class', 9, e, s, gg);
            var eL7F = _oz(z, 10, e, s, gg);
            _(tK7F, eL7F);
            _(aJ7F, tK7F);
            var bM7F = _n('v');
            _rz(z, bM7F, 'class', 11, e, s, gg);
            _(aJ7F, bM7F);
            _(cG7F, aJ7F);
            _(hE7F, cG7F);
            var oN7F = _mz(z, 'v', ['bind:tap', 12, 'class', 1], [], e, s, gg);
            var xO7F = _n('v');
            _rz(z, xO7F, 'class', 14, e, s, gg);
            var oP7F = _oz(z, 15, e, s, gg);
            _(xO7F, oP7F);
            _(oN7F, xO7F);
            var fQ7F = _n('v');
            _rz(z, fQ7F, 'class', 16, e, s, gg);
            var cR7F = _n('v');
            _rz(z, cR7F, 'class', 17, e, s, gg);
            var hS7F = _oz(z, 18, e, s, gg);
            _(cR7F, hS7F);
            _(fQ7F, cR7F);
            var oT7F = _n('v');
            _rz(z, oT7F, 'class', 19, e, s, gg);
            _(fQ7F, oT7F);
            _(oN7F, fQ7F);
            _(hE7F, oN7F);
            var cU7F = _mz(z, 'v', ['bind:tap', 20, 'class', 1], [], e, s, gg);
            var oV7F = _n('v');
            _rz(z, oV7F, 'class', 22, e, s, gg);
            var lW7F = _oz(z, 23, e, s, gg);
            _(oV7F, lW7F);
            _(cU7F, oV7F);
            var aX7F = _n('v');
            _rz(z, aX7F, 'class', 24, e, s, gg);
            var tY7F = _n('v');
            _rz(z, tY7F, 'class', 25, e, s, gg);
            var eZ7F = _oz(z, 26, e, s, gg);
            _(tY7F, eZ7F);
            _(aX7F, tY7F);
            var b17F = _n('v');
            _rz(z, b17F, 'class', 27, e, s, gg);
            _(aX7F, b17F);
            _(cU7F, aX7F);
            _(hE7F, cU7F);
            var oF7F = _v();
            _(hE7F, oF7F);
            if (_oz(z, 28, e, s, gg)) {
                oF7F.wxVkey = 1;
                var o27F = _n('v');
                _rz(z, o27F, 'class', 29, e, s, gg);
                var x37F = _n('v');
                _rz(z, x37F, 'class', 30, e, s, gg);
                var o47F = _n('v');
                _rz(z, o47F, 'class', 31, e, s, gg);
                var f57F = _oz(z, 32, e, s, gg);
                _(o47F, f57F);
                _(x37F, o47F);
                var c67F = _n('v');
                _rz(z, c67F, 'class', 33, e, s, gg);
                var h77F = _oz(z, 34, e, s, gg);
                _(c67F, h77F);
                _(x37F, c67F);
                _(o27F, x37F);
                var o87F = _n('v');
                _rz(z, o87F, 'class', 35, e, s, gg);
                var c97F = _mz(z, 'switch', ['bind:change', 36, 'checked', 1, 'class', 2, 'color', 3, 'disabled', 4], [], e, s, gg);
                _(o87F, c97F);
                _(o27F, o87F);
                _(oF7F, o27F);
            }
            oF7F.wxXCkey = 1;
            _(cD7F, hE7F);
            var o07F = _mz(z, 'ty', ['bind:onCheckboxChange', 41, 'bind:onLoadMore', 1, 'buyersListMap', 2, 'key', 3], [], e, s, gg);
            _(cD7F, o07F);
            _(o06F, cD7F);
            var xA7F = _v();
            _(o06F, xA7F);
            if (_oz(z, 45, e, s, gg)) {
                xA7F.wxVkey = 1;
                var lA8F = _n('v');
                _rz(z, lA8F, 'class', 46, e, s, gg);
                var aB8F = _n('bw');
                _rz(z, aB8F, 'hintText', 47, e, s, gg);
                _(lA8F, aB8F);
                _(xA7F, lA8F);
            }
            var tC8F = _n('v');
            _rz(z, tC8F, 'class', 48, e, s, gg);
            _(o06F, tC8F);
            var eD8F = _n('t');
            _(o06F, eD8F);
            var bE8F = _n('v');
            _rz(z, bE8F, 'class', 49, e, s, gg);
            var oF8F = _n('v');
            _rz(z, oF8F, 'class', 50, e, s, gg);
            var xG8F = _mz(z, 'v', ['bindtap', 51, 'class', 1], [], e, s, gg);
            var oH8F = _n('v');
            _rz(z, oH8F, 'class', 53, e, s, gg);
            _(xG8F, oH8F);
            var fI8F = _n('text');
            var cJ8F = _oz(z, 54, e, s, gg);
            _(fI8F, cJ8F);
            _(xG8F, fI8F);
            _(oF8F, xG8F);
            var hK8F = _mz(z, 'v', ['bind:tap', 55, 'class', 1], [], e, s, gg);
            var oL8F = _oz(z, 57, e, s, gg);
            _(hK8F, oL8F);
            _(oF8F, hK8F);
            _(bE8F, oF8F);
            var cM8F = _n('t');
            _(bE8F, cM8F);
            _(o06F, bE8F);
            var oN8F = _mz(z, 'tx', ['allOrderSelectedTimeData', 58, 'bind:hide', 1, 'bind:submit', 2, 'show', 3], [], e, s, gg);
            _(o06F, oN8F);
            var lO8F = _mz(
                z,
                't0',
                [
                    'bind:close',
                    62,
                    'bind:handleSearchGoods',
                    1,
                    'bind:handleSelect',
                    2,
                    'bind:handleSelectAllGoods',
                    3,
                    'bind:handleSubmit',
                    4,
                    'bind:handleTapSelectAllShowGoods',
                    5,
                    'goodsSearchInput',
                    6,
                    'selectAllGoods',
                    7,
                    'selectAllShowGoods',
                    8,
                    'selectedGoodsList',
                    9,
                    'show',
                    10,
                    'showGoodsIdMap',
                    11
                ],
                [],
                e,
                s,
                gg
            );
            _(o06F, lO8F);
            var oB7F = _v();
            _(o06F, oB7F);
            if (_oz(z, 74, e, s, gg)) {
                oB7F.wxVkey = 1;
                var aP8F = _mz(z, 'tz', ['bind:onClose', 75, 'bind:onSelect', 1, 'list', 2, 'selectedId', 3], [], e, s, gg);
                _(oB7F, aP8F);
            }
            xA7F.wxXCkey = 1;
            xA7F.wxXCkey = 3;
            oB7F.wxXCkey = 1;
            oB7F.wxXCkey = 3;
            _(r, o06F);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        if (path && e_[path]) {
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx7_XC_63';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                if (typeof outerGlobal.__webview_engine_version__ != 'undefined' && outerGlobal.__webview_engine_version__ + 0.000001 >= 0.020001 && outerGlobal.__mergeData__) {
                    env = outerGlobal.__mergeData__(env, dd);
                }
                try {
                    main(env, {}, root, global);
                    _tsd(root);
                    if (typeof outerGlobal.__webview_engine_version__ == 'undefined' || outerGlobal.__webview_engine_version__ + 0.000001 < 0.010001) {
                        return _ev(root);
                    }
                } catch (err) {
                    console.log('CatchClause', err);
                    console.log('CatchClause', err);
                    console.log(err);
                }
                g = '';
                return root;
            };
        }
    };
})(
    __g.a,
    __g.b,
    __g.c,
    __g.d,
    __g.e,
    __g.f,
    __g.g,
    __g.h,
    __g.i,
    __g.j,
    __g.k,
    __g.l,
    __g.m,
    __g.n,
    __g.o,
    __g.p,
    __g.q,
    __g.r,
    __g.s,
    __g.t,
    __g.u,
    __g.v,
    __g.w,
    __g.x,
    __g.y,
    __g.z,
    __g.A,
    __g.B,
    __g.C,
    __g.D,
    __g.E,
    __g.F,
    __g.G,
    __g.H,
    __g.I,
    __g.J,
    __g.K,
    __g.L,
    __g.M,
    __g.N,
    __g.O,
    __g.P,
    __g.Q,
    __g.R,
    __g.S,
    __g.T,
    __g.U,
    __g.V,
    __g.W,
    __g.X,
    __g.Y,
    __g.Z,
    __g.aa
);
if (__vd_version_info__.delayedGwx || false) {
    $gwx7_XC_63();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/expressNotifyList/expressNotifyList.wxml'] = [$gwx7_XC_63, './packageToB/pages/expressNotifyList/expressNotifyList.wxml'];
} else {
    __wxAppCode__['packageToB/pages/expressNotifyList/expressNotifyList.wxml'] = $gwx7_XC_63('./packageToB/pages/expressNotifyList/expressNotifyList.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/expressNotifyList/expressNotifyList.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'glp .',
            [1],
            'aw2{background-color:#fff;color:#151516;margin-bottom:',
            [0, 24],
            ';overflow:hidden}\n.',
            [1],
            'glp .',
            [1],
            'aw2 .',
            [1],
            'glq{align-items:center;display:flex;height:',
            [0, 112],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'glp .',
            [1],
            'aw2 .',
            [1],
            'glq:not(:last-child){border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'glp .',
            [1],
            'aw2 .',
            [1],
            'glq .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            '}\n.',
            [1],
            'glp .',
            [1],
            'aw2 .',
            [1],
            'glq .',
            [1],
            'glr{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'glp .',
            [1],
            'aw2 .',
            [1],
            'glq .',
            [1],
            'glr .',
            [1],
            'd{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/38ae.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'glp .',
            [1],
            'aw2 .',
            [1],
            'glu .',
            [1],
            't{line-height:1}\n.',
            [1],
            'glp .',
            [1],
            'aw2 .',
            [1],
            'glu .',
            [1],
            'm2{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            ';padding-top:',
            [0, 14],
            '}\n.',
            [1],
            'ha{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;padding:',
            [0, 24],
            ' ',
            [0, 32],
            ';position:fixed;width:100%}\n.',
            [1],
            'ha .',
            [1],
            'dd{align-items:center;display:flex;justify-content:space-between}\n.',
            [1],
            'ha .',
            [1],
            'vr{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d38b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;flex-shrink:0;height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'ha .',
            [1],
            'vr.',
            [1],
            'lz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/b744.png.slim.png")}\n.',
            [1],
            'ha .',
            [1],
            'c3w{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'ha .',
            [1],
            'c3w wx-text{margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'ha .',
            [1],
            'hk{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:',
            [0, 422],
            '}\n.',
            [1],
            'ha .',
            [1],
            'c9p{background:rgba(7,193,96,.3)}\n.',
            [1],
            'bis{height:',
            [0, 134],
            ';width:100%}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/expressNotifyList/expressNotifyList.wxss:1:1405)',
        {
            path: './packageToB/pages/expressNotifyList/expressNotifyList.wxss'
        }
    );
}
