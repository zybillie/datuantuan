$gwx15_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_16 || [];
        function gz$gwx15_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([3, 'byr']);
                Z([3, 'handleSearch']);
                Z([3, 'bys']);
                Z([3, '搜索快团团昵称/微信昵称/聊天记录']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'tapChatItem']);
                Z([[7], [3, 'chatItem']]);
                Z([[7], [3, 'userNo']]);
                Z([3, 'fkt']);
                Z([3, '相关聊天记录']);
                Z([3, 'loadMessageList']);
                Z([[7], [3, 'hasMoreMessageList']]);
                Z([[7], [3, 'isLoading']]);
                Z([1, '#f0f0f0']);
                Z([3, '没有更多了']);
                Z([1, 400]);
                Z([[7], [3, 'conversations']]);
                Z(z[8]);
                Z([[7], [3, 'item']]);
                Z(z[21]);
                Z(z[10]);
                Z([[7], [3, 'idx']]);
                Z(z[7]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'conversations']], [3, 'length']]
                ]);
                Z([3, 'acr']);
                Z([3, 'wx/16e9.png']);
                Z([3, 'epk']);
                Z([3, '在“聊天记录”中搜索']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_16 = true;
        var x = ['./packageOther/pages/chatSearchMessage/chatSearchMessage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_16_1();
            var o4IB = _n('r');
            _rz(z, o4IB, 'style', 0, e, s, gg);
            var c6IB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o4IB, c6IB);
            var h7IB = _n('v');
            _rz(z, h7IB, 'class', 2, e, s, gg);
            var o8IB = _mz(z, 'eg', ['bindonSearch', 3, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(h7IB, o8IB);
            _(o4IB, h7IB);
            var c9IB = _mz(z, 'qi', ['hasRightArrow', -1, 'bind:tap', 8, 'chatItem', 1, 'data-user-no', 2], [], e, s, gg);
            _(o4IB, c9IB);
            var o0IB = _n('v');
            _rz(z, o0IB, 'class', 11, e, s, gg);
            var lAJB = _oz(z, 12, e, s, gg);
            _(o0IB, lAJB);
            _(o4IB, o0IB);
            var aBJB = _mz(z, 's', ['bind:loadMore', 13, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
            var tCJB = _v();
            _(aBJB, tCJB);
            var eDJB = function (oFJB, bEJB, xGJB, gg) {
                var fIJB = _mz(z, 'ox', ['bind:tap', 20, 'conversation', 1, 'data-item', 2, 'data-user-no', 3, 'idx', 4, 'keyword', 5], [], oFJB, bEJB, gg);
                _(xGJB, fIJB);
                return xGJB;
            };
            tCJB.wxXCkey = 4;
            _2z(z, 19, eDJB, e, s, gg, tCJB, 'item', 'index', '');
            _(o4IB, aBJB);
            var f5IB = _v();
            _(o4IB, f5IB);
            if (_oz(z, 26, e, s, gg)) {
                f5IB.wxVkey = 1;
                var cJJB = _n('v');
                _rz(z, cJJB, 'class', 27, e, s, gg);
                var hKJB = _mz(z, 'a', ['src', 28, 'vClass', 1], [], e, s, gg);
                _(cJJB, hKJB);
                var oLJB = _n('text');
                var cMJB = _oz(z, 30, e, s, gg);
                _(oLJB, cMJB);
                _(cJJB, oLJB);
                _(f5IB, cJJB);
            }
            var oNJB = _n('t');
            _(o4IB, oNJB);
            f5IB.wxXCkey = 1;
            f5IB.wxXCkey = 3;
            _(r, o4IB);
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
                g = '$gwx15_XC_16';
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
    $gwx15_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatSearchMessage/chatSearchMessage.wxml'] = [$gwx15_XC_16, './packageOther/pages/chatSearchMessage/chatSearchMessage.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatSearchMessage/chatSearchMessage.wxml'] = $gwx15_XC_16('./packageOther/pages/chatSearchMessage/chatSearchMessage.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/chatSearchMessage/chatSearchMessage.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'byr{background-color:#fff}\n.',
            [1],
            'byr,.',
            [1],
            'fkt{width:100%}\n.',
            [1],
            'fkt{background:#efefef;color:#9c9c9c;font-size:',
            [0, 28],
            ';height:',
            [0, 78],
            ';line-height:',
            [0, 78],
            ';padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'acr{align-items:center;color:#576b95;display:flex;font-size:',
            [0, 34],
            ';justify-content:center;line-height:',
            [0, 34],
            ';margin-top:',
            [0, 119],
            '}\n.',
            [1],
            'acr .',
            [1],
            'epk{height:',
            [0, 48],
            ';margin-right:',
            [0, 4],
            ';position:relative;top:-1px;width:',
            [0, 48],
            '}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/chatSearchMessage/chatSearchMessage.wxss'
        }
    );
}
