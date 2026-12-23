$gwx16_XC_9 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_9 || [];
        function gz$gwx16_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isEdit']],
                        [1, '修改'],
                        [1, '新建']
                    ],
                    [3, '满减优惠']
                ]);
                Z([3, 'mall-discount-container']);
                Z([3, 'aiy']);
                Z([3, 't']);
                Z([3, '满减名称']);
                Z([3, 'dd']);
                Z([3, 'feh']);
                Z([3, 'N0']);
                Z([3, 'y4']);
                Z([3, '默认展示第一个满减梯度，例满50减8']);
                Z([3, 'c']);
                Z([[7], [3, 'discountActivityName']]);
                Z([3, 'v6']);
                Z([a, [[6], [[7], [3, 'discountActivityName']], [3, 'length']], [3, '/'], [[7], [3, 'DISCOUNT_NAME_MAX_LENGTH']]]);
                Z([3, 'aiy fej']);
                Z([3, 'left']);
                Z(z[4]);
                Z([3, '店铺首页展示']);
                Z([3, 'dl']);
                Z([a, [3, '开启后在首页展示，最多展示'], [[7], [3, 'SHOW_DISCOUNT_ACTIVITY_MAX_NUM']], [3, '个，无商品不展示']]);
                Z([3, 'N1']);
                Z([3, 'right']);
                Z([[7], [3, 'showInHomepage']]);
                Z([3, '#07C160']);
                Z([
                    [2, '!'],
                    [[7], [3, 'canHomeShow']]
                ]);
                Z([3, 'scale: 0.88; margin-right: -12rpx']);
                Z([3, 'aiy fek']);
                Z([3, 'aw2']);
                Z(z[4]);
                Z([3, '满减梯度']);
                Z(z[19]);
                Z([a, [3, '每个满减最多设置'], [[7], [3, 'DISCOUNT_ITEMS_MAX_NUM']], [3, '个梯度']]);
                Z([3, 'vm']);
                Z([[7], [3, 'items']]);
                Z([3, 'index']);
                Z([3, 'dh_']);
                Z(z[7]);
                Z([3, 'eo']);
                Z([3, '满']);
                Z([3, 'N2']);
                Z([a, [3, 'items['], [[7], [3, 'index']], [3, '].minAmount']]);
                Z([3, '请输入']);
                Z(z[11]);
                Z([3, 'digit']);
                Z([[6], [[7], [3, 'item']], [3, 'minAmount']]);
                Z(z[13]);
                Z([3, '元']);
                Z(z[7]);
                Z(z[38]);
                Z([3, '减']);
                Z(z[40]);
                Z([a, z[41][1], z[41][2], [3, '].discountAmount']]);
                Z(z[42]);
                Z(z[11]);
                Z(z[44]);
                Z([[6], [[7], [3, 'item']], [3, 'discountAmount']]);
                Z(z[13]);
                Z(z[47]);
                Z([3, 'handleDelete']);
                Z([3, 'd6y']);
                Z(z[41][2]);
                Z([3, '删除']);
                Z([
                    [2, '<'],
                    [[6], [[7], [3, 'items']], [3, 'length']],
                    [[7], [3, 'DISCOUNT_ITEMS_MAX_NUM']]
                ]);
                Z([3, 'ha']);
                Z([3, 'handleAdd']);
                Z([3, 'fei']);
                Z([3, '新增梯度']);
                Z([1, 162]);
                Z([3, 'dt1']);
                Z(z[64]);
                Z([3, 'handleSubmit']);
                Z([3, 'lm']);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isEdit']],
                        [1, '保存'],
                        [1, '确定']
                    ],
                    [3, ' ']
                ]);
                Z([3, 'N3']);
                Z([3, 'N4']);
                Z([a, [[7], [3, 'usedGoodsNum']], [3, '个商品已设置该满减优惠，修改后，对应商品中满减优惠将自动修改']]);
                Z([3, 'showEditConfirmDialog']);
                Z([[7], [3, 'showEditConfirmDialog']]);
                Z([3, '确认修改该满减优惠吗？']);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_9 = true;
        var x = ['./packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_9_1();
            var cMR = _n('r');
            _rz(z, cMR, 'style', 0, e, s, gg);
            var oNR = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cMR, oNR);
            var lOR = _n('v');
            _rz(z, lOR, 'class', 2, e, s, gg);
            var aPR = _n('v');
            _rz(z, aPR, 'class', 3, e, s, gg);
            var tQR = _n('v');
            _rz(z, tQR, 'class', 4, e, s, gg);
            var eRR = _oz(z, 5, e, s, gg);
            _(tQR, eRR);
            _(aPR, tQR);
            var bSR = _n('v');
            _rz(z, bSR, 'class', 6, e, s, gg);
            var oTR = _n('v');
            _rz(z, oTR, 'class', 7, e, s, gg);
            var xUR = _mz(z, 'input', ['bindinput', 8, 'class', 1, 'placeholder', 2, 'placeholderClass', 3, 'value', 4], [], e, s, gg);
            _(oTR, xUR);
            var oVR = _n('v');
            _rz(z, oVR, 'class', 13, e, s, gg);
            var fWR = _oz(z, 14, e, s, gg);
            _(oVR, fWR);
            _(oTR, oVR);
            _(bSR, oTR);
            _(aPR, bSR);
            _(lOR, aPR);
            var cXR = _n('v');
            _rz(z, cXR, 'class', 15, e, s, gg);
            var hYR = _n('v');
            _rz(z, hYR, 'class', 16, e, s, gg);
            var oZR = _n('v');
            _rz(z, oZR, 'class', 17, e, s, gg);
            var c1R = _oz(z, 18, e, s, gg);
            _(oZR, c1R);
            _(hYR, oZR);
            var o2R = _n('v');
            _rz(z, o2R, 'class', 19, e, s, gg);
            var l3R = _oz(z, 20, e, s, gg);
            _(o2R, l3R);
            _(hYR, o2R);
            _(cXR, hYR);
            var a4R = _mz(z, 'v', ['bindtap', 21, 'class', 1], [], e, s, gg);
            var t5R = _mz(z, 'switch', ['checked', 23, 'color', 1, 'disabled', 2, 'style', 3], [], e, s, gg);
            _(a4R, t5R);
            _(cXR, a4R);
            _(lOR, cXR);
            var e6R = _n('v');
            _rz(z, e6R, 'class', 27, e, s, gg);
            var o8R = _n('v');
            _rz(z, o8R, 'class', 28, e, s, gg);
            var x9R = _n('v');
            _rz(z, x9R, 'class', 29, e, s, gg);
            var o0R = _oz(z, 30, e, s, gg);
            _(x9R, o0R);
            _(o8R, x9R);
            var fAS = _n('v');
            _rz(z, fAS, 'class', 31, e, s, gg);
            var cBS = _oz(z, 32, e, s, gg);
            _(fAS, cBS);
            _(o8R, fAS);
            var hCS = _n('v');
            _rz(z, hCS, 'class', 33, e, s, gg);
            var oDS = _v();
            _(hCS, oDS);
            var cES = function (lGS, oFS, aHS, gg) {
                var eJS = _n('v');
                _rz(z, eJS, 'class', 36, lGS, oFS, gg);
                var bKS = _n('v');
                _rz(z, bKS, 'class', 37, lGS, oFS, gg);
                var oLS = _n('v');
                _rz(z, oLS, 'class', 38, lGS, oFS, gg);
                var xMS = _oz(z, 39, lGS, oFS, gg);
                _(oLS, xMS);
                _(bKS, oLS);
                var oNS = _mz(z, 'input', ['bindblur', 40, 'data-path', 1, 'placeholder', 2, 'placeholderClass', 3, 'type', 4, 'value', 5], [], lGS, oFS, gg);
                _(bKS, oNS);
                var fOS = _n('v');
                _rz(z, fOS, 'class', 46, lGS, oFS, gg);
                var cPS = _oz(z, 47, lGS, oFS, gg);
                _(fOS, cPS);
                _(bKS, fOS);
                _(eJS, bKS);
                var hQS = _n('v');
                _rz(z, hQS, 'class', 48, lGS, oFS, gg);
                var oRS = _n('v');
                _rz(z, oRS, 'class', 49, lGS, oFS, gg);
                var cSS = _oz(z, 50, lGS, oFS, gg);
                _(oRS, cSS);
                _(hQS, oRS);
                var oTS = _mz(z, 'input', ['bindblur', 51, 'data-path', 1, 'placeholder', 2, 'placeholderClass', 3, 'type', 4, 'value', 5], [], lGS, oFS, gg);
                _(hQS, oTS);
                var lUS = _n('v');
                _rz(z, lUS, 'class', 57, lGS, oFS, gg);
                var aVS = _oz(z, 58, lGS, oFS, gg);
                _(lUS, aVS);
                _(hQS, lUS);
                _(eJS, hQS);
                var tWS = _mz(z, 'v', ['bindtap', 59, 'class', 1, 'data-index', 2], [], lGS, oFS, gg);
                var eXS = _oz(z, 62, lGS, oFS, gg);
                _(tWS, eXS);
                _(eJS, tWS);
                _(aHS, eJS);
                return aHS;
            };
            oDS.wxXCkey = 2;
            _2z(z, 34, cES, e, s, gg, oDS, 'item', 'index', 'index');
            _(o8R, hCS);
            _(e6R, o8R);
            var b7R = _v();
            _(e6R, b7R);
            if (_oz(z, 63, e, s, gg)) {
                b7R.wxVkey = 1;
                var bYS = _n('v');
                _rz(z, bYS, 'class', 64, e, s, gg);
                var oZS = _mz(z, 'v', ['bindtap', 65, 'class', 1], [], e, s, gg);
                var x1S = _oz(z, 67, e, s, gg);
                _(oZS, x1S);
                _(bYS, oZS);
                _(b7R, bYS);
            }
            b7R.wxXCkey = 1;
            _(lOR, e6R);
            var o2S = _n('t');
            _rz(z, o2S, 'deltaHeight', 68, e, s, gg);
            _(lOR, o2S);
            _(cMR, lOR);
            var f3S = _n('v');
            _rz(z, f3S, 'class', 69, e, s, gg);
            var c4S = _n('v');
            _rz(z, c4S, 'class', 70, e, s, gg);
            var h5S = _mz(z, 'v', ['bindtap', 71, 'class', 1], [], e, s, gg);
            var o6S = _oz(z, 73, e, s, gg);
            _(h5S, o6S);
            _(c4S, h5S);
            _(f3S, c4S);
            var c7S = _n('t');
            _(f3S, c7S);
            _(cMR, f3S);
            var o8S = _mz(z, 'pv', ['bindclose', 74, 'bindconfirm', 1, 'contentText', 2, 'data-path', 3, 'show', 4, 'title', 5], [], e, s, gg);
            _(cMR, o8S);
            _(r, cMR);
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
                g = '$gwx16_XC_9';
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
    $gwx16_XC_9();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxml'] = [$gwx16_XC_9, './packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxml'] = $gwx16_XC_9('./packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'aiy{background-color:#fff;padding:',
            [0, 32],
            '}\n.',
            [1],
            'aiy .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'dd{padding:',
            [0, 24],
            ' 0 ',
            [0, 8],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'dd .',
            [1],
            'feh{align-items:center;background-color:#f7f7f7;border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 84],
            ';line-height:',
            [0, 48],
            ';padding:0 ',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'aiy .',
            [1],
            'dd .',
            [1],
            'feh wx-input{flex-grow:1;height:',
            [0, 48],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'dd .',
            [1],
            'feh .',
            [1],
            'c{color:#9c9c9c}\n.',
            [1],
            'aiy .',
            [1],
            'dd .',
            [1],
            'feh .',
            [1],
            'v6{color:#9c9c9c;flex-shrink:0;font-size:',
            [0, 24],
            ';margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'vm{padding-top:',
            [0, 24],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'vm .',
            [1],
            'dh_{color:#58595b;display:flex}\n.',
            [1],
            'aiy .',
            [1],
            'vm .',
            [1],
            'dh_ .',
            [1],
            'd6y{flex-shrink:0;font-size:',
            [0, 28],
            ';height:',
            [0, 80],
            ';line-height:',
            [0, 80],
            ';margin-left:',
            [0, 32],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'vm .',
            [1],
            'dh_ .',
            [1],
            'feh{align-items:center;border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 8],
            ';display:flex;flex-grow:1;height:',
            [0, 80],
            ';line-height:',
            [0, 48],
            ';padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'vm .',
            [1],
            'dh_ .',
            [1],
            'feh wx-input{color:#ff6722;flex-grow:1;font-size:',
            [0, 34],
            ';font-weight:700;height:',
            [0, 48],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'vm .',
            [1],
            'dh_ .',
            [1],
            'feh .',
            [1],
            'eo{flex-shrink:0;font-size:',
            [0, 30],
            ';margin-right:',
            [0, 12],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'vm .',
            [1],
            'dh_ .',
            [1],
            'feh .',
            [1],
            'v6{flex-shrink:0;font-size:',
            [0, 30],
            ';margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'vm .',
            [1],
            'dh_ .',
            [1],
            'feh .',
            [1],
            'c{color:#9c9c9c;font-size:',
            [0, 30],
            ';font-weight:400}\n.',
            [1],
            'aiy .',
            [1],
            'vm .',
            [1],
            'dh_ .',
            [1],
            'feh + .',
            [1],
            'feh{margin-left:',
            [0, 14],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'vm .',
            [1],
            'dh_ + .',
            [1],
            'dh_{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'fei{align-items:center;color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 30],
            ';height:100%;justify-content:center;line-height:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'aiy .',
            [1],
            'fei::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/b005.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 26],
            ' ',
            [0, 26],
            ';content:"";display:block;height:',
            [0, 32],
            ';width:',
            [0, 38],
            '}\n.',
            [1],
            'aiy + .',
            [1],
            'aiy{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'fej{align-items:center;display:flex}\n.',
            [1],
            'fej .',
            [1],
            'left{flex-grow:1}\n.',
            [1],
            'fej .',
            [1],
            'right{flex-shrink:0}\n.',
            [1],
            'fek{padding:0}\n.',
            [1],
            'fek .',
            [1],
            'aw2{padding:',
            [0, 32],
            '}\n.',
            [1],
            'fek .',
            [1],
            'ha{border-top:1px solid rgba(0,0,0,.03);height:',
            [0, 96],
            '}\n.',
            [1],
            'dt1{background-color:#fff;bottom:0;left:0;position:fixed;width:100%}\n.',
            [1],
            'dt1 .',
            [1],
            'ha{padding:',
            [0, 24],
            ' ',
            [0, 30],
            '}\n.',
            [1],
            'dt1 .',
            [1],
            'ha .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxss:1:899)',
        {
            path: './packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxss'
        }
    );
}
