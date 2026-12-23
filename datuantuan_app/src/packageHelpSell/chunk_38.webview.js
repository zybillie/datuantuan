$gwx19_XC_32 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_32 || [];
        function gz$gwx19_XC_32_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_32_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_32_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_32_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '渠道列表']);
                Z([3, 'gr']);
                Z([3, '分渠道分享主页可统计不同推广渠道的数据效果，你可在「团长管理-我的供货团长-推荐佣金」中']);
                Z([3, 'Iq']);
                Z([3, 'a42']);
                Z([3, '查看分渠道推广数据']);
                Z([3, 'eqi']);
                Z([[7], [3, 'channelList']]);
                Z([3, 'index']);
                Z([3, 'eqj']);
                Z([3, 'eqk']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'channelName']]]);
                Z([3, 'handleShare']);
                Z([3, '_g']);
                Z([[7], [3, 'index']]);
                Z([3, '分享主页']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'channelList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'eql']);
                Z([3, 'handleDelete']);
                Z([3, 'c7w eqm']);
                Z(z[16]);
                Z([3, '删除渠道']);
                Z([3, 'handleEdit']);
                Z([3, 'c7w']);
                Z(z[16]);
                Z([3, '编辑渠道名称']);
                Z([3, 'jr']);
                Z([3, 'handleAdd']);
                Z([3, 'btn']);
                Z([3, '新增渠道']);
                Z([3, '_wxModal']);
                Z([3, 'u']);
                Z([[7], [3, 'shareParams']]);
                Z([[6], [[7], [3, '$shareConfig']], [3, 'show']]);
                Z([[7], [3, 'showEditDialog']]);
                Z([3, 'Eq']);
                Z([3, 'inner']);
                Z([3, 'eqn']);
                Z([3, 't']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[7], [3, 'editIndex']],
                            [1, 0]
                        ],
                        [1, '修改'],
                        [1, '填写']
                    ],
                    [3, '渠道名称']
                ]);
                Z([3, 'eqo']);
                Z([3, 'L']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'eqp']);
                Z([3, '100']);
                Z([3, '15']);
                Z([3, '最多可以输入15个字符']);
                Z([3, 'inputName']);
                Z([3, '请输入渠道名称']);
                Z([3, 'c']);
                Z([3, 'text']);
                Z([[7], [3, 'inputName']]);
                Z([3, 'h9']);
                Z([a, [[6], [[7], [3, 'inputName']], [3, 'length']]]);
                Z([3, '/15']);
                Z([3, 'onConfirm']);
                Z([3, 'btn x4']);
                Z([3, '确定']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_32_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_32_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_32 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_32 = true;
        var x = ['./packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_32_1();
            var oHIC = _n('r');
            _rz(z, oHIC, 'style', 0, e, s, gg);
            var hKIC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oHIC, hKIC);
            var oLIC = _n('v');
            _rz(z, oLIC, 'class', 2, e, s, gg);
            var cMIC = _oz(z, 3, e, s, gg);
            _(oLIC, cMIC);
            var oNIC = _mz(z, 'text', ['bindtap', 4, 'class', 1], [], e, s, gg);
            var lOIC = _oz(z, 6, e, s, gg);
            _(oNIC, lOIC);
            _(oLIC, oNIC);
            _(oHIC, oLIC);
            var aPIC = _n('v');
            _rz(z, aPIC, 'class', 7, e, s, gg);
            var tQIC = _v();
            _(aPIC, tQIC);
            var eRIC = function (oTIC, bSIC, xUIC, gg) {
                var fWIC = _n('v');
                _rz(z, fWIC, 'class', 10, oTIC, bSIC, gg);
                var hYIC = _n('v');
                _rz(z, hYIC, 'class', 11, oTIC, bSIC, gg);
                var oZIC = _n('v');
                _rz(z, oZIC, 'class', 12, oTIC, bSIC, gg);
                var c1IC = _oz(z, 13, oTIC, bSIC, gg);
                _(oZIC, c1IC);
                _(hYIC, oZIC);
                var o2IC = _mz(z, 'v', ['bindtap', 14, 'class', 1, 'data-index', 2], [], oTIC, bSIC, gg);
                var l3IC = _oz(z, 17, oTIC, bSIC, gg);
                _(o2IC, l3IC);
                _(hYIC, o2IC);
                _(fWIC, hYIC);
                var cXIC = _v();
                _(fWIC, cXIC);
                if (_oz(z, 18, oTIC, bSIC, gg)) {
                    cXIC.wxVkey = 1;
                    var a4IC = _n('v');
                    _rz(z, a4IC, 'class', 19, oTIC, bSIC, gg);
                    var t5IC = _mz(z, 'v', ['bindtap', 20, 'class', 1, 'data-index', 2], [], oTIC, bSIC, gg);
                    var e6IC = _oz(z, 23, oTIC, bSIC, gg);
                    _(t5IC, e6IC);
                    _(a4IC, t5IC);
                    var b7IC = _mz(z, 'v', ['bindtap', 24, 'class', 1, 'data-index', 2], [], oTIC, bSIC, gg);
                    var o8IC = _oz(z, 27, oTIC, bSIC, gg);
                    _(b7IC, o8IC);
                    _(a4IC, b7IC);
                    _(cXIC, a4IC);
                }
                cXIC.wxXCkey = 1;
                _(xUIC, fWIC);
                return xUIC;
            };
            tQIC.wxXCkey = 2;
            _2z(z, 8, eRIC, e, s, gg, tQIC, 'item', 'index', 'index');
            var x9IC = _n('t');
            _(aPIC, x9IC);
            _(oHIC, aPIC);
            var o0IC = _n('v');
            _rz(z, o0IC, 'class', 28, e, s, gg);
            var fAJC = _mz(z, 'v', ['bindtap', 29, 'class', 1], [], e, s, gg);
            var cBJC = _oz(z, 31, e, s, gg);
            _(fAJC, cBJC);
            _(o0IC, fAJC);
            var hCJC = _n('t');
            _(o0IC, hCJC);
            _(oHIC, o0IC);
            var oDJC = _n('an');
            _rz(z, oDJC, 'id', 32, e, s, gg);
            _(oHIC, oDJC);
            var cEJC = _mz(z, 'eu', ['newVersion', -1, 'wordPassword', -1, 'bind:close', 33, 'shareParams', 1, 'show', 2], [], e, s, gg);
            _(oHIC, cEJC);
            var fIIC = _v();
            _(oHIC, fIIC);
            if (_oz(z, 36, e, s, gg)) {
                fIIC.wxVkey = 1;
                var oFJC = _mz(z, 'c', ['bind:close', 37, 'closeType', 1], [], e, s, gg);
                var lGJC = _n('v');
                _rz(z, lGJC, 'class', 39, e, s, gg);
                var aHJC = _n('v');
                _rz(z, aHJC, 'class', 40, e, s, gg);
                var tIJC = _oz(z, 41, e, s, gg);
                _(aHJC, tIJC);
                _(lGJC, aHJC);
                var eJJC = _n('v');
                _rz(z, eJJC, 'class', 42, e, s, gg);
                var bKJC = _mz(
                    z,
                    'input',
                    [
                        'bind:blur',
                        43,
                        'bind:input',
                        1,
                        'class',
                        2,
                        'cursorSpacing',
                        3,
                        'data-maxlength',
                        4,
                        'data-maxlength-message',
                        5,
                        'data-path',
                        6,
                        'placeholder',
                        7,
                        'placeholderClass',
                        8,
                        'type',
                        9,
                        'value',
                        10
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(eJJC, bKJC);
                var oLJC = _n('v');
                _rz(z, oLJC, 'class', 54, e, s, gg);
                var xMJC = _n('text');
                var oNJC = _oz(z, 55, e, s, gg);
                _(xMJC, oNJC);
                _(oLJC, xMJC);
                var fOJC = _oz(z, 56, e, s, gg);
                _(oLJC, fOJC);
                _(eJJC, oLJC);
                _(lGJC, eJJC);
                var cPJC = _mz(z, 'v', ['bindtap', 57, 'class', 1], [], e, s, gg);
                var hQJC = _oz(z, 59, e, s, gg);
                _(cPJC, hQJC);
                _(lGJC, cPJC);
                _(oFJC, lGJC);
                _(fIIC, oFJC);
            }
            var cJIC = _v();
            _(oHIC, cJIC);
            if (_oz(z, 60, e, s, gg)) {
                cJIC.wxVkey = 1;
                var oRJC = _mz(z, 'a1', ['bind:close', 61, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(cJIC, oRJC);
            }
            fIIC.wxXCkey = 1;
            fIIC.wxXCkey = 3;
            cJIC.wxXCkey = 1;
            cJIC.wxXCkey = 3;
            _(r, oHIC);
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
                g = '$gwx19_XC_32';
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
    $gwx19_XC_32();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxml'] = [$gwx19_XC_32, './packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxml'] = $gwx19_XC_32('./packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxss'] = setCssToHead(
        [
            'body{background:#fff}\n.',
            [1],
            'gr{background:#fff9e4;color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';padding:',
            [0, 18],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'gr .',
            [1],
            'a42{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'eqi{background:#fff;padding:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 138],
            '}\n.',
            [1],
            'eqi .',
            [1],
            'eqj{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';margin-bottom:',
            [0, 24],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'eqi .',
            [1],
            'eqj .',
            [1],
            'eqk{align-items:center;display:flex;height:',
            [0, 124],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'eqi .',
            [1],
            'eqj .',
            [1],
            'eqk .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700;line-height:',
            [0, 42],
            ';max-width:',
            [0, 440],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'eqi .',
            [1],
            'eqj .',
            [1],
            'eqk .',
            [1],
            '_g{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;width:',
            [0, 144],
            '}\n.',
            [1],
            'eqi .',
            [1],
            'eqj .',
            [1],
            'eql{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex}\n.',
            [1],
            'eqi .',
            [1],
            'eqj .',
            [1],
            'eql .',
            [1],
            'c7w{align-items:center;color:#58595b;display:flex;flex:1;font-size:',
            [0, 28],
            ';height:',
            [0, 96],
            ';justify-content:center}\n.',
            [1],
            'eqi .',
            [1],
            'eqj .',
            [1],
            'eql .',
            [1],
            'c7w.',
            [1],
            'eqm{border-right:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'jr{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;z-index:99}\n.',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 702],
            '}\n.',
            [1],
            'btn.',
            [1],
            'x4{margin-top:',
            [0, 40],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'eqn{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 40],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'eqn .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            ';text-align:center}\n.',
            [1],
            'eqn .',
            [1],
            'eqo{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';display:flex;height:',
            [0, 90],
            ';justify-content:space-between;margin-top:',
            [0, 40],
            ';padding:0 ',
            [0, 24],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'eqn .',
            [1],
            'eqo .',
            [1],
            'eqp{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';width:',
            [0, 370],
            '}\n.',
            [1],
            'eqn .',
            [1],
            'eqo .',
            [1],
            'c{color:#9c9c9c;font-weight:400}\n.',
            [1],
            'eqn .',
            [1],
            'eqo .',
            [1],
            'h9{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'eqn .',
            [1],
            'eqo .',
            [1],
            'h9 wx-text{color:#58595b}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxss:1:1907)',
        {
            path: './packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxss'
        }
    );
}
