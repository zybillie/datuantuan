$gwx19_XC_37 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_37 || [];
        function gz$gwx19_XC_37_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_37_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_37_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_37_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '帮卖记录']);
                Z([3, 'help-activity-page']);
                Z([
                    [2, '!'],
                    [[7], [3, 'emptyVisible']]
                ]);
                Z([3, 'navCommentSupply']);
                Z([3, 'eld']);
                Z([3, 'elf']);
                Z([3, 'er1']);
                Z([3, 't']);
                Z([3, '邀请您对供货团长评价']);
                Z([3, 'dl']);
                Z([3, '帮卖过程中的问题都可以反馈哦']);
                Z([3, 'ele']);
                Z([3, '立即评价']);
                Z([3, 'firstPageLoaded']);
                Z([3, 'handleShare']);
                Z([3, 'toggleEmpty']);
                Z([[7], [3, 'currentTab']]);
                Z([[7], [3, 'queryParams']]);
                Z([[7], [3, 'emptyVisible']]);
                Z([3, 'tt']);
                Z([3, '您暂时还没有已帮卖的团']);
                Z([3, 'search']);
                Z([3, 'hideShare']);
                Z([[7], [3, 'shareInfo']]);
                Z([[7], [3, 'shareTrackingInfo']]);
                Z([[7], [3, 'showShare']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_37_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_37_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_37 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_37 = true;
        var x = ['./packageHelpSell/pages/helpSellRecords/helpSellRecords.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_37_1();
            var lEZC = _n('r');
            _rz(z, lEZC, 'style', 0, e, s, gg);
            var tGZC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lEZC, tGZC);
            var eHZC = _n('v');
            _rz(z, eHZC, 'class', 2, e, s, gg);
            var bIZC = _v();
            _(eHZC, bIZC);
            if (_oz(z, 3, e, s, gg)) {
                bIZC.wxVkey = 1;
                var oJZC = _mz(z, 'v', ['bindtap', 4, 'class', 1], [], e, s, gg);
                var xKZC = _n('v');
                _rz(z, xKZC, 'class', 6, e, s, gg);
                _(oJZC, xKZC);
                var oLZC = _n('v');
                _rz(z, oLZC, 'class', 7, e, s, gg);
                var fMZC = _n('v');
                _rz(z, fMZC, 'class', 8, e, s, gg);
                var cNZC = _oz(z, 9, e, s, gg);
                _(fMZC, cNZC);
                _(oLZC, fMZC);
                var hOZC = _n('v');
                _rz(z, hOZC, 'class', 10, e, s, gg);
                var oPZC = _oz(z, 11, e, s, gg);
                _(hOZC, oPZC);
                _(oLZC, hOZC);
                _(oJZC, oLZC);
                var cQZC = _n('v');
                _rz(z, cQZC, 'class', 12, e, s, gg);
                var oRZC = _oz(z, 13, e, s, gg);
                _(cQZC, oRZC);
                _(oJZC, cQZC);
                _(bIZC, oJZC);
            }
            var lSZC = _mz(z, 'hy', ['bind:firstPageLoaded', 14, 'bind:handleShare', 1, 'bind:toggleEmpty', 2, 'currentTab', 3, 'queryParams', 4], [], e, s, gg);
            _(eHZC, lSZC);
            bIZC.wxXCkey = 1;
            _(lEZC, eHZC);
            var aFZC = _v();
            _(lEZC, aFZC);
            if (_oz(z, 19, e, s, gg)) {
                aFZC.wxVkey = 1;
                var aTZC = _n('v');
                _rz(z, aTZC, 'class', 20, e, s, gg);
                var tUZC = _mz(z, 'bw', ['hintText', 21, 'type', 1], [], e, s, gg);
                _(aTZC, tUZC);
                _(aFZC, aTZC);
            }
            var eVZC = _mz(z, 'eu', ['bind:close', 23, 'shareInfo', 1, 'shareTrackingInfo', 2, 'show', 3], [], e, s, gg);
            _(lEZC, eVZC);
            aFZC.wxXCkey = 1;
            aFZC.wxXCkey = 3;
            _(r, lEZC);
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
                g = '$gwx19_XC_37';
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
    $gwx19_XC_37();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellRecords/helpSellRecords.wxml'] = [$gwx19_XC_37, './packageHelpSell/pages/helpSellRecords/helpSellRecords.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellRecords/helpSellRecords.wxml'] = $gwx19_XC_37('./packageHelpSell/pages/helpSellRecords/helpSellRecords.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/helpSellRecords/helpSellRecords.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'help-activity-page{padding-top:',
            [0, 24],
            '}\n.',
            [1],
            'help-activity-page .',
            [1],
            'eld{align-items:center;background:#fff;border-radius:',
            [0, 16],
            ';display:flex;justify-content:space-between;margin-left:',
            [0, 24],
            ';padding-right:',
            [0, 24],
            ';width:',
            [0, 702],
            '}\n.',
            [1],
            'help-activity-page .',
            [1],
            'eld .',
            [1],
            'elf{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3985.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 144],
            ';width:',
            [0, 144],
            '}\n.',
            [1],
            'help-activity-page .',
            [1],
            'eld .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'help-activity-page .',
            [1],
            'eld .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'help-activity-page .',
            [1],
            'eld .',
            [1],
            'ele{align-items:center;border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 46],
            ';justify-content:center;width:',
            [0, 124],
            '}\n.',
            [1],
            'help-activity-page .',
            [1],
            'eld .',
            [1],
            'er1{flex-grow:1;text-align:left}\n'
        ],
        undefined,
        {
            path: './packageHelpSell/pages/helpSellRecords/helpSellRecords.wxss'
        }
    );
}
