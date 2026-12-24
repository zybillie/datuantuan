$gwx10_XC_54 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_54 || [];
        function gz$gwx10_XC_54_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '导入商品反馈']);
                Z([3, 'd9i']);
                Z([3, 'd9j']);
                Z([a, [3, '已成功导入'], [[7], [3, 'successCount']], [3, '个商品']]);
                Z([3, 'mj']);
                Z([3, 'll']);
                Z([a, [3, '以下'], [[7], [3, 'skuCodeDuplicateGoodsCount']], [3, '个商品由于商品编码重复，导入失败。']]);
                Z([3, '已为您展示重复的商品规格及对应商品编码，您可以截图保存，返回团购修改商品编码。']);
                Z([3, 'd9k']);
                Z([3, 'd9l']);
                Z([3, '导入失败的商品规格']);
                Z(z[10]);
                Z([3, '重复的商品规格']);
                Z([[7], [3, 'failList']]);
                Z([3, 'd9m']);
                Z([3, 'd9n']);
                Z([3, 'fj']);
                Z([3, 'aspectFill']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'importVo']], [3, 'goodsCover']],
                    [[7], [3, 'defaultGoodsImg']]
                ]);
                Z([3, 'adg']);
                Z([3, 'd0']);
                Z([a, [[6], [[6], [[7], [3, 'item']], [3, 'importVo']], [3, 'goodsName']]]);
                Z([3, 'a-o']);
                Z([3, '规格： ']);
                Z([[6], [[6], [[6], [[7], [3, 'item']], [3, 'importVo']], [3, 'skuSpecList']], [3, 'length']]);
                Z([3, 'idx']);
                Z([3, 'skuSpec']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'importVo']], [3, 'skuSpecList']]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '!=='],
                            [[7], [3, 'idx']],
                            [1, 0]
                        ],
                        [1, ','],
                        [1, '']
                    ],
                    [[6], [[7], [3, 'skuSpec']], [3, 'name']]
                ]);
                Z([3, '无']);
                Z([3, 'd9o ll']);
                Z([a, [3, '商品编码：'], [[6], [[6], [[7], [3, 'item']], [3, 'importVo']], [3, 'skuCode']]]);
                Z([3, 'd9p']);
                Z([a, [3, '来源：'], [[6], [[6], [[7], [3, 'item']], [3, 'importVo']], [3, 'sourceFrom']]]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'targetVo']], [3, 'goodsCover']],
                    [[7], [3, 'defaultGoodsImg']]
                ]);
                Z(z[20]);
                Z(z[21]);
                Z([a, [[6], [[6], [[7], [3, 'item']], [3, 'targetVo']], [3, 'goodsName']]]);
                Z(z[23]);
                Z(z[24]);
                Z([[6], [[6], [[6], [[7], [3, 'item']], [3, 'targetVo']], [3, 'skuSpecList']], [3, 'length']]);
                Z(z[26]);
                Z(z[27]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'targetVo']], [3, 'skuSpecList']]);
                Z([a, z[29][1], z[29][2]]);
                Z(z[30]);
                Z(z[31]);
                Z([a, z[32][1], [[6], [[6], [[7], [3, 'item']], [3, 'targetVo']], [3, 'skuCode']]]);
                Z(z[33]);
                Z([3, '来源：商品库']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_54 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_54 = true;
        var x = ['./packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_54_1();
            var tY7F = _n('r');
            _rz(z, tY7F, 'style', 0, e, s, gg);
            var eZ7F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tY7F, eZ7F);
            var b17F = _n('v');
            _rz(z, b17F, 'class', 2, e, s, gg);
            var o27F = _n('v');
            _rz(z, o27F, 'class', 3, e, s, gg);
            _(b17F, o27F);
            var x37F = _n('v');
            var o47F = _oz(z, 4, e, s, gg);
            _(x37F, o47F);
            _(b17F, x37F);
            _(tY7F, b17F);
            var f57F = _n('v');
            _rz(z, f57F, 'class', 5, e, s, gg);
            var c67F = _n('v');
            var h77F = _n('text');
            _rz(z, h77F, 'class', 6, e, s, gg);
            var o87F = _oz(z, 7, e, s, gg);
            _(h77F, o87F);
            _(c67F, h77F);
            var c97F = _oz(z, 8, e, s, gg);
            _(c67F, c97F);
            _(f57F, c67F);
            var o07F = _n('v');
            _rz(z, o07F, 'class', 9, e, s, gg);
            var lA8F = _n('v');
            _rz(z, lA8F, 'class', 10, e, s, gg);
            var aB8F = _oz(z, 11, e, s, gg);
            _(lA8F, aB8F);
            _(o07F, lA8F);
            var tC8F = _n('v');
            _rz(z, tC8F, 'class', 12, e, s, gg);
            var eD8F = _oz(z, 13, e, s, gg);
            _(tC8F, eD8F);
            _(o07F, tC8F);
            _(f57F, o07F);
            var bE8F = _v();
            _(f57F, bE8F);
            var oF8F = function (oH8F, xG8F, fI8F, gg) {
                var hK8F = _n('v');
                _rz(z, hK8F, 'class', 15, oH8F, xG8F, gg);
                var oL8F = _n('v');
                _rz(z, oL8F, 'class', 16, oH8F, xG8F, gg);
                var cM8F = _mz(z, 'j', ['externalClass', 17, 'mode', 1, 'src', 2], [], oH8F, xG8F, gg);
                _(oL8F, cM8F);
                var oN8F = _n('v');
                _rz(z, oN8F, 'class', 20, oH8F, xG8F, gg);
                var lO8F = _n('v');
                _rz(z, lO8F, 'class', 21, oH8F, xG8F, gg);
                var aP8F = _oz(z, 22, oH8F, xG8F, gg);
                _(lO8F, aP8F);
                _(oN8F, lO8F);
                var tQ8F = _n('v');
                _rz(z, tQ8F, 'class', 23, oH8F, xG8F, gg);
                var bS8F = _oz(z, 24, oH8F, xG8F, gg);
                _(tQ8F, bS8F);
                var eR8F = _v();
                _(tQ8F, eR8F);
                if (_oz(z, 25, oH8F, xG8F, gg)) {
                    eR8F.wxVkey = 1;
                    var oT8F = _v();
                    _(eR8F, oT8F);
                    var xU8F = function (fW8F, oV8F, cX8F, gg) {
                        var oZ8F = _oz(z, 29, fW8F, oV8F, gg);
                        _(cX8F, oZ8F);
                        return cX8F;
                    };
                    oT8F.wxXCkey = 2;
                    _2z(z, 28, xU8F, oH8F, xG8F, gg, oT8F, 'skuSpec', 'idx', '');
                } else {
                    eR8F.wxVkey = 2;
                    var c18F = _oz(z, 30, oH8F, xG8F, gg);
                    _(eR8F, c18F);
                }
                eR8F.wxXCkey = 1;
                _(oN8F, tQ8F);
                var o28F = _n('v');
                _rz(z, o28F, 'class', 31, oH8F, xG8F, gg);
                var l38F = _oz(z, 32, oH8F, xG8F, gg);
                _(o28F, l38F);
                _(oN8F, o28F);
                var a48F = _n('v');
                _rz(z, a48F, 'class', 33, oH8F, xG8F, gg);
                var t58F = _oz(z, 34, oH8F, xG8F, gg);
                _(a48F, t58F);
                _(oN8F, a48F);
                _(oL8F, oN8F);
                _(hK8F, oL8F);
                var e68F = _n('v');
                _rz(z, e68F, 'class', 35, oH8F, xG8F, gg);
                var b78F = _mz(z, 'j', ['externalClass', 36, 'mode', 1, 'src', 2], [], oH8F, xG8F, gg);
                _(e68F, b78F);
                var o88F = _n('v');
                _rz(z, o88F, 'class', 39, oH8F, xG8F, gg);
                var x98F = _n('v');
                _rz(z, x98F, 'class', 40, oH8F, xG8F, gg);
                var o08F = _oz(z, 41, oH8F, xG8F, gg);
                _(x98F, o08F);
                _(o88F, x98F);
                var fA9F = _n('v');
                _rz(z, fA9F, 'class', 42, oH8F, xG8F, gg);
                var hC9F = _oz(z, 43, oH8F, xG8F, gg);
                _(fA9F, hC9F);
                var cB9F = _v();
                _(fA9F, cB9F);
                if (_oz(z, 44, oH8F, xG8F, gg)) {
                    cB9F.wxVkey = 1;
                    var oD9F = _v();
                    _(cB9F, oD9F);
                    var cE9F = function (lG9F, oF9F, aH9F, gg) {
                        var eJ9F = _oz(z, 48, lG9F, oF9F, gg);
                        _(aH9F, eJ9F);
                        return aH9F;
                    };
                    oD9F.wxXCkey = 2;
                    _2z(z, 47, cE9F, oH8F, xG8F, gg, oD9F, 'skuSpec', 'idx', '');
                } else {
                    cB9F.wxVkey = 2;
                    var bK9F = _oz(z, 49, oH8F, xG8F, gg);
                    _(cB9F, bK9F);
                }
                cB9F.wxXCkey = 1;
                _(o88F, fA9F);
                var oL9F = _n('v');
                _rz(z, oL9F, 'class', 50, oH8F, xG8F, gg);
                var xM9F = _oz(z, 51, oH8F, xG8F, gg);
                _(oL9F, xM9F);
                _(o88F, oL9F);
                var oN9F = _n('v');
                _rz(z, oN9F, 'class', 52, oH8F, xG8F, gg);
                var fO9F = _oz(z, 53, oH8F, xG8F, gg);
                _(oN9F, fO9F);
                _(o88F, oN9F);
                _(e68F, o88F);
                _(hK8F, e68F);
                _(fI8F, hK8F);
                return fI8F;
            };
            bE8F.wxXCkey = 4;
            _2z(z, 14, oF8F, e, s, gg, bE8F, 'item', 'index', '');
            _(tY7F, f57F);
            var cP9F = _n('t');
            _(tY7F, cP9F);
            _(r, tY7F);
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
                g = '$gwx10_XC_54';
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
    $gwx10_XC_54();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxml'] = [
        $gwx10_XC_54,
        './packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxml'
    ];
} else {
    __wxAppCode__['packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxml'] = $gwx10_XC_54('./packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxss'] = setCssToHead(
        [
            'body{background-color:#fff}\n.',
            [1],
            'd9i{font-size:',
            [0, 32],
            ';height:',
            [0, 184],
            ';line-height:1;padding:',
            [0, 40],
            ' 0;text-align:center}\n.',
            [1],
            'd9i .',
            [1],
            'd9j{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 56],
            ';margin:0 auto ',
            [0, 16],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'mj{border-top:1px solid rgba(0,0,0,.03);color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'mj .',
            [1],
            'll{color:#fa5151}\n.',
            [1],
            'mj .',
            [1],
            'd9k{background-color:rgba(0,0,0,.04);border-radius:',
            [0, 4],
            ' 0 0 ',
            [0, 4],
            ';display:flex;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'mj .',
            [1],
            'd9k .',
            [1],
            'd9l{font-size:',
            [0, 24],
            ';height:',
            [0, 56],
            ';line-height:',
            [0, 56],
            ';padding-left:',
            [0, 24],
            ';width:50%}\n.',
            [1],
            'mj .',
            [1],
            'd9m{display:flex;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'mj .',
            [1],
            'd9m .',
            [1],
            'd9n{display:flex;justify-content:flex-start;padding-left:',
            [0, 24],
            ';width:50%}\n.',
            [1],
            'mj .',
            [1],
            'd9m .',
            [1],
            'fj{border-radius:',
            [0, 8],
            ';height:',
            [0, 64],
            ';width:',
            [0, 64],
            '}\n.',
            [1],
            'mj .',
            [1],
            'd9m .',
            [1],
            'adg{font-size:',
            [0, 22],
            ';line-height:1;margin-left:',
            [0, 6],
            '}\n.',
            [1],
            'mj .',
            [1],
            'd9m .',
            [1],
            'd0{color:#151516;font-size:',
            [0, 24],
            ';margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'mj .',
            [1],
            'd9m .',
            [1],
            'd9o{margin:',
            [0, 8],
            ' 0}\n.',
            [1],
            'mj .',
            [1],
            'd9m .',
            [1],
            'a-o,.',
            [1],
            'mj .',
            [1],
            'd9m .',
            [1],
            'd0,.',
            [1],
            'mj .',
            [1],
            'd9m .',
            [1],
            'd9o,.',
            [1],
            'mj .',
            [1],
            'd9m .',
            [1],
            'd9p{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 236],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxss:1:1)',
        {
            path: './packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxss'
        }
    );
}
