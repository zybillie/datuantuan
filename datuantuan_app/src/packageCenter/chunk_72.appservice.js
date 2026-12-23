$gwx8_XC_80 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_80 || [];
        function gz$gwx8_XC_80_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_80_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_80_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_80_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isNewAuth']],
                        [1, ''],
                        [1, '更改']
                    ],
                    [3, '实名认证']
                ]);
                Z([[7], [3, 'showAuthPage']]);
                Z([[7], [3, 'isNewAuth']]);
                Z([3, 'cxq']);
                Z([
                    [2, '==='],
                    [[7], [3, 'authType']],
                    [[6], [[7], [3, 'AUTH_BODY_TYPE']], [3, 'BUSINESS']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'step']],
                    [1, 2]
                ]);
                Z(z[5]);
                Z([3, 'changeValue']);
                Z(z[8]);
                Z([3, 'mobile']);
                Z([[7], [3, 'mobile']]);
                Z([3, 'input']);
                Z([3, 'ash']);
                Z([3, '请输入预留手机号码']);
                Z([3, 'color: #9c9c9c']);
                Z([3, 'typing']);
                Z([3, 'number']);
                Z([
                    [2, '==='],
                    [[7], [3, 'step']],
                    [1, 3]
                ]);
                Z(z[6]);
                Z([3, 'handleSubmitNewAuth']);
                Z([3, '下一步']);
                Z([3, 'checkboxChange']);
                Z([[7], [3, 'kttIsAgree']]);
                Z([3, 'body']);
                Z([3, 'padding: 18rpx 0 0 24rpx']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'step']],
                        [1, 3]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'showFaceDemo']]
                    ]
                ]);
                Z([3, 'handleBackStep']);
                Z([3, 'startFaceVideo']);
                Z([3, '上一步']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'faceDetectStatus']],
                                [1, 'ready']
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'faceDetectStatus']],
                                [1, 'error']
                            ]
                        ],
                        [
                            [2, '==='],
                            [[7], [3, 'readTime']],
                            [1, 0]
                        ]
                    ],
                    [1, ''],
                    [1, 'c95']
                ]);
                Z([
                    a,
                    [3, '认证并提交'],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[7], [3, 'readTime']],
                            [1, 0]
                        ],
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [1, '('],
                                [[7], [3, 'readTime']]
                            ],
                            [1, ')']
                        ],
                        [1, '']
                    ]
                ]);
                Z([3, 'cancel-confirm']);
                Z(z[4]);
                Z([
                    [2, '==='],
                    [[7], [3, 'modifyType']],
                    [[6], [[7], [3, 'FROM_TYPE']], [3, 'PToOldB']]
                ]);
                Z([3, 'submitPToOldBModify']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'shouldLiveness']],
                    [1, '去人脸认证'],
                    [1, '提交']
                ]);
                Z([[7], [3, 'STEP_LIST']]);
                Z([3, 'index']);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'step']],
                    [1, 1]
                ]);
                Z([3, 'crv']);
                Z([
                    [2, '==='],
                    [[7], [3, 'modifyType']],
                    [[6], [[7], [3, 'FROM_TYPE']], [3, 'EToE']]
                ]);
                Z(z[6]);
                Z([
                    [2, '==='],
                    [[7], [3, 'modifyType']],
                    [[6], [[7], [3, 'FROM_TYPE']], [3, 'PToP']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'modifyType']],
                        [[6], [[7], [3, 'FROM_TYPE']], [3, 'PToNewB']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'modifyType']],
                        [[6], [[7], [3, 'FROM_TYPE']], [3, 'BToB']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '==='],
                            [[7], [3, 'modifyType']],
                            [[6], [[7], [3, 'FROM_TYPE']], [3, 'PToE']]
                        ],
                        [
                            [2, '==='],
                            [[7], [3, 'modifyType']],
                            [[6], [[7], [3, 'FROM_TYPE']], [3, 'EToE']]
                        ]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'modifyType']],
                        [[6], [[7], [3, 'FROM_TYPE']], [3, 'BToE']]
                    ]
                ]);
                Z(z[18]);
                Z([3, 'crv c9s']);
                Z([3, 'c9y']);
                Z(z[8]);
                Z([3, 'c9z']);
                Z([3, 'protocolFileType']);
                Z([[6], [[7], [3, 'PROTOCOL_FILE_TYPE']], [3, 'IMG']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'protocolFileType']],
                    [[6], [[7], [3, 'PROTOCOL_FILE_TYPE']], [3, 'IMG']]
                ]);
                Z(z[8]);
                Z(z[51]);
                Z(z[52]);
                Z([[6], [[7], [3, 'PROTOCOL_FILE_TYPE']], [3, 'PDF']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'protocolFileType']],
                    [[6], [[7], [3, 'PROTOCOL_FILE_TYPE']], [3, 'PDF']]
                ]);
                Z(z[59]);
                Z([3, 'uploadPdfProtocol']);
                Z([3, 'c91']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'protocolPdf']],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/4fc0.png.slim.png'],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/bb98.png.slim.png']
                ]);
                Z([3, 'upload-pdf-icon']);
                Z([3, 'c93']);
                Z([3, '协议正面']);
                Z([3, 'handleImgChange']);
                Z([[7], [3, 'bucketTag']]);
                Z([[7], [3, 'protocolFrontImg']]);
                Z([3, 'protocolFrontImg']);
                Z([1, 200]);
                Z([1, 330]);
                Z([3, '协议背面']);
                Z(z[67]);
                Z(z[68]);
                Z([[7], [3, 'protocolBackImg']]);
                Z([3, 'protocolBackImg']);
                Z(z[71]);
                Z(z[72]);
                Z([3, 'wx/56b9']);
                Z(z[40]);
                Z([3, 'handleFirst']);
                Z(z[21]);
                Z(z[6]);
                Z(z[27]);
                Z([3, 'handleModifySubmit']);
                Z(z[29]);
                Z([3, '提交后下一步']);
                Z(z[32]);
                Z(z[27]);
                Z([3, 'submitOmsModify']);
                Z(z[29]);
                Z(z[36]);
                Z(z[32]);
                Z([3, '_wxModal']);
                Z([3, 'wx_confirm_intr_modal']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'hideAuthSignProtocol']);
                Z([3, 'X']);
                Z([[7], [3, 'needCheckItems']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_80_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_80_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_80 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_80 = true;
        var x = ['./packageCenter/pages/modifyRealName/modifyRealName.wxml', 'a/b.wxml', 'a/d.wxml', 'a/a.wxml', 'a/c.wxml', '../../a/a/b.wxml', '../../a/a/a.wxml', 'a/e.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_80_1();
            var eVLC = _n('r');
            _rz(z, eVLC, 'style', 0, e, s, gg);
            var xYLC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eVLC, xYLC);
            var bWLC = _v();
            _(eVLC, bWLC);
            if (_oz(z, 2, e, s, gg)) {
                bWLC.wxVkey = 1;
                var oZLC = _v();
                _(bWLC, oZLC);
                if (_oz(z, 3, e, s, gg)) {
                    oZLC.wxVkey = 1;
                    var f1LC = _n('v');
                    _rz(z, f1LC, 'class', 4, e, s, gg);
                    var c2LC = _v();
                    _(f1LC, c2LC);
                    if (_oz(z, 5, e, s, gg)) {
                        c2LC.wxVkey = 1;
                    }
                    var h3LC = _v();
                    _(f1LC, h3LC);
                    if (_oz(z, 6, e, s, gg)) {
                        h3LC.wxVkey = 1;
                        var c5LC = _v();
                        _(h3LC, c5LC);
                        if (_oz(z, 7, e, s, gg)) {
                            c5LC.wxVkey = 1;
                            var o6LC = e_[x[0]].j;
                            _ic(x[1], e_, x[0], e, s, c5LC, gg);
                            _ic(x[2], e_, x[0], e, s, c5LC, gg);
                            o6LC.pop();
                            o6LC.pop();
                        } else {
                            c5LC.wxVkey = 2;
                            var l7LC = e_[x[0]].j;
                            _ic(x[3], e_, x[0], e, s, c5LC, gg);
                            _ic(x[4], e_, x[0], e, s, c5LC, gg);
                            _ic(x[2], e_, x[0], e, s, c5LC, gg);
                            var a8LC = _mz(
                                z,
                                'f3',
                                [
                                    'focus',
                                    -1,
                                    'bindblur',
                                    8,
                                    'bindinput',
                                    1,
                                    'data-type',
                                    2,
                                    'initValue',
                                    3,
                                    'inputType',
                                    4,
                                    'inputareaClass',
                                    5,
                                    'placeholder',
                                    6,
                                    'placeholderStyle',
                                    7,
                                    'switchType',
                                    8,
                                    'type',
                                    9
                                ],
                                [],
                                e,
                                s,
                                gg
                            );
                            _(c5LC, a8LC);
                            l7LC.pop();
                            l7LC.pop();
                            l7LC.pop();
                        }
                        c5LC.wxXCkey = 1;
                        c5LC.wxXCkey = 3;
                    } else if (_oz(z, 18, e, s, gg)) {
                        h3LC.wxVkey = 2;
                        var t9LC = e_[x[0]].j;
                        _ic(x[5], e_, x[0], e, s, h3LC, gg);
                        _ic(x[6], e_, x[0], e, s, h3LC, gg);
                        t9LC.pop();
                        t9LC.pop();
                    }
                    var o4LC = _v();
                    _(f1LC, o4LC);
                    if (_oz(z, 19, e, s, gg)) {
                        o4LC.wxVkey = 1;
                        var e0LC = _mz(z, 'hw', ['bindconfirm', 20, 'okText', 1], [], e, s, gg);
                        var bAMC = _mz(z, 'bn', ['bind:checkboxChange', 22, 'checked', 1, 'slot', 2, 'wrapStyle', 3], [], e, s, gg);
                        _(e0LC, bAMC);
                        _(o4LC, e0LC);
                    } else if (_oz(z, 26, e, s, gg)) {
                        o4LC.wxVkey = 2;
                        var oBMC = _mz(z, 'hw', ['bindcancel', 27, 'bindconfirm', 1, 'cancelText', 2, 'confirmClass', 3, 'okText', 4, 'type', 5], [], e, s, gg);
                        _(o4LC, oBMC);
                    }
                    c2LC.wxXCkey = 1;
                    h3LC.wxXCkey = 1;
                    h3LC.wxXCkey = 3;
                    o4LC.wxXCkey = 1;
                    o4LC.wxXCkey = 3;
                    o4LC.wxXCkey = 3;
                    _(oZLC, f1LC);
                } else {
                    oZLC.wxVkey = 2;
                    var xCMC = _n('v');
                    _rz(z, xCMC, 'class', 33, e, s, gg);
                    var oDMC = _v();
                    _(xCMC, oDMC);
                    if (_oz(z, 34, e, s, gg)) {
                        oDMC.wxVkey = 1;
                        var fEMC = e_[x[0]].j;
                        _ic(x[1], e_, x[0], e, s, oDMC, gg);
                        _ic(x[2], e_, x[0], e, s, oDMC, gg);
                        var cFMC = _mz(z, 'hw', ['bindconfirm', 35, 'okText', 1], [], e, s, gg);
                        _(oDMC, cFMC);
                        fEMC.pop();
                        fEMC.pop();
                    } else {
                        oDMC.wxVkey = 2;
                        var hGMC = _v();
                        _(oDMC, hGMC);
                        var oHMC = function (oJMC, cIMC, lKMC, gg) {
                            var tMMC = _v();
                            _(lKMC, tMMC);
                            if (_oz(z, 39, oJMC, cIMC, gg)) {
                                tMMC.wxVkey = 1;
                            }
                            tMMC.wxXCkey = 1;
                            return lKMC;
                        };
                        hGMC.wxXCkey = 2;
                        _2z(z, 37, oHMC, e, s, gg, hGMC, 'item', 'index', 'index');
                        var eNMC = _n('v');
                        var bOMC = _v();
                        _(eNMC, bOMC);
                        if (_oz(z, 40, e, s, gg)) {
                            bOMC.wxVkey = 1;
                            var xQMC = _n('v');
                            _rz(z, xQMC, 'class', 41, e, s, gg);
                            var oRMC = e_[x[0]].j;
                            var fSMC = _v();
                            _(xQMC, fSMC);
                            if (_oz(z, 42, e, s, gg)) {
                                fSMC.wxVkey = 1;
                            }
                            _ic(x[7], e_, x[0], e, s, xQMC, gg);
                            fSMC.wxXCkey = 1;
                            oRMC.pop();
                            _(bOMC, xQMC);
                        } else if (_oz(z, 43, e, s, gg)) {
                            bOMC.wxVkey = 2;
                            var cTMC = _v();
                            _(bOMC, cTMC);
                            if (_oz(z, 44, e, s, gg)) {
                                cTMC.wxVkey = 1;
                                var oVMC = e_[x[0]].j;
                                _ic(x[3], e_, x[0], e, s, cTMC, gg);
                                oVMC.pop();
                            } else if (_oz(z, 45, e, s, gg)) {
                                cTMC.wxVkey = 2;
                                var cWMC = e_[x[0]].j;
                                _ic(x[1], e_, x[0], e, s, cTMC, gg);
                                _ic(x[2], e_, x[0], e, s, cTMC, gg);
                                cWMC.pop();
                                cWMC.pop();
                            }
                            var hUMC = _v();
                            _(bOMC, hUMC);
                            if (_oz(z, 46, e, s, gg)) {
                                hUMC.wxVkey = 1;
                                var oXMC = e_[x[0]].j;
                                _ic(x[3], e_, x[0], e, s, hUMC, gg);
                                _ic(x[4], e_, x[0], e, s, hUMC, gg);
                                _ic(x[2], e_, x[0], e, s, hUMC, gg);
                                oXMC.pop();
                                oXMC.pop();
                                oXMC.pop();
                            }
                            cTMC.wxXCkey = 1;
                            hUMC.wxXCkey = 1;
                        } else if (_oz(z, 47, e, s, gg)) {
                            bOMC.wxVkey = 3;
                            var lYMC = _n('v');
                            _rz(z, lYMC, 'class', 48, e, s, gg);
                            var t1MC = _n('v');
                            _rz(z, t1MC, 'class', 49, e, s, gg);
                            var e2MC = _mz(z, 'v', ['bindtap', 50, 'class', 1, 'data-type', 2, 'data-value', 3], [], e, s, gg);
                            var b3MC = _n('m');
                            _rz(z, b3MC, 'select', 54, e, s, gg);
                            _(e2MC, b3MC);
                            _(t1MC, e2MC);
                            var o4MC = _mz(z, 'v', ['bindtap', 55, 'class', 1, 'data-type', 2, 'data-value', 3], [], e, s, gg);
                            var x5MC = _n('m');
                            _rz(z, x5MC, 'select', 59, e, s, gg);
                            _(o4MC, x5MC);
                            _(t1MC, o4MC);
                            _(lYMC, t1MC);
                            var aZMC = _v();
                            _(lYMC, aZMC);
                            if (_oz(z, 60, e, s, gg)) {
                                aZMC.wxVkey = 1;
                                var o6MC = _mz(z, 'v', ['bindtap', 61, 'class', 1], [], e, s, gg);
                                var f7MC = _mz(z, 'a', ['src', 63, 'vClass', 1], [], e, s, gg);
                                _(o6MC, f7MC);
                                _(aZMC, o6MC);
                            } else {
                                aZMC.wxVkey = 2;
                                var c8MC = _n('v');
                                _rz(z, c8MC, 'class', 65, e, s, gg);
                                var h9MC = _mz(
                                    z,
                                    'cr',
                                    ['noProcessUrl', -1, 'addTitle', 66, 'bind:onImgChange', 1, 'bucketTag', 2, 'data', 3, 'data-type', 4, 'itemHeight', 5, 'itemWidth', 6],
                                    [],
                                    e,
                                    s,
                                    gg
                                );
                                _(c8MC, h9MC);
                                var o0MC = _mz(
                                    z,
                                    'cr',
                                    ['noProcessUrl', -1, 'addTitle', 73, 'bind:onImgChange', 1, 'bucketTag', 2, 'data', 3, 'data-type', 4, 'itemHeight', 5, 'itemWidth', 6],
                                    [],
                                    e,
                                    s,
                                    gg
                                );
                                _(c8MC, o0MC);
                                _(aZMC, c8MC);
                            }
                            aZMC.wxXCkey = 1;
                            aZMC.wxXCkey = 3;
                            aZMC.wxXCkey = 3;
                            _(bOMC, lYMC);
                            var cANC = _n('a');
                            _rz(z, cANC, 'src', 80, e, s, gg);
                            _(bOMC, cANC);
                        }
                        var oPMC = _v();
                        _(eNMC, oPMC);
                        if (_oz(z, 81, e, s, gg)) {
                            oPMC.wxVkey = 1;
                            var oBNC = _mz(z, 'hw', ['bindconfirm', 82, 'okText', 1], [], e, s, gg);
                            _(oPMC, oBNC);
                        } else if (_oz(z, 84, e, s, gg)) {
                            oPMC.wxVkey = 2;
                            var lCNC = _mz(z, 'hw', ['bindcancel', 85, 'bindconfirm', 1, 'cancelText', 2, 'okText', 3, 'type', 4], [], e, s, gg);
                            _(oPMC, lCNC);
                        } else {
                            oPMC.wxVkey = 3;
                            var aDNC = _mz(z, 'hw', ['bindcancel', 90, 'bindconfirm', 1, 'cancelText', 2, 'okText', 3, 'type', 4], [], e, s, gg);
                            _(oPMC, aDNC);
                        }
                        bOMC.wxXCkey = 1;
                        bOMC.wxXCkey = 3;
                        oPMC.wxXCkey = 1;
                        oPMC.wxXCkey = 3;
                        oPMC.wxXCkey = 3;
                        oPMC.wxXCkey = 3;
                        _(oDMC, eNMC);
                    }
                    oDMC.wxXCkey = 1;
                    oDMC.wxXCkey = 3;
                    oDMC.wxXCkey = 3;
                    _(oZLC, xCMC);
                }
                oZLC.wxXCkey = 1;
                oZLC.wxXCkey = 3;
                oZLC.wxXCkey = 3;
            }
            var tENC = _n('an');
            _rz(z, tENC, 'id', 95, e, s, gg);
            _(eVLC, tENC);
            var eFNC = _mz(z, 'i', ['customWXContentSlot', -1, 'overDialog', -1, 'wxModal', -1, 'id', 96], [], e, s, gg);
            _(eVLC, eFNC);
            var oXLC = _v();
            _(eVLC, oXLC);
            if (_oz(z, 97, e, s, gg)) {
                oXLC.wxVkey = 1;
                var bGNC = _mz(z, 'a1', ['bind:close', 98, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(oXLC, bGNC);
            }
            bWLC.wxXCkey = 1;
            bWLC.wxXCkey = 3;
            oXLC.wxXCkey = 1;
            oXLC.wxXCkey = 3;
            _(r, eVLC);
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
                g = '$gwx8_XC_80';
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
    $gwx8_XC_80();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/modifyRealName/modifyRealName.wxml'] = [$gwx8_XC_80, './packageCenter/pages/modifyRealName/modifyRealName.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/modifyRealName/modifyRealName.wxml'] = $gwx8_XC_80('./packageCenter/pages/modifyRealName/modifyRealName.wxml');
}
__wxRoute = 'packageCenter/pages/modifyRealName/modifyRealName';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/modifyRealName/modifyRealName.js';
define(
    'packageCenter/pages/modifyRealName/modifyRealName.js',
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
        var a = require('../../../@babel/runtime/a');
        var r = require('../../../c');
        var t = require('../../$/a5');
        var o = require('../../c');
        var i = (0, r.b4)();
        var d = {
            INSIDE: 0,
            OUTSIDE: 1
        };
        var n = '9999-12-31';
        var s = a(
            a(
                a(
                    a(
                        a(
                            a({}, o.aJ.PToP, 'https://promotion.pddpic.com/promo/ktt/mht/324690.png.slim.png'),
                            o.aJ.PToE,
                            'https://promotion.pddpic.com/promo/ktt/mht/d61788.png.slim.png'
                        ),
                        o.aJ.EToE,
                        a(
                            a(
                                a({}, o.c1.ACTIVE, 'https://promotion.pddpic.com/promo/ktt/mht/f9f0dd.png.slim.png'),
                                o.c1.CANCELLED,
                                'https://promotion.pddpic.com/promo/ktt/mht/f643eb.jpeg.slim.jpeg'
                            ),
                            o.c1.REVOKED,
                            'https://promotion.pddpic.com/promo/ktt/mht/75d9e5.png.slim.png'
                        )
                    ),
                    o.aJ.PToNewB,
                    'https://promotion.pddpic.com/promo/ktt/mht/d978ec.png.slim.png'
                ),
                o.aJ.BToB,
                'https://promotion.pddpic.com/promo/ktt/mht/cd4a95.png.slim.png'
            ),
            o.aJ.BToE,
            'https://promotion.pddpic.com/promo/ktt/mht/654b3f.png.slim.png'
        );
        var l = a(
            a(
                a(
                    a(
                        a(a({}, o.aJ.PToP, 'https://cd.pddpic.com/upload/ktt/mht/ea4c52.pdf'), o.aJ.PToE, 'https://cd.pddpic.com/upload/ktt/mht/ed7b34.pdf'),
                        o.aJ.EToE,
                        a(
                            a(a({}, o.c1.ACTIVE, 'https://cd.pddpic.com/upload/ktt/mht/80ee0e.pdf'), o.c1.CANCELLED, 'https://cd.pddpic.com/upload/ktt/mht/f10c09.pdf'),
                            o.c1.REVOKED,
                            'https://cd.pddpic.com/upload/ktt/mht/893b6a.pdf'
                        )
                    ),
                    o.aJ.PToNewB,
                    'https://cd.pddpic.com/upload/ktt/mht/9e7d2f.pdf'
                ),
                o.aJ.BToB,
                'https://cd.pddpic.com/upload/ktt/mht/561ba7.pdf'
            ),
            o.aJ.BToE,
            'https://cd.pddpic.com/upload/ktt/mht/4739f6.pdf'
        );
        var m = {
            IMG: 1,
            PDF: 2
        };
        (0, t.p)({
            pageProperties: o.c0,
            mixins: [o.M, o.N, r.fZ, o.H],
            hasShowRiskModal: false,
            protocolTemplateType: o.c1.ACTIVE,
            data: {
                CARD_TYPE: d,
                oldName: '',
                oldCardNo: '',
                oldIdCardType: d.INSIDE,
                oldCardFrontImg: {
                    imgUrl: '',
                    url: ''
                },
                oldCardBackImg: {
                    imgUrl: '',
                    url: ''
                },
                oldHeldIdImg: {
                    imgUrl: '',
                    url: ''
                },
                newName: '',
                newCardNo: '',
                newIdCardType: d.INSIDE,
                newCardFrontImg: {
                    imgUrl: '',
                    url: ''
                },
                newCardBackImg: {
                    imgUrl: '',
                    url: ''
                },
                newHeldIdImg: {
                    imgUrl: '',
                    url: ''
                },
                newIdCardIsLong: false,
                newIdCardEndTime: '',
                mobile: '',
                protocolBackImg: {
                    imgUrl: '',
                    url: ''
                },
                protocolFrontImg: {
                    imgUrl: '',
                    url: ''
                },
                protocolPdf: '',
                protocolFileType: m.IMG,
                PROTOCOL_FILE_TYPE: m,
                newMobile: '',
                newEmail: '',
                integrate: true,
                companyName: '',
                companyAddress: '',
                companyRegisterAddress: '',
                socialCreditUnicode: '',
                businessLicenceRegisterNumber: '',
                businessLicenceEndTime: '',
                businessLicenceIsLong: false,
                businessLicenceImgUrl: {
                    imgUrl: '',
                    url: ''
                },
                organisationCode: '',
                organisationEndTime: '',
                organisationIsLong: false,
                organisationQualificationImgUrl: {
                    imgUrl: '',
                    url: ''
                },
                taxpayerIdentityNumber: '',
                taxRegisterQualificationImgUrl: {
                    imgUrl: '',
                    url: ''
                },
                operatorName: '',
                operatorMobile: '',
                verifyCode: '',
                operatorEmail: '',
                operatorIdCardNo: '',
                operatorIdCardEndTime: '',
                operatorIdCardIsLong: false,
                operatorIdCardFrontImgUrl: {
                    imgUrl: '',
                    url: ''
                },
                operatorIdCardBackImgUrl: {
                    imgUrl: '',
                    url: ''
                },
                step: 1,
                STEP_LIST: [
                    {
                        name: '填写原账户信息',
                        step: 1
                    },
                    {
                        name: '填写新账户信息',
                        step: 2
                    },
                    {
                        name: '提交变更协议',
                        step: 3
                    }
                ],
                modifyType: o.aJ.PToP,
                FROM_TYPE: o.aJ,
                isNewAuth: false,
                authType: '',
                bucketTag: 'pdd_ims',
                oldBucketTag: 'pdd_ims',
                shouldLiveness: true,
                verifyToken: '',
                mallOriginName: '',
                newMallInfo: {
                    showName: '',
                    mallName: ''
                },
                AUTH_BODY_TYPE: o.I
            },
            onLoad() {
                this.fQ();
                var { is_create_new: e, modify_type: a, auth_type: t } = this.$query;
                if (e) {
                    this.setData({
                        modifyType: t === o.I.COMPANY ? o.aJ.PToE : o.aJ.PToNewB,
                        step: 2,
                        isNewAuth: true,
                        authType: t
                    });
                } else {
                    var i = parseFloat(a) || o.aJ.PToP;
                    Object.values(o.aJ).includes(i)
                        ? this.initData({
                              modifyType: i
                          })
                        : (0, r.dy)();
                }
            },
            initData(e) {
                var { modifyType: a = o.aJ.PToP } = e;
                this.setData({
                    modifyType: a
                });
                this.queryMallMainEntityChangeInfo();
                this.queryMallInfo();
                this.queryKttNewMallInfo();
            },
            queryMallInfo: (0, r._)(function () {
                var that = this;
                return (0, r.f)(that.$baseRequest(o.Q).catch(r.e), function (a) {
                    a = a || {};
                    var { operatorName: r, auditStatus: t } = a;
                    if (t === o.aK.PASS) {
                        that.setData({
                            mallOriginName: r
                        });
                    }
                });
            }),
            queryKttNewMallInfo: (0, r._)(function () {
                var that = this;
                return (0, r.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/earth/cmall/mall_name',
                            $c: true,
                            $s: true
                        })
                        .catch(r.e),
                    function (a) {
                        var { showName: t, mallName: o } = (0, r.k)(a, 'result') || {};
                        that.setData({
                            newMallInfo: {
                                showName: t || '',
                                mallName: o || ''
                            }
                        });
                    }
                );
            }),
            queryMallMainEntityChangeInfo: (0, r._)(function () {
                var e;
                var a;
                var t;
                var that = this;
                var { modifyType: d } = that;
                return (0, r.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/earth/cmall/oms/query_main_entity_change_info',
                            $c: true,
                            $s: true,
                            $e: true,
                            data: {
                                scene: d
                            }
                        })
                        .catch(r.e),
                    function (r) {
                        that.protocolTemplateType =
                            null !== (a = null === (e = null == r ? void 0 : r.result) || void 0 === e ? void 0 : e.protocolTemplateType) && void 0 !== a ? a : o.c1.ACTIVE;
                        if (null === (t = null == r ? void 0 : r.result) || void 0 === t ? void 0 : t.hasData) {
                            var {
                                contentTransferMap: s,
                                personToPersonChangeInfo: l,
                                person2EnterpriseChangeInfo: m,
                                enterprise2EnterpriseChangeInfo: c,
                                person2IndividualDiffInfo: u,
                                individual2IndividualInfo: p,
                                individual2EnterpriseInfo: g,
                                person2IndividualSameInfo: h
                            } = r.result;
                            var I = (s || []).reduce((e, a) => {
                                var { key: r, value: t } = a;
                                e[r] = t;
                                return e;
                            }, {});
                            var f = {};
                            d === o.aJ.PToP
                                ? (f = l)
                                : d === o.aJ.PToE
                                ? (f = m)
                                : d === o.aJ.EToE
                                ? (f = c)
                                : d === o.aJ.PToOldB
                                ? (f = h)
                                : d === o.aJ.PToNewB
                                ? (f = u)
                                : d === o.aJ.BToB
                                ? (f = p)
                                : d === o.aJ.BToE && (f = g);
                            var {
                                oldName: T,
                                oldCardNo: w,
                                oldIdCardType: v,
                                oldCardFrontImg: C,
                                oldCardBackImg: N,
                                oldHeldIdImg: y,
                                newName: E,
                                newCardNo: b,
                                newIdCardType: _,
                                newCardFrontImg: U,
                                newCardBackImg: P,
                                newHeldIdImg: k,
                                newCardEndTime: B,
                                protocolFrontImg: L,
                                protocolBackImg: q,
                                protocolPdf: D,
                                protocolFileType: J,
                                operatorMobile: O,
                                operatorEmail: F,
                                companyAddress: M,
                                companyRegisterAddress: $,
                                newMobile: R,
                                operatorIdCardEndTime: S,
                                businessLicenceImgUrl: A,
                                newEmail: j,
                                operatorIdCardNo: x,
                                operatorIdCardFrontImgUrl: V,
                                socialCreditUnicode: H,
                                verifyCode: Q,
                                operatorIdCardBackImgUrl: K,
                                newIdCardEndTime: Y,
                                integrate: G,
                                operatorName: z,
                                companyName: X,
                                businessLicenceEndTime: W
                            } = f || {};
                            var Z = B === n || Y === n;
                            var ee = S === n;
                            var ae = W === n;
                            var re = {
                                oldName: T,
                                oldCardNo: w,
                                oldIdCardType: v,
                                oldCardFrontImg: {
                                    imgUrl: C || '',
                                    url: I[C] || ''
                                },
                                oldCardBackImg: {
                                    imgUrl: N || '',
                                    url: I[N] || ''
                                },
                                oldHeldIdImg: {
                                    imgUrl: y || '',
                                    url: I[y] || ''
                                },
                                newName: E,
                                newCardNo: b,
                                newIdCardType: _,
                                newCardFrontImg: {
                                    imgUrl: U || '',
                                    url: I[U] || ''
                                },
                                newCardBackImg: {
                                    imgUrl: P || '',
                                    url: I[P] || ''
                                },
                                newHeldIdImg: {
                                    imgUrl: k || '',
                                    url: I[k] || ''
                                },
                                newIdCardIsLong: Z,
                                newIdCardEndTime: Z ? '' : B || Y,
                                protocolFrontImg: {
                                    imgUrl: L || '',
                                    url: I[L] || ''
                                },
                                protocolBackImg: {
                                    imgUrl: q || '',
                                    url: I[q] || ''
                                },
                                protocolPdf: D,
                                protocolFileType: J
                            };
                            if (d !== o.aJ.PToP) {
                                Object.assign(re, {
                                    operatorMobile: O,
                                    operatorEmail: F,
                                    companyAddress: M,
                                    companyRegisterAddress: $,
                                    newMobile: R,
                                    operatorIdCardEndTime: ee ? '' : S,
                                    operatorIdCardIsLong: ee,
                                    businessLicenceImgUrl: {
                                        imgUrl: A || '',
                                        url: I[A] || ''
                                    },
                                    newEmail: j,
                                    operatorIdCardNo: x,
                                    operatorIdCardFrontImgUrl: {
                                        imgUrl: V || '',
                                        url: I[V] || ''
                                    },
                                    socialCreditUnicode: H,
                                    verifyCode: Q,
                                    operatorIdCardBackImgUrl: {
                                        imgUrl: K || '',
                                        url: I[K] || ''
                                    },
                                    integrate: G,
                                    operatorName: z,
                                    companyName: X,
                                    businessLicenceEndTime: ae ? '' : W,
                                    businessLicenceIsLong: ae
                                });
                            }
                            that.setData(re);
                        }
                    }
                );
            }),
            changeValue(e) {
                var { value: t, type: o } = (0, r.g)(e);
                this.setData(a({}, o, 'string' == typeof t ? t.trim() : t));
            },
            handleImgChange(e) {
                var { url: t, type: o, filePath: i } = (0, r.g)(e);
                this.setData(
                    a({}, o, {
                        url: i,
                        imgUrl: t
                    })
                );
            },
            handleExpiredTime(e) {
                var { value: t, type: o } = (0, r.g)(e);
                this.setData(a({}, o, t));
            },
            validateOldInfo() {
                var e = new r.bN();
                var { oldName: a, oldCardNo: t, oldCardFrontImg: o, oldCardBackImg: i, oldHeldIdImg: n, oldIdCardType: s } = this;
                e.add('required', a, '请输入变更前账户姓名');
                e.add('required', t, '请输入变更前账户证件号码');
                if (s === d.INSIDE) {
                    e.add('equal', t.length, 18, '变更前账户证件号码位数不对');
                }
                e.add('required', o.imgUrl, '请上传变更前账户证件照片人像面');
                e.add('required', i.imgUrl, '请上传变更前账户证件背面');
                e.add('required', n.imgUrl, '请上传变更前账户手持证件相片');
                var l = e.validate();
                return (
                    !l ||
                    (this.$showToast({
                        title: l
                    }),
                    false)
                );
            },
            validateNewBaseInfo() {
                var {
                    newName: e,
                    newMobile: a,
                    newEmail: t,
                    newIdCardType: i,
                    newCardNo: n,
                    newIdCardIsLong: s,
                    newIdCardEndTime: l,
                    newCardFrontImg: m,
                    newCardBackImg: c,
                    newHeldIdImg: u,
                    modifyType: p
                } = this;
                var g = new r.bN();
                var h = (0, r.am)();
                var I = p === o.aJ.PToP ? '新账户' : '企业法人';
                g.add('required', e, '请输入' + I + '证件姓名');
                if (p !== o.aJ.PToP) {
                    g.add('required', a, '请输入企业法人手机号码');
                    g.add('equal', a.length, 11, '请输入11位企业法人手机号码');
                    g.add('required', t, '请输入企业法人邮箱');
                }
                g.add('required', n, '请输入' + I + '证件号码');
                if (i === d.INSIDE) {
                    g.add('equal', n.length, 18, I + '证件号码位数不对');
                    var f = (0, o.T)(n);
                    p === o.aJ.PToP ? g.add('dateRange', f, o.W, o.c2, '不满足新账户个人实名年龄范围') : g.add('minValue', f, o.X, '不满足企业法人实名年龄范围');
                }
                s || (g.add('required', l, '请选择' + I + '证件有效期'), g.add('minValue', (0, r.gD)(l), h, '证件有效期不能小于当前时间'));
                g.add('required', m.imgUrl, '请上传' + I + '证件照片人像面');
                g.add('required', c.imgUrl, '请上传' + I + '证件背面');
                if (p === o.aJ.PToP) {
                    g.add('required', u.imgUrl, '请上传新账户手持证件相片');
                }
                var T = g.validate();
                return (
                    !T ||
                    (this.$showToast({
                        title: T
                    }),
                    false)
                );
            },
            validateNewBusinessInfo() {
                var {
                    integrate: e,
                    socialCreditUnicode: a,
                    businessLicenceIsLong: t,
                    businessLicenceEndTime: o,
                    businessLicenceImgUrl: i,
                    businessLicenceRegisterNumber: d
                } = this;
                var n = new r.bN();
                e ? n.add('required', a, '请输入社会统一信用代码') : n.add('required', d, '请输入营业执照注册号');
                if (!t) {
                    var s = (0, r.am)();
                    n.add('required', o, '请选择营业执照有效期');
                    n.add('minValue', (0, r.gD)(o), s, '营业执照有效期不能小于当前时间');
                }
                n.add('required', i.imgUrl, '请上传营业执照照片');
                var l = n.validate();
                return (
                    !l ||
                    (this.$showToast({
                        title: l
                    }),
                    false)
                );
            },
            validateNewEnterpriseInfo() {
                var {
                    integrate: e,
                    companyName: a,
                    companyAddress: t,
                    companyRegisterAddress: o,
                    socialCreditUnicode: i,
                    businessLicenceRegisterNumber: d,
                    businessLicenceIsLong: n,
                    businessLicenceEndTime: s,
                    businessLicenceImgUrl: l,
                    organisationCode: m,
                    organisationIsLong: c,
                    organisationEndTime: u,
                    organisationQualificationImgUrl: p,
                    taxpayerIdentityNumber: g,
                    taxRegisterQualificationImgUrl: h,
                    isNewAuth: I
                } = this;
                var f = (0, r.am)();
                var T = new r.bN();
                T.add('required', a, '请输入公司名称');
                T.add('required', t, '请输入公司经营地址');
                T.add('required', i, '请输入' + (e || I ? '社会统一信用代码' : '营业执照注册号'));
                n || (T.add('required', s, '请选择营业执照有效期'), T.add('minValue', (0, r.gD)(s), f, '营业执照有效期不能小于当前时间'));
                T.add('required', l.imgUrl, '请上传营业执照照片');
                T.add('required', o, '请输入公司注册地址');
                if (I) {
                    T.add('required', d, '请输入营业执照注册号');
                    e ||
                        (T.add('required', m, '请输入组织机构代码'),
                        c || (T.add('required', u, '请选择组织机构有效期'), T.add('minValue', (0, r.gD)(u), f, '组织机构有效期不能小于当前时间')),
                        T.add('required', p.imgUrl, '请上传组织机构代码证'),
                        T.add('required', g, '请输入纳税人识别码'),
                        T.add('required', h.imgUrl, '请上传税务登记证照片'));
                }
                var w = T.validate();
                return (
                    !w ||
                    (this.$showToast({
                        title: w
                    }),
                    false)
                );
            },
            validateNewOperatorInfo() {
                var {
                    operatorName: e,
                    operatorMobile: a,
                    verifyCode: t,
                    operatorIdCardNo: i,
                    operatorIdCardIsLong: d,
                    operatorIdCardEndTime: n,
                    operatorIdCardFrontImgUrl: s,
                    operatorIdCardBackImgUrl: l,
                    isNewAuth: m,
                    mobile: c
                } = this;
                var u = new r.bN();
                var p = (0, r.am)();
                u.add('required', e, '请输入新主体管理员姓名');
                u.add('required', a, '请输入新主体管理员手机号码');
                u.add('equal', a.length, 11, '请输入11位管理员手机号码');
                u.add('required', t, '请输入验证码');
                u.add('phoneVertifyCode', t, '验证码格式不正确');
                u.add('required', i, '请输入新主体管理员身份证号');
                u.add('equal', i.length, 18, '新主体管理员身份证号位数不对');
                var g = (0, o.T)(i);
                u.add('dateRange', g, o.X, o.c2, '不满足企业管理员实名年龄范围');
                d || (u.add('required', n, '请选择新主体管理员身份证有效期'), u.add('minValue', (0, r.gD)(n), p, '新主体管理员身份证有效期不能小于当前时间'));
                u.add('required', s.imgUrl, '请上传新主体管理员身份证人像面');
                u.add('required', l.imgUrl, '请上传新主体管理员身份证背面');
                if (c && m) {
                    u.add('equal', c.length, 11, '请输入11位预留手机号码');
                }
                var h = u.validate();
                return (
                    !h ||
                    (this.$showToast({
                        title: h
                    }),
                    false)
                );
            },
            getOriginBaseData() {
                var { oldName: e, oldCardNo: a, oldCardFrontImg: r, oldCardBackImg: t, oldHeldIdImg: o, oldIdCardType: i } = this;
                return {
                    oldName: e,
                    oldCardNo: a,
                    oldIdCardType: i,
                    oldCardFrontImg: r.imgUrl,
                    oldCardBackImg: t.imgUrl,
                    oldHeldIdImg: o.imgUrl
                };
            },
            getNewBaseData() {
                var {
                    newName: e,
                    newMobile: a,
                    newEmail: r,
                    newIdCardType: t,
                    newCardNo: i,
                    newIdCardIsLong: d,
                    newIdCardEndTime: s,
                    newCardFrontImg: l,
                    newCardBackImg: m,
                    newHeldIdImg: c,
                    modifyType: u
                } = this;
                var p = {
                    newName: e,
                    newCardNo: i,
                    newIdCardType: t,
                    newCardFrontImg: l.imgUrl,
                    newCardBackImg: m.imgUrl
                };
                u === o.aJ.PToP
                    ? Object.assign(p, {
                          newCardEndTime: d ? n : s,
                          newHeldIdImg: c.imgUrl
                      })
                    : Object.assign(p, {
                          newMobile: a,
                          newEmail: r,
                          newIdCardEndTime: d ? n : s
                      });
                return p;
            },
            getNewBusinessData() {
                var {
                    integrate: a,
                    socialCreditUnicode: r,
                    businessLicenceIsLong: t,
                    businessLicenceEndTime: o,
                    businessLicenceImgUrl: i,
                    businessLicenceRegisterNumber: d
                } = this;
                return e(
                    {
                        integrate: a,
                        businessLicenceImgUrl: i.imgUrl,
                        businessLicenceEndTime: t ? n : o
                    },
                    a
                        ? {
                              socialCreditUnicode: r
                          }
                        : {
                              businessLicenceRegisterNumber: d
                          }
                );
            },
            getNewEnterpriseData() {
                var {
                    integrate: e,
                    companyName: a,
                    companyAddress: r,
                    companyRegisterAddress: t,
                    socialCreditUnicode: o,
                    businessLicenceRegisterNumber: i,
                    businessLicenceIsLong: d,
                    businessLicenceEndTime: s,
                    businessLicenceImgUrl: l,
                    organisationCode: m,
                    organisationIsLong: c,
                    organisationEndTime: u,
                    organisationQualificationImgUrl: p,
                    taxpayerIdentityNumber: g,
                    taxRegisterQualificationImgUrl: h,
                    isNewAuth: I
                } = this;
                var f = {
                    companyAddress: r,
                    companyRegisterAddress: t,
                    businessLicenceImgUrl: l.imgUrl,
                    socialCreditUnicode: o,
                    integrate: e,
                    companyName: a,
                    businessLicenceEndTime: d ? n : s
                };
                if (I) {
                    Object.assign(f, {
                        organisationEndTime: c ? n : u,
                        businessLicenceRegisterNumber: i,
                        organisationCode: m,
                        organisationQualificationImgUrl: p.imgUrl,
                        taxpayerIdentityNumber: g,
                        taxRegisterQualificationImgUrl: h.imgUrl
                    });
                }
                return f;
            },
            getNewOperatorData() {
                var {
                    operatorName: e,
                    operatorEmail: a,
                    operatorMobile: r,
                    verifyCode: t,
                    operatorIdCardNo: o,
                    operatorIdCardIsLong: i,
                    operatorIdCardEndTime: s,
                    operatorIdCardFrontImgUrl: l,
                    operatorIdCardBackImgUrl: m
                } = this;
                return {
                    operatorName: e,
                    operatorMobile: r,
                    operatorEmail: a,
                    operatorIdCardEndTime: i ? n : s,
                    operatorIdCardNo: o,
                    operatorIdCardFrontImgUrl: l.imgUrl,
                    verifyCode: t,
                    operatorIdCardBackImgUrl: m.imgUrl,
                    operatorIdCardType: d.INSIDE
                };
            },
            handleFirst() {
                if (this.validateOldInfo()) {
                    this.setData({
                        step: 2
                    });
                }
            },
            handleBackStep() {
                var { step: e } = this;
                this.setData({
                    step: e > 1 ? e - 1 : 1
                });
            },
            handleModifySubmit() {
                var { modifyType: a, newCardNo: r } = this;
                if (a === o.aJ.PToP) {
                    if (!this.validateNewBaseInfo()) {
                        return;
                    }
                    var t = (0, o.T)(r);
                    if (t >= o.W && t < o.X && !this.hasShowRiskModal) {
                        this.hasShowRiskModal = true;
                        return void this.$showModal(
                            e(
                                e({}, o.Y),
                                {},
                                {
                                    showCancel: false,
                                    confirmText: '知道了'
                                }
                            )
                        );
                    }
                } else if (a === o.aJ.PToNewB || a === o.aJ.BToB) {
                    if (!this.validateNewBusinessInfo()) {
                        return;
                    }
                    if (!this.validateNewOperatorInfo()) {
                        return;
                    }
                } else if (a === o.aJ.PToE || a === o.aJ.EToE || a === o.aJ.BToE) {
                    if (!this.validateNewBaseInfo()) {
                        return;
                    }
                    if (!this.validateNewEnterpriseInfo()) {
                        return;
                    }
                    if (!this.validateNewOperatorInfo()) {
                        return;
                    }
                }
                this.submitPersonOrEnterprise(true);
            },
            submitPToOldBModify() {
                if (this.validateNewBusinessInfo() && this.validateNewOperatorInfo()) {
                    var { shouldLiveness: e } = this;
                    if (e) {
                        this.submitPersonOrEnterprise(true);
                    }
                    this.submitOmsModify();
                }
            },
            submitPersonOrEnterprise: (0, r._)(function (a) {
                if (void 0 === a) {
                    a = false;
                }
                var that = this;
                var { newIdCardType: i, protocolFrontImg: n, protocolBackImg: s, protocolFileType: l, protocolPdf: c, verifyToken: u, modifyType: p } = that;
                var g = {
                    isCommitToAudit: !a,
                    verifyToken: a ? '' : u
                };
                var h = e(e({}, that.getNewBusinessData()), that.getNewOperatorData());
                var I = e(e(e({}, that.getNewBaseData()), that.getNewEnterpriseData()), that.getNewOperatorData());
                var f = true;
                var T = '';
                p === o.aJ.PToP
                    ? (Object.assign(g, e({}, that.getNewBaseData())), (f = i === d.INSIDE), (T = '/api/ktt_gateway/earth/cmall/oms/create_person_to_person'))
                    : p === o.aJ.PToNewB
                    ? (Object.assign(g, h), (T = '/api/ktt_gateway/earth/cmall/oms/create_person_to_individual_diff'))
                    : p === o.aJ.PToOldB
                    ? (Object.assign(g, h), (T = '/api/ktt_gateway/earth/cmall/oms/create_person_to_individual_same'))
                    : p === o.aJ.BToB
                    ? (Object.assign(g, h), (T = '/api/ktt_gateway/earth/cmall/oms/create_individua_to_individual'))
                    : p === o.aJ.PToE
                    ? (Object.assign(g, I), (T = '/api/ktt_gateway/earth/cmall/oms/create_person_to_enterprise'))
                    : p === o.aJ.BToE
                    ? (Object.assign(g, I), (T = '/api/ktt_gateway/earth/cmall/oms/create_individual_to_enterprise'))
                    : p === o.aJ.EToE && (Object.assign(g, I), (T = '/api/ktt_gateway/earth/cmall/oms/create_enterprise_to_enterprise'));
                if (p !== o.aJ.PToOldB) {
                    Object.assign(
                        g,
                        e(
                            {
                                protocolFileType: l
                            },
                            that.getOriginBaseData()
                        )
                    );
                    l === m.IMG
                        ? Object.assign(
                              g,
                              e(
                                  {
                                      protocolFrontImg: n.imgUrl
                                  },
                                  s.imgUrl
                                      ? {
                                            protocolBackImg: s.imgUrl
                                        }
                                      : {}
                              )
                          )
                        : Object.assign(g, {
                              protocolPdf: c
                          });
                }
                return (0, r.f)(
                    that
                        .$baseRequest({
                            url: T,
                            convertToCamel: true,
                            convertRequestToSnake: true,
                            data: g
                        })
                        .catch(() => {
                            that.setData({
                                shouldLiveness: f
                            });
                        }),
                    function (e) {
                        return (0, r.D)(function () {
                            if (null == e ? void 0 : e.success) {
                                return (0, r.D)(function () {
                                    if (!a) {
                                        return (0, r.f)(
                                            (0, r.aj)({
                                                title: '提交成功'
                                            }),
                                            function () {
                                                (0, r.dz)({
                                                    url: r.L.authRealNameResult
                                                });
                                            }
                                        );
                                    }
                                    that.setData({
                                        step: 3,
                                        shouldLiveness: f
                                    });
                                });
                            }
                        });
                    }
                );
            }),
            submitOmsModify: (0, r._)(function () {
                var that = this;
                var { protocolFrontImg: a, protocolFileType: t, protocolPdf: i, newIdCardType: n, shouldLiveness: s, modifyType: l } = that;
                if (l !== o.aJ.PToOldB) {
                    var c = new r.bN();
                    t === m.IMG ? c.add('required', a.imgUrl, '请上传协议正面图片') : c.add('required', i, '请上传协议PDF文件');
                    var u = c.validate();
                    if (u) {
                        return void that.$showToast({
                            title: u
                        });
                    }
                }
                if ((n !== d.OUTSIDE || l !== o.aJ.PToP) && s) {
                    that.$showLoading();
                    return (0, r.f)(that.getLivenessToken().catch(r.e), function (a) {
                        a = a || '';
                        that.$hideLoading();
                        if (a) {
                            that.$addNextShowCallback(
                                (0, r._)(function () {
                                    var t = l === o.aJ.PToP ? '新主体' : '新主体管理员';
                                    return (0, r.f)(
                                        that
                                            .$baseRequest({
                                                url: '/api/ktt_gateway/earth/cmall/liveness/query_verification_result',
                                                method: 'POST',
                                                $c: true,
                                                data: {
                                                    verification_token: a
                                                }
                                            })
                                            .catch(r.e),
                                        function (o) {
                                            var { result: i } = o || {};
                                            return (0, r.D)(function () {
                                                if (i) {
                                                    that.setData({
                                                        shouldLiveness: false,
                                                        verifyToken: a
                                                    });
                                                    return (0, r.f)(
                                                        that.$showModal({
                                                            title: '已完成信息填写和' + t + '活体认证，确认无误后点击提交即可',
                                                            content: '注意：审核完成前，无法撤销申请，请谨慎提交。',
                                                            confirmText: '提交',
                                                            cancelText: '取消'
                                                        }),
                                                        function (a) {
                                                            if (null == a ? void 0 : a.confirm) {
                                                                that.submitPersonOrEnterprise(false);
                                                            }
                                                        }
                                                    );
                                                }
                                            });
                                        }
                                    );
                                })
                            );
                            (0, r.eC)({
                                path: r.aC.authDomain + '/living-validation/living-validation.html?token=' + a
                            });
                        }
                    });
                }
                that.submitPersonOrEnterprise(false);
            }),
            getLivenessToken: (0, r._)(function () {
                var a;
                var t;
                var { modifyType: i, operatorName: d, operatorIdCardNo: n, operatorIdCardFrontImgUrl: s, newName: l, newCardNo: m, newCardFrontImg: c } = this;
                t =
                    i === o.aJ.PToP
                        ? {
                              name: l,
                              id_card: m,
                              id_card_front_url: c.imgUrl
                          }
                        : {
                              name: d,
                              id_card: n,
                              id_card_front_url: s.imgUrl
                          };
                return (0, r.f)(
                    this.$baseRequest({
                        url: '/api/ktt_gateway/earth/cmall/liveness/get_verify_token',
                        $s: true,
                        data: e(
                            {
                                biz_type: 1
                            },
                            t
                        )
                    }).catch(r.e),
                    function (e) {
                        return (null === (a = null == e ? void 0 : e.result) || void 0 === a ? void 0 : a.token) || '';
                    }
                );
            }),
            handleError(e) {
                var { errorMsg: a, errorCode: r } = e;
                var t = 8000013 === r ? '不满足实名年龄范围' : a;
                this.$showToast({
                    title: t || '网络异常，请稍后重试~'
                });
            },
            handleLook() {
                var { modifyType: e } = this;
                var a = e === o.aJ.EToE ? s[e][this.protocolTemplateType] : s[e];
                r.w.previewImage({
                    current: a,
                    urls: [a]
                });
            },
            handleDownload: (0, r._)(function () {
                var that = this;
                var { modifyType: a, newMallInfo: t } = that;
                var d = t.showName;
                var n = t.mallName;
                var s = a === o.aJ.EToE ? l[a][that.protocolTemplateType] : l[a];
                return (0, r.D)(function () {
                    if (!((0, r.aK)(i.SDKVersion, '2.16.1') < 0)) {
                        return (0, r.f)(
                            (0, r.eF)(s).catch(() => {
                                that.$showToast({
                                    title: '下载文件失败',
                                    icon: 'none'
                                });
                            }),
                            function (t) {
                                if (t && t.tempFilePath) {
                                    var i = '';
                                    a === o.aJ.PToP
                                        ? (i = '个人转个人')
                                        : a === o.aJ.PToNewB
                                        ? (i = '个人转个体工商')
                                        : a === o.aJ.PToE
                                        ? (i = '个人转企业')
                                        : a === o.aJ.BToB
                                        ? (i = '个体工商转个体工商')
                                        : a === o.aJ.BToE
                                        ? (i = '个体工商转企业')
                                        : a === o.aJ.EToE && (i = o.c3[that.protocolTemplateType]);
                                    r.w
                                        .shareFileMessage({
                                            filePath: t.tempFilePath,
                                            fileName: '快团团账户主体(' + d + '是' + n + ')变更申请(' + i + ').pdf'
                                        })
                                        .then(() => {
                                            that.$showToast({
                                                title: '分享成功',
                                                icon: 'none'
                                            });
                                        })
                                        .catch(() => {
                                            that.$showToast({
                                                title: '分享文件失败',
                                                icon: 'none'
                                            });
                                        });
                                }
                            }
                        );
                    }
                    (0, r.P)({
                        data: s
                    }).catch(r.e);
                });
            }),
            handleSubmitNewAuth: (0, r.bM)(
                (0, r._)(function () {
                    var e;
                    var that = this;
                    var { kttIsAgree: t, authType: i } = that;
                    if (i === o.I.BUSINESS) {
                        if (!that.validateNewBusinessInfo()) {
                            return;
                        }
                        if (!that.validateNewOperatorInfo()) {
                            return;
                        }
                        e = '/api/ktt_gateway/earth/cmall/individual_business_settle/check';
                    } else {
                        if (!that.validateNewBaseInfo()) {
                            return;
                        }
                        if (!that.validateNewEnterpriseInfo()) {
                            return;
                        }
                        if (!that.validateNewOperatorInfo()) {
                            return;
                        }
                        e = '/api/ktt_gateway/earth/cmall/enterprise_settle/check';
                    }
                    return (0, r.f)(
                        !t && that.checkProtocol(),
                        function (o) {
                            if (t || o) {
                                that.signProtocol();
                                return (0, r.a8)(
                                    that
                                        .$baseRequest({
                                            url: e,
                                            convertToCamel: true,
                                            convertRequestToSnake: true,
                                            noErrorToast: true,
                                            data: that.getNewAuthParams()
                                        })
                                        .then(() => {
                                            that.doFaceNumber();
                                            that.setData({
                                                step: 3,
                                                noShowFaceBtn: true
                                            });
                                        })
                                        .catch((e) => {
                                            that.handleError(e);
                                        })
                                );
                            }
                        },
                        !!t
                    );
                })
            ),
            getNewAuthParams() {
                var { authType: a, mobile: r } = this;
                return a === o.I.BUSINESS
                    ? e(e({}, this.getNewBusinessData()), this.getNewOperatorData())
                    : e(
                          e(e(e({}, this.getNewBaseData()), this.getNewEnterpriseData()), this.getNewOperatorData()),
                          {},
                          {
                              reservedMobile: r
                          }
                      );
            },
            detectFace: (0, r._)(function (e) {
                var that = this;
                var { operatorName: t, operatorIdCardNo: i, authType: d } = that;
                that.setData({
                    faceErrorMsg: ''
                });
                that.$showLoading({
                    title: '人脸识别中'
                });
                that.doFaceNumber();
                return (0, r.f)((0, o.$)(e).catch(r.e), function (e) {
                    if (e && true === e.success) {
                        return (0, r.f)(that.pollingFaceResult().catch(r.e), function (e) {
                            if (!e) {
                                var { faceErrorMsg: n } = that;
                                that.$hideLoading();
                                return void (
                                    n &&
                                    that.$showToast({
                                        title: n
                                    })
                                );
                            }
                            return (0, r.f)(
                                (0, o.a0)({
                                    name: t,
                                    id_card: i
                                }).catch((e) => {
                                    var { errorMsg: r } = e;
                                    that.$hideLoading();
                                    that.$showToast({
                                        title: r || '认证失败，请重试~'
                                    });
                                }),
                                function (e) {
                                    var { result: t } = e || {};
                                    if (t) {
                                        var i =
                                            d === o.I.BUSINESS
                                                ? '/api/ktt_gateway/earth/cmall/individual_business_settle/submit'
                                                : '/api/ktt_gateway/earth/cmall/enterprise_settle/submit';
                                        return (0, r.f)(
                                            that
                                                .$baseRequest({
                                                    url: i,
                                                    convertToCamel: true,
                                                    convertRequestToSnake: true,
                                                    noErrorToast: true,
                                                    data: that.getNewAuthParams()
                                                })
                                                .catch((e) => {
                                                    that.handleError(e);
                                                }),
                                            function (e) {
                                                that.$hideLoading();
                                                return (0, r.D)(function () {
                                                    if (e && e.success) {
                                                        return (0, r.f)(
                                                            (0, r.aj)({
                                                                title: '提交成功',
                                                                icon: 'none'
                                                            }),
                                                            function () {
                                                                (0, r.dz)({
                                                                    url: r.L.authRealNameResult,
                                                                    params: {
                                                                        is_create_new: 1,
                                                                        is_from_auth_select: that.$query.is_from_auth_select
                                                                    }
                                                                });
                                                            }
                                                        );
                                                    }
                                                });
                                            }
                                        );
                                    }
                                    that.$hideLoading();
                                }
                            );
                        });
                    }
                    that.$hideLoading();
                });
            }),
            openContact() {
                (0, r.es)();
            },
            sendPhoneCode() {
                this._sendPhoneCode(this.operatorMobile);
            },
            choosePdfFile: (0, r._)(function () {
                var that = this;
                return (0, r.f)(
                    r.w
                        .chooseMessageFile({
                            count: 1,
                            type: 'file',
                            extension: ['pdf']
                        })
                        .catch((a) => {
                            that.$error({
                                e: a,
                                msg: 'chooseMessageFile fail'
                            });
                        }),
                    function (e) {
                        if (e) {
                            return e.tempFiles[0] || {};
                        }
                    }
                );
            }),
            uploadPdfProtocol: (0, r._)(function () {
                var that = this;
                return (0, r.f)(that.choosePdfFile().catch(r.e), function (a) {
                    var { path: t } = a || {};
                    if (t) {
                        return (0, r.f)((0, r.bP)('pdd_ims', t).catch(r.e), function (a) {
                            var { url: r = '' } = a || {};
                            that.setData({
                                protocolPdf: r
                            });
                        });
                    }
                });
            }),
            handleIntrType() {
                this.$showModal({
                    id: 'wx_confirm_intr_modal',
                    showCancel: false,
                    confirmText: '确认'
                });
            },
            handleBusinessIntr() {
                this.$showModal({
                    title: '什么是三证合一',
                    content: '若您的营业执照右上角或左上角写的是18位的统一社会信用代码，则是三证合一；若您的营业执照上右上角写的是15位的注册号，则不是三证合一',
                    confirmText: '知道了',
                    showCancel: false
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/modifyRealName/modifyRealName.js'
    }
);
require('./packageCenter/pages/modifyRealName/modifyRealName.js');
