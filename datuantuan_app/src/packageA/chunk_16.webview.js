$gwx6_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_8 || [];
        function gz$gwx6_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '直播工具']);
                Z([3, 'b2a']);
                Z([3, 'b2p']);
                Z([3, ' 快团团电脑端支持专业设备直播，画面更高清 ']);
                Z([3, 'copyObsPushLink']);
                Z([3, 'b2q']);
                Z([3, '复制网址']);
                Z([3, 'b2b']);
                Z([3, 'b2c']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'userInfoVo']], [3, 'avatar']]);
                Z([3, 'b2d']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'userInfoVo']], [3, 'nickName']]]);
                Z([3, 'ka']);
                Z([a, [3, '直播场数: '], [[7], [3, 'liveShowCnt']]]);
                Z([3, 'b2e']);
                Z([3, 'kx']);
                Z([3, ' 直播记录 ']);
                Z([3, 'b2f']);
                Z([3, '可查看近20天的直播回放']);
                Z([[6], [[7], [3, 'liveList']], [3, 'length']]);
                Z([3, 'loadLiveList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'liveList']]);
                Z([3, 'index']);
                Z([3, 'handleLiveItem']);
                Z([3, 'l7']);
                Z([[7], [3, 'index']]);
                Z([3, 'e9']);
                Z([3, 'fj']);
                Z(z[34]);
                Z([3, 'aspectFill']);
                Z([3, '270']);
                Z([[6], [[7], [3, 'item']], [3, 'cover']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'LIVE_STATUS']], [3, 'LIVING']]
                ]);
                Z([3, 'b2g']);
                Z([3, 'av']);
                Z([3, 'widthFix']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/3707.gif']]]);
                Z([3, 'aw']);
                Z([3, '直播中']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'LIVE_STATUS']], [3, 'UN_START']]
                ]);
                Z([3, 'by2 b2h']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'LIVE_STATUS']], [3, 'END']]
                ]);
                Z([3, 'by2 ahb']);
                Z([3, 'f6']);
                Z([3, 't']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'title']]]);
                Z(z[48]);
                Z([3, 'd1']);
                Z([3, 'b2o']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'startAtTime']], [3, '开播']]);
                Z([a, [3, '直播时长:'], [[6], [[7], [3, 'item']], [3, 'videoDuration']], [3, '分钟']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'liveShowStartTime']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'status']],
                        [[6], [[7], [3, 'LIVE_STATUS']], [3, 'UN_START']]
                    ]
                ]);
                Z([
                    a,
                    [3, 'b2i '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'previewIsNotValid']],
                        [1, 'b2j'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [[6], [[7], [3, 'item']], [3, 'liveShowStartTimeStr']],
                    [3, '开播 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'previewIsNotValid']],
                        [1, '未按时开播'],
                        [1, '']
                    ]
                ]);
                Z([3, 'b2k']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'subscribeNum']],
                        [1, 0]
                    ],
                    [3, '人预约']
                ]);
                Z([3, 'b2l']);
                Z([3, 'a42']);
                Z([a, [3, '观看: '], [[6], [[7], [3, 'item']], [3, 'audienceCnt']], [3, '人次']]);
                Z([3, 'h9']);
                Z([3, 'g5']);
                Z([a, [3, '成交金额: ¥'], [[6], [[7], [3, 'item']], [3, 'gmvYuan']]]);
                Z([3, 'b2m']);
                Z([[6], [[7], [3, 'item']], [3, 'showAudienceEntry']]);
                Z([3, 'handle2Statistic']);
                Z([3, 'btn']);
                Z([[6], [[7], [3, 'item']], [3, 'kttShowId']]);
                Z([3, '用户明细']);
                Z([[6], [[7], [3, 'item']], [3, 'replayInfoVo']]);
                Z([3, 'toBackPlay']);
                Z(z[72]);
                Z(z[32]);
                Z([3, '查看回放']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'status']],
                                [[6], [[7], [3, 'LIVE_STATUS']], [3, 'LIVING']]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'status']],
                                [[6], [[7], [3, 'LIVE_STATUS']], [3, 'UN_START']]
                            ]
                        ],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'item']], [3, 'previewIsNotValid']]
                        ]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'pushType']],
                        [[6], [[7], [3, 'PUSH_TYPE_MAP']], [3, 'SELF']]
                    ]
                ]);
                Z([3, 'handleShareLive']);
                Z([3, 'btn b2n']);
                Z(z[32]);
                Z([3, '分享直播']);
                Z([3, 's-']);
                Z([3, 'handleCreate']);
                Z(z[72]);
                Z([3, '创建直播']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'liveList']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无直播']);
                Z([3, 'hideSharePanel']);
                Z([[7], [3, 'externalLinkData']]);
                Z([1, false]);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'showSharePanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_8 = true;
        var x = ['./packageA/pages/liveTool/liveTool.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_8_1();
            var oXLB = _n('r');
            _rz(z, oXLB, 'style', 0, e, s, gg);
            var oZLB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oXLB, oZLB);
            var l1LB = _n('v');
            _rz(z, l1LB, 'class', 2, e, s, gg);
            var a2LB = _n('v');
            _rz(z, a2LB, 'class', 3, e, s, gg);
            var t3LB = _oz(z, 4, e, s, gg);
            _(a2LB, t3LB);
            var e4LB = _mz(z, 'v', ['bind:tap', 5, 'class', 1], [], e, s, gg);
            var b5LB = _oz(z, 7, e, s, gg);
            _(e4LB, b5LB);
            _(a2LB, e4LB);
            _(l1LB, a2LB);
            var o6LB = _n('v');
            _rz(z, o6LB, 'class', 8, e, s, gg);
            var x7LB = _n('v');
            _rz(z, x7LB, 'class', 9, e, s, gg);
            var o8LB = _mz(z, 'j', ['externalClass', 10, 'src', 1], [], e, s, gg);
            _(x7LB, o8LB);
            var f9LB = _n('v');
            _rz(z, f9LB, 'class', 12, e, s, gg);
            var c0LB = _n('v');
            _rz(z, c0LB, 'class', 13, e, s, gg);
            var hAMB = _oz(z, 14, e, s, gg);
            _(c0LB, hAMB);
            _(f9LB, c0LB);
            var oBMB = _n('v');
            _rz(z, oBMB, 'class', 15, e, s, gg);
            var cCMB = _oz(z, 16, e, s, gg);
            _(oBMB, cCMB);
            _(f9LB, oBMB);
            _(x7LB, f9LB);
            _(o6LB, x7LB);
            _(l1LB, o6LB);
            var oDMB = _n('v');
            _rz(z, oDMB, 'class', 17, e, s, gg);
            var aFMB = _n('v');
            _rz(z, aFMB, 'class', 18, e, s, gg);
            var tGMB = _oz(z, 19, e, s, gg);
            _(aFMB, tGMB);
            var eHMB = _n('v');
            _rz(z, eHMB, 'class', 20, e, s, gg);
            var bIMB = _oz(z, 21, e, s, gg);
            _(eHMB, bIMB);
            _(aFMB, eHMB);
            _(oDMB, aFMB);
            var lEMB = _v();
            _(oDMB, lEMB);
            if (_oz(z, 22, e, s, gg)) {
                lEMB.wxVkey = 1;
                var oJMB = _mz(z, 's', ['bind:loadMore', 23, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var xKMB = _v();
                _(oJMB, xKMB);
                var oLMB = function (cNMB, fMMB, hOMB, gg) {
                    var cQMB = _mz(z, 'v', ['bindtap', 30, 'class', 1, 'data-index', 2], [], cNMB, fMMB, gg);
                    var oRMB = _n('v');
                    _rz(z, oRMB, 'class', 33, cNMB, fMMB, gg);
                    var aTMB = _n('j');
                    var tUMB = _mz(z, 'g', ['class', 34, 'externalClass', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], cNMB, fMMB, gg);
                    _(aTMB, tUMB);
                    _(oRMB, aTMB);
                    var lSMB = _v();
                    _(oRMB, lSMB);
                    if (_oz(z, 39, cNMB, fMMB, gg)) {
                        lSMB.wxVkey = 1;
                        var eVMB = _n('v');
                        _rz(z, eVMB, 'class', 40, cNMB, fMMB, gg);
                        var bWMB = _mz(z, 'g', ['externalClass', 41, 'mode', 1, 'src', 2], [], cNMB, fMMB, gg);
                        _(eVMB, bWMB);
                        var oXMB = _n('v');
                        _rz(z, oXMB, 'class', 44, cNMB, fMMB, gg);
                        var xYMB = _oz(z, 45, cNMB, fMMB, gg);
                        _(oXMB, xYMB);
                        _(eVMB, oXMB);
                        _(lSMB, eVMB);
                    } else if (_oz(z, 46, cNMB, fMMB, gg)) {
                        lSMB.wxVkey = 2;
                        var oZMB = _n('v');
                        _rz(z, oZMB, 'class', 47, cNMB, fMMB, gg);
                        _(lSMB, oZMB);
                    } else if (_oz(z, 48, cNMB, fMMB, gg)) {
                        lSMB.wxVkey = 3;
                        var f1MB = _n('v');
                        _rz(z, f1MB, 'class', 49, cNMB, fMMB, gg);
                        _(lSMB, f1MB);
                    }
                    lSMB.wxXCkey = 1;
                    lSMB.wxXCkey = 3;
                    _(cQMB, oRMB);
                    var c2MB = _n('v');
                    _rz(z, c2MB, 'class', 50, cNMB, fMMB, gg);
                    var h3MB = _n('v');
                    var o6MB = _n('v');
                    _rz(z, o6MB, 'class', 51, cNMB, fMMB, gg);
                    var l7MB = _oz(z, 52, cNMB, fMMB, gg);
                    _(o6MB, l7MB);
                    _(h3MB, o6MB);
                    var o4MB = _v();
                    _(h3MB, o4MB);
                    if (_oz(z, 53, cNMB, fMMB, gg)) {
                        o4MB.wxVkey = 1;
                        var a8MB = _n('v');
                        _rz(z, a8MB, 'class', 54, cNMB, fMMB, gg);
                        var t9MB = _n('text');
                        _rz(z, t9MB, 'class', 55, cNMB, fMMB, gg);
                        var e0MB = _oz(z, 56, cNMB, fMMB, gg);
                        _(t9MB, e0MB);
                        _(a8MB, t9MB);
                        var bANB = _n('text');
                        var oBNB = _oz(z, 57, cNMB, fMMB, gg);
                        _(bANB, oBNB);
                        _(a8MB, bANB);
                        _(o4MB, a8MB);
                    }
                    var c5MB = _v();
                    _(h3MB, c5MB);
                    if (_oz(z, 58, cNMB, fMMB, gg)) {
                        c5MB.wxVkey = 1;
                        var xCNB = _n('v');
                        _rz(z, xCNB, 'class', 59, cNMB, fMMB, gg);
                        var oDNB = _oz(z, 60, cNMB, fMMB, gg);
                        _(xCNB, oDNB);
                        _(c5MB, xCNB);
                        var fENB = _n('v');
                        _rz(z, fENB, 'class', 61, cNMB, fMMB, gg);
                        var cFNB = _oz(z, 62, cNMB, fMMB, gg);
                        _(fENB, cFNB);
                        _(c5MB, fENB);
                    } else {
                        c5MB.wxVkey = 2;
                        var hGNB = _n('v');
                        _rz(z, hGNB, 'class', 63, cNMB, fMMB, gg);
                        var oHNB = _n('v');
                        _rz(z, oHNB, 'class', 64, cNMB, fMMB, gg);
                        var cINB = _oz(z, 65, cNMB, fMMB, gg);
                        _(oHNB, cINB);
                        _(hGNB, oHNB);
                        var oJNB = _n('v');
                        _rz(z, oJNB, 'class', 66, cNMB, fMMB, gg);
                        _(hGNB, oJNB);
                        var lKNB = _n('v');
                        _rz(z, lKNB, 'class', 67, cNMB, fMMB, gg);
                        var aLNB = _oz(z, 68, cNMB, fMMB, gg);
                        _(lKNB, aLNB);
                        _(hGNB, lKNB);
                        _(c5MB, hGNB);
                    }
                    o4MB.wxXCkey = 1;
                    c5MB.wxXCkey = 1;
                    _(c2MB, h3MB);
                    var tMNB = _n('v');
                    _rz(z, tMNB, 'class', 69, cNMB, fMMB, gg);
                    var eNNB = _v();
                    _(tMNB, eNNB);
                    if (_oz(z, 70, cNMB, fMMB, gg)) {
                        eNNB.wxVkey = 1;
                        var xQNB = _mz(z, 'v', ['catch:tap', 71, 'class', 1, 'data-show-id', 2], [], cNMB, fMMB, gg);
                        var oRNB = _oz(z, 74, cNMB, fMMB, gg);
                        _(xQNB, oRNB);
                        _(eNNB, xQNB);
                    }
                    var bONB = _v();
                    _(tMNB, bONB);
                    if (_oz(z, 75, cNMB, fMMB, gg)) {
                        bONB.wxVkey = 1;
                        var fSNB = _mz(z, 'v', ['catchtap', 76, 'class', 1, 'data-index', 2], [], cNMB, fMMB, gg);
                        var cTNB = _oz(z, 79, cNMB, fMMB, gg);
                        _(fSNB, cTNB);
                        _(bONB, fSNB);
                    }
                    var oPNB = _v();
                    _(tMNB, oPNB);
                    if (_oz(z, 80, cNMB, fMMB, gg)) {
                        oPNB.wxVkey = 1;
                        var hUNB = _mz(z, 'v', ['catchtap', 81, 'class', 1, 'data-index', 2], [], cNMB, fMMB, gg);
                        var oVNB = _oz(z, 84, cNMB, fMMB, gg);
                        _(hUNB, oVNB);
                        _(oPNB, hUNB);
                    }
                    eNNB.wxXCkey = 1;
                    bONB.wxXCkey = 1;
                    oPNB.wxXCkey = 1;
                    _(c2MB, tMNB);
                    _(cQMB, c2MB);
                    _(hOMB, cQMB);
                    return hOMB;
                };
                xKMB.wxXCkey = 4;
                _2z(z, 28, oLMB, e, s, gg, xKMB, 'item', 'index', 'index');
                _(lEMB, oJMB);
            }
            lEMB.wxXCkey = 1;
            lEMB.wxXCkey = 3;
            _(l1LB, oDMB);
            var cWNB = _n('v');
            _rz(z, cWNB, 'class', 85, e, s, gg);
            var oXNB = _mz(z, 'v', ['bindtap', 86, 'class', 1], [], e, s, gg);
            var lYNB = _n('v');
            var aZNB = _oz(z, 88, e, s, gg);
            _(lYNB, aZNB);
            _(oXNB, lYNB);
            _(cWNB, oXNB);
            var t1NB = _n('t');
            _(cWNB, t1NB);
            _(l1LB, cWNB);
            var e2NB = _n('t');
            _(l1LB, e2NB);
            _(oXLB, l1LB);
            var cYLB = _v();
            _(oXLB, cYLB);
            if (_oz(z, 89, e, s, gg)) {
                cYLB.wxVkey = 1;
                var b3NB = _n('v');
                _rz(z, b3NB, 'class', 90, e, s, gg);
                var o4NB = _n('bw');
                _rz(z, o4NB, 'hintText', 91, e, s, gg);
                _(b3NB, o4NB);
                _(cYLB, b3NB);
            }
            var x5NB = _mz(
                z,
                'eu',
                ['canShowShortLink', -1, 'externalLink', -1, 'supportPreview', -1, 'bind:close', 92, 'externalLinkData', 1, 'preLoad', 2, 'shareParams', 3, 'show', 4],
                [],
                e,
                s,
                gg
            );
            _(oXLB, x5NB);
            cYLB.wxXCkey = 1;
            cYLB.wxXCkey = 3;
            _(r, oXLB);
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
                g = '$gwx6_XC_8';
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
    $gwx6_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/liveTool/liveTool.wxml'] = [$gwx6_XC_8, './packageA/pages/liveTool/liveTool.wxml'];
} else {
    __wxAppCode__['packageA/pages/liveTool/liveTool.wxml'] = $gwx6_XC_8('./packageA/pages/liveTool/liveTool.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageA/pages/liveTool/liveTool.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'b2a{padding-bottom:',
            [0, 138],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2b{background:#fff}\n.',
            [1],
            'b2a .',
            [1],
            'b2b .',
            [1],
            'b2c{align-items:center;display:flex;height:',
            [0, 120],
            ';padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2b .',
            [1],
            'b2c .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 86],
            ';width:',
            [0, 86],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2b .',
            [1],
            'b2c .',
            [1],
            'b2d{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2b .',
            [1],
            'b2c .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            ';max-width:',
            [0, 584],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'b2a .',
            [1],
            'b2b .',
            [1],
            'b2c .',
            [1],
            'ka{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1;margin-top:',
            [0, 10],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e{background:#fff;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'kx{align-items:center;color:#151516;display:flex;font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 24],
            ' 0 ',
            [0, 32],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'kx .',
            [1],
            'b2f{color:#9c9c9c;font-size:',
            [0, 28],
            ';font-weight:400;line-height:1}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7{border-top:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'e9{border-radius:',
            [0, 8],
            ';height:',
            [0, 180],
            ';position:relative;width:',
            [0, 180],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'e9 .',
            [1],
            'b2g{align-items:center;background-color:rgba(255,103,34,.8);border-radius:0 0 ',
            [0, 8],
            ' ',
            [0, 8],
            ';bottom:0;display:flex;height:',
            [0, 30],
            ';justify-content:center;left:0;position:absolute;width:',
            [0, 180],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'e9 .',
            [1],
            'b2g .',
            [1],
            'av{height:',
            [0, 20],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'e9 .',
            [1],
            'b2g .',
            [1],
            'aw{color:#fff;font-size:',
            [0, 20],
            ';line-height:1}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'e9 .',
            [1],
            'by2{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e339.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;background-size:cover;border-radius:0 0 ',
            [0, 8],
            ' ',
            [0, 8],
            ';bottom:0;height:',
            [0, 30],
            ';left:0;position:absolute;width:',
            [0, 180],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'e9 .',
            [1],
            'by2.',
            [1],
            'b2h{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6e26.png.slim.png")}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'e9 .',
            [1],
            'by2.',
            [1],
            'ahb{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/74f8.png.slim.png")}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'e9 .',
            [1],
            'fj{border-radius:',
            [0, 8],
            ';height:',
            [0, 180],
            ';width:',
            [0, 180],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6{display:flex;flex-direction:column;flex-grow:1;justify-content:space-between;margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            't{color:#151516;font-size:',
            [0, 26],
            ';line-height:',
            [0, 40],
            ';max-width:',
            [0, 500],
            ';overflow:hidden;position:relative;text-overflow:ellipsis;top:',
            [0, -6],
            ';white-space:nowrap}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'b2i{color:#ff6722;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'b2i.',
            [1],
            'b2j{color:#9c9c9c}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'b2k{line-height:',
            [0, 24],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'b2k,.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'b2l{color:#58595b;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'b2l{align-items:center;display:flex;flex-direction:row;justify-content:flex-start;line-height:1}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'b2l .',
            [1],
            'h9{background:rgba(0,0,0,.08);height:',
            [0, 20],
            ';margin:0 ',
            [0, 10],
            ';width:',
            [0, 2],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'b2m{align-items:center;color:#151516;display:flex;font-size:',
            [0, 24],
            ';justify-content:flex-end;line-height:1}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'b2m .',
            [1],
            'btn{border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';display:flex;flex-direction:column;height:',
            [0, 50],
            ';justify-content:center;text-align:center;width:',
            [0, 128],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'b2m .',
            [1],
            'btn:last-child{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'b2m .',
            [1],
            'btn.',
            [1],
            'b2n{border:1px solid rgba(7,193,96,.4);color:#07c160}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'd1{color:#9c9c9c;display:flex;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 4],
            '}\n.',
            [1],
            'b2a .',
            [1],
            'b2e .',
            [1],
            'l7 .',
            [1],
            'f6 .',
            [1],
            'd1 .',
            [1],
            'b2o{margin-right:',
            [0, 22],
            '}\n.',
            [1],
            'b2a .',
            [1],
            's-{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ' ',
            [0, 32],
            ';position:fixed;width:100%;z-index:11}\n.',
            [1],
            'b2a .',
            [1],
            's- .',
            [1],
            'btn{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;position:relative;width:100%}\n.',
            [1],
            'b2a .',
            [1],
            's- .',
            [1],
            'btn,.',
            [1],
            'b2p{align-items:center;display:flex}\n.',
            [1],
            'b2p{background:#fff9e4;height:',
            [0, 70],
            ';justify-content:space-between;padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'b2p,.',
            [1],
            'b2p .',
            [1],
            'b2q{color:#58595b;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'b2p .',
            [1],
            'b2q{border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 4],
            ';padding:',
            [0, 8],
            ' ',
            [0, 12],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/pages/liveTool/liveTool.wxss:1:1)',
        {
            path: './packageA/pages/liveTool/liveTool.wxss'
        }
    );
}
