$gwx15_XC_3 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_3 || [];
        function gz$gwx15_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'message-item']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'messageItem']], [3, 'type']],
                    [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'CARD']]
                ]);
                Z([3, 'PE']);
                Z([3, 'k4']);
                Z([3, 'wx/334f.png']);
                Z([3, 'hux']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'messageItem']], [3, 'imgSrc']],
                    [[7], [3, 'defaultImgSrc']]
                ]);
                Z([3, 'hu0']);
                Z([3, 'wx/af4a.png']);
                Z([3, 'huz']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'messageItem']], [3, 'type']],
                    [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'IMAGE']]
                ]);
                Z([3, 'previewImg']);
                Z([3, 'fj_']);
                Z([a, [3, 'height:'], [[6], [[7], [3, 'messageItem']], [3, 'adjustHeight']], [3, 'px;width:'], [[6], [[7], [3, 'messageItem']], [3, 'adjustWidth']], [3, 'px']]);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'messageItem']], [3, 'content']]);
                Z([3, 'e_']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1;
        }
        function gz$gwx15_XC_3_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([3, 'fh_']);
                Z([
                    [2, '+'],
                    [
                        [2, '+'],
                        [1, 'height:'],
                        [[7], [3, 'containerHeight']]
                    ],
                    [1, 'rpx']
                ]);
                Z([[7], [3, 'showSubscribeBar']]);
                Z([3, 'closeSubscibeBar']);
                Z([3, 'wx/e041']);
                Z([3, 'bq']);
                Z([3, 'gotoNoticeDetail']);
                Z([3, 'fh-']);
                Z([[7], [3, 'showTodayClassTip']]);
                Z([3, 'fic']);
                Z([3, 'fid']);
                Z([[6], [[7], [3, 'currentCourse']], [3, 'coverUrl']]);
                Z([3, 'fie']);
                Z([3, 'wx/c8a1']);
                Z([3, 'ea']);
                Z(z[10]);
                Z([3, 'wx/7549']);
                Z([3, 'ev']);
                Z([3, 'fif']);
                Z([
                    [2, '<'],
                    [[7], [3, 'firstScreenItemCount']],
                    [[7], [3, 'historyUnReadCount']]
                ]);
                Z([3, 'goToHistoryNewMsg']);
                Z([3, 'fig']);
                Z([3, 'wx/2547.png']);
                Z([3, 'a_b']);
                Z([3, 'handleScroll']);
                Z([3, 'loadLower']);
                Z([3, 'loadMoreUp']);
                Z([1, false]);
                Z([3, 'message-scroll-view']);
                Z([3, 'scroll-view']);
                Z([[7], [3, 'lowerThreshold']]);
                Z([[7], [3, 'viewMsgId']]);
                Z([[7], [3, 'scrollTop']]);
                Z([3, '200']);
                Z([[7], [3, 'showUpLoading']]);
                Z([[7], [3, 'renderedMsgList']]);
                Z([3, 'id']);
                Z([3, 'message-item']);
                Z([
                    [2, '+'],
                    [[7], [3, 'index']],
                    [[7], [3, 'startIndex']]
                ]);
                Z([
                    [2, '+'],
                    [1, 'msg'],
                    [[6], [[7], [3, 'item']], [3, 'id']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'message']]);
                Z([3, 'record-is-left']);
                Z([[6], [[7], [3, 'item']], [3, 'id']]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/6a87.jpeg']]]);
                Z([3, 'h']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'avatar']],
                    [[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/6a87.jpeg']]]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'item']], [3, 'message']], [3, 'type']],
                    [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'TEXT']]
                ]);
                Z([3, 'handleMsgItemTap']);
                Z([3, 'msg-item-wrapper']);
                Z([[7], [3, 'index']]);
                Z(z[42]);
                Z([[7], [3, 'GROUP_MEMBER']]);
                Z([[6], [[7], [3, 'item']], [3, 'sourceUserInfo']]);
                Z(z[42]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'sourceUserInfo']], [3, 'name']]);
                Z([3, 'ha']);
                Z([3, 'fii']);
                Z([3, 'go2LearningCenter']);
                Z([
                    a,
                    [3, 'fij '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'showGuideStepDialog']],
                            [
                                [2, '==='],
                                [[7], [3, 'guideStep']],
                                [1, 1]
                            ]
                        ],
                        [1, 'fik'],
                        [1, '']
                    ]
                ]);
                Z([3, 'wx/438b']);
                Z([3, 'gp']);
                Z([3, 'go2ServiceChat']);
                Z([
                    a,
                    z[60][1],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'showGuideStepDialog']],
                            [
                                [2, '==='],
                                [[7], [3, 'guideStep']],
                                [1, 2]
                            ]
                        ],
                        [1, 'fik'],
                        [1, '']
                    ]
                ]);
                Z([3, 'wx/13c4']);
                Z(z[62]);
                Z([[7], [3, 'showGuideStepDialog']]);
                Z([3, 'fiu']);
                Z([
                    [2, '==='],
                    [[7], [3, 'guideStep']],
                    [1, 1]
                ]);
                Z([3, 'fiv']);
                Z([3, 'wx/4a28']);
                Z([3, 'fiy']);
                Z([
                    [2, '==='],
                    [[7], [3, 'guideStep']],
                    [1, 2]
                ]);
                Z([3, 'fiw']);
                Z(z[71]);
                Z(z[72]);
                Z([
                    [2, '==='],
                    [[7], [3, 'guideStep']],
                    [1, 3]
                ]);
                Z([3, 'fi0']);
                Z([a, [3, 'padding-top: '], [[7], [3, 'guideStepPaddingTop']], [3, 'rpx;']]);
                Z([3, 'wx/18ce']);
                Z([3, 'fi1']);
                Z([3, 'wx/194a']);
                Z([3, 'fi2']);
                Z([[7], [3, 'showQuitTipPanel']]);
                Z(z[29]);
                Z([3, 'wx/52da']);
                Z([3, 'fit']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_2);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_3 = true;
        var x = ['./packageOther/pages/captainChatGroup/a/a.wxml', './packageOther/pages/captainChatGroup/captainChatGroup.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_3_1();
            var oHJ = _n('v');
            _rz(z, oHJ, 'class', 0, e, s, gg);
            var lIJ = _v();
            _(oHJ, lIJ);
            if (_oz(z, 1, e, s, gg)) {
                lIJ.wxVkey = 1;
                var tKJ = _mz(z, 'v', ['bind:tap', 2, 'class', 1], [], e, s, gg);
                var eLJ = _mz(z, 'a', ['src', 4, 'vClass', 1], [], e, s, gg);
                _(tKJ, eLJ);
                var bMJ = _mz(z, 'a', ['src', 6, 'vClass', 1], [], e, s, gg);
                _(tKJ, bMJ);
                var oNJ = _mz(z, 'a', ['src', 8, 'vClass', 1], [], e, s, gg);
                _(tKJ, oNJ);
                _(lIJ, tKJ);
            }
            var aJJ = _v();
            _(oHJ, aJJ);
            if (_oz(z, 10, e, s, gg)) {
                aJJ.wxVkey = 1;
                var xOJ = _mz(z, 'v', ['bind:tap', 11, 'class', 1], [], e, s, gg);
                var oPJ = _mz(z, 'a', ['externalStyle', 13, 'mode', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                _(xOJ, oPJ);
                _(aJJ, xOJ);
            }
            lIJ.wxXCkey = 1;
            lIJ.wxXCkey = 3;
            aJJ.wxXCkey = 1;
            aJJ.wxXCkey = 3;
            _(r, oHJ);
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
            var z = gz$gwx15_XC_3_2();
            var cRJ = _n('r');
            _rz(z, cRJ, 'style', 0, e, s, gg);
            var cUJ = _mz(z, 'el', ['customBackHandle', -1, 'hiddenBorder', -1, 'usePlace', -1, 'bind:back', 1], [], e, s, gg);
            _(cRJ, cUJ);
            var oVJ = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var lWJ = _v();
            _(oVJ, lWJ);
            if (_oz(z, 4, e, s, gg)) {
                lWJ.wxVkey = 1;
                var aXJ = _mz(z, 'a', ['bind:tap', 5, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(lWJ, aXJ);
            }
            var tYJ = _mz(z, 'v', ['bind:tap', 8, 'class', 1], [], e, s, gg);
            var eZJ = _v();
            _(tYJ, eZJ);
            if (_oz(z, 10, e, s, gg)) {
                eZJ.wxVkey = 1;
            }
            var b1J = _n('v');
            _rz(z, b1J, 'class', 11, e, s, gg);
            var x3J = _n('v');
            _rz(z, x3J, 'class', 12, e, s, gg);
            var o4J = _mz(z, 'a', ['src', 13, 'vClass', 1], [], e, s, gg);
            _(x3J, o4J);
            var f5J = _mz(z, 'a', ['src', 15, 'vClass', 1], [], e, s, gg);
            _(x3J, f5J);
            _(b1J, x3J);
            var o2J = _v();
            _(b1J, o2J);
            if (_oz(z, 17, e, s, gg)) {
                o2J.wxVkey = 1;
            }
            var c6J = _mz(z, 'a', ['src', 18, 'vClass', 1], [], e, s, gg);
            _(b1J, c6J);
            o2J.wxXCkey = 1;
            _(tYJ, b1J);
            eZJ.wxXCkey = 1;
            _(oVJ, tYJ);
            var h7J = _n('v');
            _rz(z, h7J, 'class', 20, e, s, gg);
            var o8J = _v();
            _(h7J, o8J);
            if (_oz(z, 21, e, s, gg)) {
                o8J.wxVkey = 1;
                var c9J = _mz(z, 'v', ['bind:tap', 22, 'class', 1], [], e, s, gg);
                var o0J = _mz(z, 'a', ['src', 24, 'vClass', 1], [], e, s, gg);
                _(c9J, o0J);
                _(o8J, c9J);
            }
            var lAK = _mz(
                z,
                'scroll-view',
                [
                    'enhanced',
                    -1,
                    'scrollY',
                    -1,
                    'bindscroll',
                    26,
                    'bindscrolltolower',
                    1,
                    'bindscrolltoupper',
                    2,
                    'bounces',
                    3,
                    'class',
                    4,
                    'id',
                    5,
                    'lowerThreshold',
                    6,
                    'scrollIntoView',
                    7,
                    'scrollTop',
                    8,
                    'upperThreshold',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            var aBK = _n('v');
            var tCK = _v();
            _(aBK, tCK);
            if (_oz(z, 36, e, s, gg)) {
                tCK.wxVkey = 1;
            }
            var eDK = _v();
            _(aBK, eDK);
            var bEK = function (xGK, oFK, oHK, gg) {
                var cJK = _mz(z, 'v', ['class', 39, 'data-tindex', 1, 'id', 2], [], xGK, oFK, gg);
                var hKK = _v();
                _(cJK, hKK);
                if (_oz(z, 42, xGK, oFK, gg)) {
                    hKK.wxVkey = 1;
                    var oLK = _mz(z, 'v', ['class', 43, 'data-msgId', 1], [], xGK, oFK, gg);
                    var oNK = _mz(z, 'g', ['errorSrc', 45, 'externalClass', 1, 'src', 2], [], xGK, oFK, gg);
                    _(oLK, oNK);
                    var cMK = _v();
                    _(oLK, cMK);
                    if (_oz(z, 48, xGK, oFK, gg)) {
                        cMK.wxVkey = 1;
                        var lOK = _mz(z, 'v', ['bind:tap', 49, 'class', 1, 'data-idx', 2], [], xGK, oFK, gg);
                        var aPK = _mz(z, 'p4', ['csNicknameSet', -1, 'isLeft', -1, 'messageItem', 52, 'selfRole', 1, 'sourceUserInfo', 2], [], xGK, oFK, gg);
                        _(lOK, aPK);
                        _(cMK, lOK);
                    } else {
                        cMK.wxVkey = 2;
                        var tQK = _mz(z, 'p5', ['messageItem', 55, 'nickName', 1], [], xGK, oFK, gg);
                        _(cMK, tQK);
                    }
                    cMK.wxXCkey = 1;
                    cMK.wxXCkey = 3;
                    cMK.wxXCkey = 3;
                    _(hKK, oLK);
                } else {
                    hKK.wxVkey = 2;
                }
                hKK.wxXCkey = 1;
                hKK.wxXCkey = 3;
                _(oHK, cJK);
                return oHK;
            };
            eDK.wxXCkey = 4;
            _2z(z, 37, bEK, e, s, gg, eDK, 'item', 'index', 'id');
            tCK.wxXCkey = 1;
            _(lAK, aBK);
            _(h7J, lAK);
            o8J.wxXCkey = 1;
            o8J.wxXCkey = 3;
            _(oVJ, h7J);
            var eRK = _n('v');
            _rz(z, eRK, 'class', 57, e, s, gg);
            var bSK = _n('v');
            _rz(z, bSK, 'class', 58, e, s, gg);
            var oTK = _mz(z, 'v', ['bind:tap', 59, 'class', 1], [], e, s, gg);
            var xUK = _mz(z, 'a', ['src', 61, 'vClass', 1], [], e, s, gg);
            _(oTK, xUK);
            _(bSK, oTK);
            var oVK = _mz(z, 'v', ['bind:tap', 63, 'class', 1], [], e, s, gg);
            var fWK = _mz(z, 'a', ['src', 65, 'vClass', 1], [], e, s, gg);
            _(oVK, fWK);
            _(bSK, oVK);
            _(eRK, bSK);
            var cXK = _n('t');
            _(eRK, cXK);
            _(oVJ, eRK);
            lWJ.wxXCkey = 1;
            lWJ.wxXCkey = 3;
            _(cRJ, oVJ);
            var hSJ = _v();
            _(cRJ, hSJ);
            if (_oz(z, 67, e, s, gg)) {
                hSJ.wxVkey = 1;
                var hYK = _n('v');
                _rz(z, hYK, 'class', 68, e, s, gg);
                var oZK = _v();
                _(hYK, oZK);
                if (_oz(z, 69, e, s, gg)) {
                    oZK.wxVkey = 1;
                    var l3K = _n('v');
                    _rz(z, l3K, 'class', 70, e, s, gg);
                    var a4K = _mz(z, 'a', ['src', 71, 'vClass', 1], [], e, s, gg);
                    _(l3K, a4K);
                    var t5K = _n('t');
                    _(l3K, t5K);
                    _(oZK, l3K);
                }
                var c1K = _v();
                _(hYK, c1K);
                if (_oz(z, 73, e, s, gg)) {
                    c1K.wxVkey = 1;
                    var e6K = _n('v');
                    _rz(z, e6K, 'class', 74, e, s, gg);
                    var b7K = _mz(z, 'a', ['src', 75, 'vClass', 1], [], e, s, gg);
                    _(e6K, b7K);
                    var o8K = _n('t');
                    _(e6K, o8K);
                    _(c1K, e6K);
                }
                var o2K = _v();
                _(hYK, o2K);
                if (_oz(z, 77, e, s, gg)) {
                    o2K.wxVkey = 1;
                    var x9K = _mz(z, 'v', ['class', 78, 'style', 1], [], e, s, gg);
                    var o0K = _mz(z, 'a', ['src', 80, 'vClass', 1], [], e, s, gg);
                    _(x9K, o0K);
                    var fAL = _mz(z, 'a', ['src', 82, 'vClass', 1], [], e, s, gg);
                    _(x9K, fAL);
                    _(o2K, x9K);
                }
                oZK.wxXCkey = 1;
                oZK.wxXCkey = 3;
                c1K.wxXCkey = 1;
                c1K.wxXCkey = 3;
                o2K.wxXCkey = 1;
                o2K.wxXCkey = 3;
                _(hSJ, hYK);
            }
            var oTJ = _v();
            _(cRJ, oTJ);
            if (_oz(z, 84, e, s, gg)) {
                oTJ.wxVkey = 1;
                var cBL = _n('c');
                _rz(z, cBL, 'showClose', 85, e, s, gg);
                var hCL = _mz(z, 'a', ['src', 86, 'vClass', 1], [], e, s, gg);
                _(cBL, hCL);
                _(oTJ, cBL);
            }
            hSJ.wxXCkey = 1;
            hSJ.wxXCkey = 3;
            oTJ.wxXCkey = 1;
            oTJ.wxXCkey = 3;
            _(r, cRJ);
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
                g = '$gwx15_XC_3';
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
    $gwx15_XC_3();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/captainChatGroup/a/a.wxml'] = [$gwx15_XC_3, './packageOther/pages/captainChatGroup/a/a.wxml'];
} else {
    __wxAppCode__['packageOther/pages/captainChatGroup/a/a.wxml'] = $gwx15_XC_3('./packageOther/pages/captainChatGroup/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/captainChatGroup/captainChatGroup.wxml'] = [$gwx15_XC_3, './packageOther/pages/captainChatGroup/captainChatGroup.wxml'];
} else {
    __wxAppCode__['packageOther/pages/captainChatGroup/captainChatGroup.wxml'] = $gwx15_XC_3('./packageOther/pages/captainChatGroup/captainChatGroup.wxml');
}
__wxRoute = 'packageOther/pages/captainChatGroup/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/captainChatGroup/a/a.js';
define(
    'packageOther/pages/captainChatGroup/a/a.js',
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

        var t = require('../../../../@babel/runtime/w');
        var e = require('../../../../c');
        var i = require('../../../c');
        (0, e.p)({
            p: {
                nickName: [0, ''],
                messageItem: [3, {}]
            },
            d: {
                MESSAGE_TYPE: i.M,
                ADDITIONAL_MSG_TYPE: {
                    MERGE_MESSAGE: 4949
                },
                defaultImgSrc: (0, e.u)('wx/0027'),
                imgStyle: '',
                adjustHeight: 0
            },
            m: {
                PE() {
                    var { messageItem: t } = this;
                    var i = this.formatUrl(t.pagePath);
                    var r = e.L.index;
                    var a = e.L.activity;
                    var n = (0, e.bB)(i) || {};
                    var c = n.collectionActivityNo || n.activityNo || n.collection_activity_no;
                    if (i.startsWith(r) && c) {
                        i = i.replace(r, a);
                    }
                    (0, e.O)({
                        url: i
                    });
                },
                formatUrl: (t) => '/' + t.replace('.html', ''),
                previewImg: (0, e._)(function () {
                    var r = false;
                    var that = this;
                    var { messageItem: n } = that;
                    var { isBig: c, msgId: s } = n || {};
                    return (0, e.d)(
                        function () {
                            if (!c) {
                                return (0, e.f)(
                                    that
                                        .$baseRequest(
                                            t(
                                                t({}, i.g),
                                                {},
                                                {
                                                    data: {
                                                        msg_id: s
                                                    }
                                                }
                                            )
                                        )
                                        .catch(e.e),
                                    function (t) {
                                        var {
                                            result: { isBig: e, imageSrc: i }
                                        } = t || {};
                                        if (!e) {
                                            var c = that.$showToast({
                                                icon: 'none',
                                                title: '暂不支持大图预览，请稍后再试'
                                            });
                                            r = true;
                                            return c;
                                        }
                                        n.content = i;
                                    }
                                );
                            }
                        },
                        function (t) {
                            if (r) {
                                return t;
                            }
                            e.w.previewImage({
                                current: n.content,
                                urls: [n.content] || []
                            });
                        }
                    );
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/pages/captainChatGroup/a/a.js'
    }
);
require('./packageOther/pages/captainChatGroup/a/a.js');
__wxRoute = 'packageOther/pages/captainChatGroup/captainChatGroup';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/captainChatGroup/captainChatGroup.js';
define(
    'packageOther/pages/captainChatGroup/captainChatGroup.js',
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

        var t = require('../../../@babel/runtime/a');
        var e = require('../../../@babel/runtime/w');
        var s = require('../../../c');
        var i = require('../../$/a5');
        var a = require('../../c');
        var r = (0, s.b4)();
        var o = {
            WINDOW_HEIGHT: r.screenHeight,
            WINDOW_WIDTH: r.windowWidth,
            NAV_BAR_HEIGHT: (0, s.H)().navBarHeight,
            NAV_BAR_HEIGHT_RPX: (0, s.H)().navBarHeight * (750 / r.windowWidth),
            INPUT_TOOL_BAR_HEIGHT: 106,
            GROUP_NOTICE_BAR: 68
        };
        var n = (0, s.I)(270);
        var l = (0, s.I)(280);
        var { WINDOW_HEIGHT: d, NAV_BAR_HEIGHT_RPX: c } = o;
        var g = (0, s.ab)(d) - c;
        (0, i.p)({
            pageProperties: a.d,
            mixins: [s.gm],
            data: {
                GROUP_MEMBER: a.G,
                MESSAGE_TYPE: a.M,
                renderedMsgList: [],
                containerHeight: g,
                unReadCount: 0,
                lastReadId: 0,
                lastMsgCreateTime: 0,
                captionChatroomNoticeVo: {},
                msgVolist: [],
                showUpLoading: false,
                showDownLoading: false,
                scrollTop: 0,
                historyNewMsgCount: 10,
                firstScreenItemCount: 99999,
                historyUnReadCount: 0,
                showedQuitTipPanel: false,
                showQuitTipPanel: false,
                showGuideStepDialog: false,
                isLoadlower: false,
                lowerThreshold: 50,
                viewMsgId: '',
                startOffset: 0,
                endOffset: 0,
                startIndex: 0,
                endIndex: 0,
                period: 16,
                close: false,
                showTodayClassTip: false,
                guideStep: 1,
                loadingFinish: false,
                guideStepPaddingTop: c + 184,
                intoChatroomTime: 0,
                showSubscribeBar: false
            },
            msgListObj: {},
            messageList: [],
            upHasMore: true,
            downHasMore: true,
            isScrollLoading: false,
            msgQueue: [],
            firstLastReadId: 0,
            firstLastMsgCreateTime: 0,
            lastMsgCreateTime: 0,
            firstScrollHeight: 0,
            firstRecentMsg: {},
            goToHistoryNewMsgTimer: 0,
            pollingRecentListTimer: 0,
            scrollClientHeight: 0,
            loadBeforeHeight: 0,
            loadAfterHeight: 0,
            stayingTime: 0,
            scrollTop: 0,
            anchorItem: {
                position: {
                    top: 0,
                    height: 0
                }
            },
            upFmtMsgList: [],
            downFmtMsgList: [],
            startOffsetObserver: null,
            lastReadMsgObserver: null,
            isScrollToHistoryNewMsg: false,
            pageNum: 0,
            isRendering: false,
            parseEmoji: null,
            courseInfoList: [],
            onLoad: (0, s._)(function () {
                var that = this;
                that.initStorage();
                return (0, s.f)(that.initMsgListAndNotice(), function () {
                    that.initCloudeStorageData();
                    that.getCourseList();
                    that.calcFirstScreenMsgCount();
                    that.updateRecentMsgIdRead();
                    that.scrollToBottom();
                    that.pollingFetchRecentList();
                    that.initStartOffsetObserver();
                    that.setData({
                        isLoadlower: true
                    });
                });
            }),
            initCloudeStorageData() {
                this.getCloudStorageData(84, 'showedQuitTipPanel');
                this.getCloudStorageData(85, 'showGuideStepDialog');
            },
            onHide() {
                if (this.pollingRecentListTimer) {
                    clearTimeout(this.pollingRecentListTimer);
                }
                this.pollingRecentListTimer = null;
            },
            onShow() {
                this.pollingRecentListTimer || this.pollingFetchRecentList();
            },
            initStorage() {
                try {
                    var t = s.w.getStorageSync('121') || {};
                    var { lastShowTodayClassTip: e } = t;
                    this.setData({
                        showTodayClassTip: !e || Date.now() > e
                    });
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                }
            },
            calcFirstScreenMsgCount() {
                var t = uni.createSelectorQuery().in(this);
                t.select('.message-scroll-view').scrollOffset();
                t.selectAll('.record-is-left').boundingClientRect();
                t.exec((t) => {
                    var [e, i] = t;
                    var { containerHeight: a } = this;
                    var r = (0, s.I)(a) - (0, s.I)(68) - (0, s.I)(106);
                    this.scrollClientHeight = r;
                    var o = e.scrollHeight;
                    this.firstScrollHeight = o;
                    var n = o - r;
                    var l = i.length;
                    var d = 0;
                    if (l) {
                        for (; l > 0 && i[l - 1].top > n; ) {
                            l--;
                            d++;
                        }
                        this.setData({
                            firstScreenItemCount: d
                        });
                    }
                });
            },
            initStartOffsetObserver() {
                this.startOffsetObserver = this.createIntersectionObserver({});
                this.startOffsetObserver
                    .relativeTo('.message-scroll-view', {
                        top: 0
                    })
                    .observe('#start-offset', (t) => {
                        var { intersectionRatio: e } = t || {};
                        if (e > 0 && !this.showUpLoading) {
                            this.setData({
                                scrollTop: 1
                            });
                        }
                    });
            },
            initMsgListAndNotice: (0, s._)(function () {
                var that = this;
                that.msgQueue = [];
                return (0, s.f)(that.loadMsgListAndNotice(), function () {
                    return (0, s.f)(
                        that.calcScrollList({
                            scrollTop: -3
                        }),
                        function () {
                            return (0, s.f)(that.updatePositions(), function () {
                                var { unReadCount: e, lastReadId: s, lastMsgCreateTime: i } = that;
                                that.firstRecentMsg = that.findRecentMsg();
                                that.firstLastReadId = s;
                                that.firstLastMsgCreateTime = i;
                                that.setData({
                                    historyUnReadCount: e
                                });
                                if (that.msgListObj[that.firstLastReadId]) {
                                    that.lastReadMsgObserver = that.createIntersectionObserver({});
                                    that.lastReadMsgObserver
                                        .relativeTo('.message-scroll-view', {
                                            top: 0
                                        })
                                        .observe('#msg' + that.firstLastReadId, (e) => {
                                            if (that.historyUnReadCount) {
                                                var { intersectionRatio: s } = e || {};
                                                if (s > 0) {
                                                    that.setData({
                                                        historyUnReadCount: 0
                                                    });
                                                }
                                            }
                                        });
                                }
                            });
                        }
                    );
                });
            }),
            updateRecentMsgIdRead: (0, s._)(function () {
                var that = this;
                var e = that.messageList.length;
                return (0, s.D)(function () {
                    if (e) {
                        var i = that.messageList[e - 1].id;
                        return (0, s.a8)(that.fetchUpdateLastReadMsgId(i));
                    }
                });
            }),
            scrollToBottom() {
                this.setData({
                    scrollTop: 999999999
                });
            },
            loadMsgListAndNotice: (0, s._)(function (t) {
                var { scrollTag: i, nextPullId: r, createTime: o, pageSize: n, concatScrollTag: l = i, isGoToNewMsg: d } = void 0 === t ? {} : t;
                var that = this;
                return (0, s.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, a.f),
                                {},
                                {
                                    data: {
                                        page_size: n || 20,
                                        scroll_tag: i,
                                        next_pull_id: r,
                                        create_time: o
                                    }
                                }
                            )
                        )
                        .catch(s.e),
                    function (t) {
                        var {
                            result: {
                                unReadCount: e,
                                lastReadId: a,
                                captionChatroomNoticeVo: o,
                                msgVolist: n,
                                lastMsgCreateTime: g,
                                period: h,
                                close: u,
                                intoChatroomTime: f
                            } = {},
                            success: m
                        } = t || {};
                        if (!n || n.length < 20) {
                            1 === i ? (that.upHasMore = false) : 0 === i && (that.downHasMore = false);
                        }
                        if (m) {
                            var p = {
                                unReadCount: e,
                                period: h,
                                lastReadId: a,
                                captionChatroomNoticeVo: o,
                                msgVolist: n,
                                lastMsgCreateTime: g,
                                close: u,
                                intoChatroomTime: f
                            };
                            var L = [];
                            if (n) {
                                var T = n;
                                T = T.reverse();
                                that.lastMsgCreateTime = T[T.length - 1].createTime;
                                var v = that.filterDuplicateMsg(T);
                                L = that.formatMsgList(v);
                                that.updateHistoryRead(L);
                                if (L.length) {
                                    0 === i ? (that.downFmtMsgList = L) : (that.upFmtMsgList = L);
                                    that.messageList = that.cancatMsgList({
                                        messageList: that.messageList,
                                        fmtMsgList: L,
                                        direction: l,
                                        msgId: r
                                    });
                                }
                            }
                            that.setData(p);
                            return (0, s.D)(function () {
                                if (L.length) {
                                    return (0, s.f)(
                                        that.calcScrollList({
                                            scrollTop: d ? -2 : -1,
                                            concatScrollTag: l,
                                            nextPullId: r,
                                            fmtMsgList: L
                                        }),
                                        function () {
                                            that.updatePositions();
                                        }
                                    );
                                }
                            });
                        }
                    }
                );
            }),
            updatePositions() {
                return new Promise((t) => {
                    var e = uni.createSelectorQuery().in(this);
                    e.selectAll('.message-item').boundingClientRect();
                    e.select('.message-scroll-view').scrollOffset();
                    e.exec((e) => {
                        if (e && e.length > 0) {
                            var [s, i] = e;
                            var a = this.messageList;
                            if (s.length > 0) {
                                var { scrollTop: r } = i;
                                s.forEach((t, e) => {
                                    var {
                                        height: i,
                                        dataset: { tindex: o }
                                    } = t;
                                    var { top: n } = t;
                                    n += r;
                                    if (a[o]) {
                                        var { id: l } = a[o];
                                        if (l === this.anchorItem.id) {
                                            this.anchorItem.position = {
                                                top: n,
                                                height: i
                                            };
                                        }
                                        if (s.length - 1 === e) {
                                            var { position: { top: d = 0 } = {} } = a[o];
                                            var c = 0;
                                            if (d !== n) {
                                                c = n - d;
                                            }
                                            for (var g = o + 1; g < a.length; g++) {
                                                var { position: { top: h = 0 } = {} } = a[g];
                                                if (a[g].position && 0 !== h) {
                                                    a[g].position.top = h + c;
                                                }
                                            }
                                        }
                                        a[o].position = {
                                            top: n,
                                            height: i
                                        };
                                    }
                                });
                            }
                        }
                        t();
                    });
                });
            },
            calcScrollList: (0, s._)(function (t) {
                var i;
                var a;
                var r;
                var { scrollTop: o = 0, concatScrollTag: n = 0, nextPullId: l = 0, fmtMsgList: d = [] } = void 0 === t ? {} : t;
                var that = this;
                return (0, s.d)(
                    function () {
                        if (-3 === o) {
                            return (0, s.a8)(
                                that.$setDataAsync({
                                    renderedMsgList: that.messageList.map((t, s) =>
                                        e(
                                            e({}, t),
                                            {},
                                            {
                                                tIndex: s
                                            }
                                        )
                                    )
                                })
                            );
                        }
                        var { position: { top: t = 0 } = {} } = that.anchorItem;
                        return (0, s.D)(function () {
                            return o < that.scrollTop
                                ? (0, s.D)(function () {
                                      if (-1 === o) {
                                          var { renderedMsgList: e = [] } = that;
                                          var i = that.cancatMsgList({
                                              messageList: e,
                                              fmtMsgList: d,
                                              direction: n,
                                              msgId: l
                                          });
                                          return (0, s.a8)(
                                              that.$setDataAsync({
                                                  renderedMsgList: i
                                              })
                                          );
                                      }
                                      return (0, s.D)(function () {
                                          return -2 === o
                                              ? (that.setData({
                                                    startIndex: 0,
                                                    endIndex: that.messageList.length
                                                }),
                                                (0, s.f)(that.updateRenderedList(), function () {
                                                    that.setData({
                                                        scrollTop: 0
                                                    });
                                                }))
                                              : (0, s.D)(function () {
                                                    if (o < t || !t) {
                                                        that.updateBoundaryIndex(o);
                                                        return (0, s.a8)(that.updateRenderedList());
                                                    }
                                                });
                                      });
                                  })
                                : (0, s.D)(function () {
                                      if (o > that.scrollTop) {
                                          var { endIndex: e } = that;
                                          return (0, s.D)(function () {
                                              if (o > t && e < that.messageList.length) {
                                                  that.updateBoundaryIndex(o);
                                                  return (0, s.f)(that.updateRenderedList(), function () {
                                                      var { renderedMsgList: t } = that;
                                                      ((null === (i = t[t.length - 1]) || void 0 === i ? void 0 : i.position) &&
                                                          (null === (r = null === (a = t[t.length - 1]) || void 0 === a ? void 0 : a.position) || void 0 === r ? void 0 : r.top)) ||
                                                          that.updatePositions();
                                                  });
                                              }
                                          });
                                      }
                                  });
                        });
                    },
                    function () {
                        that.scrollTop = o;
                    }
                );
            }),
            updateRenderedList: (0, s._)(function () {
                var that = this;
                var { startIndex: e, endIndex: i } = that;
                var a = that.messageList.slice(e, i);
                var r = e;
                var {
                    position: o = {
                        top: 0
                    }
                } = that.messageList[e];
                r = 0 !== r && o && o.top ? o.top : 1;
                return (0, s.D)(function () {
                    if (that.checkNeedRerender(a)) {
                        return (0, s.a8)(
                            that.$setDataAsync({
                                startOffset: r,
                                renderedMsgList: a
                            })
                        );
                    }
                });
            }),
            checkNeedRerender(t) {
                var { renderedMsgList: e } = this;
                var s = e.map((t) => t.id);
                var i = t.map((t) => t.id);
                return s.length !== i.length || !i.every((t) => s.includes(t));
            },
            updateBoundaryIndex(t) {
                if (void 0 === t) {
                    t = 0;
                }
                var e = this.messageList.findIndex((e) => {
                    var { position: { top: s = 0, height: i = 0 } = {} } = e;
                    return !!s && s + i >= t;
                });
                if (e > -1) {
                    var s = e - 20;
                    s = s > 0 ? s : 0;
                    this.anchorItem = this.messageList[e];
                    var i = e + 20;
                    i = i > this.messageList.length ? this.messageList.length : i;
                    this.setData({
                        startIndex: s,
                        endIndex: i
                    });
                }
            },
            filterDuplicateMsg(t) {
                if (void 0 === t) {
                    t = [];
                }
                return t.filter((t) => {
                    var { id: e } = t;
                    return !this.msgListObj[e];
                });
            },
            updateHistoryRead(t) {
                if (void 0 === t) {
                    t = [];
                }
                var { historyUnReadCount: e } = this;
                if (e && t.length) {
                    var s = t[0].id;
                    var i = t[t.length - 1].id;
                    if ((s <= this.firstLastReadId && this.firstLastReadId <= i) || i <= this.firstLastReadId) {
                        this.setData({
                            historyUnReadCount: 0,
                            scrollTop: 0
                        });
                    }
                }
            },
            formatMessage(t) {
                var s;
                var i;
                var r;
                var { imgSrc: o, cardMsgVo: n, text: l, type: d, createTime: c = 0, isBig: g, id: h, width: u, height: f, cardMsgList: m } = void 0 === t ? {} : t;
                var { width: p, height: L } = this.calcImageWidthHeight({
                    width: u,
                    height: f
                });
                var T = {};
                switch (d) {
                    case 1:
                        s = a.M.TEXT;
                        i = l;
                        r = (0, a.p)(l || '');
                        break;
                    case 47:
                    case 3:
                        s = a.M.IMAGE;
                        if (!o) {
                            return false;
                        }
                        i = o;
                        T.isBig = g;
                        T.msgId = h;
                        if (p && L) {
                            T.adjustWidth = p;
                            T.adjustHeight = L;
                        }
                        break;
                    case 49:
                        s = a.M.CARD;
                        if (!n) {
                            return false;
                        }
                        T = e(e({}, n), T);
                        break;
                    case 4949:
                        s = d;
                        T.cardMsgList = m;
                }
                T.type = s || a.M.TEXT;
                T.content = i || '';
                T.ts = c / 1000;
                T.parsedComment = r;
                return T;
            },
            calcImageWidthHeight(t) {
                var { width: e = 0, height: s = 0 } = t;
                var i = {
                    width: 0,
                    height: 0
                };
                if (!e || !s) {
                    return i;
                }
                var a = (n / s) * e;
                if (a > l) {
                    var r = (l / e) * s;
                    i.height = r;
                    i.width = l;
                } else {
                    i.height = n;
                    if (a < 30) {
                        a = 60;
                    }
                    i.width = a;
                }
                return i;
            },
            cancatMsgList(t) {
                var { messageList: e = [], fmtMsgList: s = [], direction: i = 0, msgId: r = -1 } = void 0 === t ? {} : t;
                var o = [];
                s = a.t.getTimeStamp(s, this.msgQueue);
                if (0 === i) {
                    if (r > -1) {
                        var n = e.findIndex((t) => t.id === r);
                        e.splice(n + 1, 0, ...s);
                        o = e;
                    } else {
                        o = e.concat(s);
                    }
                } else {
                    if (1 === i) {
                        o = s.concat(e);
                    }
                }
                return o;
            },
            formatMsgList(t) {
                if (void 0 === t) {
                    t = [];
                }
                return t
                    .map((t) => {
                        var { senderNick: e = '快团团用户', avatar: s, id: i, createTime: a } = t;
                        var r = {
                            id: i,
                            createTime: a,
                            avatar: s,
                            sourceUserInfo: {
                                name: e
                            },
                            message: this.formatMessage(t),
                            position: {
                                height: 100
                            }
                        };
                        this.msgListObj[i] = true;
                        return r;
                    })
                    .filter((t) => t.message);
            },
            getMessageListScrollHeight: () =>
                new Promise((t, e) => {
                    var i = s.w.createSelectorQuery();
                    i.select('#scroll-view').scrollOffset();
                    i.exec((s) => {
                        if (!s || !s[0]) {
                            return e(0);
                        }
                        t(s[0].scrollHeight);
                    });
                }),
            loadMoreUp: (0, s._)(function (t) {
                var that = this;
                t = Number.isInteger(t) ? t : void 0;
                if (that.upHasMore && !that.isScrollLoading && !that.isScrollToHistoryNewMsg) {
                    that.setData({
                        showUpLoading: true
                    });
                    that.isScrollLoading = true;
                    return (0, s.f)(that.getMessageListScrollHeight(), function (i) {
                        var a;
                        var r;
                        for (var o of ((that.loadBeforeHeight = i), that.messageList)) {
                            if (o.id && o.message) {
                                a = o.id;
                                r = o.createTime;
                                break;
                            }
                        }
                        return (0, s.f)(
                            that.loadMsgListAndNotice({
                                scrollTag: 1,
                                nextPullId: a,
                                pageSize: t,
                                createTime: r
                            }),
                            function () {
                                return (0, s.f)(that.getMessageListScrollHeight(), function (t) {
                                    that.loadAfterHeight = t;
                                    that.setData(
                                        {
                                            showUpLoading: false,
                                            scrollTop: that.loadAfterHeight - that.loadBeforeHeight - 80
                                        },
                                        () => {
                                            that.isScrollLoading = false;
                                        }
                                    );
                                });
                            }
                        );
                    });
                }
            }),
            loadMoreDown() {},
            gotoNoticeDetail() {
                this.$click({
                    page_el_sn: 7908328
                });
                this.setData({
                    showTodayClassTip: false
                });
                var { intoChatroomTime: t } = this;
                (0, s.O)({
                    url: s.L.captainCourseCenter,
                    params: {
                        enter_group_time_stamp: t
                    }
                });
                this.setChatCaptainGroup('lastShowTodayClassTip', (0, s.gD)());
            },
            pollingFetchRecentList() {
                var that = this;
                if (this.pollingRecentListTimer) {
                    clearTimeout(this.pollingRecentListTimer);
                }
                this.pollingRecentListTimer = setTimeout(
                    (0, s._)(function () {
                        var e;
                        var i;
                        if (that.messageList.length) {
                            var a = that.messageList[that.messageList.length - 1];
                            e = a.id;
                            i = a.createTime;
                        }
                        return (0, s.f)(
                            that.loadMsgListAndNotice({
                                scrollTag: 0,
                                nextPullId: e,
                                createTime: i
                            }),
                            function () {
                                return (0, s.d)(
                                    function () {
                                        if (that.msgVolist && that.msgVolist.length > 0) {
                                            var { isLoadlower: e, lowerThreshold: i } = that;
                                            return (0, s.f)(that.updateRecentMsgIdRead(), function () {
                                                return (0, s.D)(function () {
                                                    if (e && 50 === i) {
                                                        that.setData({
                                                            endIndex: that.messageList.length
                                                        });
                                                        return (0, s.f)(that.updateRenderedList(), function () {
                                                            that.scrollToBottom();
                                                        });
                                                    }
                                                });
                                            });
                                        }
                                    },
                                    function () {
                                        that.pollingFetchRecentList();
                                    }
                                );
                            }
                        );
                    }),
                    10000
                );
            },
            onUnload() {
                if (this.pollingRecentListTimer) {
                    clearTimeout(this.pollingRecentListTimer);
                }
                if (this.startOffsetObserver) {
                    this.startOffsetObserver.disconnect();
                }
                this.startOffsetObserver = null;
                if (this.lastReadMsgObserver) {
                    this.lastReadMsgObserver.disconnect();
                }
                this.lastReadMsgObserver = null;
            },
            fetchUpdateLastReadMsgId: (0, s._)(function (t, i) {
                var that = this;
                return (0, s.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, a.u),
                                {},
                                {
                                    data: {
                                        last_read_id: t
                                    }
                                }
                            )
                        )
                        .catch(s.e),
                    function (e) {
                        var { success: s } = e || {};
                        if (s) {
                            var a = {
                                lastReadId: t
                            };
                            if (i) {
                                a.unReadCount = i;
                            }
                            that.setData(a);
                        } else {
                            that.$showToast({
                                title: '更新已读消息失败',
                                icon: 'none'
                            });
                        }
                    }
                );
            }),
            findRecentMsg() {
                if (this.messageList.length > 0) {
                    for (var t of this.messageList) {
                        if (t.id && t.message) {
                            return t;
                        }
                    }
                }
                return -1;
            },
            goToHistoryNewMsg: (0, s._)(function () {
                var that = this;
                return (0, s.D)(function () {
                    if (!that.msgListObj[that.firstLastReadId]) {
                        that.isScrollToHistoryNewMsg = true;
                        return (0, s.f)(
                            that.loadMsgListAndNotice({
                                scrollTag: 0,
                                nextPullId: that.firstLastReadId - 1,
                                pageSize: 20,
                                createTime: that.firstLastMsgCreateTime,
                                concatScrollTag: 1,
                                isGoToNewMsg: true
                            }),
                            function () {
                                that.isScrollToHistoryNewMsg = false;
                                that.setData({
                                    lowerThreshold: that.firstScrollHeight + 50
                                });
                            }
                        );
                    }
                    that.setData({
                        viewMsgId: 'msg' + that.firstLastReadId,
                        historyUnReadCount: 0
                    });
                });
            }),
            setChatCaptainGroup(i, a) {
                var r = e(e({}, s.w.getStorageSync('121')), {}, t({}, i, a));
                s.w.setStorageSync('121', r);
            },
            handleBack() {
                this.showedQuitTipPanel
                    ? this.setData({
                          showQuitTipPanel: true
                      })
                    : (0, s.dy)();
            },
            closeQuitPanel() {
                (0, s.dy)();
                this.setCloudStorage({
                    scene: 84,
                    data: true
                });
            },
            handleScroll: (0, s.t)(function (t) {
                var { scrollTop: e, scrollHeight: i } = (0, s.g)(t);
                this.isScrollLoading ||
                    e <= 0 ||
                    (this.isLoadlower &&
                        e + this.scrollClientHeight < i - 5 &&
                        this.setData({
                            isLoadlower: false
                        }),
                    this.calcScrollList({
                        scrollTop: e
                    }));
            }, 50),
            loadLower: (0, s._)(function () {
                var that = this;
                var { lowerThreshold: e } = that;
                return (0, s.D)(function () {
                    if (50 !== e) {
                        return (0, s.D)(function () {
                            if (that.downFmtMsgList.length > 0) {
                                var e = that.downFmtMsgList[that.downFmtMsgList.length - 1];
                                return (0, s.f)(
                                    that.loadMsgListAndNotice({
                                        scrollTag: 0,
                                        nextPullId: e.id,
                                        pageSize: 20,
                                        createTime: e.createTime
                                    }),
                                    function () {
                                        if (-1 !== that.firstRecentMsg && that.firstRecentMsg.createTime <= that.lastMsgCreateTime) {
                                            that.setData({
                                                lowerThreshold: 50
                                            });
                                        }
                                    }
                                );
                            }
                        });
                    }
                    that.setData({
                        isLoadlower: true
                    });
                });
            }),
            handleMsgItemTap(t) {
                var { idx: e } = (0, s.g)(t);
                var i = this.messageList[e].message;
                var { content: a = '' } = i;
                var r = a.match(/https?:\/\/(.*?)\.mp4/);
                if (r) {
                    var o = r[0];
                    (0, s.O)({
                        url: s.L.videoPlay,
                        params: {
                            video_url: o
                        }
                    });
                }
            },
            go2LearningCenter() {
                this.showGuideStepDialog ||
                    (this.$click({
                        page_el_sn: 7908333
                    }),
                    (0, s.T)({
                        pageName: 'ktt_learning_center'
                    }));
            },
            go2ServiceChat() {
                this.showGuideStepDialog ||
                    (this.$click({
                        page_el_sn: 7908334
                    }),
                    (0, s.es)());
            },
            go2NextStep() {
                this.setData({
                    guideStep: this.guideStep + 1
                });
            },
            closeGuideDialog() {
                this.setData({
                    showGuideStepDialog: false
                });
                this.setCloudStorage({
                    scene: 85,
                    data: true
                });
            },
            addToCalendar() {
                this.$click({
                    page_el_sn: 7908270
                });
                this.setData({
                    showGuideStepDialog: false
                });
                var t = (0, s.fE)() / 1000 + 37800;
                (0, s.f9)({
                    startTime: t,
                    endTime: t,
                    title: '今日爆团已上新，打开“快团团-消息-团长进阶基地群聊',
                    repeatEndTime: t + 2592000,
                    repeatInterval: 'day',
                    success: () => {
                        this.closeSubscibeBar();
                    },
                    fail: () => {
                        this.setCloudStorage({
                            scene: 85,
                            data: 2
                        });
                    }
                });
            },
            getCourseList: (0, s._)(function () {
                var that = this;
                return (0, s.G)(
                    (0, s.o)(function () {
                        return (0, s.f)(
                            that.$baseRequest({
                                url: '/api/ktt_gateway/ams/captain_learn/training_course_list',
                                $c: true,
                                data: {
                                    cat_id: 5
                                }
                            }),
                            function (e) {
                                if (e.result) {
                                    var i;
                                    var { courseInfoList: a } = e.result;
                                    var { intoChatroomTime: r } = that;
                                    var o = (0, s.fE)(new Date(r));
                                    var n = Math.ceil((Date.now() - o) / 86400000);
                                    i = n > (null == a ? void 0 : a.length) ? a.slice(-1)[0] : a[n - 1];
                                    that.setData({
                                        currentCourse: i
                                    });
                                }
                            }
                        );
                    }, s.q)
                );
            }),
            formatTimeSpan(t) {
                t = parseInt(t, 10);
                var e = Date.now() / 1000;
                return Math.floor((e - t) / 86400);
            },
            getCloudStorageData(e, s) {
                this.getCloudStorage(e)
                    .then((e) => {
                        e
                            ? 'showGuideStepDialog' === s &&
                              1 !== e &&
                              this.setData({
                                  showSubscribeBar: true
                              })
                            : this.setData(t({}, s, true));
                    })
                    .catch(() => {
                        this.setData(t({}, s, true));
                    });
            },
            closeSubscibeBar() {
                this.$click({
                    page_el_sn: 7908271
                });
                this.setCloudStorage({
                    scene: 85,
                    data: 1
                });
                this.setData({
                    showSubscribeBar: false
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/captainChatGroup/captainChatGroup.js'
    }
);
require('./packageOther/pages/captainChatGroup/captainChatGroup.js');
