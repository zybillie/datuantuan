$gwx14_XC_29 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_29 || [];
        function gz$gwx14_XC_29_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isBrand']],
                    [1, '企业介绍'],
                    [[7], [3, 'pageTitle']]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'tabList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'currentTab']],
                    [[6], [[7], [3, 'TAB']], [3, 'HELPSELL']]
                ]);
                Z([3, 'dy']);
                Z([3, 'b9i']);
                Z([[6], [[7], [3, 'captainData']], [3, 'avatar']]);
                Z([3, 'bsk']);
                Z([[6], [[6], [[7], [3, 'captainData']], [3, 'mainCategory']], [3, 'length']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'supplyRepuInfo']], [3, 'subType']],
                    [[6], [[7], [3, 'supplyRepuInfo']], [3, 'marked']]
                ]);
                Z([3, 'b9n b9r']);
                Z([3, 'bww']);
                Z([3, 'heightFix']);
                Z([[6], [[6], [[7], [3, 'MARK_OTHER_INFO']], [[6], [[7], [3, 'supplyRepuInfo']], [3, 'subType']]], [3, 'icon']]);
                Z([3, 'a3s']);
                Z([3, 'wx/016a']);
                Z([3, 'q3']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isHelpSell']],
                    [1, ''],
                    [1, 'handleToHelpSell']
                ]);
                Z([3, 'b9o']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isHelpSell']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'currentTab']],
                        [[6], [[7], [3, 'TAB']], [3, 'HELPSELL']]
                    ],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [[6], [[7], [3, 'baseList']], [3, 'length']],
                            [[6], [[7], [3, 'coreList']], [3, 'length']]
                        ],
                        [[6], [[7], [3, 'serviceList']], [3, 'length']]
                    ]
                ]);
                Z([3, 'p3']);
                Z([[6], [[7], [3, 'baseList']], [3, 'length']]);
                Z([[6], [[7], [3, 'coreList']], [3, 'length']]);
                Z([[6], [[7], [3, 'serviceList']], [3, 'length']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'currentTab']],
                        [[6], [[7], [3, 'TAB']], [3, 'HELPSELL']]
                    ],
                    [[7], [3, 'showXcQR']]
                ]);
                Z([3, 'handleQrClick']);
                Z([3, 'aiy g1_']);
                Z([3, 'wx/8717']);
                Z([3, 'g2b']);
                Z([
                    a,
                    [3, 'aiy e0o '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'currentTab']],
                            [[6], [[7], [3, 'TAB']], [3, 'SELF']]
                        ],
                        [1, 'g2d'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'currentTab']],
                        [[6], [[7], [3, 'TAB']], [3, 'SELF']]
                    ],
                    [[7], [3, 'FULL_HEIGHT']],
                    [1, '']
                ]);
                Z([[7], [3, 'isBrand']]);
                Z([3, 'f8f']);
                Z([3, 'g11']);
                Z([3, 'oj']);
                Z([[6], [[7], [3, 'item']], [3, 'remark']]);
                Z([3, 'wx/297a']);
                Z([3, 'adj']);
                Z([[6], [[7], [3, 'captainData']], [3, 'position']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSelf']]
                ]);
                Z([3, 'handleSubscribeChange']);
                Z([[6], [[7], [3, 'captainData']], [3, 'subscribed']]);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([3, '0']);
                Z([[7], [3, 'userNo']]);
                Z([
                    [2, '!'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'captainData']], [3, 'subscribed']],
                        [
                            [2, '?:'],
                            [[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']],
                            [
                                [2, '==='],
                                [[7], [3, 'lockSubStatusVal']],
                                [[6], [[7], [3, 'SUBSCRIBE_STATUS']], [3, 'ACCEPT']]
                            ],
                            [1, true]
                        ]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'currentTab']],
                    [[6], [[7], [3, 'TAB']], [3, 'SELF']]
                ]);
                Z([3, 'c0z']);
                Z(z[6]);
                Z([3, 'h']);
                Z(z[40]);
                Z(z[41]);
                Z(z[42]);
                Z(z[43]);
                Z(z[44]);
                Z(z[45]);
                Z(z[46]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'currentTab']],
                        [[6], [[7], [3, 'TAB']], [3, 'SELF']]
                    ],
                    [[7], [3, 'selfTextImg']],
                    [[7], [3, 'textImg']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'DESCRIBE']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'POSTER']]
                ]);
                Z([3, 'handlePreviewPoster']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'contentList']], [1, 0]]);
                Z([3, 'widthFix']);
                Z([1, 972]);
                Z(z[62]);
                Z([3, 'g2h']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'THUMBNAIL']]
                ]);
                Z([3, 'g2f g2g']);
                Z([3, 'imgIndex']);
                Z([3, 'imgItem']);
                Z([[6], [[7], [3, 'item']], [3, 'contentList']]);
                Z([3, '*this']);
                Z([3, 'handlePreviewImage']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'imgItem']]);
                Z([3, 'aspectFill']);
                Z([1, 306]);
                Z(z[75]);
                Z([3, 'g2i g2j']);
                Z([
                    [2, '==='],
                    [
                        [2, '%'],
                        [
                            [2, '+'],
                            [[6], [[6], [[7], [3, 'item']], [3, 'contentList']], [3, 'length']],
                            [1, 1]
                        ],
                        [1, 3]
                    ],
                    [1, 0]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'VIDEO']]
                ]);
                Z([3, 'playEnded']);
                Z([3, 'playVideo']);
                Z([[6], [[7], [3, 'item']], [3, 'cover']]);
                Z(z[74]);
                Z([
                    [2, '==='],
                    [[7], [3, 'currentPlayingIdx']],
                    [[7], [3, 'index']]
                ]);
                Z(z[62]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'LABEL']]
                ]);
                Z(z[2]);
                Z([3, '138']);
                Z([3, 'ha']);
                Z(z[2]);
                Z([[7], [3, 'isPreviewModify']]);
                Z([[7], [3, 'isSelf']]);
                Z([3, 'pg']);
                Z(z[47]);
                Z([3, 'handleImpr']);
                Z([[6], [[7], [3, 'trackingData']], [3, 'bSelfShareEle']]);
                Z(z[47]);
                Z(z[97]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'lookActSelfEle']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'cSelfShareEle']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'showApplyHelpSell']],
                    [[7], [3, 'isApplying']]
                ]);
                Z([[7], [3, 'isHelpSell']]);
                Z([[7], [3, 'auditHelpSell']]);
                Z([3, 'bC']);
                Z([3, 'handleApplyHelpSellSubmit']);
                Z([[7], [3, 'captainData']]);
                Z([[7], [3, 'recommendHelpSellDialogVisible']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'handleShareRecommend']);
                Z([3, 'recommendHelpSellDialogVisible']);
                Z(z[108]);
                Z([[7], [3, 'recCommRate']]);
                Z(z[109]);
                Z([3, 'hideSharePanel']);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'showSharePanel']]);
                Z([[6], [[7], [3, 'shareParams']], [3, 'shareScene']]);
                Z([[7], [3, 'showPublicPraise']]);
                Z([3, 'handleShowPublicPraise']);
                Z([[7], [3, 'supplyRepuInfo']]);
                Z([[7], [3, 'showXcDialog']]);
                Z([3, 'close']);
                Z([1, false]);
                Z(z[63]);
                Z([[6], [[7], [3, 'xcInfo']], [3, 'qrCode']]);
                Z([3, 'ak0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_29 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_29 = true;
        var x = ['./packageToC/pages/helpSellIntroduceToC/helpSellIntroduceToC.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_29_1();
            var o8PB = _n('r');
            _rz(z, o8PB, 'style', 0, e, s, gg);
            var tCQB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o8PB, tCQB);
            var eDQB = _n('v');
            var bEQB = _v();
            _(eDQB, bEQB);
            if (_oz(z, 2, e, s, gg)) {
                bEQB.wxVkey = 1;
            }
            var oFQB = _v();
            _(eDQB, oFQB);
            if (_oz(z, 3, e, s, gg)) {
                oFQB.wxVkey = 1;
                var cJQB = _n('v');
                _rz(z, cJQB, 'class', 4, e, s, gg);
                var oLQB = _n('v');
                _rz(z, oLQB, 'class', 5, e, s, gg);
                var oNQB = _mz(z, 'a', ['src', 6, 'vClass', 1], [], e, s, gg);
                _(oLQB, oNQB);
                var cMQB = _v();
                _(oLQB, cMQB);
                if (_oz(z, 8, e, s, gg)) {
                    cMQB.wxVkey = 1;
                }
                cMQB.wxXCkey = 1;
                _(cJQB, oLQB);
                var hKQB = _v();
                _(cJQB, hKQB);
                if (_oz(z, 9, e, s, gg)) {
                    hKQB.wxVkey = 1;
                    var lOQB = _n('v');
                    _rz(z, lOQB, 'class', 10, e, s, gg);
                    var aPQB = _n('v');
                    _rz(z, aPQB, 'class', 11, e, s, gg);
                    var tQQB = _mz(z, 'a', ['mode', 12, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(aPQB, tQQB);
                    var eRQB = _mz(z, 'a', ['src', 15, 'vClass', 1], [], e, s, gg);
                    _(aPQB, eRQB);
                    _(lOQB, aPQB);
                    var bSQB = _mz(z, 'v', ['catchtap', 17, 'class', 1], [], e, s, gg);
                    var oTQB = _v();
                    _(bSQB, oTQB);
                    if (_oz(z, 19, e, s, gg)) {
                        oTQB.wxVkey = 1;
                    }
                    oTQB.wxXCkey = 1;
                    _(lOQB, bSQB);
                    _(hKQB, lOQB);
                }
                hKQB.wxXCkey = 1;
                hKQB.wxXCkey = 3;
                _(oFQB, cJQB);
            }
            var xGQB = _v();
            _(eDQB, xGQB);
            if (_oz(z, 20, e, s, gg)) {
                xGQB.wxVkey = 1;
                var xUQB = _n('v');
                _rz(z, xUQB, 'class', 21, e, s, gg);
                var oVQB = _v();
                _(xUQB, oVQB);
                if (_oz(z, 22, e, s, gg)) {
                    oVQB.wxVkey = 1;
                }
                var fWQB = _v();
                _(xUQB, fWQB);
                if (_oz(z, 23, e, s, gg)) {
                    fWQB.wxVkey = 1;
                }
                var cXQB = _v();
                _(xUQB, cXQB);
                if (_oz(z, 24, e, s, gg)) {
                    cXQB.wxVkey = 1;
                }
                oVQB.wxXCkey = 1;
                fWQB.wxXCkey = 1;
                cXQB.wxXCkey = 1;
                _(xGQB, xUQB);
            }
            var oHQB = _v();
            _(eDQB, oHQB);
            if (_oz(z, 25, e, s, gg)) {
                oHQB.wxVkey = 1;
                var hYQB = _mz(z, 'v', ['bindtap', 26, 'class', 1], [], e, s, gg);
                var oZQB = _mz(z, 'a', ['src', 28, 'vClass', 1], [], e, s, gg);
                _(hYQB, oZQB);
                _(oHQB, hYQB);
            }
            var c1QB = _mz(z, 'v', ['class', 30, 'style', 1], [], e, s, gg);
            var o2QB = _v();
            _(c1QB, o2QB);
            if (_oz(z, 32, e, s, gg)) {
                o2QB.wxVkey = 1;
                var l3QB = _n('v');
                _rz(z, l3QB, 'class', 33, e, s, gg);
                var t5QB = _n('v');
                _rz(z, t5QB, 'class', 34, e, s, gg);
                var b7QB = _n('v');
                _rz(z, b7QB, 'class', 35, e, s, gg);
                var o8QB = _v();
                _(b7QB, o8QB);
                if (_oz(z, 36, e, s, gg)) {
                    o8QB.wxVkey = 1;
                }
                var x9QB = _mz(z, 'a', ['src', 37, 'vClass', 1], [], e, s, gg);
                _(b7QB, x9QB);
                o8QB.wxXCkey = 1;
                _(t5QB, b7QB);
                var e6QB = _v();
                _(t5QB, e6QB);
                if (_oz(z, 39, e, s, gg)) {
                    e6QB.wxVkey = 1;
                }
                e6QB.wxXCkey = 1;
                _(l3QB, t5QB);
                var a4QB = _v();
                _(l3QB, a4QB);
                if (_oz(z, 40, e, s, gg)) {
                    a4QB.wxVkey = 1;
                    var o0QB = _mz(z, 'bp', ['bind:onSubscribeChange', 41, 'isFollow', 1, 'locationSubscribeMessage', 2, 'useExternal', 3, 'userNo', 4], [], e, s, gg);
                    var fARB = _v();
                    _(o0QB, fARB);
                    if (_oz(z, 46, e, s, gg)) {
                        fARB.wxVkey = 1;
                    }
                    fARB.wxXCkey = 1;
                    _(a4QB, o0QB);
                }
                a4QB.wxXCkey = 1;
                a4QB.wxXCkey = 3;
                _(o2QB, l3QB);
            } else if (_oz(z, 47, e, s, gg)) {
                o2QB.wxVkey = 2;
                var cBRB = _n('v');
                _rz(z, cBRB, 'class', 48, e, s, gg);
                var oDRB = _mz(z, 'a', ['src', 49, 'vClass', 1], [], e, s, gg);
                _(cBRB, oDRB);
                var hCRB = _v();
                _(cBRB, hCRB);
                if (_oz(z, 51, e, s, gg)) {
                    hCRB.wxVkey = 1;
                    var cERB = _mz(z, 'bp', ['bind:onSubscribeChange', 52, 'isFollow', 1, 'locationSubscribeMessage', 2, 'useExternal', 3, 'userNo', 4], [], e, s, gg);
                    var oFRB = _v();
                    _(cERB, oFRB);
                    if (_oz(z, 57, e, s, gg)) {
                        oFRB.wxVkey = 1;
                    }
                    oFRB.wxXCkey = 1;
                    _(hCRB, cERB);
                }
                hCRB.wxXCkey = 1;
                hCRB.wxXCkey = 3;
                _(o2QB, cBRB);
            } else {
                o2QB.wxVkey = 3;
            }
            var lGRB = _v();
            _(c1QB, lGRB);
            var aHRB = function (eJRB, tIRB, bKRB, gg) {
                var xMRB = _v();
                _(bKRB, xMRB);
                if (_oz(z, 59, eJRB, tIRB, gg)) {
                    xMRB.wxVkey = 1;
                } else if (_oz(z, 60, eJRB, tIRB, gg)) {
                    xMRB.wxVkey = 2;
                    var cPRB = _mz(z, 'a', ['bindtap', 61, 'data-src', 1, 'mode', 2, 'resizeMaxWidth', 3, 'src', 4, 'vClass', 5], [], eJRB, tIRB, gg);
                    _(xMRB, cPRB);
                } else if (_oz(z, 67, eJRB, tIRB, gg)) {
                    xMRB.wxVkey = 3;
                    var hQRB = _n('v');
                    _rz(z, hQRB, 'class', 68, eJRB, tIRB, gg);
                    var cSRB = _v();
                    _(hQRB, cSRB);
                    var oTRB = function (aVRB, lURB, tWRB, gg) {
                        var bYRB = _mz(z, 'a', ['bindtap', 73, 'data-index', 1, 'data-src', 2, 'mode', 3, 'resizeWidth', 4, 'src', 5, 'vClass', 6], [], aVRB, lURB, gg);
                        _(tWRB, bYRB);
                        return tWRB;
                    };
                    cSRB.wxXCkey = 4;
                    _2z(z, 71, oTRB, eJRB, tIRB, gg, cSRB, 'imgItem', 'imgIndex', '*this');
                    var oRRB = _v();
                    _(hQRB, oRRB);
                    if (_oz(z, 80, eJRB, tIRB, gg)) {
                        oRRB.wxVkey = 1;
                    }
                    oRRB.wxXCkey = 1;
                    _(xMRB, hQRB);
                }
                var oNRB = _v();
                _(bKRB, oNRB);
                if (_oz(z, 81, eJRB, tIRB, gg)) {
                    oNRB.wxVkey = 1;
                    var oZRB = _mz(z, 'k', ['bind:onPlayEnded', 82, 'bind:onPlayVideo', 1, 'cover', 2, 'data-idx', 3, 'playing', 4, 'url', 5], [], eJRB, tIRB, gg);
                    _(oNRB, oZRB);
                }
                var fORB = _v();
                _(bKRB, fORB);
                if (_oz(z, 88, eJRB, tIRB, gg)) {
                    fORB.wxVkey = 1;
                }
                xMRB.wxXCkey = 1;
                xMRB.wxXCkey = 3;
                xMRB.wxXCkey = 3;
                oNRB.wxXCkey = 1;
                oNRB.wxXCkey = 3;
                fORB.wxXCkey = 1;
                return bKRB;
            };
            lGRB.wxXCkey = 4;
            _2z(z, 58, aHRB, e, s, gg, lGRB, 'item', 'index', '');
            o2QB.wxXCkey = 1;
            o2QB.wxXCkey = 3;
            o2QB.wxXCkey = 3;
            _(eDQB, c1QB);
            var fIQB = _v();
            _(eDQB, fIQB);
            if (_oz(z, 89, e, s, gg)) {
                fIQB.wxVkey = 1;
            }
            var x1RB = _n('t');
            _rz(z, x1RB, 'deltaHeight', 90, e, s, gg);
            _(eDQB, x1RB);
            bEQB.wxXCkey = 1;
            oFQB.wxXCkey = 1;
            oFQB.wxXCkey = 3;
            xGQB.wxXCkey = 1;
            oHQB.wxXCkey = 1;
            oHQB.wxXCkey = 3;
            fIQB.wxXCkey = 1;
            _(o8PB, eDQB);
            var o2RB = _n('v');
            _rz(z, o2RB, 'class', 91, e, s, gg);
            var f3RB = _v();
            _(o2RB, f3RB);
            if (_oz(z, 92, e, s, gg)) {
                f3RB.wxVkey = 1;
            }
            var c4RB = _v();
            _(o2RB, c4RB);
            if (_oz(z, 93, e, s, gg)) {
                c4RB.wxVkey = 1;
            } else if (_oz(z, 94, e, s, gg)) {
                c4RB.wxVkey = 2;
                var h5RB = _n('v');
                _rz(z, h5RB, 'class', 95, e, s, gg);
                var o6RB = _v();
                _(h5RB, o6RB);
                if (_oz(z, 96, e, s, gg)) {
                    o6RB.wxVkey = 1;
                    var c7RB = _mz(z, 'e', ['bind:onImpr', 97, 'data-sn', 1], [], e, s, gg);
                    _(o6RB, c7RB);
                } else {
                    o6RB.wxVkey = 2;
                }
                o6RB.wxXCkey = 1;
                o6RB.wxXCkey = 3;
                _(c4RB, h5RB);
            } else if (_oz(z, 99, e, s, gg)) {
                c4RB.wxVkey = 3;
                var o8RB = _mz(z, 'e', ['bind:onImpr', 100, 'data-sn', 1, 'data-sn2', 2], [], e, s, gg);
                _(c4RB, o8RB);
            } else if (_oz(z, 103, e, s, gg)) {
                c4RB.wxVkey = 4;
            } else if (_oz(z, 104, e, s, gg)) {
                c4RB.wxVkey = 5;
            } else {
                c4RB.wxVkey = 6;
            }
            var l9RB = _n('t');
            _(o2RB, l9RB);
            f3RB.wxXCkey = 1;
            c4RB.wxXCkey = 1;
            c4RB.wxXCkey = 3;
            c4RB.wxXCkey = 3;
            _(o8PB, o2RB);
            var c9PB = _v();
            _(o8PB, c9PB);
            if (_oz(z, 105, e, s, gg)) {
                c9PB.wxVkey = 1;
                var a0RB = _mz(z, 'ea', ['isFromApplyHelpSell', -1, 'bind:close', 106, 'bind:submit', 1, 'organizer', 2], [], e, s, gg);
                _(c9PB, a0RB);
            }
            var o0PB = _v();
            _(o8PB, o0PB);
            if (_oz(z, 109, e, s, gg)) {
                o0PB.wxVkey = 1;
                var tASB = _mz(
                    z,
                    'en',
                    ['bind:close', 110, 'bind:openRecommendHelpSellSharePanel', 1, 'data-path', 2, 'owner', 3, 'recommendCommissionRate', 4, 'show', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(o0PB, tASB);
            }
            var eBSB = _mz(z, 'eu', ['newVersion', -1, 'bind:close', 116, 'shareParams', 1, 'show', 2, 'type', 3], [], e, s, gg);
            _(o8PB, eBSB);
            var lAQB = _v();
            _(o8PB, lAQB);
            if (_oz(z, 120, e, s, gg)) {
                lAQB.wxVkey = 1;
                var bCSB = _mz(z, 'eb', ['bind:close', 121, 'publicPraiseInfo', 1], [], e, s, gg);
                _(lAQB, bCSB);
            }
            var aBQB = _v();
            _(o8PB, aBQB);
            if (_oz(z, 123, e, s, gg)) {
                aBQB.wxVkey = 1;
                var oDSB = _mz(z, 'c', ['bind:close', 124, 'showClose', 1], [], e, s, gg);
                var xESB = _mz(z, 'a', ['mode', 126, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(oDSB, xESB);
                _(aBQB, oDSB);
            }
            c9PB.wxXCkey = 1;
            c9PB.wxXCkey = 3;
            o0PB.wxXCkey = 1;
            o0PB.wxXCkey = 3;
            lAQB.wxXCkey = 1;
            lAQB.wxXCkey = 3;
            aBQB.wxXCkey = 1;
            aBQB.wxXCkey = 3;
            _(r, o8PB);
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
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx14_XC_29';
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
    $gwx14_XC_29();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/helpSellIntroduceToC/helpSellIntroduceToC.wxml'] = [$gwx14_XC_29, './packageToC/pages/helpSellIntroduceToC/helpSellIntroduceToC.wxml'];
} else {
    __wxAppCode__['packageToC/pages/helpSellIntroduceToC/helpSellIntroduceToC.wxml'] = $gwx14_XC_29('./packageToC/pages/helpSellIntroduceToC/helpSellIntroduceToC.wxml');
}
__wxRoute = 'packageToC/pages/helpSellIntroduceToC/helpSellIntroduceToC';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/helpSellIntroduceToC/helpSellIntroduceToC.js';
define(
    'packageToC/pages/helpSellIntroduceToC/helpSellIntroduceToC.js',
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
        var r = require('../../$/b8');
        var i = require('../../$/a5');
        var s = require('../../$/gx');
        var n = require('../../$/gv');
        var o = require('../../$/gw');
        var l = require('../../$/ki');
        var u = require('../../$/bh');
        var c = (0, a._)(function (e) {
            return (0, a.b)({
                url: '/api/ktt_gateway/ws_user/mmxc_qr_code_check',
                $c: true,
                $s: true,
                data: {
                    ownerUserNo: e
                }
            }).catch(a.e);
        });
        var h = {
            recommendBtnEle: 5333237,
            applyBtnEle: 5333236,
            lookActEle: 5333235,
            bSelfShareEle: 5580896,
            cSelfShareEle: 5581109,
            lookActSelfEle: 5580897
        };
        var p = {
            SELF: 1,
            HELPSELL: 2
        };
        var d = t(
            t({}, p.SELF, {
                label: '团长介绍'
            }),
            p.HELPSELL,
            {
                label: '帮卖介绍'
            }
        );
        var S = 'min-height: calc(100vh - ' + (0, a.H)().navBarHeight + 'px - 140rpx - env(safe-area-inset-bottom));';
        (0, i.p)({
            mixins: [
                (function (t) {
                    var { data: a, methods: r } = t;
                    return e(
                        {
                            data: a
                        },
                        r
                    );
                })(r.b),
                a.gl,
                a.gf,
                a.gm,
                u.h,
                a.g0
            ],
            pageProperties: {
                page_sn: '87403',
                page_name: 'ktt_help_sell_introduce_to_c'
            },
            withTicket: true,
            data: {
                trackingData: h,
                introShowType: o.I.HELPSELL,
                SUBSCRIBE_STATUS: a.cl,
                TAB: p,
                TAB_MAP: d,
                tabList: [],
                currentTab: p.HELPSELL,
                IntroMediaType: s.I,
                isSelf: false,
                showSharePanel: false,
                isPreviewModify: false,
                $gray: {
                    locationSubscribeMessage: false
                },
                captainData: {
                    userName: ''
                },
                wordMouthInfo: {
                    subType: 65
                },
                shareParams: {},
                captainIntroScene: '',
                MARK_OTHER_INFO: a.cp,
                isApplying: false,
                isHelpSell: false,
                recCommRate: 0,
                recommendHelpSellDialogVisible: false,
                showApplyHelpSell: false,
                canRec: false,
                textImg: [],
                supplyRepuInfo: {},
                selfTextImg: [],
                currentPlayingIdx: -1,
                hideRecommendBtn: false,
                showXcQR: false,
                xcInfo: {
                    qrCode: 'https://promotion.pddpic.com/promo/ktt/wx/38b0.png.slim.png'
                },
                showXcDialog: false,
                lockSubStatusVal: '',
                FULL_HEIGHT: S
            },
            onLoad() {
                var { user_no: e, is_brand: t, avatar: a, is_preview_modify: r, intro_show_type: i, hide_recommend_btn: s } = this.$query;
                var n = +i || o.I.HELPSELL;
                this.setData({
                    userNo: e,
                    avatar: a,
                    isBrand: t,
                    isPreviewModify: r,
                    introShowType: n,
                    hideRecommendBtn: !!s
                });
                var l = r ? '介绍预览' : '介绍';
                switch (n) {
                    case o.I.BOTH:
                        this.setData({
                            tabList: [p.SELF, p.HELPSELL],
                            currentTab: p.SELF,
                            pageTitle: '团长/帮卖' + l
                        });
                        this.loadSelfIntroduce();
                        this.loadHelpSellIntroduce();
                        break;
                    case o.I.SELF:
                        this.setData({
                            tabList: [p.SELF],
                            currentTab: p.SELF,
                            pageTitle: '团长' + l
                        });
                        this.loadSelfIntroduce();
                        break;
                    case o.I.HELPSELL:
                        this.setData({
                            tabList: [p.HELPSELL],
                            currentTab: p.HELPSELL,
                            pageTitle: '帮卖' + l
                        });
                        uni.setBackgroundColor({
                            backgroundColor: '#F5F5F5'
                        });
                        this.loadHelpSellIntroduce();
                }
                if (n !== o.I.HELPSELL) {
                    this.markHasShowCount(e);
                }
            },
            onShow() {
                if (this.hasShow) {
                    this.ax();
                }
            },
            markHasShowCount(e) {
                a.w
                    .getStorage({
                        key: '7_' + e
                    })
                    .then(function (t) {
                        var { data: r } = void 0 === t ? {} : t;
                        r++;
                        a.w.setStorage({
                            key: '7_' + e,
                            data: r
                        });
                    })
                    .catch(() => {
                        a.w.setStorage({
                            key: '7_' + e,
                            data: 1
                        });
                    });
            },
            hideSharePanel() {
                this.setData({
                    showSharePanel: false
                });
            },
            onShareAppMessage(t) {
                var { type: r } = (0, a.g)(t);
                var { user_no: i } = this.$query;
                var { currentTab: s, isSelf: n } = this;
                var l = s === p.SELF ? o.I.SELF : o.I.HELPSELL;
                var u = {
                    path: a.L.helpSellIntroduceToC,
                    params: {
                        user_no: i,
                        intro_show_type: l
                    }
                };
                if (!r) {
                    var c = 2;
                    var h = 39;
                    n || ((c = 3), (h = 20));
                    r = s === p.SELF ? c : h;
                }
                return this.$share({
                    type: r,
                    defaultShareInfo: e(
                        {
                            imageUrl: a.et,
                            title: '我发现了一个超好的商品，快来看看吧~'
                        },
                        u
                    )
                });
            },
            initRecCommShare() {
                var { user_no: e } = this.$query;
                var { isSelf: t } = this;
                var r = {
                    shareScene: 20,
                    path: t ? a.L.helpSellIntroduceToC : a.L.captain,
                    ownerUserNo: e,
                    params: {
                        user_no: e,
                        paramsFromServer: ['ticket']
                    }
                };
                this.setData({
                    shareParams: r
                });
            },
            handleSubscribeChange(e) {
                var { captainData: t } = this;
                t.subscribed = !t.subscribed;
                this.setData({
                    captainData: t
                });
            },
            initSelfShare() {
                var e = this.$query.user_no;
                var { currentTab: t, isSelf: r } = this;
                if (t === p.SELF) {
                    var i = 2;
                    r || (i = 3);
                    this.setData({
                        captainIntroScene: i
                    });
                    this.$prepareShare(
                        {
                            cardMsgFromServer: {
                                shareScene: i,
                                ownerUserNo: e,
                                path: a.L.helpSellIntroduceToC,
                                params: {
                                    user_no: e,
                                    intro_show_type: o.I.SELF
                                }
                            }
                        },
                        i
                    );
                } else {
                    var s = {
                        shareScene: 39,
                        path: a.L.helpSellIntroduceToC,
                        params: {
                            user_no: e,
                            intro_show_type: o.I.HELPSELL
                        }
                    };
                    this.$prepareShare(
                        {
                            cardMsgFromServer: s
                        },
                        s.shareScene
                    );
                    this.setData({
                        shareParams: s
                    });
                }
            },
            loadSelfIntroduce() {
                var { userNo: e, isPreviewModify: t } = this;
                this.$baseRequest({
                    url: t ? '/api/ktt_gateway/user/setting/captain_intro/query' : '/api/ktt_gateway/user/business/captain_intro/query',
                    convertToCamel: true,
                    convertRequestToSnake: true,
                    data: {
                        userNo: e
                    }
                })
                    .then((r) => {
                        var { textImg: i, nickname: s, position: n, isSelfVision: o, remark: l, avatar: u, mainCategory: c = [], subscribed: h } = (r || {}).result || {};
                        t ? (0, a.g2)() : (this.initSelfShare(), (0, a.g4)());
                        this.setData({
                            captainData: {
                                userName: s,
                                userNo: e,
                                subscribed: h,
                                position: n,
                                avatar: u,
                                mainCategory: c,
                                remark: l
                            },
                            selfTextImg: i,
                            isSelf: o
                        });
                        this.$impr({
                            page_el_sn: '5580892',
                            extParams: {
                                introduce_type: '团长介绍'
                            }
                        });
                    })
                    .catch(this.catchIntroduceLoader);
            },
            loadHelpSellIntroduce() {
                var { userNo: t, isPreviewModify: r } = this;
                this.initAlbumQR();
                this.$baseRequest({
                    url: r ? '/api/ktt_gateway/user/setting/supply_intro/query' : '/api/ktt_gateway/user/business/supply_intro/query',
                    convertToCamel: true,
                    convertRequestToSnake: true,
                    data: {
                        userNo: t
                    }
                })
                    .then((i) => {
                        var {
                            result: {
                                supplyIntroDataOption: s = [],
                                textImg: n,
                                showApplyHelpSell: o,
                                applyAuditStatus: l,
                                nickname: u,
                                mainCategory: c,
                                isHelpSell: h,
                                position: p,
                                avatar: d,
                                subscribed: S,
                                recCommRate: m,
                                isSelfVision: g,
                                allowApplyHelpSellEnable: f,
                                supplyRepuInfo: _,
                                remark: y,
                                canRec: v
                            }
                        } = i;
                        g ? (this.initSelfShare(), (0, a.g4)()) : m && h ? (this.initRecCommShare(), (0, a.g2)()) : (0, a.g2)();
                        var b = {};
                        if (_ && _.marked) {
                            var { posEvalRto: L = 0, shpRto: w = 0, weightedCrtAfsRto: I = 0 } = _;
                            b.supplyRepuInfo = e(
                                e({}, _),
                                {},
                                {
                                    posEvalRto: (100 * L).toFixed(1),
                                    shpRto: (100 * w).toFixed(1),
                                    weightedCrtAfsRto: parseFloat((100 * I).toFixed(1)),
                                    isComputed: true,
                                    nickname: u
                                }
                            );
                        }
                        this.cr(s);
                        this.setData(
                            e(
                                {
                                    captainData: {
                                        userName: u,
                                        userNo: t,
                                        position: p,
                                        avatar: d,
                                        subscribed: S,
                                        mainCategory: c,
                                        remark: y
                                    },
                                    textImg: n,
                                    isHelpSell: h,
                                    recCommRate: m / 1000,
                                    allowApplyHelpSellEnable: f,
                                    isSelf: g,
                                    isPreviewModify: r,
                                    showApplyHelpSell: !r && o,
                                    isApplying: !r && 0 === l,
                                    canRec: v
                                },
                                b
                            )
                        );
                        this.$impr({
                            page_el_sn: '5580892',
                            extParams: {
                                introduce_type: '帮卖介绍'
                            }
                        });
                        this.addRecImpr();
                    })
                    .catch(this.catchIntroduceLoader);
            },
            addRecImpr() {
                var { isHelpSell: e, recCommRate: t, hideRecommendBtn: a, showRecEntry: r } = this;
                if (e && t && !a && r) {
                    this.$impr({
                        page_el_sn: h.recommendBtnEle
                    });
                }
            },
            getShowHelpSellAlbumQR: function () {
                var that = this;
                return (0, a.f)(
                    (0, a.o)(
                        function () {
                            return (0, a.f)(that.getCloudStorage(71));
                        },
                        function () {
                            return null;
                        }
                    )
                );
            },
            initAlbumQR: (0, a._)(function () {
                var e;
                var t;
                var that = this;
                var { isSelf: i } = that;
                return (0, a.D)(function () {
                    if (i) {
                        that.setData({
                            isSelf: true
                        });
                        return (0, a.A)(l.c, function (t) {
                            return (0, a.D)(function () {
                                if (null === (e = null == t ? void 0 : t.result) || void 0 === e ? void 0 : e.isMmxcUser) {
                                    return (0, a.f)(that.getShowHelpSellAlbumQR(), function (e) {
                                        that.setData({
                                            hasRegisteredAlbum: true,
                                            showXcQR: e
                                        });
                                        that.initXcHelpSellShareInfo();
                                    });
                                }
                            });
                        });
                    }
                    var s = that.$query.user_no;
                    return (0, a.D)(function () {
                        if (s) {
                            return (0, a.f)(c(s), function (e) {
                                if (null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.canShow) {
                                    that.initXcHelpSellShareInfo();
                                    that.setData({
                                        showXcQR: true
                                    });
                                }
                            });
                        }
                    });
                });
            }),
            initXcHelpSellShareInfo: (0, a._)(function () {
                var t;
                var r;
                var that = this;
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, a.jc),
                                {},
                                {
                                    data: {
                                        shareScene: 83,
                                        shareType: 1,
                                        ownerUserNo: that.$query.user_no
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (e) {
                        if (null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.imageUrl) {
                            that.setData({
                                xcInfo: {
                                    qrCode: null === (r = null == e ? void 0 : e.result) || void 0 === r ? void 0 : r.imageUrl
                                }
                            });
                        }
                    }
                );
            }),
            catchIntroduceLoader: (0, a._)(function (e) {
                var that = this;
                return (function () {
                    if (e && [44012, 44013].includes(e.error_code)) {
                        return (0, a.f)(
                            (0, a.aj)({
                                title: 44012 === e.error_code ? '抱歉该介绍仅' + (that.currentTab === p.SELF ? '普通团员（非帮卖）' : '团长') + '可见~' : '团长尚未发布介绍页',
                                duration: 1000
                            }),
                            function () {
                                that.$query.need_back
                                    ? (0, a.dy)()
                                    : (0, a.dz)({
                                          url: a.L.captain,
                                          params: {
                                              user_no: that.$query.user_no
                                          }
                                      });
                            }
                        );
                    }
                })();
            }),
            handleTabSelect(e) {
                var { value: t } = (0, a.g)(e);
                if (t !== this.currentTab) {
                    this.setData({
                        currentTab: t
                    });
                    this.initSelfShare();
                }
            },
            handlePreviewPoster(e) {
                var { textImg: t, selfTextImg: r, currentTab: i } = this;
                var { src: n } = (0, a.g)(e);
                a.w.previewImage({
                    current: (0, a.$)(n),
                    urls: (i === p.SELF ? r : t)
                        .filter((e) => e.type === s.I.POSTER)
                        .map((e) => e.contentList[0])
                        .map(a.$)
                });
            },
            handlePreviewImage(e) {
                var { textImg: t, selfTextImg: r, currentTab: i } = this;
                var { src: s, index: n } = (0, a.g)(e);
                a.w.previewImage({
                    current: (0, a.$)(s),
                    urls: (i === p.SELF ? r : t)[n].contentList.map(a.$)
                });
            },
            playEnded(e) {
                this.setData({
                    currentPlayingIdx: -1
                });
            },
            playVideo(e) {
                var t = (0, a.g)(e, 'idx') || 0;
                this.setData({
                    currentPlayingIdx: t
                });
            },
            handleToEdit() {
                var { currentTab: e } = this;
                (0, a.dz)({
                    url: e === p.SELF ? a.L.selfIntroduceSet : a.L.helpSellIntroduce,
                    params: {
                        user_no: this.$query.user_no,
                        is_brand: this.isBrand
                    }
                });
            },
            handleShare() {
                this.setData({
                    showSharePanel: true
                });
            },
            handleViewGroup(e) {
                var t = (0, a.go)() || {};
                var { tracking: r } = (0, a.g)(e);
                if (r) {
                    this.$click({
                        page_el_sn: r
                    });
                }
                [a.f2.page_name, a.f1.page_name].indexOf((0, a.k)(t, 'pageProperties.page_name')) > -1
                    ? (0, a.dy)()
                    : (0, a.O)({
                          url: a.L.captain,
                          params: {
                              user_no: this.$query.user_no
                          }
                      });
            },
            handleSubmit: (0, a._)(function () {
                var that = this;
                var { allowApplyHelpSellEnable: r, recCommRate: i, textImg: s, selfTextImg: o, currentTab: l } = that;
                var [u, c, h] =
                    l === p.SELF
                        ? [
                              '/api/ktt_gateway/user/setting/captain_intro/modify',
                              {
                                  introStatus: n.E.COMPLETE,
                                  textImg: o
                              },
                              that.loadSelfIntroduce
                          ]
                        : [
                              '/api/ktt_gateway/user/setting/supply_intro/modify',
                              e(
                                  e(
                                      {
                                          allowApplyHelpSellEnable: r
                                      },
                                      that.cq()
                                  ),
                                  {},
                                  {
                                      recCommRate: Math.round(1000 * i),
                                      supplyIntroStatus: n.E.COMPLETE,
                                      textImg: s
                                  }
                              ),
                              that.loadHelpSellIntroduce
                          ];
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: u,
                            convertToCamel: true,
                            convertRequestToSnake: true,
                            data: c
                        })
                        .catch(a.e),
                    function (e) {
                        if (e && e.result) {
                            (0, a.h)({
                                title: '发布成功'
                            });
                            that.setData({
                                isPreviewModify: false
                            });
                            if (h) {
                                h();
                            }
                        }
                    }
                );
            }),
            showRecommendHelpSellDialog(e) {
                this.$click({
                    page_el_sn: h.recommendBtnEle
                });
                this.setDataBooleanChange(e);
            },
            handleApplyHelpSellSubmit() {
                this.setData({
                    showApplyHelpSell: false,
                    isApplying: true
                });
            },
            handleShareRecommend(e) {
                this.setDataBooleanChange(e);
                this.setData({
                    showSharePanel: true
                });
            },
            handleImpr(e) {
                var { sn: t, sn2: r } = (0, a.g)(e);
                this.$impr({
                    page_el_sn: t
                });
                if (r) {
                    this.$impr({
                        page_el_sn: r
                    });
                }
            },
            handleShowPublicPraise() {
                this.setData({
                    showPublicPraise: !this.showPublicPraise
                });
            },
            handleQrClick() {
                this.setData({
                    showXcDialog: true
                });
            },
            close() {
                this.setData({
                    showXcDialog: false
                });
            },
            saveImg() {
                var {
                    xcInfo: { qrCode: e }
                } = this;
                (0, a.Q)(e, {
                    successToast: '图片已保存至相册'
                })
                    .then(() => {
                        this.setData({
                            showXcDialog: false
                        });
                    })
                    .catch(a.e);
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/helpSellIntroduceToC/helpSellIntroduceToC.js'
    }
);
require('./packageToC/pages/helpSellIntroduceToC/helpSellIntroduceToC.js');
