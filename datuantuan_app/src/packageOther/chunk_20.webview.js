$gwx15_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_13 || [];
        function gz$gwx15_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '订单列表']);
                Z([3, 't']);
                Z([3, 'wx/9199.png']);
                Z([3, 'ch']);
                Z([3, ' 请选择您要咨询的订单\n']);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([3, '#fff']);
                Z([3, '']);
                Z([1, 100]);
                Z([[7], [3, 'orderList']]);
                Z([3, 'index']);
                Z([3, 'ads']);
                Z([[7], [3, 'index']]);
                Z([3, 'ef']);
                Z([3, 'ek']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'activityTitle']]]);
                Z([
                    a,
                    [3, 'vc '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'showAllList']],
                        [1, 'fkn'],
                        [1, '']
                    ]
                ]);
                Z([3, 'idx']);
                Z([3, 'order']);
                Z([[6], [[7], [3, 'item']], [3, 'subOrderList']]);
                Z(z[19]);
                Z([
                    a,
                    [3, 'fko '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'idx']],
                                [1, 0]
                            ],
                            [
                                [2, '&&'],
                                [
                                    [2, '==='],
                                    [[7], [3, 'idx']],
                                    [1, 1]
                                ],
                                [
                                    [2, '!'],
                                    [[6], [[7], [3, 'item']], [3, 'showAllList']]
                                ]
                            ]
                        ],
                        [1, 'ctp'],
                        [1, '']
                    ]
                ]);
                Z([3, 'adq']);
                Z([3, 'fj']);
                Z([[6], [[7], [3, 'order']], [3, 'thumbUrl']]);
                Z([3, 'adg']);
                Z([3, 'd0']);
                Z([a, [[6], [[7], [3, 'order']], [3, 'goodsName']]]);
                Z([[6], [[7], [3, 'order']], [3, 'spec']]);
                Z([3, 'ahc']);
                Z([a, [3, '规格: '], [[6], [[7], [3, 'order']], [3, 'spec']]]);
                Z([3, 'a0g']);
                Z([3, 'ep']);
                Z([3, '¥']);
                Z([a, [[12], [[6], [[7], [3, 'formate']], [3, 'formatPrice']], [[5], [[6], [[7], [3, 'order']], [3, 'goodsPrice']]]]]);
                Z([3, 'g5']);
                Z([a, [3, '+'], [[6], [[7], [3, 'order']], [3, 'goodsNumber']], [3, '件']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'idx']],
                    [1, 0]
                ]);
                Z([3, 'fkp']);
                Z([3, 'gotoOrder']);
                Z([3, 'cly']);
                Z([[7], [3, 'item']]);
                Z([3, ' 查看订单 ']);
                Z([3, 'copyOrderSn']);
                Z(z[42]);
                Z(z[43]);
                Z([3, ' 复制订单编号 ']);
                Z([[7], [3, 'showSendOrder']]);
                Z([3, 'handleSelectOrder']);
                Z(z[42]);
                Z(z[43]);
                Z([3, ' 发送订单 ']);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'subOrderList']], [3, 'length']],
                        [1, 1]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'showAllList']]
                    ]
                ]);
                Z([3, 'handleExpend']);
                Z([3, 'bn-']);
                Z(z[14]);
                Z([3, '展开']);
                Z([[6], [[7], [3, 'item']], [3, 'showAllList']]);
                Z([3, 'handleFlod']);
                Z([3, 'fkq']);
                Z(z[14]);
                Z([3, '折叠']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_13 = true;
        var x = ['./packageOther/pages/chatOrderList/chatOrderList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_13_1();
            var fEGB = _n('r');
            _rz(z, fEGB, 'style', 0, e, s, gg);
            var cFGB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fEGB, cFGB);
            var hGGB = _n('v');
            _rz(z, hGGB, 'class', 2, e, s, gg);
            var oHGB = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(hGGB, oHGB);
            var cIGB = _oz(z, 5, e, s, gg);
            _(hGGB, cIGB);
            _(fEGB, hGGB);
            var oJGB = _mz(z, 's', ['bind:loadMore', 6, 'hasMore', 1, 'noMoreBgColor', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
            var lKGB = _v();
            _(oJGB, lKGB);
            var aLGB = function (eNGB, tMGB, bOGB, gg) {
                var xQGB = _mz(z, 'v', ['class', 13, 'data-index', 1], [], eNGB, tMGB, gg);
                var cTGB = _n('v');
                _rz(z, cTGB, 'class', 15, eNGB, tMGB, gg);
                var hUGB = _n('v');
                _rz(z, hUGB, 'class', 16, eNGB, tMGB, gg);
                var oVGB = _oz(z, 17, eNGB, tMGB, gg);
                _(hUGB, oVGB);
                _(cTGB, hUGB);
                _(xQGB, cTGB);
                var cWGB = _n('v');
                _rz(z, cWGB, 'class', 18, eNGB, tMGB, gg);
                var oXGB = _v();
                _(cWGB, oXGB);
                var lYGB = function (t1GB, aZGB, e2GB, gg) {
                    var o4GB = _n('v');
                    _rz(z, o4GB, 'class', 23, t1GB, aZGB, gg);
                    var o6GB = _n('v');
                    _rz(z, o6GB, 'class', 24, t1GB, aZGB, gg);
                    var f7GB = _mz(z, 'j', ['externalClass', 25, 'src', 1], [], t1GB, aZGB, gg);
                    _(o6GB, f7GB);
                    var c8GB = _n('v');
                    _rz(z, c8GB, 'class', 27, t1GB, aZGB, gg);
                    var o0GB = _n('v');
                    _rz(z, o0GB, 'class', 28, t1GB, aZGB, gg);
                    var cAHB = _oz(z, 29, t1GB, aZGB, gg);
                    _(o0GB, cAHB);
                    _(c8GB, o0GB);
                    var h9GB = _v();
                    _(c8GB, h9GB);
                    if (_oz(z, 30, t1GB, aZGB, gg)) {
                        h9GB.wxVkey = 1;
                        var oBHB = _n('v');
                        _rz(z, oBHB, 'class', 31, t1GB, aZGB, gg);
                        var lCHB = _oz(z, 32, t1GB, aZGB, gg);
                        _(oBHB, lCHB);
                        _(h9GB, oBHB);
                    }
                    var aDHB = _n('v');
                    _rz(z, aDHB, 'class', 33, t1GB, aZGB, gg);
                    var tEHB = _n('v');
                    _rz(z, tEHB, 'class', 34, t1GB, aZGB, gg);
                    var eFHB = _n('text');
                    var bGHB = _oz(z, 35, t1GB, aZGB, gg);
                    _(eFHB, bGHB);
                    _(tEHB, eFHB);
                    var oHHB = _oz(z, 36, t1GB, aZGB, gg);
                    _(tEHB, oHHB);
                    _(aDHB, tEHB);
                    var xIHB = _n('v');
                    _rz(z, xIHB, 'class', 37, t1GB, aZGB, gg);
                    var oJHB = _oz(z, 38, t1GB, aZGB, gg);
                    _(xIHB, oJHB);
                    _(aDHB, xIHB);
                    _(c8GB, aDHB);
                    h9GB.wxXCkey = 1;
                    _(o6GB, c8GB);
                    _(o4GB, o6GB);
                    var x5GB = _v();
                    _(o4GB, x5GB);
                    if (_oz(z, 39, t1GB, aZGB, gg)) {
                        x5GB.wxVkey = 1;
                        var fKHB = _n('v');
                        _rz(z, fKHB, 'class', 40, t1GB, aZGB, gg);
                        var hMHB = _mz(z, 'v', ['bind:tap', 41, 'class', 1, 'data-item', 2], [], t1GB, aZGB, gg);
                        var oNHB = _oz(z, 44, t1GB, aZGB, gg);
                        _(hMHB, oNHB);
                        _(fKHB, hMHB);
                        var cOHB = _mz(z, 'v', ['bind:tap', 45, 'class', 1, 'data-item', 2], [], t1GB, aZGB, gg);
                        var oPHB = _oz(z, 48, t1GB, aZGB, gg);
                        _(cOHB, oPHB);
                        _(fKHB, cOHB);
                        var cLHB = _v();
                        _(fKHB, cLHB);
                        if (_oz(z, 49, t1GB, aZGB, gg)) {
                            cLHB.wxVkey = 1;
                            var lQHB = _mz(z, 'v', ['bind:tap', 50, 'class', 1, 'data-item', 2], [], t1GB, aZGB, gg);
                            var aRHB = _oz(z, 53, t1GB, aZGB, gg);
                            _(lQHB, aRHB);
                            _(cLHB, lQHB);
                        }
                        cLHB.wxXCkey = 1;
                        _(x5GB, fKHB);
                    }
                    x5GB.wxXCkey = 1;
                    _(e2GB, o4GB);
                    return e2GB;
                };
                oXGB.wxXCkey = 4;
                _2z(z, 21, lYGB, eNGB, tMGB, gg, oXGB, 'order', 'idx', 'idx');
                _(xQGB, cWGB);
                var oRGB = _v();
                _(xQGB, oRGB);
                if (_oz(z, 54, eNGB, tMGB, gg)) {
                    oRGB.wxVkey = 1;
                    var tSHB = _mz(z, 'v', ['catch:tap', 55, 'class', 1, 'data-index', 2], [], eNGB, tMGB, gg);
                    var eTHB = _oz(z, 58, eNGB, tMGB, gg);
                    _(tSHB, eTHB);
                    _(oRGB, tSHB);
                }
                var fSGB = _v();
                _(xQGB, fSGB);
                if (_oz(z, 59, eNGB, tMGB, gg)) {
                    fSGB.wxVkey = 1;
                    var bUHB = _mz(z, 'v', ['catch:tap', 60, 'class', 1, 'data-index', 2], [], eNGB, tMGB, gg);
                    var oVHB = _oz(z, 63, eNGB, tMGB, gg);
                    _(bUHB, oVHB);
                    _(fSGB, bUHB);
                }
                oRGB.wxXCkey = 1;
                fSGB.wxXCkey = 1;
                _(bOGB, xQGB);
                return bOGB;
            };
            lKGB.wxXCkey = 4;
            _2z(z, 11, aLGB, e, s, gg, lKGB, 'item', 'index', 'index');
            _(fEGB, oJGB);
            _(r, fEGB);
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
                g = '$gwx15_XC_13';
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
    $gwx15_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatOrderList/chatOrderList.wxml'] = [$gwx15_XC_13, './packageOther/pages/chatOrderList/chatOrderList.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatOrderList/chatOrderList.wxml'] = $gwx15_XC_13('./packageOther/pages/chatOrderList/chatOrderList.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/chatOrderList/chatOrderList.wxss'] = setCssToHead(
        [
            '.',
            [1],
            't{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.04);color:#151516;display:flex;font-size:',
            [0, 36],
            ';font-weight:700;height:',
            [0, 108],
            ';padding-left:',
            [0, 32],
            '}\n.',
            [1],
            't .',
            [1],
            'ch{height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'ads{background:#fff;border-bottom:1px solid rgba(0,0,0,.04);margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'ads .',
            [1],
            'ef{align-items:center;display:flex;margin-bottom:',
            [0, 6],
            ';padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' 0}\n.',
            [1],
            'ads .',
            [1],
            'ef .',
            [1],
            'ek{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700;line-height:',
            [0, 30],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 582],
            '}\n.',
            [1],
            'ads .',
            [1],
            'vc{height:',
            [0, 282],
            ';overflow:hidden;padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'ads .',
            [1],
            'fkn{height:auto;overflow:auto}\n.',
            [1],
            'ads .',
            [1],
            'fko{border-top:1px solid rgba(0,0,0,.04)}\n.',
            [1],
            'ads .',
            [1],
            'fkp{color:#151516;display:flex;flex-direction:row;font-size:',
            [0, 24],
            ';justify-content:flex-end;margin:',
            [0, 24],
            ' 0;width:100%}\n.',
            [1],
            'ads .',
            [1],
            'fkp .',
            [1],
            'cly{align-items:center;border:1px solid rgba(7,193,96,.5);border-radius:4px;color:#07c160;display:flex;height:',
            [0, 48],
            ';justify-content:center;margin-right:',
            [0, 24],
            ';padding:0 ',
            [0, 12],
            ';position:relative}\n.',
            [1],
            'ads .',
            [1],
            'fkp .',
            [1],
            'cly:not(:last-of-type){border:1px solid rgba(0,0,0,.24);color:#151516}\n.',
            [1],
            'ads .',
            [1],
            'adq{align-items:center;border-bottom:1px solid rgba(0,0,0,.04);display:flex;padding:',
            [0, 32],
            ' 0}\n.',
            [1],
            'ads .',
            [1],
            'adq:last-of-type{border-bottom:none}\n.',
            [1],
            'ads .',
            [1],
            'adq .',
            [1],
            'fj{border-radius:',
            [0, 4],
            ';height:',
            [0, 120],
            ';width:',
            [0, 120],
            '}\n.',
            [1],
            'ads .',
            [1],
            'adq .',
            [1],
            'adg{line-height:1;margin-left:',
            [0, 16],
            ';width:',
            [0, 550],
            '}\n.',
            [1],
            'ads .',
            [1],
            'adq .',
            [1],
            'adg .',
            [1],
            'd0{color:#151516;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'ads .',
            [1],
            'adq .',
            [1],
            'adg .',
            [1],
            'ahc,.',
            [1],
            'ads .',
            [1],
            'adq .',
            [1],
            'adg .',
            [1],
            'd0{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.',
            [1],
            'ads .',
            [1],
            'adq .',
            [1],
            'adg .',
            [1],
            'ahc{color:#9c9c9c;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'ads .',
            [1],
            'adq .',
            [1],
            'adg .',
            [1],
            'a0g{align-items:center;display:flex;height:',
            [0, 32],
            ';justify-content:space-between;margin-top:',
            [0, 16],
            ';width:100%}\n.',
            [1],
            'ads .',
            [1],
            'adq .',
            [1],
            'adg .',
            [1],
            'a0g .',
            [1],
            'ep{color:#ff6722;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'ads .',
            [1],
            'adq .',
            [1],
            'adg .',
            [1],
            'a0g .',
            [1],
            'ep wx-text{font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            '}\n.',
            [1],
            'ads .',
            [1],
            'adq .',
            [1],
            'adg .',
            [1],
            'a0g .',
            [1],
            'g5{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'ads .',
            [1],
            'ctp{border:none}\n.',
            [1],
            'ads .',
            [1],
            'bn-,.',
            [1],
            'ads .',
            [1],
            'fkq{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';padding-bottom:',
            [0, 32],
            ';text-align:center}\n.',
            [1],
            'ads .',
            [1],
            'bn-::after,.',
            [1],
            'ads .',
            [1],
            'fkq::after{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;content:"";display:inline-block;height:',
            [0, 20],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'ads .',
            [1],
            'bn-::after{transform:rotate(90deg)}\n.',
            [1],
            'ads .',
            [1],
            'fkq::after{transform:rotate(-90deg)}\n.',
            [1],
            'ads:first-of-type{margin-top:0}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageOther/pages/chatOrderList/chatOrderList.wxss:1:1784)',
        {
            path: './packageOther/pages/chatOrderList/chatOrderList.wxss'
        }
    );
}
