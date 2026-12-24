$gwx19_XC_29 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_29 || [];
        function gz$gwx19_XC_29_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_29_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_29_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_29_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '自动审核']);
                Z([3, 'be5']);
                Z([3, 'aiy ep_']);
                Z([3, 'b4s ep7']);
                Z([3, 't']);
                Z([3, '审核通过条件']);
                Z([3, 'lq']);
                Z([3, '(请至少设置一项)']);
                Z([3, 'brd']);
                Z([3, 'handleRuleTypeChange']);
                Z([3, 'bre']);
                Z([[6], [[7], [3, 'AUTO_CHECK_TYPE']], [3, 'CHECK_ONE']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'passRule']],
                    [[6], [[7], [3, 'AUTO_CHECK_TYPE']], [3, 'CHECK_ONE']]
                ]);
                Z([3, 'lj']);
                Z([3, '满足任一设置条件']);
                Z(z[10]);
                Z(z[11]);
                Z([[6], [[7], [3, 'AUTO_CHECK_TYPE']], [3, 'CHECK_ALL']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'passRule']],
                    [[6], [[7], [3, 'AUTO_CHECK_TYPE']], [3, 'CHECK_ALL']]
                ]);
                Z(z[14]);
                Z([3, '满足全部设置条件']);
                Z([3, 'ctr']);
                Z([3, 'des']);
                Z([3, 'b9f']);
                Z([3, '团成员人数需大于']);
                Z([3, 'disabledBlock']);
                Z([3, 'ep8']);
                Z([3, 'handleGroupMemberNumInput']);
                Z(z[28]);
                Z([3, 'setting-input']);
                Z([3, '请输入']);
                Z([3, 'v4']);
                Z([3, 'number']);
                Z([
                    [2, '||'],
                    [[7], [3, 'fansCntMin']],
                    [1, null]
                ]);
                Z([3, 'ep9']);
                Z([3, '人']);
                Z(z[23]);
                Z(z[24]);
                Z([3, '跟团次数需大于']);
                Z(z[26]);
                Z(z[27]);
                Z([3, 'handleMemberOrderNumInput']);
                Z(z[42]);
                Z(z[30]);
                Z(z[31]);
                Z(z[32]);
                Z(z[33]);
                Z([
                    [2, '||'],
                    [[7], [3, 'orderCntMin']],
                    [1, null]
                ]);
                Z(z[35]);
                Z([3, '次']);
                Z([3, 'aiy hmm']);
                Z([3, 'b4s']);
                Z(z[5]);
                Z([3, '预计符合条件团长']);
                Z([3, 'togglePreviewPanelShow']);
                Z([3, 'awm']);
                Z([3, 'lk']);
                Z([a, [[7], [3, 'previewTotal']], z[36]]);
                Z([[7], [3, 'previewTotal']]);
                Z([3, 'd']);
                Z(z[22]);
                Z([[6], [[7], [3, 'conditionTexts']], [3, 'length']]);
                Z([3, 'ep-']);
                Z([a, [3, ' 满足以下'], [[7], [3, 'rulesNumText']], [3, '条件的团长将会自动通过审核 ']]);
                Z([a, [3, ' '], [[6], [[7], [3, 'conditionTexts']], [1, 0]], [3, ' ']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'conditionTexts']], [3, 'length']],
                    [1, 1]
                ]);
                Z([a, [[6], [[7], [3, 'conditionTexts']], [1, 1]]]);
                Z([3, '162']);
                Z([3, 'dt1']);
                Z([3, 'eqg']);
                Z([3, '每日最多修改5次，请谨慎保存']);
                Z([3, 'ha']);
                Z([[7], [3, 'autoEnable']]);
                Z([3, 'handleAuditCancel']);
                Z([3, 'u6 btn']);
                Z([3, '关闭自动审核']);
                Z([3, 'handleAuditSave']);
                Z([3, 'lm btn']);
                Z([3, '保存']);
                Z(z[77]);
                Z(z[78]);
                Z(z[79]);
                Z([3, 'btnsImpr']);
                Z(z[55]);
                Z([[7], [3, 'showPreviewPanel']]);
                Z([3, 'eqa']);
                Z([3, 'body']);
                Z([3, 'm6']);
                Z(z[5]);
                Z([3, '以下符合条件的帮卖申请将直接通过']);
                Z(z[55]);
                Z([3, 'bq']);
                Z([3, 'br4']);
                Z([3, 'loadCheckPreview']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'previewList']]);
                Z([3, 'userNo']);
                Z([3, 'eqb']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'g3']);
                Z([1, false]);
                Z([3, 'dd']);
                Z([3, 'bb-']);
                Z([3, 'j']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([3, 'eqc']);
                Z([3, '团成员数']);
                Z([3, 'ka']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'followerCnt']]]);
                Z([3, '跟团人次']);
                Z(z[113]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'followActivityCnt']]]);
                Z([[6], [[7], [3, 'item']], [3, 'inviteNickname']]);
                Z([3, 'eqd']);
                Z([3, 'eqe']);
                Z([a, [3, '由'], [[6], [[7], [3, 'item']], [3, 'inviteNickname']], [3, '推荐']]);
                Z([3, 'eqf']);
                Z([a, [3, '备注：'], [[6], [[7], [3, 'item']], [3, 'remark']]]);
                Z([3, '138']);
                Z(z[69]);
                Z(z[72]);
                Z(z[55]);
                Z(z[75]);
                Z([3, '返回修改']);
                Z(z[55]);
                Z(z[78]);
                Z([3, '确定']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_29_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_29_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_29 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_29 = true;
        var x = ['./packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_29_1();
            var l9CC = _n('r');
            _rz(z, l9CC, 'style', 0, e, s, gg);
            var a0CC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(l9CC, a0CC);
            var tADC = _n('v');
            _rz(z, tADC, 'class', 2, e, s, gg);
            var eBDC = _n('v');
            _rz(z, eBDC, 'class', 3, e, s, gg);
            var bCDC = _n('v');
            _rz(z, bCDC, 'class', 4, e, s, gg);
            var oDDC = _n('v');
            _rz(z, oDDC, 'class', 5, e, s, gg);
            var xEDC = _n('text');
            var oFDC = _oz(z, 6, e, s, gg);
            _(xEDC, oFDC);
            _(oDDC, xEDC);
            var fGDC = _n('text');
            _rz(z, fGDC, 'class', 7, e, s, gg);
            var cHDC = _oz(z, 8, e, s, gg);
            _(fGDC, cHDC);
            _(oDDC, fGDC);
            _(bCDC, oDDC);
            var hIDC = _n('v');
            _rz(z, hIDC, 'class', 9, e, s, gg);
            var oJDC = _mz(z, 'v', ['bind:tap', 10, 'class', 1, 'data-value', 2], [], e, s, gg);
            var cKDC = _n('m');
            _rz(z, cKDC, 'select', 13, e, s, gg);
            _(oJDC, cKDC);
            var oLDC = _n('text');
            _rz(z, oLDC, 'class', 14, e, s, gg);
            var lMDC = _oz(z, 15, e, s, gg);
            _(oLDC, lMDC);
            _(oJDC, oLDC);
            _(hIDC, oJDC);
            var aNDC = _mz(z, 'v', ['bind:tap', 16, 'class', 1, 'data-value', 2], [], e, s, gg);
            var tODC = _n('m');
            _rz(z, tODC, 'select', 19, e, s, gg);
            _(aNDC, tODC);
            var ePDC = _n('text');
            _rz(z, ePDC, 'class', 20, e, s, gg);
            var bQDC = _oz(z, 21, e, s, gg);
            _(ePDC, bQDC);
            _(aNDC, ePDC);
            _(hIDC, aNDC);
            _(bCDC, hIDC);
            _(eBDC, bCDC);
            var oRDC = _n('v');
            _rz(z, oRDC, 'class', 22, e, s, gg);
            var xSDC = _n('v');
            _rz(z, xSDC, 'class', 23, e, s, gg);
            var oTDC = _n('v');
            _rz(z, oTDC, 'class', 24, e, s, gg);
            var fUDC = _oz(z, 25, e, s, gg);
            _(oTDC, fUDC);
            _(xSDC, oTDC);
            var cVDC = _mz(z, 'v', ['bindtap', 26, 'class', 1], [], e, s, gg);
            var hWDC = _mz(z, 'input', ['bindblur', 28, 'bindinput', 1, 'class', 2, 'placeholder', 3, 'placeholderClass', 4, 'type', 5, 'value', 6], [], e, s, gg);
            _(cVDC, hWDC);
            _(xSDC, cVDC);
            var oXDC = _n('v');
            _rz(z, oXDC, 'class', 35, e, s, gg);
            var cYDC = _oz(z, 36, e, s, gg);
            _(oXDC, cYDC);
            _(xSDC, oXDC);
            _(oRDC, xSDC);
            var oZDC = _n('v');
            _rz(z, oZDC, 'class', 37, e, s, gg);
            var l1DC = _n('v');
            _rz(z, l1DC, 'class', 38, e, s, gg);
            var a2DC = _oz(z, 39, e, s, gg);
            _(l1DC, a2DC);
            _(oZDC, l1DC);
            var t3DC = _mz(z, 'v', ['bindtap', 40, 'class', 1], [], e, s, gg);
            var e4DC = _mz(z, 'input', ['bindblur', 42, 'bindinput', 1, 'class', 2, 'placeholder', 3, 'placeholderClass', 4, 'type', 5, 'value', 6], [], e, s, gg);
            _(t3DC, e4DC);
            _(oZDC, t3DC);
            var b5DC = _n('v');
            _rz(z, b5DC, 'class', 49, e, s, gg);
            var o6DC = _oz(z, 50, e, s, gg);
            _(b5DC, o6DC);
            _(oZDC, b5DC);
            _(oRDC, oZDC);
            _(eBDC, oRDC);
            _(tADC, eBDC);
            var x7DC = _n('v');
            _rz(z, x7DC, 'class', 51, e, s, gg);
            var o8DC = _n('v');
            _rz(z, o8DC, 'class', 52, e, s, gg);
            var f9DC = _n('text');
            _rz(z, f9DC, 'class', 53, e, s, gg);
            var c0DC = _oz(z, 54, e, s, gg);
            _(f9DC, c0DC);
            _(o8DC, f9DC);
            var hAEC = _mz(z, 'v', ['bind:tap', 55, 'class', 1], [], e, s, gg);
            var cCEC = _n('text');
            _rz(z, cCEC, 'class', 57, e, s, gg);
            var oDEC = _oz(z, 58, e, s, gg);
            _(cCEC, oDEC);
            _(hAEC, cCEC);
            var oBEC = _v();
            _(hAEC, oBEC);
            if (_oz(z, 59, e, s, gg)) {
                oBEC.wxVkey = 1;
                var lEEC = _n('v');
                _rz(z, lEEC, 'class', 60, e, s, gg);
                _(oBEC, lEEC);
            }
            oBEC.wxXCkey = 1;
            _(o8DC, hAEC);
            _(x7DC, o8DC);
            var aFEC = _n('v');
            _rz(z, aFEC, 'class', 61, e, s, gg);
            var tGEC = _v();
            _(aFEC, tGEC);
            if (_oz(z, 62, e, s, gg)) {
                tGEC.wxVkey = 1;
                var eHEC = _n('v');
                _rz(z, eHEC, 'class', 63, e, s, gg);
                var oJEC = _oz(z, 64, e, s, gg);
                _(eHEC, oJEC);
                var xKEC = _n('v');
                _(eHEC, xKEC);
                var oLEC = _oz(z, 65, e, s, gg);
                _(eHEC, oLEC);
                var fMEC = _n('v');
                _(eHEC, fMEC);
                var bIEC = _v();
                _(eHEC, bIEC);
                if (_oz(z, 66, e, s, gg)) {
                    bIEC.wxVkey = 1;
                    var cNEC = _n('text');
                    var hOEC = _oz(z, 67, e, s, gg);
                    _(cNEC, hOEC);
                    _(bIEC, cNEC);
                }
                bIEC.wxXCkey = 1;
                _(tGEC, eHEC);
            }
            tGEC.wxXCkey = 1;
            _(x7DC, aFEC);
            _(tADC, x7DC);
            _(l9CC, tADC);
            var oPEC = _n('t');
            _rz(z, oPEC, 'deltaHeight', 68, e, s, gg);
            _(l9CC, oPEC);
            var cQEC = _n('v');
            _rz(z, cQEC, 'class', 69, e, s, gg);
            var oREC = _n('v');
            _rz(z, oREC, 'class', 70, e, s, gg);
            var lSEC = _oz(z, 71, e, s, gg);
            _(oREC, lSEC);
            _(cQEC, oREC);
            var aTEC = _n('v');
            _rz(z, aTEC, 'class', 72, e, s, gg);
            var tUEC = _v();
            _(aTEC, tUEC);
            if (_oz(z, 73, e, s, gg)) {
                tUEC.wxVkey = 1;
                var eVEC = _mz(z, 'v', ['bindtap', 74, 'class', 1], [], e, s, gg);
                var bWEC = _oz(z, 76, e, s, gg);
                _(eVEC, bWEC);
                _(tUEC, eVEC);
                var oXEC = _mz(z, 'v', ['bindtap', 77, 'class', 1], [], e, s, gg);
                var xYEC = _oz(z, 79, e, s, gg);
                _(oXEC, xYEC);
                _(tUEC, oXEC);
            } else {
                tUEC.wxVkey = 2;
                var oZEC = _mz(z, 'v', ['bindtap', 80, 'class', 1], [], e, s, gg);
                var f1EC = _oz(z, 82, e, s, gg);
                _(oZEC, f1EC);
                _(tUEC, oZEC);
            }
            tUEC.wxXCkey = 1;
            _(cQEC, aTEC);
            var c2EC = _n('e');
            _rz(z, c2EC, 'bind:onImpr', 83, e, s, gg);
            _(cQEC, c2EC);
            var h3EC = _n('t');
            _(cQEC, h3EC);
            _(l9CC, cQEC);
            var o4EC = _mz(z, 'p', ['bind:close', 84, 'show', 1], [], e, s, gg);
            var c5EC = _mz(z, 'v', ['class', 86, 'slot', 1], [], e, s, gg);
            var o6EC = _n('v');
            _rz(z, o6EC, 'class', 88, e, s, gg);
            var l7EC = _n('text');
            _rz(z, l7EC, 'class', 89, e, s, gg);
            var a8EC = _oz(z, 90, e, s, gg);
            _(l7EC, a8EC);
            _(o6EC, l7EC);
            var t9EC = _mz(z, 'v', ['catch:tap', 91, 'class', 1], [], e, s, gg);
            _(o6EC, t9EC);
            _(c5EC, o6EC);
            var e0EC = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 93], [], e, s, gg);
            var bAFC = _mz(z, 's', ['bind:loadMore', 94, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
            var oBFC = _v();
            _(bAFC, oBFC);
            var xCFC = function (fEFC, oDFC, cFFC, gg) {
                var oHFC = _n('v');
                _rz(z, oHFC, 'class', 102, fEFC, oDFC, gg);
                var cIFC = _n('v');
                _rz(z, cIFC, 'class', 103, fEFC, oDFC, gg);
                var oJFC = _mz(z, 'a', ['src', 104, 'vClass', 1, 'webp', 2], [], fEFC, oDFC, gg);
                _(cIFC, oJFC);
                _(oHFC, cIFC);
                var lKFC = _n('v');
                _rz(z, lKFC, 'class', 107, fEFC, oDFC, gg);
                var tMFC = _n('v');
                _rz(z, tMFC, 'class', 108, fEFC, oDFC, gg);
                var eNFC = _n('text');
                _rz(z, eNFC, 'class', 109, fEFC, oDFC, gg);
                var bOFC = _oz(z, 110, fEFC, oDFC, gg);
                _(eNFC, bOFC);
                _(tMFC, eNFC);
                _(lKFC, tMFC);
                var oPFC = _n('v');
                _rz(z, oPFC, 'class', 111, fEFC, oDFC, gg);
                var xQFC = _n('v');
                var oRFC = _oz(z, 112, fEFC, oDFC, gg);
                _(xQFC, oRFC);
                var fSFC = _n('text');
                _rz(z, fSFC, 'class', 113, fEFC, oDFC, gg);
                var cTFC = _oz(z, 114, fEFC, oDFC, gg);
                _(fSFC, cTFC);
                _(xQFC, fSFC);
                _(oPFC, xQFC);
                var hUFC = _n('v');
                var oVFC = _oz(z, 115, fEFC, oDFC, gg);
                _(hUFC, oVFC);
                var cWFC = _n('text');
                _rz(z, cWFC, 'class', 116, fEFC, oDFC, gg);
                var oXFC = _oz(z, 117, fEFC, oDFC, gg);
                _(cWFC, oXFC);
                _(hUFC, cWFC);
                _(oPFC, hUFC);
                _(lKFC, oPFC);
                var aLFC = _v();
                _(lKFC, aLFC);
                if (_oz(z, 118, fEFC, oDFC, gg)) {
                    aLFC.wxVkey = 1;
                    var lYFC = _n('v');
                    _rz(z, lYFC, 'class', 119, fEFC, oDFC, gg);
                    var aZFC = _n('v');
                    _rz(z, aZFC, 'class', 120, fEFC, oDFC, gg);
                    _(lYFC, aZFC);
                    var t1FC = _n('text');
                    var e2FC = _oz(z, 121, fEFC, oDFC, gg);
                    _(t1FC, e2FC);
                    _(lYFC, t1FC);
                    _(aLFC, lYFC);
                }
                var b3FC = _n('v');
                _rz(z, b3FC, 'class', 122, fEFC, oDFC, gg);
                var o4FC = _oz(z, 123, fEFC, oDFC, gg);
                _(b3FC, o4FC);
                _(lKFC, b3FC);
                aLFC.wxXCkey = 1;
                _(oHFC, lKFC);
                _(cFFC, oHFC);
                return cFFC;
            };
            oBFC.wxXCkey = 4;
            _2z(z, 100, xCFC, e, s, gg, oBFC, 'item', 'index', 'userNo');
            _(e0EC, bAFC);
            _(c5EC, e0EC);
            var x5FC = _n('t');
            _rz(z, x5FC, 'deltaHeight', 124, e, s, gg);
            _(c5EC, x5FC);
            var o6FC = _n('v');
            _rz(z, o6FC, 'class', 125, e, s, gg);
            var f7FC = _n('v');
            _rz(z, f7FC, 'class', 126, e, s, gg);
            var c8FC = _mz(z, 'v', ['bindtap', 127, 'class', 1], [], e, s, gg);
            var h9FC = _oz(z, 129, e, s, gg);
            _(c8FC, h9FC);
            _(f7FC, c8FC);
            var o0FC = _mz(z, 'v', ['bindtap', 130, 'class', 1], [], e, s, gg);
            var cAGC = _oz(z, 132, e, s, gg);
            _(o0FC, cAGC);
            _(f7FC, o0FC);
            _(o6FC, f7FC);
            var oBGC = _n('t');
            _(o6FC, oBGC);
            _(c5EC, o6FC);
            _(o4EC, c5EC);
            _(l9CC, o4EC);
            var lCGC = _n('an');
            _rz(z, lCGC, 'id', 133, e, s, gg);
            _(l9CC, lCGC);
            _(r, l9CC);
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
                g = '$gwx19_XC_29';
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
    $gwx19_XC_29();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxml'] = [
        $gwx19_XC_29,
        './packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxml'] = $gwx19_XC_29(
        './packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'be5 .',
            [1],
            'aiy{background-color:#fff;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy:first-child{margin-top:0}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'b4s{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;font-size:',
            [0, 30],
            ';justify-content:space-between;line-height:',
            [0, 42],
            ';min-height:',
            [0, 96],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'b4s.',
            [1],
            'ep7{display:block}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'b4s .',
            [1],
            't{color:#151516}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'b4s .',
            [1],
            'lq{color:#9c9c9c;font-size:',
            [0, 26],
            ';margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'b4s .',
            [1],
            'awm{align-items:center;display:flex}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'b4s .',
            [1],
            'awm .',
            [1],
            'lk{color:#58595b;line-height:',
            [0, 48],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'b4s .',
            [1],
            'awm .',
            [1],
            'd{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/b6d3.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'des{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 96],
            ';line-height:',
            [0, 42],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'des:last-child{border-bottom:0}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'des .',
            [1],
            'b9f{flex-shrink:0;margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'des .',
            [1],
            'ep8{flex-grow:1;text-align:right}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'des .',
            [1],
            'ep8 wx-input{color:#58595b}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'des .',
            [1],
            'ep9{flex-shrink:0;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'des .',
            [1],
            'v4{color:#9c9c9c}\n.',
            [1],
            'be5 .',
            [1],
            'ep_ .',
            [1],
            'b4s{padding:',
            [0, 28],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'ep_ .',
            [1],
            'brd{display:flex;margin-top:',
            [0, 26],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'ep_ .',
            [1],
            'brd .',
            [1],
            'bre{display:flex;margin-left:',
            [0, 52],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'ep_ .',
            [1],
            'brd .',
            [1],
            'bre:first-child{margin-left:0}\n.',
            [1],
            'be5 .',
            [1],
            'ep_ .',
            [1],
            'brd .',
            [1],
            'bre .',
            [1],
            'lj{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 36],
            ';margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'ep-{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'eqa{background-color:#fff;border-radius:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0 0}\n.',
            [1],
            'eqa .',
            [1],
            'm6{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 36],
            ';font-weight:700;height:',
            [0, 108],
            ';padding:0 ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'eqa .',
            [1],
            'm6 .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 30],
            ';top:',
            [0, 30],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'eqa .',
            [1],
            'br4{max-height:',
            [0, 712],
            '}\n.',
            [1],
            'eqa .',
            [1],
            'eqb{border-top:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 32],
            '}\n.',
            [1],
            'eqa .',
            [1],
            'eqb:first-child{border-top:0}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'h{overflow:hidden;position:relative}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'h::after{background:rgba(0,0,0,.03);content:"";height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';flex-shrink:0;height:',
            [0, 76],
            ';width:',
            [0, 76],
            '}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'h .',
            [1],
            'g3{display:block;height:100%;width:100%}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd{color:#58595b;flex-grow:1;font-size:',
            [0, 26],
            ';line-height:1;margin-left:',
            [0, 20],
            '}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd .',
            [1],
            'bb-{display:flex;margin-top:',
            [0, -4],
            '}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd .',
            [1],
            'bb- .',
            [1],
            'j{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 36],
            '}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd .',
            [1],
            'eqc{display:flex;margin-top:',
            [0, 14],
            '}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd .',
            [1],
            'eqc wx-v,.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd .',
            [1],
            'eqc wx-view{margin-left:',
            [0, 32],
            '}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd .',
            [1],
            'eqc wx-v .',
            [1],
            'ka,.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd .',
            [1],
            'eqc wx-view .',
            [1],
            'ka{color:#151516;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd .',
            [1],
            'eqc wx-v:first-child,.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd .',
            [1],
            'eqc wx-view:first-child{margin-left:0}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd .',
            [1],
            'eqd{display:flex;line-height:',
            [0, 30],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd .',
            [1],
            'eqd .',
            [1],
            'eqe{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/cd41.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 30],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'eqa .',
            [1],
            'eqb .',
            [1],
            'dd .',
            [1],
            'eqf{margin-top:',
            [0, 16],
            ';max-width:',
            [0, 590],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'dt1{background-color:#fff;bottom:0;left:0;position:fixed;width:100%}\n.',
            [1],
            'dt1 .',
            [1],
            'eqg{background:#fff9e4;color:#58595b;font-size:',
            [0, 26],
            ';height:',
            [0, 70],
            ';line-height:',
            [0, 70],
            ';padding-left:',
            [0, 24],
            ';width:100vw}\n.',
            [1],
            'dt1 .',
            [1],
            'ha{border-top:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 24],
            '}\n.',
            [1],
            'dt1 .',
            [1],
            'ha .',
            [1],
            'btn{align-items:center;border:1px solid var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';display:flex;flex:1;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 86],
            ';margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'dt1 .',
            [1],
            'ha .',
            [1],
            'btn:first-child{margin-left:0}\n.',
            [1],
            'dt1 .',
            [1],
            'ha .',
            [1],
            'btn.',
            [1],
            'u6{background-color:#fff;color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'dt1 .',
            [1],
            'ha .',
            [1],
            'btn.',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);color:#fff}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxss:1:2853)',
        {
            path: './packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxss'
        }
    );
}
