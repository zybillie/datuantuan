$gwx7_XC_112 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_112 || [];
        function gz$gwx7_XC_112_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_112_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_112_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_112_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([3, '管理员信息']);
                Z([3, 'be5']);
                Z([3, 'gk']);
                Z([3, 'sticky-area']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx']]);
                Z([3, 'fo']);
                Z([3, '权限设置']);
                Z([[7], [3, 'needSave']]);
                Z([3, 'Yp']);
                Z([3, 'x4']);
                Z([3, '保存权限']);
                Z([3, 'bk6']);
                Z([[7], [3, 'permissionIdList']]);
                Z([3, 'moduleName']);
                Z([3, 'ciu']);
                Z([3, 't']);
                Z([3, 'd4']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'moduleName']]]);
                Z([3, 'handleModuleSwitchChange']);
                Z([3, 'gva']);
                Z([[7], [3, 'index']]);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'selected']],
                        [1, '全部关闭'],
                        [1, '全部打开']
                    ],
                    [3, ' ']
                ]);
                Z([3, 'idx']);
                Z([3, 'permCode']);
                Z([[6], [[7], [3, 'item']], [3, 'idList']]);
                Z([3, '*this']);
                Z([
                    [2, '!'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '=='],
                                [[7], [3, 'permCode']],
                                [[6], [[7], [3, 'PermCode']], [3, 'bankWithdraw']]
                            ],
                            [[7], [3, 'isRealNameAuth']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'isDomestic']]
                        ]
                    ]
                ]);
                Z([3, 'item']);
                Z([3, 'd5p']);
                Z([3, 'j2']);
                Z([a, [[6], [[6], [[7], [3, 'permissionMap']], [[7], [3, 'permCode']]], [3, 'permissionDesc']]]);
                Z([3, 'dl']);
                Z([a, [[6], [[6], [[7], [3, 'permissionMap']], [[7], [3, 'permCode']]], [3, 'permissionExplanation']]]);
                Z([3, 'handleSwitchChange']);
                Z([[6], [[6], [[7], [3, 'permissionMap']], [[7], [3, 'permCode']]], [3, 'selected']]);
                Z([3, '#07C160']);
                Z(z[22]);
                Z([[7], [3, 'permCode']]);
                Z([[7], [3, 'showCancelModal']]);
                Z([3, 'handleCancel']);
                Z([3, 'back']);
                Z([3, '再想想']);
                Z([3, '确认离开']);
                Z([3, 'den']);
                Z(z[33]);
                Z([3, '有修改内容尚未保存，确认离开？']);
                Z([3, '_wxModal']);
                Z([3, 'wx_confirm_set_admin']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'confirmModalInfo']], [3, 'permCode']],
                    [[6], [[7], [3, 'PermCode']], [3, 'bankWithdraw']]
                ]);
                Z([3, 'gvb']);
                Z([3, 'de0']);
                Z([3, '确定给']);
                Z([3, 'gvc']);
                Z([[6], [[7], [3, 'followerInfo']], [3, 'avatar']]);
                Z([3, 'gvd']);
                Z([a, [[6], [[7], [3, 'followerInfo']], [3, 'nickName']]]);
                Z([3, '开通资金权限']);
                Z([3, 'epv']);
                Z([3, '开通后管理员有权帮您提现余额到银行卡，无法查看提现进度和账单明细']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'confirmModalInfo']], [3, 'permCode']],
                    [[6], [[7], [3, 'PermCode']], [3, 'balancePayment']]
                ]);
                Z(z[51]);
                Z(z[52]);
                Z(z[53]);
                Z(z[54]);
                Z(z[55]);
                Z(z[56]);
                Z([a, z[57][1]]);
                Z(z[58]);
                Z(z[59]);
                Z([3, '开通后，管理员有权帮你余额支付多多商品库订单，需管理员输入支付密码']);
                Z([3, 'gve']);
                Z([3, '请谨慎开通权限并保管好支付密码，如出现资金问题，快团团不承担相关责任']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_112_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_112_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_112 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_112 = true;
        var x = ['./packageToB/pages/setAdminPerm/setAdminPerm.wxml', '../../$/ku.wxml', '../../$/kv.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_112_1();
            var eTOI = _n('r');
            _rz(z, eTOI, 'style', 0, e, s, gg);
            var bUOI = e_[x[0]].j;
            var xWOI = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'title', 1], [], e, s, gg);
            _(eTOI, xWOI);
            var oXOI = _n('v');
            _rz(z, oXOI, 'class', 3, e, s, gg);
            var fYOI = e_[x[0]].j;
            _ic(x[1], e_, x[0], e, s, oXOI, gg);
            var cZOI = _n('v');
            _rz(z, cZOI, 'class', 4, e, s, gg);
            var h1OI = _mz(z, 'v', ['class', 5, 'style', 1], [], e, s, gg);
            var o2OI = _n('v');
            _rz(z, o2OI, 'class', 7, e, s, gg);
            var o4OI = _n('text');
            var l5OI = _oz(z, 8, e, s, gg);
            _(o4OI, l5OI);
            _(o2OI, o4OI);
            var c3OI = _v();
            _(o2OI, c3OI);
            if (_oz(z, 9, e, s, gg)) {
                c3OI.wxVkey = 1;
                var a6OI = _mz(z, 'v', ['bindtap', 10, 'class', 1], [], e, s, gg);
                var t7OI = _oz(z, 12, e, s, gg);
                _(a6OI, t7OI);
                _(c3OI, a6OI);
            }
            c3OI.wxXCkey = 1;
            _(h1OI, o2OI);
            _(cZOI, h1OI);
            var e8OI = _n('v');
            _rz(z, e8OI, 'class', 13, e, s, gg);
            var b9OI = _v();
            _(e8OI, b9OI);
            var o0OI = function (oBPI, xAPI, fCPI, gg) {
                var hEPI = _n('v');
                _rz(z, hEPI, 'class', 16, oBPI, xAPI, gg);
                var oFPI = _n('v');
                _rz(z, oFPI, 'class', 17, oBPI, xAPI, gg);
                var cGPI = _n('v');
                _rz(z, cGPI, 'class', 18, oBPI, xAPI, gg);
                var oHPI = _oz(z, 19, oBPI, xAPI, gg);
                _(cGPI, oHPI);
                _(oFPI, cGPI);
                var lIPI = _mz(z, 'v', ['bindtap', 20, 'class', 1, 'data-module-index', 2], [], oBPI, xAPI, gg);
                var aJPI = _oz(z, 23, oBPI, xAPI, gg);
                _(lIPI, aJPI);
                _(oFPI, lIPI);
                _(hEPI, oFPI);
                var tKPI = _v();
                _(hEPI, tKPI);
                var eLPI = function (oNPI, bMPI, xOPI, gg) {
                    var fQPI = _v();
                    _(xOPI, fQPI);
                    if (_oz(z, 28, oNPI, bMPI, gg)) {
                        fQPI.wxVkey = 1;
                        var cRPI = _n('v');
                        _rz(z, cRPI, 'class', 29, oNPI, bMPI, gg);
                        var hSPI = _n('v');
                        _rz(z, hSPI, 'class', 30, oNPI, bMPI, gg);
                        var oTPI = _n('v');
                        _rz(z, oTPI, 'class', 31, oNPI, bMPI, gg);
                        var cUPI = _oz(z, 32, oNPI, bMPI, gg);
                        _(oTPI, cUPI);
                        _(hSPI, oTPI);
                        var oVPI = _n('v');
                        _rz(z, oVPI, 'class', 33, oNPI, bMPI, gg);
                        var lWPI = _oz(z, 34, oNPI, bMPI, gg);
                        _(oVPI, lWPI);
                        _(hSPI, oVPI);
                        _(cRPI, hSPI);
                        var aXPI = _mz(z, 'switch', ['bindchange', 35, 'checked', 1, 'color', 2, 'data-module-index', 3, 'data-perm-code', 4], [], oNPI, bMPI, gg);
                        _(cRPI, aXPI);
                        _(fQPI, cRPI);
                    }
                    fQPI.wxXCkey = 1;
                    return xOPI;
                };
                tKPI.wxXCkey = 2;
                _2z(z, 26, eLPI, oBPI, xAPI, gg, tKPI, 'permCode', 'idx', '*this');
                _(fCPI, hEPI);
                return fCPI;
            };
            b9OI.wxXCkey = 2;
            _2z(z, 14, o0OI, e, s, gg, b9OI, 'item', 'index', 'moduleName');
            _(cZOI, e8OI);
            _(oXOI, cZOI);
            var tYPI = _n('t');
            _(oXOI, tYPI);
            fYOI.pop();
            _(eTOI, oXOI);
            var oVOI = _v();
            _(eTOI, oVOI);
            if (_oz(z, 40, e, s, gg)) {
                oVOI.wxVkey = 1;
                var eZPI = _mz(z, 'i', ['bind:cancel', 41, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4], [], e, s, gg);
                var b1PI = _n('v');
                _rz(z, b1PI, 'class', 46, e, s, gg);
                var o2PI = _oz(z, 47, e, s, gg);
                _(b1PI, o2PI);
                _(eZPI, b1PI);
                _(oVOI, eZPI);
            }
            _ic(x[2], e_, x[0], e, s, eTOI, gg);
            var x3PI = _n('an');
            _rz(z, x3PI, 'id', 48, e, s, gg);
            _(eTOI, x3PI);
            var o4PI = _mz(z, 'i', ['overDialog', -1, 'wxModal', -1, 'id', 49], [], e, s, gg);
            var f5PI = _v();
            _(o4PI, f5PI);
            if (_oz(z, 50, e, s, gg)) {
                f5PI.wxVkey = 1;
                var c6PI = _n('v');
                _rz(z, c6PI, 'class', 51, e, s, gg);
                var h7PI = _n('v');
                _rz(z, h7PI, 'class', 52, e, s, gg);
                var o8PI = _n('text');
                var c9PI = _oz(z, 53, e, s, gg);
                _(o8PI, c9PI);
                _(h7PI, o8PI);
                var o0PI = _mz(z, 'j', ['externalClass', 54, 'src', 1], [], e, s, gg);
                _(h7PI, o0PI);
                var lAQI = _n('text');
                _rz(z, lAQI, 'class', 56, e, s, gg);
                var aBQI = _oz(z, 57, e, s, gg);
                _(lAQI, aBQI);
                _(h7PI, lAQI);
                var tCQI = _n('text');
                var eDQI = _oz(z, 58, e, s, gg);
                _(tCQI, eDQI);
                _(h7PI, tCQI);
                _(c6PI, h7PI);
                var bEQI = _n('v');
                _rz(z, bEQI, 'class', 59, e, s, gg);
                var oFQI = _oz(z, 60, e, s, gg);
                _(bEQI, oFQI);
                _(c6PI, bEQI);
                _(f5PI, c6PI);
            } else if (_oz(z, 61, e, s, gg)) {
                f5PI.wxVkey = 2;
                var xGQI = _n('v');
                _rz(z, xGQI, 'class', 62, e, s, gg);
                var oHQI = _n('v');
                _rz(z, oHQI, 'class', 63, e, s, gg);
                var fIQI = _n('text');
                var cJQI = _oz(z, 64, e, s, gg);
                _(fIQI, cJQI);
                _(oHQI, fIQI);
                var hKQI = _mz(z, 'j', ['externalClass', 65, 'src', 1], [], e, s, gg);
                _(oHQI, hKQI);
                var oLQI = _n('text');
                _rz(z, oLQI, 'class', 67, e, s, gg);
                var cMQI = _oz(z, 68, e, s, gg);
                _(oLQI, cMQI);
                _(oHQI, oLQI);
                var oNQI = _n('text');
                var lOQI = _oz(z, 69, e, s, gg);
                _(oNQI, lOQI);
                _(oHQI, oNQI);
                _(xGQI, oHQI);
                var aPQI = _n('v');
                _rz(z, aPQI, 'class', 70, e, s, gg);
                var tQQI = _oz(z, 71, e, s, gg);
                _(aPQI, tQQI);
                _(xGQI, aPQI);
                var eRQI = _n('v');
                _rz(z, eRQI, 'class', 72, e, s, gg);
                var bSQI = _oz(z, 73, e, s, gg);
                _(eRQI, bSQI);
                _(xGQI, eRQI);
                _(f5PI, xGQI);
            }
            f5PI.wxXCkey = 1;
            f5PI.wxXCkey = 3;
            f5PI.wxXCkey = 3;
            _(eTOI, o4PI);
            oVOI.wxXCkey = 1;
            oVOI.wxXCkey = 3;
            bUOI.pop();
            _(r, eTOI);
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
                g = '$gwx7_XC_112';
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
    $gwx7_XC_112();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/setAdminPerm/setAdminPerm.wxml'] = [$gwx7_XC_112, './packageToB/pages/setAdminPerm/setAdminPerm.wxml'];
} else {
    __wxAppCode__['packageToB/pages/setAdminPerm/setAdminPerm.wxml'] = $gwx7_XC_112('./packageToB/pages/setAdminPerm/setAdminPerm.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/setAdminPerm/setAdminPerm.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'abm{border-radius:',
            [0, 4],
            ';font-size:',
            [0, 22],
            ';height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';margin-left:4px;min-width:',
            [0, 30],
            ';overflow:hidden;text-align:center}\n.',
            [1],
            'ado{background-position:50%;background-repeat:no-repeat;background-size:contain;width:',
            [0, 52],
            '}\n.',
            [1],
            'bb5{background-color:rgba(7,193,96,.16);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'bb6{background-color:rgba(255,103,34,.16)}\n.',
            [1],
            'bb6,.',
            [1],
            'bb7{color:#ff6722}\n.',
            [1],
            'bb7{background:rgba(255,103,34,.16);flex-shrink:0;padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            'fo{background-color:#fff;overflow:hidden}\n.',
            [1],
            'fo .',
            [1],
            'dy{border-bottom:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 32],
            '}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'bb8{border-radius:',
            [0, 8],
            ';height:',
            [0, 104],
            ';margin-right:',
            [0, 18],
            ';overflow:hidden;position:relative;width:',
            [0, 104],
            '}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'bb8 .',
            [1],
            'bb9{align-items:center;background-color:#ff6722;bottom:0;color:#ededed;display:flex;font-size:',
            [0, 20],
            ';height:',
            [0, 28],
            ';justify-content:center;left:0;line-height:',
            [0, 20],
            ';position:absolute;width:100%}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'bb8 .',
            [1],
            'bb9.',
            [1],
            'bb_{background-color:rgba(0,0,0,.4)}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right{display:flex;flex:1 0 auto;flex-direction:column;justify-content:space-between}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bb-,.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bca{align-items:center;display:flex;flex-shrink:0;justify-content:flex-start;width:100%}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bb-{height:',
            [0, 54],
            ';line-height:',
            [0, 54],
            '}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bb- .',
            [1],
            'j{font-size:',
            [0, 30],
            ';font-weight:700;max-width:',
            [0, 378],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bca{height:',
            [0, 52],
            ';line-height:',
            [0, 52],
            '}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bca .',
            [1],
            'bcb{color:#58595b;font-size:',
            [0, 28],
            ';max-width:',
            [0, 524],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bca .',
            [1],
            'bcb.',
            [1],
            'v4{color:#9c9c9c}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bca .',
            [1],
            'bcc{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5d4c.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bcd{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1;margin-top:',
            [0, 20],
            ';max-width:',
            [0, 540],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bcd.',
            [1],
            'bce{display:flex}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bcd.',
            [1],
            'bce .',
            [1],
            'bcf{display:inline-block;max-width:',
            [0, 340],
            ';overflow:hidden;text-decoration:underline;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bcg{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 28],
            ';margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bcg .',
            [1],
            'bch{max-width:',
            [0, 400],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bcg .',
            [1],
            'a4u{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c728.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';margin-left:',
            [0, 16],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'fo .',
            [1],
            'dy .',
            [1],
            'right .',
            [1],
            'bca + .',
            [1],
            'bcd{margin-top:',
            [0, 10],
            '}\n.',
            [1],
            'fo .',
            [1],
            'bci{display:flex;width:100%}\n.',
            [1],
            'fo .',
            [1],
            'bci .',
            [1],
            'a4p{align-items:center;color:#9c9c9c;display:flex;flex-grow:8;font-size:',
            [0, 30],
            ';height:',
            [0, 96],
            ';justify-content:center;line-height:',
            [0, 30],
            ';position:relative}\n.',
            [1],
            'fo .',
            [1],
            'bci .',
            [1],
            'a4p::after{background-color:rgba(0,0,0,.03);content:"";display:block;height:',
            [0, 50],
            ';position:absolute;right:0;top:50%;transform:translateY(-50%);width:1px}\n.',
            [1],
            'fo .',
            [1],
            'bci .',
            [1],
            'a4p.',
            [1],
            'lz{color:#58595b}\n.',
            [1],
            'fo .',
            [1],
            'bci .',
            [1],
            'a4p.',
            [1],
            'b{opacity:.5}\n.',
            [1],
            'fo .',
            [1],
            'bci .',
            [1],
            'bcj{flex-grow:5}\n.',
            [1],
            'fo .',
            [1],
            'bci .',
            [1],
            'bcj::after{background-color:initial;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/244a.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:static;transform:none;width:',
            [0, 48],
            '}\n.',
            [1],
            'fo .',
            [1],
            'm0{align-items:center;background-color:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 72],
            ';justify-content:space-between;line-height:',
            [0, 28],
            ';margin:0 ',
            [0, 32],
            ' ',
            [0, 32],
            ';padding:0 ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'fo .',
            [1],
            'm0::before{border:',
            [0, 12],
            ' solid transparent;border-bottom-color:rgba(0,0,0,.03);content:"";display:block;height:0;left:',
            [0, 117],
            ';position:absolute;top:0;transform:translate(-50%,-100%);width:0}\n.',
            [1],
            'fo .',
            [1],
            'm0.',
            [1],
            'bck::before{left:',
            [0, 268],
            '}\n.',
            [1],
            'fo .',
            [1],
            'm0 .',
            [1],
            'lk{align-items:center;display:flex;height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            '}\n.',
            [1],
            'fo .',
            [1],
            'm0 .',
            [1],
            'lk .',
            [1],
            'bcl{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/388b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 18],
            '}\n.',
            [1],
            'bcm{background-color:#fff;padding-bottom:0;width:100vw}\n.',
            [1],
            'bcm .',
            [1],
            'item{color:#000;font-size:',
            [0, 34],
            ';height:',
            [0, 112],
            ';line-height:',
            [0, 102],
            ';text-align:center}\n.',
            [1],
            'bcm .',
            [1],
            'item.',
            [1],
            'b{opacity:.5}\n.',
            [1],
            'bcm .',
            [1],
            'item + .',
            [1],
            'item{border-top:1px solid #f4f4f4}\n.',
            [1],
            'bcm .',
            [1],
            'bcn{background-color:#f7f7f7;height:',
            [0, 16],
            '}\n.',
            [1],
            'bco{background:#fff;border-radius:',
            [0, 20],
            ';overflow:hidden;width:',
            [0, 580],
            '}\n.',
            [1],
            'bco .',
            [1],
            'fo{padding:',
            [0, 48],
            ' ',
            [0, 32],
            ' 0}\n.',
            [1],
            'bco .',
            [1],
            'fo .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 34],
            ';text-align:center}\n.',
            [1],
            'bco .',
            [1],
            'aw2{padding:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 48],
            '}\n.',
            [1],
            'bco .',
            [1],
            'aw2 .',
            [1],
            'dd{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';text-align:center}\n.',
            [1],
            'bco .',
            [1],
            'ha{border-top:1px solid rgba(0,0,0,.03);display:flex}\n.',
            [1],
            'bco .',
            [1],
            'ha .',
            [1],
            'a4p{font-size:',
            [0, 34],
            ';height:',
            [0, 112],
            ';line-height:',
            [0, 112],
            ';text-align:center;width:50%}\n.',
            [1],
            'bco .',
            [1],
            'ha .',
            [1],
            'zx{color:#9c9c9c}\n.',
            [1],
            'bco .',
            [1],
            'ha .',
            [1],
            'bcp{border-left:1px solid rgba(0,0,0,.03);color:var(--theme-color-green,#07c160);font-weight:700}\n.',
            [1],
            'bcv{background:#fff;color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';min-height:',
            [0, 440],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'sticky-area{position:-webkit-sticky;position:sticky;top:0;z-index:1}\n.',
            [1],
            'gk,.',
            [1],
            'sticky-area{background-color:#fff}\n.',
            [1],
            'gk{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'gk .',
            [1],
            'fo{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 114],
            ';justify-content:space-between;line-height:1;padding:',
            [0, 24],
            '}\n.',
            [1],
            'gk .',
            [1],
            'fo wx-text{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'gk .',
            [1],
            'fo .',
            [1],
            'x4{border:1px solid rgba(7,193,96,.6);border-radius:',
            [0, 6],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 28],
            ';padding:',
            [0, 16],
            '}\n.',
            [1],
            'gk .',
            [1],
            'bk6{padding:',
            [0, 24],
            '}\n.',
            [1],
            'gk .',
            [1],
            'bk6 .',
            [1],
            'ciu{background-color:#f7f7f7;border-radius:',
            [0, 8],
            ';color:#151516;line-height:1}\n.',
            [1],
            'gk .',
            [1],
            'bk6 .',
            [1],
            'ciu .',
            [1],
            't{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 116],
            ';justify-content:space-between;padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'gk .',
            [1],
            'bk6 .',
            [1],
            'ciu .',
            [1],
            't .',
            [1],
            'd4{font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'gk .',
            [1],
            'bk6 .',
            [1],
            'ciu .',
            [1],
            't .',
            [1],
            'gva{border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 8],
            ';color:#151516;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';line-height:',
            [0, 56],
            ';text-align:center;width:',
            [0, 144],
            '}\n.',
            [1],
            'gk .',
            [1],
            'bk6 .',
            [1],
            'ciu .',
            [1],
            'item{align-items:center;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 136],
            ';justify-content:space-between;margin:0 ',
            [0, 24],
            '}\n.',
            [1],
            'gk .',
            [1],
            'bk6 .',
            [1],
            'ciu .',
            [1],
            'item:not(:last-child){border-bottom:1px solid #efefef}\n.',
            [1],
            'gk .',
            [1],
            'bk6 .',
            [1],
            'ciu .',
            [1],
            'item .',
            [1],
            'd5p{display:flex;flex-direction:column;line-height:1}\n.',
            [1],
            'gk .',
            [1],
            'bk6 .',
            [1],
            'ciu .',
            [1],
            'item .',
            [1],
            'd5p .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'gk .',
            [1],
            'bk6 .',
            [1],
            'ciu wx-switch{margin-right:',
            [0, -10],
            '}\n.',
            [1],
            'gk .',
            [1],
            'bk6 .',
            [1],
            'ciu + .',
            [1],
            'ciu{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'den{border-radius:',
            [0, 16],
            ';padding:',
            [0, 56],
            ' 0!important}\n.',
            [1],
            'den .',
            [1],
            'dl{color:#151516}\n.',
            [1],
            'den .',
            [1],
            'dl,.',
            [1],
            'gvb .',
            [1],
            'de0{font-size:',
            [0, 34],
            ';line-height:',
            [0, 46],
            '}\n.',
            [1],
            'gvb .',
            [1],
            'de0{align-items:center;display:flex;font-weight:700;justify-content:center;overflow:hidden;white-space:nowrap}\n.',
            [1],
            'gvb .',
            [1],
            'de0 wx-text{color:#151516}\n.',
            [1],
            'gvb .',
            [1],
            'de0 .',
            [1],
            'gvc{border-radius:',
            [0, 8],
            ';flex-shrink:0;height:',
            [0, 40],
            ';margin:0 ',
            [0, 8],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'gvb .',
            [1],
            'de0 .',
            [1],
            'gvd{color:#ff6722;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'gvb .',
            [1],
            'epv{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'gvb .',
            [1],
            'gve{color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 38],
            ';margin-top:',
            [0, 24],
            ';text-align:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/setAdminPerm/setAdminPerm.wxss:1:6645)',
        {
            path: './packageToB/pages/setAdminPerm/setAdminPerm.wxss'
        }
    );
}
