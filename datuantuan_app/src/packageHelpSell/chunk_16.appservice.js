$gwx19_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_8 || [];
        function gz$gwx19_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_8_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'doNothing']);
                Z([3, 'eko']);
                Z([[7], [3, 'chatMsg']]);
                Z([[7], [3, 'keyboardHeight']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_8_1;
        }
        function gz$gwx19_XC_8_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_8_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_8_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_8_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ek7 external-class']);
                Z([3, 'a9s']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'scoreAvatar']]);
                Z([3, 'czs']);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'isAnonymous']]
                    ],
                    [[7], [3, 'isHelpSeller']]
                ]);
                Z([[6], [[7], [3, 'tracking']], [3, 'chatIcon']]);
                Z([3, 'J4']);
                Z(z[6]);
                Z([3, 'wx/36b8.png']);
                Z([3, 'e5']);
                Z([1, false]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'totalHelpAmtYuan']],
                    [[6], [[7], [3, 'item']], [3, 'helpAmtYuan']]
                ]);
                Z([3, 'elb']);
                Z([[6], [[7], [3, 'item']], [3, 'scoreText']]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'scoreUrl']], [3, 'length']]);
                Z([3, 'picUrl']);
                Z([[6], [[7], [3, 'item']], [3, 'scoreUrl']]);
                Z([3, 'index']);
                Z([3, 'uz']);
                Z([3, 'aspectFill']);
                Z([3, '222']);
                Z([[7], [3, 'picUrl']]);
                Z(z[19]);
                Z(z[11]);
                Z([3, 'ag7']);
                Z([3, 'ele']);
                Z([[6], [[7], [3, 'tracking']], [3, 'replyIcon']]);
                Z([3, 'wx/094f.png']);
                Z([3, 'elf']);
                Z(z[11]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'replyMessageList']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'replyMessageList']], [3, 'length']]
                ]);
                Z([3, 'elg']);
                Z([3, 'messageItem']);
                Z([[6], [[7], [3, 'item']], [3, 'replyMessageList']]);
                Z(z[18]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '<'],
                            [[7], [3, 'index']],
                            [1, 2]
                        ],
                        [[7], [3, 'isExpand']]
                    ],
                    [[7], [3, 'showAllMessage']]
                ]);
                Z([[6], [[7], [3, 'messageItem']], [3, 'isSelfSend']]);
                Z([3, 'ag8']);
                Z([3, 'cl_']);
                Z([[6], [[7], [3, 'messageItem']], [3, 'id']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showPopover']],
                    [
                        [2, '==='],
                        [[7], [3, 'currentDelId']],
                        [[6], [[7], [3, 'messageItem']], [3, 'id']]
                    ]
                ]);
                Z([3, 'oe']);
                Z(z[38]);
                Z([3, 'of']);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'replyMessageList']], [3, 'length']],
                        [1, 2]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'showAllMessage']]
                    ]
                ]);
                Z([3, 'handleChangeExpand']);
                Z([3, 'bn-']);
                Z([[7], [3, 'isExpand']]);
                Z([3, 'wx/4a5b.png']);
                Z([3, 'elh']);
                Z(z[11]);
                Z([3, 'wx/be45.png']);
                Z(z[50]);
                Z(z[11]);
                Z([[6], [[7], [3, 'item']], [3, 'activity']]);
                Z([3, 'gotoActivityComments']);
                Z([3, 'activity-container']);
                Z([[6], [[7], [3, 'tracking']], [3, 'toActBtn']]);
                Z([3, 'fs']);
                Z(z[20]);
                Z([3, '64']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'activity']], [3, 'goodsPicList']], [1, 0]], [3, 'picUrl']],
                    [[7], [3, 'defaultGoodsImg']]
                ]);
                Z(z[19]);
                Z(z[11]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'activity']], [3, 'goodsPicList']], [1, 0]], [3, 'type']],
                        [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'activity']], [3, 'goodsPicList']], [1, 0]], [3, 'picUrl']]
                ]);
                Z([[7], [3, 'playIcon']]);
                Z([3, 'ea']);
                Z(z[11]);
                Z([3, 'wx/3bb8.png']);
                Z([3, 'elj']);
                Z(z[11]);
                Z([[7], [3, 'showChat']]);
                Z([3, 'ag_']);
                Z([3, 'aha']);
                Z([[7], [3, 'saveMessage']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_8_2);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_8_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_8 = true;
        var x = ['./packageHelpSell/c/b/a.wxml', './packageHelpSell/c/g/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_8_1();
            var oFK = _mz(z, 'v', ['catch:touchend', 0, 'class', 1], [], e, s, gg);
            var xGK = _v();
            _(oFK, xGK);
            if (_oz(z, 2, e, s, gg)) {
                xGK.wxVkey = 1;
            }
            var oHK = _v();
            _(oFK, oHK);
            if (_oz(z, 3, e, s, gg)) {
                oHK.wxVkey = 1;
            } else {
                oHK.wxVkey = 2;
                var fIK = _n('t');
                _(oHK, fIK);
            }
            xGK.wxXCkey = 1;
            oHK.wxXCkey = 1;
            oHK.wxXCkey = 3;
            _(r, oFK);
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
            var z = gz$gwx19_XC_8_2();
            var oLK = _n('v');
            _rz(z, oLK, 'class', 0, e, s, gg);
            var lOK = _n('v');
            _rz(z, lOK, 'class', 1, e, s, gg);
            var aPK = _mz(z, 'j', ['externalClass', 2, 'src', 1], [], e, s, gg);
            _(lOK, aPK);
            var tQK = _n('v');
            _rz(z, tQK, 'class', 4, e, s, gg);
            var eRK = _v();
            _(tQK, eRK);
            if (_oz(z, 5, e, s, gg)) {
                eRK.wxVkey = 1;
                var oTK = _mz(z, 'e', ['useNew', -1, 'log', 6], [], e, s, gg);
                var xUK = _mz(z, 'a', ['bindtap', 7, 'data-log', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], e, s, gg);
                _(oTK, xUK);
                _(eRK, oTK);
            }
            var bSK = _v();
            _(tQK, bSK);
            if (_oz(z, 12, e, s, gg)) {
                bSK.wxVkey = 1;
            }
            eRK.wxXCkey = 1;
            eRK.wxXCkey = 3;
            bSK.wxXCkey = 1;
            _(lOK, tQK);
            _(oLK, lOK);
            var oVK = _n('v');
            _rz(z, oVK, 'class', 13, e, s, gg);
            var fWK = _v();
            _(oVK, fWK);
            if (_oz(z, 14, e, s, gg)) {
                fWK.wxVkey = 1;
            }
            var cXK = _v();
            _(oVK, cXK);
            if (_oz(z, 15, e, s, gg)) {
                cXK.wxVkey = 1;
                var hYK = _v();
                _(cXK, hYK);
                var oZK = function (o2K, c1K, l3K, gg) {
                    var t5K = _n('j');
                    _rz(z, t5K, 'externalClass', 19, o2K, c1K, gg);
                    var e6K = _mz(z, 'a', ['mode', 20, 'resizeWidth', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], o2K, c1K, gg);
                    _(t5K, e6K);
                    _(l3K, t5K);
                    return l3K;
                };
                hYK.wxXCkey = 4;
                _2z(z, 17, oZK, e, s, gg, hYK, 'picUrl', 'index', 'index');
            }
            var b7K = _mz(z, 'v', ['catch:tap', 25, 'class', 1, 'data-log', 2], [], e, s, gg);
            var o8K = _mz(z, 'a', ['src', 28, 'vClass', 1, 'webp', 2], [], e, s, gg);
            _(b7K, o8K);
            _(oVK, b7K);
            fWK.wxXCkey = 1;
            cXK.wxXCkey = 1;
            cXK.wxXCkey = 3;
            _(oLK, oVK);
            var cMK = _v();
            _(oLK, cMK);
            if (_oz(z, 31, e, s, gg)) {
                cMK.wxVkey = 1;
                var x9K = _n('v');
                _rz(z, x9K, 'class', 32, e, s, gg);
                var fAL = _v();
                _(x9K, fAL);
                var cBL = function (oDL, hCL, cEL, gg) {
                    var lGL = _v();
                    _(cEL, lGL);
                    if (_oz(z, 36, oDL, hCL, gg)) {
                        lGL.wxVkey = 1;
                        var aHL = _v();
                        _(lGL, aHL);
                        if (_oz(z, 37, oDL, hCL, gg)) {
                            aHL.wxVkey = 1;
                            var tIL = _mz(z, 'v', ['bindtap', 38, 'class', 1, 'data-id', 2], [], oDL, hCL, gg);
                            var eJL = _v();
                            _(tIL, eJL);
                            if (_oz(z, 41, oDL, hCL, gg)) {
                                eJL.wxVkey = 1;
                                var bKL = _mz(z, 'bq', ['arrowClass', 42, 'bind:close', 1, 'popoverClass', 2], [], oDL, hCL, gg);
                                _(eJL, bKL);
                            }
                            eJL.wxXCkey = 1;
                            eJL.wxXCkey = 3;
                            _(aHL, tIL);
                        } else {
                            aHL.wxVkey = 2;
                        }
                        aHL.wxXCkey = 1;
                        aHL.wxXCkey = 3;
                    }
                    lGL.wxXCkey = 1;
                    lGL.wxXCkey = 3;
                    return cEL;
                };
                fAL.wxXCkey = 4;
                _2z(z, 34, cBL, e, s, gg, fAL, 'messageItem', 'index', 'index');
                var o0K = _v();
                _(x9K, o0K);
                if (_oz(z, 45, e, s, gg)) {
                    o0K.wxVkey = 1;
                    var oLL = _mz(z, 'v', ['catch:tap', 46, 'class', 1], [], e, s, gg);
                    var xML = _v();
                    _(oLL, xML);
                    if (_oz(z, 48, e, s, gg)) {
                        xML.wxVkey = 1;
                        var oNL = _mz(z, 'a', ['src', 49, 'vClass', 1, 'webp', 2], [], e, s, gg);
                        _(xML, oNL);
                    } else {
                        xML.wxVkey = 2;
                        var fOL = _mz(z, 'a', ['src', 52, 'vClass', 1, 'webp', 2], [], e, s, gg);
                        _(xML, fOL);
                    }
                    xML.wxXCkey = 1;
                    xML.wxXCkey = 3;
                    xML.wxXCkey = 3;
                    _(o0K, oLL);
                }
                o0K.wxXCkey = 1;
                o0K.wxXCkey = 3;
                _(cMK, x9K);
            }
            var oNK = _v();
            _(oLK, oNK);
            if (_oz(z, 55, e, s, gg)) {
                oNK.wxVkey = 1;
                var cPL = _mz(z, 'v', ['bind:tap', 56, 'class', 1, 'data-log', 2], [], e, s, gg);
                var hQL = _n('v');
                _rz(z, hQL, 'class', 59, e, s, gg);
                var cSL = _mz(z, 'a', ['mode', 60, 'resizeWidth', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], e, s, gg);
                _(hQL, cSL);
                var oRL = _v();
                _(hQL, oRL);
                if (_oz(z, 65, e, s, gg)) {
                    oRL.wxVkey = 1;
                    var oTL = _mz(z, 'a', ['src', 66, 'vClass', 1, 'webp', 2], [], e, s, gg);
                    _(oRL, oTL);
                }
                oRL.wxXCkey = 1;
                oRL.wxXCkey = 3;
                _(cPL, hQL);
                var lUL = _mz(z, 'a', ['src', 69, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(cPL, lUL);
                _(oNK, cPL);
            }
            cMK.wxXCkey = 1;
            cMK.wxXCkey = 3;
            oNK.wxXCkey = 1;
            oNK.wxXCkey = 3;
            _(r, oLK);
            var hKK = _v();
            _(r, hKK);
            if (_oz(z, 72, e, s, gg)) {
                hKK.wxVkey = 1;
                var aVL = _mz(z, 'nw', ['focus', -1, 'bind:handleSend', 73, 'bind:hide', 1, 'initMessage', 2], [], e, s, gg);
                _(hKK, aVL);
            }
            hKK.wxXCkey = 1;
            hKK.wxXCkey = 3;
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
                g = '$gwx19_XC_8';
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
    $gwx19_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/b/a.wxml'] = [$gwx19_XC_8, './packageHelpSell/c/b/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/b/a.wxml'] = $gwx19_XC_8('./packageHelpSell/c/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/g/a.wxml'] = [$gwx19_XC_8, './packageHelpSell/c/g/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/g/a.wxml'] = $gwx19_XC_8('./packageHelpSell/c/g/a.wxml');
}
__wxRoute = 'packageHelpSell/c/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/c/b/a.js';
define(
    'packageHelpSell/c/b/a.js',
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

        var e = require('../../../c');
        (0, e.p)({
            p: {
                placeholder: [0, '输入回复'],
                initMessage: [
                    0,
                    '',
                    function (e) {
                        if (e) {
                            this.s({
                                chatMsg: e
                            });
                        }
                    }
                ],
                focus: [2, false],
                maxlength: [1, 200]
            },
            eventHandler: null,
            d: {
                chatMsg: '',
                keyboardHeight: 0,
                lineCount: 0
            },
            lifetimes: {
                attached() {
                    this.eventHandler = e.J.listenOnce(212, () => {
                        setTimeout(() => {
                            this.hide();
                        }, 0);
                    });
                },
                detached() {
                    if (this.eventHandler) {
                        this.eventHandler();
                    }
                },
                ready() {
                    if (uni.canIUse('offKeyboardHeightChange')) {
                        this.onKeyBoardChange();
                    }
                }
            },
            m: {
                onBlur(e) {
                    var t = e.detail.value;
                    this.s({
                        chatMsg: t
                    });
                },
                onInput(e) {
                    var t = e.detail.value;
                    this.s({
                        chatMsg: t
                    });
                },
                onConfirm(e) {
                    var { value: t } = e.detail;
                    this.s({
                        keyboardHeight: 0
                    });
                    this.t('handleSend', {
                        value: t
                    });
                },
                onFocus(e) {
                    this.keyboardHeight || this.HA(e);
                },
                HA(t) {
                    var { height: a } = (0, e.g)(t);
                    if (a !== this.keyboardHeight) {
                        this.s({
                            keyboardHeight: (0, e.ab)(a)
                        });
                    }
                },
                onKeyBoardChange() {
                    uni.onKeyboardHeightChange((t) => {
                        var { height: a } = t;
                        if (a && a !== this.keyboardHeight) {
                            this.s({
                                keyboardHeight: (0, e.ab)(a)
                            });
                        }
                    });
                },
                HB(t) {
                    var { lineCount: a } = (0, e.g)(t);
                    this.s({
                        lineCount: a
                    });
                },
                sendMsg() {
                    this.t('handleSend', {
                        value: this.chatMsg
                    });
                },
                doNothing() {},
                hide() {
                    this.t('hide', {
                        chatMsg: this.chatMsg
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/c/b/a.js'
    }
);
require('./packageHelpSell/c/b/a.js');
__wxRoute = 'packageHelpSell/c/g/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/c/g/a.js';
define(
    'packageHelpSell/c/g/a.js',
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
        var t = require('../../../c');
        var s = require('../../c');
        (0, t.p)({
            externalClasses: ['external-class'],
            b: [t.cd],
            p: {
                item: [3, {}],
                isHelpSeller: [2, false],
                tracking: [3, {}],
                index: [1, 0],
                showAllMessage: [2, false]
            },
            d: {
                TOTAL_SCORE: 5,
                feedsImgDisplayType: t.a0,
                defaultGoodsImg: (0, t.ed)(),
                playIcon: (0, t.u)('wx/3138'),
                showPopover: false,
                currentDelId: '',
                isExpand: false,
                saveMessage: '',
                showChat: false
            },
            m: {
                gotoActivityComments(e) {
                    var { isHelpSeller: s, item: a } = this;
                    var { scoreActNo: i, activity: o } = a;
                    var { activityNo: r, activityType: l } = o || {};
                    this.standardLogClick(e);
                    if (s) {
                        if (l === t.cm.SHRAE_HELP_SELL) {
                            (0, t.O)({
                                url: t.L.activity,
                                params: {
                                    collection_activity_no: r
                                }
                            });
                        } else {
                            (0, t.O)({
                                url: t.L.chainDetail,
                                params: {
                                    collection_activity_no: i
                                }
                            });
                        }
                    } else {
                        if (r) {
                            (0, t.O)({
                                url: t.L.hsActivityComments,
                                params: {
                                    collection_activity_no: r
                                }
                            });
                        }
                    }
                },
                ag7(e) {
                    this.standardLogClick(e);
                    this.s({
                        showChat: true
                    });
                },
                ag8(e) {
                    var { id: s } = (0, t.g)(e);
                    var { showPopover: a } = this;
                    this.s({
                        showPopover: !a,
                        currentDelId: a ? '' : s
                    });
                },
                handleChangeExpand() {
                    this.s({
                        isExpand: !this.isExpand
                    });
                },
                doNothing() {},
                ag9(a) {
                    var { id: i } = (0, t.g)(a);
                    var { index: o, item: r } = this;
                    this.$baseRequest(
                        e(
                            e({}, s.a),
                            {},
                            {
                                data: {
                                    id: i
                                }
                            }
                        )
                    )
                        .then(() => {
                            this.$showToast({
                                title: '删除成功'
                            });
                            var e = (r.replyMessageList || []).filter((e) => e.id !== i);
                            this.t('updateMessageList', {
                                replyMessageList: e,
                                index: o
                            });
                        })
                        .catch(t.e);
                },
                J4(e) {
                    this.standardLogClick(e);
                    var { item: s, isHelpSeller: a } = this;
                    var { scoreUin: i, actUin: o } = s;
                    t.gr.call(this, {
                        toUserNo: a ? o : i
                    });
                },
                ag_(a) {
                    var that = this;
                    var { value: o } = (0, t.g)(a);
                    if (o) {
                        var { index: r, isHelpSeller: l, item: c } = this;
                        this.$baseRequest(
                            e(
                                e({}, s.c),
                                {},
                                {
                                    data: {
                                        content_no: c.contentNo,
                                        type: l ? 0 : 1,
                                        message: o,
                                        is_to_other: true
                                    }
                                }
                            )
                        )
                            .then(function (e) {
                                var { result: t = {} } = void 0 === e ? {} : e;
                                var s = c.replyMessageList.concat(t);
                                that.t('updateMessageList', {
                                    replyMessageList: s,
                                    index: r
                                });
                                that.s({
                                    saveMessage: '',
                                    showChat: false
                                });
                            })
                            .catch(t.e);
                    }
                },
                aha(e) {
                    var { chatMsg: s } = (0, t.g)(e);
                    this.s({
                        saveMessage: s,
                        showChat: false
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/c/g/a.js'
    }
);
require('./packageHelpSell/c/g/a.js');
