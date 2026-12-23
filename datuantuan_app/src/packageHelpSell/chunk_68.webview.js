$gwx19_XC_65 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_65 || [];
        function gz$gwx19_XC_65_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_65_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_65_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_65_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '邀请推荐人']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isEmpty']]
                ]);
                Z([3, 'aea']);
                Z([3, 'background-color: rgba(0,0,0,0.03);']);
                Z([3, 'handleSearch']);
                Z([3, 'no-margin-search']);
                Z([3, '请输入团员昵称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([[7], [3, 'listData']]);
                Z([3, 'userNo']);
                Z([3, 'select']);
                Z([3, 'exa']);
                Z([[7], [3, 'index']]);
                Z([3, 'gn']);
                Z([3, 'd_h']);
                Z([[7], [3, 'isBatchInvite']]);
                Z([[6], [[7], [3, 'item']], [3, 'disabled']]);
                Z([[6], [[7], [3, 'item']], [3, 'select']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'ah-']);
                Z([3, 'esb']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickName']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isBatchInvite']]
                ]);
                Z([3, 'standardLogClick']);
                Z([3, 'btn']);
                Z([3, '8223232']);
                Z([3, 'share']);
                Z(z[29]);
                Z([3, '邀请TA']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'listData']], [3, 'length']]
                    ],
                    [[7], [3, 'finishLoading']]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, '暂无搜索结果'],
                    [1, '暂无可邀请团员']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, 'search'],
                    [1, 'default']
                ]);
                Z([1, 144]);
                Z(z[2]);
                Z([3, 'ha']);
                Z(z[26]);
                Z([3, 'handleBatchInvite']);
                Z(z[28]);
                Z([3, 't']);
                Z([3, ' 批量邀请 ']);
                Z([3, 'dl']);
                Z([3, ' 通过小程序「消息」通知团员，每人1次/天 ']);
                Z([3, 'eyq']);
                Z([3, 'quitBatch']);
                Z([3, 'es1']);
                Z([3, '退出操作']);
                Z([3, 'handleShowInviteDialog']);
                Z([3, 'aim']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'selectCnt']],
                        [1, 0]
                    ],
                    [1, 'opacity:0.5'],
                    [1, '']
                ]);
                Z([a, [3, '邀请('], [[7], [3, 'selectCnt']], [3, ')']]);
                Z([[7], [3, 'pageSn']]);
                Z([[7], [3, 'showInviteDialog']]);
                Z([3, 'closeInviteDialog']);
                Z([3, 'inner']);
                Z([3, 'em0']);
                Z(z[42]);
                Z([3, '批量邀请团员']);
                Z([3, 'dd']);
                Z([3, '将通过小程序「消息」通知团员']);
                Z([3, 'eyr']);
                Z([3, 'as-']);
                Z([[7], [3, 'previewShareImg']]);
                Z([3, 'handleSendInvite']);
                Z([3, 'fp']);
                Z([3, '8223233']);
                Z(z[68]);
                Z([3, '发送邀请']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_65_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_65_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_65 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_65 = true;
        var x = ['./packageHelpSell/pages/invitationRecommender/invitationRecommender.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_65_1();
            var aJME = _n('r');
            _rz(z, aJME, 'style', 0, e, s, gg);
            var xOME = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aJME, xOME);
            var tKME = _v();
            _(aJME, tKME);
            if (_oz(z, 2, e, s, gg)) {
                tKME.wxVkey = 1;
                var oPME = _n('v');
                _rz(z, oPME, 'class', 3, e, s, gg);
                var fQME = _mz(z, 'cq', ['backStyle', 4, 'bind:onSearch', 1, 'customClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                _(oPME, fQME);
                _(tKME, oPME);
            }
            var cRME = _v();
            _(aJME, cRME);
            var hSME = function (cUME, oTME, oVME, gg) {
                var aXME = _mz(z, 'v', ['bind:tap', 12, 'class', 1, 'data-idx', 2], [], cUME, oTME, gg);
                var eZME = _n('v');
                _rz(z, eZME, 'class', 15, cUME, oTME, gg);
                var b1ME = _n('v');
                _rz(z, b1ME, 'class', 16, cUME, oTME, gg);
                var o2ME = _v();
                _(b1ME, o2ME);
                if (_oz(z, 17, cUME, oTME, gg)) {
                    o2ME.wxVkey = 1;
                    var x3ME = _mz(z, 'm', ['disabled', 18, 'select', 1], [], cUME, oTME, gg);
                    _(o2ME, x3ME);
                }
                o2ME.wxXCkey = 1;
                o2ME.wxXCkey = 3;
                _(eZME, b1ME);
                var o4ME = _n('v');
                _rz(z, o4ME, 'class', 20, cUME, oTME, gg);
                var f5ME = _n('j');
                _rz(z, f5ME, 'src', 21, cUME, oTME, gg);
                _(o4ME, f5ME);
                _(eZME, o4ME);
                var c6ME = _n('v');
                _rz(z, c6ME, 'class', 22, cUME, oTME, gg);
                var h7ME = _n('v');
                _rz(z, h7ME, 'class', 23, cUME, oTME, gg);
                var o8ME = _n('v');
                _rz(z, o8ME, 'class', 24, cUME, oTME, gg);
                var c9ME = _oz(z, 25, cUME, oTME, gg);
                _(o8ME, c9ME);
                _(h7ME, o8ME);
                _(c6ME, h7ME);
                _(eZME, c6ME);
                _(aXME, eZME);
                var tYME = _v();
                _(aXME, tYME);
                if (_oz(z, 26, cUME, oTME, gg)) {
                    tYME.wxVkey = 1;
                    var o0ME = _mz(z, 'button', ['catchtap', 27, 'class', 1, 'data-log', 2, 'openType', 3], [], cUME, oTME, gg);
                    var lANE = _mz(z, 'e', ['useNew', -1, 'log', 31], [], cUME, oTME, gg);
                    var aBNE = _oz(z, 32, cUME, oTME, gg);
                    _(lANE, aBNE);
                    _(o0ME, lANE);
                    _(tYME, o0ME);
                }
                tYME.wxXCkey = 1;
                tYME.wxXCkey = 3;
                _(oVME, aXME);
                return oVME;
            };
            cRME.wxXCkey = 4;
            _2z(z, 10, hSME, e, s, gg, cRME, 'item', 'index', 'userNo');
            var eLME = _v();
            _(aJME, eLME);
            if (_oz(z, 33, e, s, gg)) {
                eLME.wxVkey = 1;
                var tCNE = _mz(z, 'bw', ['hintText', 34, 'type', 1], [], e, s, gg);
                _(eLME, tCNE);
            }
            var eDNE = _n('t');
            _rz(z, eDNE, 'deltaHeight', 36, e, s, gg);
            _(aJME, eDNE);
            var bMME = _v();
            _(aJME, bMME);
            if (_oz(z, 37, e, s, gg)) {
                bMME.wxVkey = 1;
                var bENE = _n('v');
                _rz(z, bENE, 'class', 38, e, s, gg);
                var oFNE = _v();
                _(bENE, oFNE);
                if (_oz(z, 39, e, s, gg)) {
                    oFNE.wxVkey = 1;
                    var xGNE = _mz(z, 'v', ['bind:tap', 40, 'class', 1], [], e, s, gg);
                    var oHNE = _n('v');
                    _rz(z, oHNE, 'class', 42, e, s, gg);
                    var fINE = _oz(z, 43, e, s, gg);
                    _(oHNE, fINE);
                    _(xGNE, oHNE);
                    var cJNE = _n('v');
                    _rz(z, cJNE, 'class', 44, e, s, gg);
                    var hKNE = _oz(z, 45, e, s, gg);
                    _(cJNE, hKNE);
                    _(xGNE, cJNE);
                    _(oFNE, xGNE);
                } else {
                    oFNE.wxVkey = 2;
                    var oLNE = _n('v');
                    _rz(z, oLNE, 'class', 46, e, s, gg);
                    var cMNE = _mz(z, 'v', ['bind:tap', 47, 'class', 1], [], e, s, gg);
                    var oNNE = _oz(z, 49, e, s, gg);
                    _(cMNE, oNNE);
                    _(oLNE, cMNE);
                    var lONE = _mz(z, 'v', ['bind:tap', 50, 'class', 1, 'style', 2], [], e, s, gg);
                    var aPNE = _oz(z, 53, e, s, gg);
                    _(lONE, aPNE);
                    _(oLNE, lONE);
                    _(oFNE, oLNE);
                }
                var tQNE = _n('t');
                _(bENE, tQNE);
                oFNE.wxXCkey = 1;
                _(bMME, bENE);
            }
            var eRNE = _n('e7');
            _rz(z, eRNE, 'pageSn', 54, e, s, gg);
            _(aJME, eRNE);
            var oNME = _v();
            _(aJME, oNME);
            if (_oz(z, 55, e, s, gg)) {
                oNME.wxVkey = 1;
                var bSNE = _mz(z, 'c', ['bind:close', 56, 'closeType', 1], [], e, s, gg);
                var oTNE = _n('v');
                _rz(z, oTNE, 'class', 58, e, s, gg);
                var xUNE = _n('v');
                _rz(z, xUNE, 'class', 59, e, s, gg);
                var oVNE = _oz(z, 60, e, s, gg);
                _(xUNE, oVNE);
                _(oTNE, xUNE);
                var fWNE = _n('v');
                _rz(z, fWNE, 'class', 61, e, s, gg);
                var cXNE = _oz(z, 62, e, s, gg);
                _(fWNE, cXNE);
                _(oTNE, fWNE);
                var hYNE = _n('v');
                _rz(z, hYNE, 'class', 63, e, s, gg);
                var oZNE = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 64, 'src', 1], [], e, s, gg);
                _(hYNE, oZNE);
                _(oTNE, hYNE);
                var c1NE = _mz(z, 'v', ['catchtap', 66, 'class', 1, 'data-log', 2], [], e, s, gg);
                var o2NE = _mz(z, 'e', ['useNew', -1, 'log', 69], [], e, s, gg);
                var l3NE = _oz(z, 70, e, s, gg);
                _(o2NE, l3NE);
                _(c1NE, o2NE);
                _(oTNE, c1NE);
                _(bSNE, oTNE);
                _(oNME, bSNE);
            }
            tKME.wxXCkey = 1;
            tKME.wxXCkey = 3;
            eLME.wxXCkey = 1;
            eLME.wxXCkey = 3;
            bMME.wxXCkey = 1;
            bMME.wxXCkey = 3;
            oNME.wxXCkey = 1;
            oNME.wxXCkey = 3;
            _(r, aJME);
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
                g = '$gwx19_XC_65';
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
    $gwx19_XC_65();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/invitationRecommender/invitationRecommender.wxml'] = [
        $gwx19_XC_65,
        './packageHelpSell/pages/invitationRecommender/invitationRecommender.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/invitationRecommender/invitationRecommender.wxml'] = $gwx19_XC_65(
        './packageHelpSell/pages/invitationRecommender/invitationRecommender.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/invitationRecommender/invitationRecommender.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'aea{padding:',
            [0, 16],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'aea,.',
            [1],
            'exa{background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'exa{align-items:center;display:flex;height:',
            [0, 140],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'exa:last-of-type{border-bottom:none}\n.',
            [1],
            'exa .',
            [1],
            'gn{align-items:center;display:flex;height:',
            [0, 76],
            ';justify-content:flex-start}\n.',
            [1],
            'exa .',
            [1],
            'gn .',
            [1],
            'd_h{margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'exa .',
            [1],
            'gn .',
            [1],
            'h,.',
            [1],
            'exa .',
            [1],
            'gn .',
            [1],
            'h wx-image{height:',
            [0, 76],
            ';width:',
            [0, 76],
            '}\n.',
            [1],
            'exa .',
            [1],
            'gn .',
            [1],
            'h wx-image{border-radius:',
            [0, 8],
            '}\n.',
            [1],
            'exa .',
            [1],
            'gn .',
            [1],
            'ah-{align-items:flex-start;display:flex;flex-direction:column;justify-content:center;margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'exa .',
            [1],
            'gn .',
            [1],
            'ah- .',
            [1],
            'esb{align-items:center;display:flex;justify-content:flex-start}\n.',
            [1],
            'exa .',
            [1],
            'gn .',
            [1],
            'ah- .',
            [1],
            'esb .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 30],
            ';max-width:',
            [0, 406],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'exa .',
            [1],
            'btn,.',
            [1],
            'exa .',
            [1],
            'btn::after{border:none}\n.',
            [1],
            'exa .',
            [1],
            'btn{align-items:center;background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;flex-shrink:0;font-size:',
            [0, 26],
            ';height:',
            [0, 56],
            ';justify-content:center;line-height:',
            [0, 56],
            ';margin:0;padding:0 ',
            [0, 12],
            ';width:',
            [0, 110],
            '}\n.',
            [1],
            'ha{border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;right:0}\n.',
            [1],
            'ha,.',
            [1],
            'ha .',
            [1],
            'btn{background-color:#fff}\n.',
            [1],
            'ha .',
            [1],
            'btn{align-items:center;border:1px solid rgba(7,193,96,.502);border-radius:4px;color:#07c160;color:#fff;display:flex;flex-direction:column;flex-grow:1;height:',
            [0, 90],
            ';justify-content:center;line-height:1}\n.',
            [1],
            'ha .',
            [1],
            'btn .',
            [1],
            't{color:#07c160;font-size:',
            [0, 34],
            '}\n.',
            [1],
            'ha .',
            [1],
            'btn .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 20],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'ha .',
            [1],
            'eyq{display:flex;justify-content:space-between}\n.',
            [1],
            'ha .',
            [1],
            'eyq .',
            [1],
            'aim,.',
            [1],
            'ha .',
            [1],
            'eyq .',
            [1],
            'es1{border-radius:4px;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:',
            [0, 340],
            '}\n.',
            [1],
            'ha .',
            [1],
            'eyq .',
            [1],
            'es1{border:1px solid rgba(7,193,96,.502);color:#07c160}\n.',
            [1],
            'ha .',
            [1],
            'eyq .',
            [1],
            'aim{background-color:#07c160;color:#fff}\n.',
            [1],
            'em0{align-items:center;background:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;padding:',
            [0, 48],
            ' 0;width:',
            [0, 580],
            '}\n.',
            [1],
            'em0 .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 34],
            '}\n.',
            [1],
            'em0 .',
            [1],
            'dd{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 24],
            ';text-align:center;width:',
            [0, 516],
            '}\n.',
            [1],
            'em0 .',
            [1],
            'eyr{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/b1e8.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 542],
            ';margin-top:',
            [0, 32],
            ';position:relative;width:',
            [0, 500],
            '}\n.',
            [1],
            'em0 .',
            [1],
            'eyr .',
            [1],
            'as-{height:',
            [0, 312],
            ';left:',
            [0, 76],
            ';position:absolute;top:',
            [0, 112],
            ';width:',
            [0, 312],
            '}\n.',
            [1],
            'em0 .',
            [1],
            'fp{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin-top:',
            [0, 48],
            ';text-align:center;width:',
            [0, 516],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/invitationRecommender/invitationRecommender.wxss:1:424)',
        {
            path: './packageHelpSell/pages/invitationRecommender/invitationRecommender.wxss'
        }
    );
}
