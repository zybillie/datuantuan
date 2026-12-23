$gwx8_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_5 || [];
        function gz$gwx8_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '退款设置']);
                Z([3, 'br4']);
                Z([3, 'body']);
                Z([[7], [3, 'options']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([3, 'item']);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectedType']],
                    [[6], [[7], [3, 'item']], [3, 'type']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1;
        }
        function gz$gwx8_XC_5_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_5_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isFromCodePoster']],
                    [1, '二维码海报'],
                    [1, '']
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isFromCodePoster']]
                ]);
                Z([3, 'toggleHeaderSelect']);
                Z([3, 'cbt']);
                Z([[7], [3, 'isSelf']]);
                Z([[7], [3, 'pageSelectPanelVisible']]);
                Z([
                    a,
                    [3, 'df- '],
                    [
                        [2, '?:'],
                        [[7], [3, 'settingValueInited']],
                        [1, 'dgm'],
                        [1, '']
                    ]
                ]);
                Z([a, [3, 'min-height: calc(100vh - '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx)']]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'centerMenuMod']],
                        [[6], [[7], [3, 'PAGE_TYPE']], [3, 'CAPTAIN']]
                    ],
                    [[7], [3, 'isFromCodePoster']]
                ]);
                Z(z[2]);
                Z([3, 'goToSetGroupCate']);
                Z([3, 'vy']);
                Z([3, 'nj']);
                Z([
                    [2, '=='],
                    [[7], [3, 'groupCateShowMod']],
                    [[6], [[7], [3, 'GROUP_CATE_SHOW_TYPE']], [3, 'NO_SHOW']]
                ]);
                Z([
                    [2, '=='],
                    [[7], [3, 'groupCateShowMod']],
                    [[6], [[7], [3, 'GROUP_CATE_SHOW_TYPE']], [3, 'SHOW_CATE']]
                ]);
                Z([3, 'goLicense']);
                Z(z[12]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'licenseDetail']], [3, 'mallAuditStatus']],
                    [1, 4]
                ]);
                Z([[6], [[7], [3, '$gray']], [3, 'addBrandQualification']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showAddressAudit']],
                    [[7], [3, 'isSelf']]
                ]);
                Z([3, 'goToAddressAudit']);
                Z(z[12]);
                Z(z[13]);
                Z([
                    [2, '==='],
                    [[7], [3, 'addressAuditStatus']],
                    [1, 1]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'addressAuditStatus']],
                    [1, 2]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'addressAuditStatus']],
                    [1, 3]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'addressAuditStatus']],
                        [1, 4]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'addressAuditStatus']],
                        [1, 5]
                    ]
                ]);
                Z([3, 'nl']);
                Z([3, 'goToSetSkin']);
                Z(z[12]);
                Z(z[13]);
                Z([[7], [3, 'showClassOriention']]);
                Z([[7], [3, 'showSetSkinRedPoint']]);
                Z(z[28]);
                Z([3, 'goToSetFeed']);
                Z(z[12]);
                Z(z[32]);
                Z([3, 'goToSetClassOriente']);
                Z(z[12]);
                Z(z[32]);
                Z([[6], [[7], [3, '$gray']], [3, 'autoRefundWhite']]);
                Z([3, 'goToAutoRefundSetting']);
                Z(z[12]);
                Z([3, 'wx/0818.png']);
                Z([3, 'dge']);
                Z([3, 'openRefundSettingPanel']);
                Z(z[12]);
                Z(z[44]);
                Z(z[45]);
                Z(z[5]);
                Z([[7], [3, 'orderExportSetting']]);
                Z(z[5]);
                Z([[7], [3, 'hasAutoPlanEntry']]);
                Z([3, '9227839']);
                Z([3, '9227840']);
                Z([3, '9227841']);
                Z([3, '9227842']);
                Z([3, '9227843']);
                Z([3, '9227844']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'subscribeTipsBarVisible']],
                    [[7], [3, 'showSubscribeGuide']]
                ]);
                Z([[7], [3, 'guideDialogVisible']]);
                Z([3, 'hideGuideDialog']);
                Z([3, 'goToPersonalSetting']);
                Z([3, 'vy dgb']);
                Z([[7], [3, 'avatar']]);
                Z([3, 'h']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!=='],
                        [[7], [3, 'centerMenuMod']],
                        [[6], [[7], [3, 'PAGE_TYPE']], [3, 'CAPTAIN']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isFromCodePoster']]
                    ]
                ]);
                Z(z[2]);
                Z([[7], [3, 'showQrCode']]);
                Z([3, 'editPoster']);
                Z([3, 'saveQrCode']);
                Z([[7], [3, 'hasEditBtn']]);
                Z([[7], [3, 'qrCodeData']]);
                Z(z[69]);
                Z([[7], [3, 'showClose']]);
                Z([3, 'changeRefundSetting']);
                Z([3, 'closeRefundSettingPanel']);
                Z([[7], [3, 'refundSettingList']]);
                Z([[7], [3, 'refundSettingType']]);
                Z([[7], [3, 'showRefundSettingPanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_5_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_5 = true;
        var x = ['./packageCenter/pages/settingPage/c/a.wxml', './packageCenter/pages/settingPage/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_5_1();
            var oP4 = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var lQ4 = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var aR4 = _v();
            _(lQ4, aR4);
            var tS4 = function (bU4, eT4, oV4, gg) {
                var oX4 = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-type', 2], [], bU4, eT4, gg);
                var fY4 = _v();
                _(oX4, fY4);
                if (_oz(z, 10, bU4, eT4, gg)) {
                    fY4.wxVkey = 1;
                }
                fY4.wxXCkey = 1;
                _(oV4, oX4);
                return oV4;
            };
            aR4.wxXCkey = 2;
            _2z(z, 5, tS4, e, s, gg, aR4, 'item', 'index', 'index');
            _(oP4, lQ4);
            _(r, oP4);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_5_2();
            var h14 = _n('r');
            _rz(z, h14, 'style', 0, e, s, gg);
            var o44 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            var l54 = _v();
            _(o44, l54);
            if (_oz(z, 2, e, s, gg)) {
                l54.wxVkey = 1;
                var a64 = _mz(z, 'v', ['bindtap', 3, 'class', 1], [], e, s, gg);
                var t74 = _v();
                _(a64, t74);
                if (_oz(z, 5, e, s, gg)) {
                    t74.wxVkey = 1;
                }
                t74.wxXCkey = 1;
                _(l54, a64);
            }
            l54.wxXCkey = 1;
            _(h14, o44);
            var o24 = _v();
            _(h14, o24);
            if (_oz(z, 6, e, s, gg)) {
                o24.wxVkey = 1;
            }
            var e84 = _n('ej');
            _(h14, e84);
            var b94 = _mz(z, 'v', ['class', 7, 'style', 1], [], e, s, gg);
            var o04 = _v();
            _(b94, o04);
            if (_oz(z, 9, e, s, gg)) {
                o04.wxVkey = 1;
                var fC5 = _v();
                _(o04, fC5);
                if (_oz(z, 10, e, s, gg)) {
                    fC5.wxVkey = 1;
                    var oF5 = _mz(z, 'v', ['bindtap', 11, 'class', 1], [], e, s, gg);
                    var cG5 = _n('v');
                    _rz(z, cG5, 'class', 13, e, s, gg);
                    var oH5 = _v();
                    _(cG5, oH5);
                    if (_oz(z, 14, e, s, gg)) {
                        oH5.wxVkey = 1;
                    }
                    var lI5 = _v();
                    _(cG5, lI5);
                    if (_oz(z, 15, e, s, gg)) {
                        lI5.wxVkey = 1;
                    }
                    oH5.wxXCkey = 1;
                    lI5.wxXCkey = 1;
                    _(oF5, cG5);
                    _(fC5, oF5);
                    var aJ5 = _mz(z, 'v', ['bindtap', 16, 'class', 1], [], e, s, gg);
                    var tK5 = _v();
                    _(aJ5, tK5);
                    if (_oz(z, 18, e, s, gg)) {
                        tK5.wxVkey = 1;
                    }
                    tK5.wxXCkey = 1;
                    _(fC5, aJ5);
                    var cD5 = _v();
                    _(fC5, cD5);
                    if (_oz(z, 19, e, s, gg)) {
                        cD5.wxVkey = 1;
                    }
                    var hE5 = _v();
                    _(fC5, hE5);
                    if (_oz(z, 20, e, s, gg)) {
                        hE5.wxVkey = 1;
                        var eL5 = _mz(z, 'v', ['bindtap', 21, 'class', 1], [], e, s, gg);
                        var bM5 = _n('v');
                        _rz(z, bM5, 'class', 23, e, s, gg);
                        var oN5 = _v();
                        _(bM5, oN5);
                        if (_oz(z, 24, e, s, gg)) {
                            oN5.wxVkey = 1;
                        } else if (_oz(z, 25, e, s, gg)) {
                            oN5.wxVkey = 2;
                        } else if (_oz(z, 26, e, s, gg)) {
                            oN5.wxVkey = 3;
                        } else if (_oz(z, 27, e, s, gg)) {
                            oN5.wxVkey = 4;
                        } else {
                            oN5.wxVkey = 5;
                            var xO5 = _mz(z, 'b4', ['dot', -1, 'pureText', -1, 'externalClass', 28], [], e, s, gg);
                            _(oN5, xO5);
                        }
                        oN5.wxXCkey = 1;
                        oN5.wxXCkey = 3;
                        _(eL5, bM5);
                        _(hE5, eL5);
                    }
                    var oP5 = _n('v');
                    var fQ5 = _mz(z, 'v', ['bindtap', 29, 'class', 1], [], e, s, gg);
                    var cR5 = _n('v');
                    _rz(z, cR5, 'class', 31, e, s, gg);
                    var hS5 = _v();
                    _(cR5, hS5);
                    if (_oz(z, 32, e, s, gg)) {
                        hS5.wxVkey = 1;
                    }
                    var oT5 = _v();
                    _(cR5, oT5);
                    if (_oz(z, 33, e, s, gg)) {
                        oT5.wxVkey = 1;
                        var cU5 = _mz(z, 'b4', ['dot', -1, 'pureText', -1, 'externalClass', 34], [], e, s, gg);
                        _(oT5, cU5);
                    }
                    hS5.wxXCkey = 1;
                    oT5.wxXCkey = 1;
                    oT5.wxXCkey = 3;
                    _(fQ5, cR5);
                    _(oP5, fQ5);
                    var oV5 = _mz(z, 'v', ['bindtap', 35, 'class', 1], [], e, s, gg);
                    var lW5 = _v();
                    _(oV5, lW5);
                    if (_oz(z, 37, e, s, gg)) {
                        lW5.wxVkey = 1;
                    }
                    lW5.wxXCkey = 1;
                    _(oP5, oV5);
                    var aX5 = _mz(z, 'v', ['bindtap', 38, 'class', 1], [], e, s, gg);
                    var tY5 = _v();
                    _(aX5, tY5);
                    if (_oz(z, 40, e, s, gg)) {
                        tY5.wxVkey = 1;
                    }
                    tY5.wxXCkey = 1;
                    _(oP5, aX5);
                    _(fC5, oP5);
                    var eZ5 = _n('v');
                    var b15 = _v();
                    _(eZ5, b15);
                    if (_oz(z, 41, e, s, gg)) {
                        b15.wxVkey = 1;
                        var o45 = _mz(z, 'v', ['bindtap', 42, 'class', 1], [], e, s, gg);
                        var f55 = _mz(z, 'a', ['src', 44, 'vClass', 1], [], e, s, gg);
                        _(o45, f55);
                        _(b15, o45);
                    }
                    var c65 = _mz(z, 'v', ['bindtap', 46, 'class', 1], [], e, s, gg);
                    var h75 = _mz(z, 'a', ['src', 48, 'vClass', 1], [], e, s, gg);
                    _(c65, h75);
                    _(eZ5, c65);
                    var o25 = _v();
                    _(eZ5, o25);
                    if (_oz(z, 50, e, s, gg)) {
                        o25.wxVkey = 1;
                    }
                    var x35 = _v();
                    _(eZ5, x35);
                    if (_oz(z, 51, e, s, gg)) {
                        x35.wxVkey = 1;
                    }
                    b15.wxXCkey = 1;
                    b15.wxXCkey = 3;
                    o25.wxXCkey = 1;
                    x35.wxXCkey = 1;
                    _(fC5, eZ5);
                    var o85 = _n('v');
                    var c95 = _v();
                    _(o85, c95);
                    if (_oz(z, 52, e, s, gg)) {
                        c95.wxVkey = 1;
                    }
                    var o05 = _v();
                    _(o85, o05);
                    if (_oz(z, 53, e, s, gg)) {
                        o05.wxVkey = 1;
                    }
                    c95.wxXCkey = 1;
                    o05.wxXCkey = 1;
                    _(fC5, o85);
                    cD5.wxXCkey = 1;
                    hE5.wxXCkey = 1;
                    hE5.wxXCkey = 3;
                }
                var lA6 = _n('v');
                var aB6 = _mz(z, 'e', ['useNew', -1, 'log', 54], [], e, s, gg);
                _(lA6, aB6);
                var tC6 = _mz(z, 'e', ['useNew', -1, 'log', 55], [], e, s, gg);
                _(lA6, tC6);
                var eD6 = _mz(z, 'e', ['useNew', -1, 'log', 56], [], e, s, gg);
                _(lA6, eD6);
                var bE6 = _mz(z, 'e', ['useNew', -1, 'log', 57], [], e, s, gg);
                _(lA6, bE6);
                var oF6 = _mz(z, 'e', ['useNew', -1, 'log', 58], [], e, s, gg);
                _(lA6, oF6);
                var xG6 = _mz(z, 'e', ['useNew', -1, 'log', 59], [], e, s, gg);
                _(lA6, xG6);
                _(o04, lA6);
                fC5.wxXCkey = 1;
                fC5.wxXCkey = 3;
            } else {
                o04.wxVkey = 2;
                var oH6 = _v();
                _(o04, oH6);
                if (_oz(z, 60, e, s, gg)) {
                    oH6.wxVkey = 1;
                }
                var fI6 = _v();
                _(o04, fI6);
                if (_oz(z, 61, e, s, gg)) {
                    fI6.wxVkey = 1;
                    var cJ6 = _n('c');
                    _rz(z, cJ6, 'bindclose', 62, e, s, gg);
                    _(fI6, cJ6);
                }
                var hK6 = _mz(z, 'v', ['bindtap', 63, 'class', 1], [], e, s, gg);
                var oL6 = _mz(z, 'a', ['src', 65, 'vClass', 1], [], e, s, gg);
                _(hK6, oL6);
                _(o04, hK6);
                oH6.wxXCkey = 1;
                fI6.wxXCkey = 1;
                fI6.wxXCkey = 3;
            }
            var xA5 = _v();
            _(b94, xA5);
            if (_oz(z, 67, e, s, gg)) {
                xA5.wxVkey = 1;
            }
            var oB5 = _v();
            _(b94, oB5);
            if (_oz(z, 68, e, s, gg)) {
                oB5.wxVkey = 1;
            }
            var cM6 = _n('t');
            _(b94, cM6);
            o04.wxXCkey = 1;
            o04.wxXCkey = 3;
            o04.wxXCkey = 3;
            xA5.wxXCkey = 1;
            oB5.wxXCkey = 1;
            _(h14, b94);
            var c34 = _v();
            _(h14, c34);
            if (_oz(z, 69, e, s, gg)) {
                c34.wxVkey = 1;
                var oN6 = _mz(z, 'h', ['bind:editPoster', 70, 'bind:save', 1, 'hasEditBtn', 2, 'shareImage', 3, 'show', 4, 'showClose', 5], [], e, s, gg);
                _(c34, oN6);
            }
            var lO6 = _mz(z, 'k0', ['bind:change', 76, 'bind:close', 1, 'options', 2, 'selectedType', 3, 'show', 4], [], e, s, gg);
            _(h14, lO6);
            o24.wxXCkey = 1;
            c34.wxXCkey = 1;
            c34.wxXCkey = 3;
            _(r, h14);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        if (path && e_[path]) {
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx8_XC_5';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                try {
                    main(env, {}, root, global);
                    _tsd(root);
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
    $gwx8_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/settingPage/c/a.wxml'] = [$gwx8_XC_5, './packageCenter/pages/settingPage/c/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/settingPage/c/a.wxml'] = $gwx8_XC_5('./packageCenter/pages/settingPage/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/settingPage/index.wxml'] = [$gwx8_XC_5, './packageCenter/pages/settingPage/index.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/settingPage/index.wxml'] = $gwx8_XC_5('./packageCenter/pages/settingPage/index.wxml');
}
__wxRoute = 'packageCenter/pages/settingPage/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/settingPage/c/a.js';
define(
    'packageCenter/pages/settingPage/c/a.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var e = require('../../../../c');
        (0, e.p)({
            p: {
                show: [2, false],
                options: [4, []],
                selectedType: [1, 0]
            },
            d: {},
            m: {
                handleSelect(t) {
                    var { type: s } = (0, e.g)(t);
                    this.t('change', {
                        type: s
                    });
                },
                close() {
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/settingPage/c/a.js'
    }
);
require('./packageCenter/pages/settingPage/c/a.js');
__wxRoute = 'packageCenter/pages/settingPage/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/settingPage/index.js';
define(
    'packageCenter/pages/settingPage/index.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var e = require('../../../@babel/runtime/w');
        var t = require('../../../@babel/runtime/a');
        var a = require('../../../c');
        var s = require('../../$/a5');
        var i = require('../../$/i3');
        var r = require('../../c');
        var n = require('../../$/kq');
        var o = require('../../$/fg');
        var u = require('../../$/fb');
        require('@ktt/titan-cli');
        var l;
        var h;
        var d = require('../../$/f3');
        var g = require('../../$/jz');
        var S = require('../../$/r');
        var c = {
            setHelpSell: 3100874,
            setAdmin: 3100873,
            setPersonalPage: 3100872,
            setWaterMark: 4362806
        };
        var p = t(
            t(
                t(
                    t(t(t({}, d.R.ALLOW, '允许申请退款'), d.R.BAN, '所有团购均不允许申请退款'), d.R.BAN_AFTER_OVER, '团购结束后不允许申请'),
                    d.R.BAN_AFTER_7_DAY,
                    '订单确认收货7天后不允许申请'
                ),
                d.R.BAN_AFTER_RECEIVE,
                '订单确认收货15天后不允许申请'
            ),
            d.R.BAN_AFTER_180_DAY,
            '订单支付180天后不允许申请'
        );
        var T = [d.R.ALLOW, d.R.BAN_AFTER_OVER, d.R.BAN_AFTER_7_DAY, d.R.BAN_AFTER_RECEIVE, d.R.BAN_AFTER_180_DAY].map((e) => ({
            type: e,
            desc: p[e]
        }));
        var _ = {
            CAPTAIN: 1,
            CUSTOMER: 0
        };
        var A = t(t({}, _.CAPTAIN, '团长设置'), _.CUSTOMER, '团员设置');
        (h = l || (l = {}))[(h.PENDING = 2)] = 'PENDING';
        h[(h.PASS = 4)] = 'PASS';
        var f = t(t({}, l.PENDING, '审核中'), l.PASS, '已认证');
        var { navBarHeight: m } = (0, a.H)();
        (0, s.p)(
            e(
                e(
                    {
                        mixins: [a.gf, S.a, a.h7, a.gZ]
                    },
                    a.h9
                ),
                {},
                {
                    pageProperties: r.d9,
                    data: {
                        PAGE_TYPE: _,
                        HEADER_TEXT: A,
                        navBarHeight: m,
                        APPCONFIG: a.aI,
                        GROUP_CATE_SHOW_TYPE: r.aY,
                        REFUND_TEXT_MAP: p,
                        ShareScene: {
                            CAPTAIN_SELF: 2,
                            PERSONAL_CENTER_EDIT: '1_1_3',
                            VERIFY_SITE_CODE: 16,
                            LOGISTICS: 28,
                            SUBSCRIPTION_POSTER: 26,
                            HELP_SELL: 6,
                            HELP_SELL_EDIT: '1_1_6'
                        },
                        adminNumber: 0,
                        helpSellNumber: 0,
                        classOriention: 0,
                        showAdmin: false,
                        showHelpSell: false,
                        showClassOriention: false,
                        PROTOCOL_TYPE: a.a6,
                        protocolList: [a.a6.ktt],
                        PROTOCOL_NAME: a.cv,
                        isSelf: true,
                        isChatMessageOpen: true,
                        showQrCode: false,
                        qrCodeData: null,
                        imageTitle: {},
                        showClose: false,
                        settingSkinText: '',
                        showSetSkinRedPoint: false,
                        tagSelected: false,
                        groupCateShowMod: false,
                        homepageSetting: true,
                        helpSellGroupOwner: true,
                        hasEditBtn: false,
                        hasAutoPlanEntry: false,
                        supportScenes: [],
                        refundSettingList: T,
                        refundSettingType: T[0].type,
                        showRefundSettingPanel: false,
                        pageList: [
                            {
                                type: _.CAPTAIN,
                                text: A[_.CAPTAIN]
                            },
                            {
                                type: _.CUSTOMER,
                                text: A[_.CUSTOMER]
                            }
                        ],
                        centerMenuMod: _.CAPTAIN,
                        avatar: '',
                        msgPushList: [],
                        subscribeTipsBarVisible: true,
                        FANS_STAT_SHOW_MODE: {
                            SHOW: 1,
                            HIDE: 0
                        },
                        fansStatShowMod: 1,
                        showCaptLevelToC: false,
                        showCaptLevelEntryInSetting: false,
                        settingValueInited: false,
                        orderExportSetting: false,
                        returnAfsCloseOption: null,
                        RETURN_AUTO_CLOSE_TEXT_MAP: r.da,
                        isFromCodePoster: false,
                        payOrderShareTagSet: false,
                        autoRefundSettingText: '未设置',
                        $gray: {
                            autoRefundWhite: false,
                            addBrandQualification: false
                        },
                        licenseDetail: {},
                        showAddressAudit: false,
                        addressAuditStatus: 0,
                        addressAuditSubjectChangeAuditing: false
                    },
                    onLoad() {
                        var { is_from_code_poster: e, show_refund_set: t } = this.$query;
                        if (e) {
                            this.setData({
                                isFromCodePoster: !!e
                            });
                        } else {
                            this.setData({
                                isSelf: !this.$getCurrentProxyUserNo()
                            });
                            this.initCenterMenuModFromQuery();
                            this.checkMyAdminPerm();
                            this.getSupportScene();
                            this.queryUserDetail();
                            this.loadMsgPushSetting();
                            this.getBUserDataInfo().then((e) => {
                                var t = [...this.protocolList];
                                (0, a.a7)([a.a6.purchase_platform], e).length || t.push(a.a6.purchase_platform);
                                (0, a.a7)([a.a6.ktt_helpsell], e).length || t.push(a.a6.ktt_helpsell);
                                this.setData({
                                    protocolList: t
                                });
                            });
                            this.getAutoPlanEntry();
                            this.checkFrequencyShow();
                            if (t) {
                                this.openRefundSettingPanel();
                            }
                            this.getLicenseDetail();
                            this.queryAddressAuditEntry();
                        }
                    },
                    onShow() {
                        this.isFromCodePoster ||
                            (this.getAdminNum(), this.getSettingData(), this.getCommonSettingData(), this.getSubscribeInfo(), this.$hasShow && this.queryUserDetail());
                    },
                    getLicenseDetail() {
                        this.$baseRequest({
                            url: '/api/purchase/ktt/license/detail',
                            $s: true,
                            $e: true,
                            $c: true
                        }).then((t) => {
                            var s = (null == t ? void 0 : t.result) || {};
                            var i = (0, a.k)(t, 'result.mallAuditStatus');
                            var r = f[i] || '未认证';
                            this.setData({
                                licenseDetail: e(
                                    e({}, s),
                                    {},
                                    {
                                        licenseStatusText: r
                                    }
                                )
                            });
                        });
                    },
                    queryAddressAuditEntry() {
                        this.$baseRequest({
                            url: '/api/ktt_gateway/user/mall/address/audit/entry/query',
                            $c: true,
                            $e: true
                        })
                            .then((e) => {
                                var { entryVisible: t, auditStatus: a, subjectChangeAuditing: s } = (null == e ? void 0 : e.result) || {};
                                this.setData({
                                    showAddressAudit: !!t,
                                    addressAuditStatus: a || 0,
                                    addressAuditSubjectChangeAuditing: !!s
                                });
                            })
                            .catch(a.e);
                    },
                    goToAddressAudit() {
                        var {
                            licenseDetail: { mallAuditStatus: e },
                            addressAuditSubjectChangeAuditing: t
                        } = this;
                        return t
                            ? this.$showToast({
                                  title: '主体变更审核中，请耐心等待'
                              })
                            : 2 === e
                            ? this.$showToast({
                                  title: '入驻审核中，请耐心等待'
                              })
                            : 4 !== e
                            ? this.$showToast({
                                  title: '暂未实名，请先完成实名入驻'
                              })
                            : (this.$addNextShowCallback(() => {
                                  this.queryAddressAuditEntry();
                              }),
                              void (0, a.O)({
                                  url: a.L.setBussinessAddress
                              }));
                    },
                    initCenterMenuModFromQuery() {
                        var e = this.$query.center_menu_mod;
                        if (void 0 !== this.$query.center_menu_mod) {
                            e = parseInt(e, 10);
                            this.setData({
                                centerMenuMod: this.isSelf ? e : _.CAPTAIN
                            });
                        }
                    },
                    getSupportScene: (0, a._)(function () {
                        var that = this;
                        return (0, a.f)((0, r.db)().catch(a.e), function (t) {
                            t = t || {};
                            that.setData({
                                supportScenes: t.supportScenes || []
                            });
                        });
                    }),
                    checkMyAdminPerm() {
                        this.queryMyAdminPerm(false, () => {
                            this.setData({
                                homepageSetting: this.checkPerm('homepage_setting', false),
                                helpSellGroupOwner: this.checkPerm('helpsellgroupowner', false),
                                orderExportSetting: this.checkPerm('order_export', false)
                            });
                        });
                    },
                    changeRefundSetting: (0, a._)(function (e) {
                        var that = this;
                        if (!that.isSettingRefund) {
                            that.isSettingRefund = true;
                            var { type: s } = (0, a.g)(e);
                            return (0, a.n)(
                                (0, a.o)(function () {
                                    return (0, a.f)(
                                        (0, a.ct)({
                                            data: {
                                                drawbackConstrain: s
                                            }
                                        }),
                                        function (e) {
                                            if (e) {
                                                (0, a.h)({
                                                    title: '修改成功',
                                                    icon: 'none'
                                                });
                                                that.setData({
                                                    refundSettingType: s,
                                                    showRefundSettingPanel: false
                                                });
                                            }
                                        }
                                    );
                                }, a.q),
                                function () {
                                    that.isSettingRefund = false;
                                }
                            );
                        }
                    }),
                    goToAutoRefundSetting() {
                        (0, a.O)({
                            url: a.L.autoRefundSetting
                        });
                    },
                    openRefundSettingPanel() {
                        this.setData({
                            showRefundSettingPanel: true
                        });
                    },
                    closeRefundSettingPanel() {
                        this.setData({
                            showRefundSettingPanel: false
                        });
                    },
                    goToPersonalSetting() {
                        var { isSelf: e, homepageSetting: t } = this;
                        e || t
                            ? ((0, a.y)({
                                  page_el_sn: c.setPersonalPage
                              }),
                              (0, a.O)({
                                  url: a.L.personalPageSetting
                              }))
                            : this.$showToast({
                                  title: '无权限，请联系团长开通'
                              });
                    },
                    goToSetAdmin() {
                        (0, a.y)({
                            page_el_sn: c.setAdmin
                        });
                        (0, a.O)({
                            url: a.L.myGroupMember,
                            params: {
                                tab: 'admin'
                            }
                        });
                    },
                    goToSetHelpSell() {
                        (0, a.y)({
                            page_el_sn: c.setHelpSell
                        });
                        (0, a.O)({
                            url: a.L.helpSellerManage,
                            params: {
                                userNo: this.$getCurrentProxyUserNo() || (0, a.ae)(),
                                tab_key: 1
                            }
                        });
                    },
                    editPoster() {
                        a.J.listenOnce(250, () => {
                            this.generateQrCode({
                                detail: {
                                    scene: this.reGenerateScene,
                                    canEditScene: this.canEditScene
                                }
                            });
                        });
                        (0, a.O)({
                            url: a.L.editPoster,
                            params: {
                                can_edit_scene: this.canEditScene
                            }
                        });
                    },
                    goToSetClassOriente() {
                        (0, a.y)({
                            page_el_sn: c.setClassOriente
                        });
                        (0, a.O)({
                            url: a.L.setClassOriente,
                            params: {
                                type: this.classOriention
                            }
                        });
                    },
                    goToSetActivityMallEntrance() {
                        (0, a.O)({
                            url: a.L.setActivityMallEntrance
                        });
                    },
                    goToSetPrivacy() {
                        var { fansStatShowMod: e, showCaptLevelToC: t, showCaptLevelEntryInSetting: s } = this;
                        this.$eventChannel.cancel(309);
                        this.$eventChannel.emitPromise(309, {
                            fansStatShowMod: !!e,
                            showCaptLevelToC: t,
                            showCaptLevelEntryInSetting: s
                        });
                        (0, a.O)({
                            url: a.L.privacySetting
                        });
                    },
                    getAdminNum: (0, a._)(function () {
                        var that = this;
                        return (0, a.G)(
                            (0, a.o)(function () {
                                return (0, a.A)(i.g, function (t) {
                                    that.setData({
                                        adminNumber: t.adminCnt,
                                        helpSellNumber: t.helpSellCnt,
                                        showAdmin: /^\d+$/.test(t.adminCnt),
                                        showHelpSell: /^\d+$/.test(t.helpSellCnt)
                                    });
                                });
                            }, a.q)
                        );
                    }),
                    getSettingData: (0, a._)(function () {
                        var that = this;
                        return (0, a.f)((0, r.dc)().catch(a.e), function (t) {
                            var { sideBarType: a = 0 } = t || {};
                            that.setData({
                                showClassOriention: true,
                                classOriention: a
                            });
                        });
                    }),
                    getCommonSettingData: (0, a._)(function () {
                        var that = this;
                        return (0, a.G)(
                            (0, a.o)(
                                function () {
                                    return (0, a.f)(
                                        (0, n.g)({
                                            data: {
                                                settingGroup: 5
                                            }
                                        }),
                                        function (t) {
                                            t = t || {};
                                            var { centerMenuMod: s = _.CAPTAIN, orderShareShowModal: i } = t.result || {};
                                            var n = (0, a.k)(t || {}, 'result.mallThemeSetting.mallThemeOption') || [];
                                            var o = (0, a.k)(t || {}, 'result.tagSetting.tagSelected') || false;
                                            var u = (0, a.k)(t || {}, 'result.refundSetting.drawbackConstrain') || d.R.ALLOW;
                                            var l = (0, a.k)(t || {}, 'result.groupCateShowMod') || false;
                                            var h = (0, a.k)(t || {}, 'result.expressTraceBizMod') || false;
                                            var g = (0, a.k)(t || {}, 'result.gameplaySetting.feedsTheme') || '';
                                            var S = (0, a.k)(t || {}, 'result.fansStatShowMod');
                                            var c = (0, a.k)(t || {}, 'result.showCaptLevelToC');
                                            var p = (0, a.k)(t || {}, 'result.showCaptLevelEntryInSetting');
                                            var T = (0, a.k)(t || {}, 'result.waterMarkSetting.waterMarkEnable') || false;
                                            var A = (0, a.k)(t || {}, 'result.returnAfsCloseOption') || r.cT.DEFAULT;
                                            var f = (0, a.k)(t || {}, 'result.deliverySetting.nonDyRegionCnt') || 0;
                                            var m = (0, a.k)(t || {}, 'result.autoRefundSetting.isAutoRefund') || false;
                                            var C = a.N.price((0, a.k)(t || {}, 'result.autoRefundSetting.refundAmount') || 0, 100);
                                            var E = n.filter((e) => !!e.selected);
                                            var P = that.getSetSkinStorageInfo();
                                            var O = '';
                                            if (E.length) {
                                                O = '默认皮肤' === E[0].themeName ? '默认' : E[0].themeName;
                                            }
                                            that.setData({
                                                settingValueInited: true,
                                                feedsTheme: g,
                                                waterMarkEnable: T,
                                                settingSkinText: O || '',
                                                showSetSkinRedPoint: '默认' === O && !P,
                                                tagSelected: o,
                                                groupCateShowMod: l,
                                                expressTraceBizMod: h,
                                                refundSettingType: u,
                                                fansStatShowMod: S,
                                                groupVideoDownloadMod: !!(0, a.k)(t, 'result.groupVideoDownloadMod'),
                                                centerMenuMod: that.isSelf ? s : _.CAPTAIN,
                                                nonDyRegionText: f > 0 ? '已设置' : '未设置',
                                                showCaptLevelToC: c,
                                                showCaptLevelEntryInSetting: p,
                                                returnAfsCloseOption: A,
                                                payOrderShareTagSet: 1 === i,
                                                autoRefundSettingText: m ? '订单金额最高' + C + '元' : '未设置'
                                            });
                                        }
                                    );
                                },
                                function () {
                                    that.setData({
                                        settingValueInited: true
                                    });
                                }
                            )
                        );
                    }),
                    handleToVideoDownloadSetting() {
                        var { groupVideoDownloadMod: e } = this;
                        (0, a.O)({
                            url: a.L.videoDownloadSetting,
                            params: {
                                is_selected: e ? 1 : ''
                            }
                        });
                    },
                    goToSetWaterMark() {
                        (0, a.y)({
                            page_el_sn: c.setWaterMark
                        });
                        (0, a.O)({
                            url: a.L.setWaterMark
                        });
                    },
                    navToReceiveAddress() {
                        (0, a.O)({
                            url: a.L.address,
                            params: {
                                is_ctr_address: true
                            }
                        });
                    },
                    navToReturnAddress() {
                        (0, a.O)({
                            url: a.L.addressManage,
                            params: {
                                is_ctr_address: true
                            }
                        });
                    },
                    getRequestConfigByScene(e) {
                        switch (e) {
                            case 2:
                            default:
                                this.setData({
                                    showClose: false
                                });
                                return {
                                    shareScene: 2,
                                    shareType: o.S.POSTER
                                };
                            case 16:
                                this.setData({
                                    showClose: false
                                });
                                return {
                                    shareScene: 16,
                                    shareType: o.S.POSTER
                                };
                            case 28:
                                this.setData({
                                    showClose: false
                                });
                                return {
                                    shareScene: 28,
                                    shareType: o.S.POSTER
                                };
                            case 26:
                                this.setData({
                                    showClose: true
                                });
                                return {
                                    shareScene: 26,
                                    shareType: o.S.POSTER
                                };
                            case 19:
                                this.setData({
                                    showClose: false
                                });
                                return {
                                    shareScene: 19,
                                    shareType: o.S.POSTER
                                };
                            case 6:
                                this.setData({
                                    showClose: false
                                });
                                return {
                                    shareScene: 6,
                                    shareType: o.S.POSTER
                                };
                        }
                    },
                    generateQrCode: (0, a._)(function (t) {
                        var that = this;
                        var { scene: i, canEditScene: r, log: n } = (0, a.g)(t);
                        if (n) {
                            that.$click({
                                page_el_sn: n
                            });
                        }
                        that.canEditScene = r;
                        (that.supportScenes || []).includes(r)
                            ? ((that.reGenerateScene = i),
                              that.setData({
                                  hasEditBtn: true
                              }))
                            : that.setData({
                                  hasEditBtn: false
                              });
                        that.$showLoading({
                            title: '图片生成中...'
                        });
                        var o = that.getRequestConfigByScene(i) || {};
                        return (0, a.f)(
                            that
                                .$generalShareTicket(
                                    {
                                        data: e({}, o)
                                    },
                                    false
                                )
                                .catch(a.e),
                            function (e) {
                                var t = (e || {}).result;
                                if (t) {
                                    var a = t && t.imageUrl ? t.imageUrl : '';
                                    that.setData(
                                        {
                                            qrCodeData: {
                                                url: a
                                            }
                                        },
                                        () => {
                                            that.$hideLoading();
                                            that.setData({
                                                showQrCode: true
                                            });
                                        }
                                    );
                                } else {
                                    that.$hideLoading();
                                }
                            }
                        );
                    }),
                    saveQrCode: (0, a._)(function (e) {
                        var that = this;
                        var { qrCodeData: s } = that;
                        var i = (0, a.dJ)(s.url);
                        (0, a.Q)(i)
                            .then(() => {
                                that.setData({
                                    showQrCode: false
                                });
                            })
                            .catch(a.e);
                        return (0, a.f)();
                    }),
                    goToSetSkin() {
                        a.w.setStorageSync('48', true);
                        (0, a.O)({
                            url: a.L.settingSkin
                        });
                    },
                    goToSetFeed() {
                        (0, a.O)({
                            url: a.L.settingFeed
                        });
                    },
                    goToSetTag() {
                        (0, a.O)({
                            url: a.L.areaRankLabelSet
                        });
                    },
                    goToSetNoShipping() {
                        (0, a.O)({
                            url: a.L.settingNoShipping
                        });
                    },
                    goPromoLink() {
                        (0, a.O)({
                            url: a.L.promoLinkPreview
                        });
                    },
                    getSetSkinStorageInfo() {
                        var e;
                        try {
                            e = !!a.w.getStorageSync('48');
                        } catch (t) {
                            console.log('CatchClause', t);
                            console.log('CatchClause', t);
                            e = true;
                        }
                        return e;
                    },
                    goToSetGroupCate() {
                        (0, a.O)({
                            url: a.L.groupCateShowSetting
                        });
                    },
                    goToSetOrderLogistics() {
                        (0, a.O)({
                            url: a.L.orderLogisticsSetting
                        });
                    },
                    navToMpSubscribeSettings() {
                        (0, a.O)({
                            url: a.L.mpSubscribeSettings
                        });
                    },
                    toggleHeaderSelect() {
                        if (this.isSelf) {
                            this.setData({
                                pageSelectPanelVisible: !this.pageSelectPanelVisible
                            });
                        }
                    },
                    handlePageSelect: (0, a._)(function (e) {
                        var that = this;
                        var { page: s = {} } = (0, a.g)(e);
                        if (that.centerMenuMod !== s.type) {
                            return (0, a.f)(
                                (0, a.ct)({
                                    data: {
                                        centerMenuMod: s.type
                                    }
                                }).catch(() => {}),
                                function (e) {
                                    if (e) {
                                        that.setData({
                                            centerMenuMod: s.type
                                        });
                                        that.$showToast({
                                            title: '切换成功'
                                        });
                                        that.toggleHeaderSelect();
                                        a.J.cancelEvent(159);
                                        a.J.trigger(159);
                                    }
                                }
                            );
                        }
                        that.toggleHeaderSelect();
                    }),
                    queryUserDetail: (0, a._)(function () {
                        var that = this;
                        return (0, a.f)(
                            that.$baseRequest(e({}, g.q)).catch(() => {}),
                            function (e) {
                                if (e && e.success) {
                                    var { avatar: a = '' } = e.result || {};
                                    that.setData({
                                        avatar: a
                                    });
                                }
                            }
                        );
                    }),
                    loadMsgPushSetting: (0, a._)(function () {
                        var that = this;
                        return (0, a.f)(
                            (0, r.c7)().catch(() => {}),
                            function (t) {
                                if (t && t.success) {
                                    var { userPushMsgSettingVolist: a = [] } = t.result || {};
                                    var s = a.filter((e) => [r.c6.ALL, r.c6.GROUP_MEMBER].includes(e.dimension));
                                    that.setData({
                                        msgPushList: s
                                    });
                                }
                            }
                        );
                    }),
                    handleSubscribeBtn() {
                        this.handleSubscribe();
                    },
                    hideSubscribeTipsBar() {
                        this.setData({
                            subscribeTipsBarVisible: false
                        });
                    },
                    handleSubscribe() {
                        if (this.showSubscribeGuide) {
                            this.showGuideDialog();
                        }
                    },
                    showGuideDialog() {
                        this.setData({
                            guideDialogVisible: true
                        });
                    },
                    hideGuideDialog() {
                        this.setData({
                            guideDialogVisible: false
                        });
                    },
                    handleForwardArticle() {
                        this.goToMpArticle();
                        this.hideGuideDialog();
                    },
                    goToMpArticle() {
                        if (this._bK) {
                            this._bK();
                        }
                    },
                    modifyMsgPushSetting: (0, a._)(function (e) {
                        var that = this;
                        that.$showLoading({
                            mask: true
                        });
                        var { accountId: s, value: i = false } = (0, a.g)(e);
                        return (0, a.f)(
                            (0, r.c8)({
                                data: {
                                    userPushMsgSettingVolist: [
                                        {
                                            accountId: s,
                                            needPush: i
                                        }
                                    ]
                                }
                            }).catch(() => {}),
                            function () {
                                return (0, a.f)(that.loadMsgPushSetting(), function () {
                                    that.$hideLoading();
                                });
                            }
                        );
                    }),
                    getSubscribeInfo: (0, a._)(function () {
                        var e = this._bI;
                        return (0, a.f)(e && this._bI(u.M.PERSON_CENTER_GUIDE), function (e) {}, !e);
                    }),
                    handleReadProtocol(e) {
                        var { type: t } = (0, a.g)(e);
                        (0, a.a5)(t);
                    },
                    handleReadProtocolFile(e) {
                        var { type: t } = (0, a.g)(e);
                        (0, a.eA)(t);
                    },
                    openWebProtocal(e) {
                        var { type: t } = (0, a.g)(e);
                        (0, a.eC)({
                            path: t
                        });
                    },
                    goToErpAuthManage() {
                        (0, a.O)({
                            url: a.L.erpAuthManage
                        });
                    },
                    navToOrderExportSetting() {
                        (0, a.O)({
                            url: a.L.orderExportSetting
                        });
                    },
                    goToSetAutoPlan() {
                        (0, a.O)({
                            url: a.L.autoBatchPlan,
                            params: {
                                close: 1
                            }
                        });
                    },
                    getAutoPlanEntry() {
                        this.$baseRequest({
                            url: '/api/ktt_gameplay/star_leader/help_sell/auto/entry/query',
                            $c: true
                        }).then((e) => {
                            var {
                                result: { hasEntry: t }
                            } = e;
                            this.setData({
                                hasAutoPlanEntry: t
                            });
                        });
                    },
                    goToReturnAutoCloseSetting() {
                        (0, a.O)({
                            url: a.L.returnAutoCloseSetting,
                            params: {
                                is_selected: this.returnAfsCloseOption === r.cT.NO_SHIP_AFTER_7_DAY ? '1' : ''
                            }
                        });
                    },
                    handleStickerPoster() {
                        this.$click({
                            page_el_sn: 9227839
                        });
                        (0, a.O)({
                            url: a.L.createStickerPoster
                        });
                    },
                    goRelateWechatPage() {
                        (0, a.T)({
                            pageName: 'ktt_relate_wechat',
                            params: {
                                user_no: (0, a.ae)() || '',
                                link_type: 1
                            }
                        });
                    },
                    goToSetOrderShareTag() {
                        (0, a.T)({
                            pageName: 'ktt_set_pay_success_share'
                        });
                    },
                    goLicense() {
                        var { licenseDetail: e } = this;
                        if (4 !== e.mallAuditStatus) {
                            return 2 === e.mallAuditStatus
                                ? this.$showToast({
                                      title: '入驻审核中，请耐心等待'
                                  })
                                : void (0, a.O)({
                                      url: a.L.finance,
                                      params: {
                                          show_auth_modal: 1
                                      }
                                  });
                        }
                    },
                    goPermitLicence() {
                        var { licenseDetail: e } = this;
                        return 2 === e.mallAuditStatus
                            ? this.$showToast({
                                  title: '入驻审核中，请耐心等待'
                              })
                            : 4 !== e.mallAuditStatus
                            ? this.$showToast({
                                  title: '暂未实名，请先完成实名入驻'
                              })
                            : void (0, a.O)({
                                  url: a.L.authBusinessLicenseList
                              });
                    },
                    goAddBrand() {
                        var {
                            licenseDetail: { mallAuditStatus: e }
                        } = this;
                        return 2 === e
                            ? this.$showToast({
                                  title: '入驻审核中，请耐心等待'
                              })
                            : 4 !== e
                            ? this.$showToast({
                                  title: '暂未实名，请先完成实名入驻'
                              })
                            : void (0, a.O)({
                                  url: a.L.brandQualificationsList
                              });
                    },
                    goToOtherSetting() {
                        (0, a.T)({
                            pageName: 'ktt_other_setting'
                        });
                    }
                }
            )
        );
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/settingPage/index.js'
    }
);
require('./packageCenter/pages/settingPage/index.js');
