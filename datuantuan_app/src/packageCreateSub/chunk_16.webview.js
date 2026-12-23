$gwx11_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_8 || [];
        function gz$gwx11_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([3, '素材场景标签介绍']);
                Z([3, 'bk6']);
                Z([3, 't']);
                Z([3, '什么是场景标签']);
                Z([3, 'c6v']);
                Z([3, '用户可将商品的素材按照分享场景进行分类，目前支持']);
                Z([3, 'eg9']);
                Z([3, '种草、实拍、好评、比价']);
                Z([3, '四种标签。']);
                Z(z[4]);
                Z([3, '为什么要设置场景标签']);
                Z(z[6]);
                Z([
                    3,
                    ' 按场景对素材进行分类，团长可以更方便地管理自己的团购商品素材，在社群、朋友圈分享，吸引顾客下单。 向帮卖团长提供各种场景所使用的素材，帮卖团长可以更方便全面地分享商品，帮助帮卖团长更好宣传商品，提高销量。 '
                ]);
                Z([3, 'eg_']);
                Z([3, 'index']);
                Z([3, 'item']);
                Z([[7], [3, 'sceneTagList']]);
                Z([3, 'aiy']);
                Z([3, 'b4s']);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([3, 'init-card']);
                Z([3, 'ch3']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'gn']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([3, 'ee8']);
                Z([1, 0]);
                Z([3, 'eg-']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'sceneTag']], [3, ' ']]);
                Z([3, 'd']);
                Z([a, z[32][2], [[6], [[7], [3, 'item']], [3, 'content']], z[32][2]]);
                Z(z[30]);
                Z([[6], [[7], [3, 'item']], [3, 'momentsResourceList']]);
                Z([3, 'cxm']);
                Z([3, 'left']);
                Z([3, 'dlp']);
                Z(z[30]);
                Z([3, 'right']);
                Z([3, 'btn bvv']);
                Z([3, '保存图文']);
                Z([3, 'eha']);
                Z([a, z[32][1]]);
                Z([3, 'ehb']);
                Z([a, z[32][2], [[6], [[7], [3, 'item']], [3, 'sceneTagDesc']], z[32][2]]);
                Z([3, 'ch4']);
                Z([3, 'ha']);
                Z([3, 'arp']);
                Z([3, 'handleConfirm']);
                Z([3, 's-']);
                Z([a, [[7], [3, 'bottomText']]]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_8 = true;
        var x = ['./packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_8_1();
            var hIM = _n('r');
            _rz(z, hIM, 'style', 0, e, s, gg);
            var oJM = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'title', 1], [], e, s, gg);
            _(hIM, oJM);
            var cKM = _n('v');
            _rz(z, cKM, 'class', 3, e, s, gg);
            var oLM = _n('v');
            _rz(z, oLM, 'class', 4, e, s, gg);
            var lMM = _oz(z, 5, e, s, gg);
            _(oLM, lMM);
            _(cKM, oLM);
            var aNM = _n('v');
            _rz(z, aNM, 'class', 6, e, s, gg);
            var tOM = _oz(z, 7, e, s, gg);
            _(aNM, tOM);
            var ePM = _n('text');
            _rz(z, ePM, 'class', 8, e, s, gg);
            var bQM = _oz(z, 9, e, s, gg);
            _(ePM, bQM);
            _(aNM, ePM);
            var oRM = _oz(z, 10, e, s, gg);
            _(aNM, oRM);
            _(cKM, aNM);
            var xSM = _n('v');
            _rz(z, xSM, 'class', 11, e, s, gg);
            var oTM = _oz(z, 12, e, s, gg);
            _(xSM, oTM);
            _(cKM, xSM);
            var fUM = _n('v');
            _rz(z, fUM, 'class', 13, e, s, gg);
            var cVM = _oz(z, 14, e, s, gg);
            _(fUM, cVM);
            _(cKM, fUM);
            var hWM = _n('v');
            _rz(z, hWM, 'class', 15, e, s, gg);
            var oXM = _v();
            _(hWM, oXM);
            var cYM = function (l1M, oZM, a2M, gg) {
                var e4M = _n('v');
                _rz(z, e4M, 'class', 19, l1M, oZM, gg);
                var o6M = _n('v');
                _rz(z, o6M, 'class', 20, l1M, oZM, gg);
                _(e4M, o6M);
                var b5M = _v();
                _(e4M, b5M);
                if (_oz(z, 21, l1M, oZM, gg)) {
                    b5M.wxVkey = 1;
                    var x7M = _n('v');
                    _rz(z, x7M, 'id', 22, l1M, oZM, gg);
                    _(b5M, x7M);
                }
                var o8M = _n('v');
                _rz(z, o8M, 'class', 23, l1M, oZM, gg);
                var f9M = _mz(z, 'j', ['externalClass', 24, 'src', 1], [], l1M, oZM, gg);
                _(o8M, f9M);
                var c0M = _n('v');
                _rz(z, c0M, 'class', 26, l1M, oZM, gg);
                var hAN = _n('v');
                _rz(z, hAN, 'class', 27, l1M, oZM, gg);
                var oBN = _oz(z, 28, l1M, oZM, gg);
                _(hAN, oBN);
                _(c0M, hAN);
                var cCN = _mz(z, 'v', ['class', 29, 'data-index', 1], [], l1M, oZM, gg);
                var oDN = _n('v');
                _rz(z, oDN, 'class', 31, l1M, oZM, gg);
                var lEN = _oz(z, 32, l1M, oZM, gg);
                _(oDN, lEN);
                var aFN = _n('v');
                _rz(z, aFN, 'class', 33, l1M, oZM, gg);
                _(oDN, aFN);
                _(cCN, oDN);
                var tGN = _oz(z, 34, l1M, oZM, gg);
                _(cCN, tGN);
                _(c0M, cCN);
                var eHN = _mz(z, 'nd', ['showSelect', -1, 'index', 35, 'momentsResourceList', 1], [], l1M, oZM, gg);
                _(c0M, eHN);
                var bIN = _n('v');
                _rz(z, bIN, 'class', 37, l1M, oZM, gg);
                var oJN = _n('v');
                _rz(z, oJN, 'class', 38, l1M, oZM, gg);
                var xKN = _mz(z, 'v', ['class', 39, 'data-index', 1], [], l1M, oZM, gg);
                _(oJN, xKN);
                _(bIN, oJN);
                var oLN = _n('v');
                _rz(z, oLN, 'class', 41, l1M, oZM, gg);
                var fMN = _n('v');
                _rz(z, fMN, 'class', 42, l1M, oZM, gg);
                var cNN = _oz(z, 43, l1M, oZM, gg);
                _(fMN, cNN);
                _(oLN, fMN);
                _(bIN, oLN);
                _(c0M, bIN);
                _(o8M, c0M);
                _(e4M, o8M);
                var hON = _n('v');
                _rz(z, hON, 'class', 44, l1M, oZM, gg);
                var oPN = _oz(z, 45, l1M, oZM, gg);
                _(hON, oPN);
                _(e4M, hON);
                var cQN = _n('v');
                _rz(z, cQN, 'class', 46, l1M, oZM, gg);
                var oRN = _oz(z, 47, l1M, oZM, gg);
                _(cQN, oRN);
                _(e4M, cQN);
                b5M.wxXCkey = 1;
                _(a2M, e4M);
                return a2M;
            };
            oXM.wxXCkey = 4;
            _2z(z, 18, cYM, e, s, gg, oXM, 'item', 'index', '');
            _(cKM, hWM);
            var lSN = _n('v');
            _rz(z, lSN, 'class', 48, e, s, gg);
            _(cKM, lSN);
            var aTN = _n('t');
            _(cKM, aTN);
            var tUN = _n('v');
            _rz(z, tUN, 'class', 49, e, s, gg);
            var eVN = _n('v');
            _rz(z, eVN, 'class', 50, e, s, gg);
            var bWN = _mz(z, 'v', ['bindtap', 51, 'class', 1], [], e, s, gg);
            var oXN = _oz(z, 53, e, s, gg);
            _(bWN, oXN);
            _(eVN, bWN);
            _(tUN, eVN);
            var xYN = _n('t');
            _(tUN, xYN);
            _(cKM, tUN);
            _(hIM, cKM);
            var oZN = _n('an');
            _rz(z, oZN, 'id', 54, e, s, gg);
            _(hIM, oZN);
            _(r, hIM);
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
                g = '$gwx11_XC_8';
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
    $gwx11_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxml'] = [$gwx11_XC_8, './packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxml'];
} else {
    __wxAppCode__['packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxml'] = $gwx11_XC_8('./packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bk6{align-items:center;background-color:#fff;color:#000;display:flex;flex-direction:column;height:100%;width:100%}\n.',
            [1],
            'eg9{color:#06c05f}\n.',
            [1],
            'eg9,.',
            [1],
            't{font-weight:500}\n.',
            [1],
            't{font-size:',
            [0, 32],
            ';line-height:',
            [0, 44],
            ';margin-top:',
            [0, 48],
            '}\n.',
            [1],
            'c6v,.',
            [1],
            't{padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'c6v{line-height:',
            [0, 40],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'c6v,.',
            [1],
            'ha{font-size:',
            [0, 28],
            '}\n.',
            [1],
            'ha{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;color:#58595b;left:0;padding:',
            [0, 24],
            ' 0;position:fixed;right:0;z-index:99}\n.',
            [1],
            'ch4{height:',
            [0, 138],
            ';width:100%}\n.',
            [1],
            'arp{justify-content:space-between;padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'arp,.',
            [1],
            's-{align-items:center;display:flex}\n.',
            [1],
            's-{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 752],
            '}\n.',
            [1],
            'eg_{align-items:center;display:flex;flex-direction:column;padding:',
            [0, 24],
            ' 0;width:100vw}\n.',
            [1],
            'aiy{border-radius:',
            [0, 16],
            ';box-shadow:0 ',
            [0, 4],
            ' ',
            [0, 40],
            ' 0 hsla(0,0%,61%,.2);margin-bottom:',
            [0, 24],
            ';min-height:',
            [0, 786],
            ';overflow:hidden;position:relative;width:',
            [0, 606],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'b4s{box-shadow:0 ',
            [0, 4],
            ' ',
            [0, 8],
            ' 0 rgba(0,0,0,.5);display:flex}\n.',
            [1],
            'aiy .',
            [1],
            'ch3{align-items:flex-start;background:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 28],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 70],
            ';width:',
            [0, 70],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'gn{padding-left:',
            [0, 16],
            ';width:100%}\n.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'gn .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';width:',
            [0, 476],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'gn .',
            [1],
            'ee8{color:#151516;font-size:',
            [0, 20],
            ';line-height:',
            [0, 30],
            ';margin-bottom:',
            [0, 12],
            ';margin-top:',
            [0, 12],
            ';width:',
            [0, 476],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'gn .',
            [1],
            'ee8 .',
            [1],
            'eg-{border:1px solid #07c160;border-radius:',
            [0, 6],
            ';color:#07c160;display:inline-block;padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'gn .',
            [1],
            'ee8 .',
            [1],
            'eg- .',
            [1],
            'd{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5ec9.png.slim.png");background-repeat:no-repeat;background-size:cover;height:',
            [0, 8],
            ';margin-bottom:',
            [0, 3],
            ';margin-left:',
            [0, 2],
            ';width:',
            [0, 12],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'gn .',
            [1],
            'cxm{align-items:center;display:flex;justify-content:space-between;margin-top:',
            [0, 20],
            ';padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'gn .',
            [1],
            'cxm .',
            [1],
            'left{position:relative}\n.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'gn .',
            [1],
            'cxm .',
            [1],
            'dlp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4cb5.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';width:',
            [0, 64],
            ';z-index:99}\n.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'gn .',
            [1],
            'cxm .',
            [1],
            'btn,.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'gn .',
            [1],
            'cxm .',
            [1],
            'right{align-items:center;display:flex}\n.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'gn .',
            [1],
            'cxm .',
            [1],
            'btn{border-radius:',
            [0, 8],
            ';font-size:',
            [0, 28],
            ';height:',
            [0, 56],
            ';padding:0 ',
            [0, 16],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ch3 .',
            [1],
            'gn .',
            [1],
            'cxm .',
            [1],
            'bvv{background:var(--theme-color-green,#07c160);color:#fff;margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'eha{align-items:center;background-color:rgba(7,193,96,.1);border-radius:',
            [0, 4],
            ';color:#07c160;display:flex;font-size:',
            [0, 32],
            ';font-weight:500;height:',
            [0, 52],
            ';justify-content:center;line-height:',
            [0, 44],
            ';margin:',
            [0, 24],
            ';width:',
            [0, 104],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ehb{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-bottom:',
            [0, 32],
            ';padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'aiy #init-card{height:',
            [0, 300],
            ';position:absolute;right:',
            [0, 48],
            ';width:',
            [0, 0],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxss:1:2735)',
        {
            path: './packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxss'
        }
    );
}
