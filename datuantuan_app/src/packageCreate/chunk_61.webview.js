$gwx10_XC_58 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_58 || [];
        function gz$gwx10_XC_58_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '立享免单']);
                Z([3, 'er2']);
                Z([3, 'bww']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'ASSIST_FREE_STATUS']], [3, 'init']]
                ]);
                Z([3, '本团免单活动未开始']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'ASSIST_FREE_STATUS']], [3, 'close']]
                ]);
                Z([3, '本团免单活动已关闭']);
                Z([[7], [3, 'isEnd']]);
                Z([3, '本团免单活动已结束']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'ASSIST_FREE_STATUS']], [3, 'open']]
                ]);
                Z([3, 'd9-']);
                Z([3, ' 活动已开始']);
                Z([a, [[7], [3, 'startDay']]]);
                Z([3, '天， ']);
                Z([[7], [3, 'endTime']]);
                Z([[7], [3, 'startTime']]);
                Z([3, 'dq']);
                Z([3, ' 后结束 ']);
                Z([3, 'handleClose']);
                Z([3, 'fp']);
                Z([3, '9667011']);
                Z([3, '关闭活动']);
                Z([3, 'q4']);
                Z(z[3]);
                Z([3, '规则详情']);
                Z([3, 'bwv']);
                Z([3, 'vy']);
                Z([3, 'd_a']);
                Z([3, '免单券类型']);
                Z([3, 'f6']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'couponType']],
                            [1, 0]
                        ],
                        [1, '无门槛券'],
                        [1, '满减券']
                    ]
                ]);
                Z(z[27]);
                Z(z[28]);
                Z([3, '免单券金额']);
                Z(z[30]);
                Z([a, [[7], [3, 'couponPackAmount']], [3, '元券']]);
                Z([a, [3, '：'], [[7], [3, 'couponText']]]);
                Z(z[27]);
                Z(z[28]);
                Z([3, '本团免单券数量']);
                Z(z[30]);
                Z([a, [[7], [3, 'totalRewards']]]);
                Z(z[27]);
                Z(z[28]);
                Z([3, '免单券使用期限']);
                Z(z[30]);
                Z([a, [[7], [3, 'durationDays']], [3, '天']]);
                Z(z[27]);
                Z(z[28]);
                Z([3, '助力对象']);
                Z(z[30]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'assistType']],
                            [1, 0]
                        ],
                        [1, '不限身份'],
                        [1, '店新客']
                    ]
                ]);
                Z(z[27]);
                Z(z[28]);
                Z([3, '助力人数']);
                Z(z[30]);
                Z([a, [[7], [3, 'assistCnt']], [3, '人']]);
                Z(z[23]);
                Z(z[3]);
                Z([3, '数据详情']);
                Z([3, 'handleToRecord']);
                Z([3, 'dms']);
                Z([3, '领取详情 ']);
                Z([3, 'c3k']);
                Z([3, 'a3z']);
                Z([3, 'dl2']);
                Z([[7], [3, 'sentRewards']]);
                Z([3, 'd_b']);
                Z([3, '¥']);
                Z([a, [[7], [3, 'sentCouponAmount']]]);
                Z(z[68]);
                Z([3, '--']);
                Z([3, 'dmq']);
                Z([3, '已发放券金额']);
                Z(z[66]);
                Z(z[67]);
                Z([3, 'd_c']);
                Z([a, [[7], [3, 'sentRewards']]]);
                Z(z[57][2]);
                Z(z[77]);
                Z(z[72]);
                Z(z[73]);
                Z([3, '已领券']);
                Z([3, 'af-']);
                Z(z[3]);
                Z([3, '规则说明']);
                Z([3, 'u']);
                Z([3, '1. 已发出的优惠券无法追回，团长需谨慎配置；']);
                Z([3, '2.邀请对象点击分享链接并助力后，才计入成功人数；']);
                Z([3, '3. 活动发布后，不可修改或删除，但可关闭，且关闭后不可重启；']);
                Z([3, '4. ']);
                Z([3, '仅“订单金额≥免单券金额”的订单，团员才会有立享免单活动入口，建议团长参考团购商品价格设置“免单券金额”;']);
                Z([
                    3,
                    '5. 活动时效和团购时效一致，但活动时效最长300天。活动发布300天后活动会自动关闭，且关闭后不可重启。活动发布300天内，如团购结束活动会结束，团购重启活动也会重启，且团员发起的未助力成功的活动可继续邀请好友助力领免单;'
                ]);
                Z(z[4]);
                Z([3, 'handleDelete']);
                Z([3, 'handleModify']);
                Z([3, '删除']);
                Z([3, '修改']);
                Z([3, 'cancel-confirm']);
                Z([3, 'xb']);
                Z([[7], [3, 'showRecordPanel']]);
                Z([3, '免单券领取详情']);
                Z([3, 'dns']);
                Z([3, 'body']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'recordList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'ux']);
                Z([3, 'loadMoreRecord']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'recordList']]);
                Z([3, 'index']);
                Z([3, 'a5o']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'j']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickName']]]);
                Z([3, 'd1']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'awardTime']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无数据']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_58 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_58 = true;
        var x = ['./packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_58_1();
            var x3DG = _n('r');
            _rz(z, x3DG, 'style', 0, e, s, gg);
            var o4DG = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(x3DG, o4DG);
            var f5DG = _n('v');
            _rz(z, f5DG, 'class', 2, e, s, gg);
            var h7DG = _n('v');
            _rz(z, h7DG, 'class', 3, e, s, gg);
            var o8DG = _v();
            _(h7DG, o8DG);
            if (_oz(z, 4, e, s, gg)) {
                o8DG.wxVkey = 1;
                var c9DG = _oz(z, 5, e, s, gg);
                _(o8DG, c9DG);
            } else if (_oz(z, 6, e, s, gg)) {
                o8DG.wxVkey = 2;
                var o0DG = _oz(z, 7, e, s, gg);
                _(o8DG, o0DG);
            } else if (_oz(z, 8, e, s, gg)) {
                o8DG.wxVkey = 3;
                var lAEG = _oz(z, 9, e, s, gg);
                _(o8DG, lAEG);
            } else if (_oz(z, 10, e, s, gg)) {
                o8DG.wxVkey = 4;
                var aBEG = _n('v');
                _rz(z, aBEG, 'class', 11, e, s, gg);
                var tCEG = _oz(z, 12, e, s, gg);
                _(aBEG, tCEG);
                var eDEG = _n('text');
                var bEEG = _oz(z, 13, e, s, gg);
                _(eDEG, bEEG);
                _(aBEG, eDEG);
                var oFEG = _oz(z, 14, e, s, gg);
                _(aBEG, oFEG);
                var xGEG = _mz(z, 'q', ['endTime', 15, 'startTime', 1, 'timeWrapStyle', 2], [], e, s, gg);
                _(aBEG, xGEG);
                var oHEG = _oz(z, 18, e, s, gg);
                _(aBEG, oHEG);
                _(o8DG, aBEG);
                var fIEG = _mz(z, 'v', ['bindtap', 19, 'class', 1], [], e, s, gg);
                var cJEG = _mz(z, 'e', ['useNew', -1, 'log', 21], [], e, s, gg);
                var hKEG = _oz(z, 22, e, s, gg);
                _(cJEG, hKEG);
                _(fIEG, cJEG);
                _(o8DG, fIEG);
            }
            o8DG.wxXCkey = 1;
            o8DG.wxXCkey = 3;
            _(f5DG, h7DG);
            var oLEG = _n('v');
            _rz(z, oLEG, 'class', 23, e, s, gg);
            var cMEG = _n('v');
            _rz(z, cMEG, 'class', 24, e, s, gg);
            var oNEG = _oz(z, 25, e, s, gg);
            _(cMEG, oNEG);
            _(oLEG, cMEG);
            var lOEG = _n('v');
            _rz(z, lOEG, 'class', 26, e, s, gg);
            var aPEG = _n('v');
            _rz(z, aPEG, 'class', 27, e, s, gg);
            var tQEG = _n('v');
            _rz(z, tQEG, 'class', 28, e, s, gg);
            var eREG = _oz(z, 29, e, s, gg);
            _(tQEG, eREG);
            _(aPEG, tQEG);
            var bSEG = _n('v');
            _rz(z, bSEG, 'class', 30, e, s, gg);
            var oTEG = _oz(z, 31, e, s, gg);
            _(bSEG, oTEG);
            _(aPEG, bSEG);
            _(lOEG, aPEG);
            var xUEG = _n('v');
            _rz(z, xUEG, 'class', 32, e, s, gg);
            var oVEG = _n('v');
            _rz(z, oVEG, 'class', 33, e, s, gg);
            var fWEG = _oz(z, 34, e, s, gg);
            _(oVEG, fWEG);
            _(xUEG, oVEG);
            var cXEG = _n('v');
            _rz(z, cXEG, 'class', 35, e, s, gg);
            var hYEG = _n('text');
            var oZEG = _oz(z, 36, e, s, gg);
            _(hYEG, oZEG);
            _(cXEG, hYEG);
            var c1EG = _oz(z, 37, e, s, gg);
            _(cXEG, c1EG);
            _(xUEG, cXEG);
            _(lOEG, xUEG);
            var o2EG = _n('v');
            _rz(z, o2EG, 'class', 38, e, s, gg);
            var l3EG = _n('v');
            _rz(z, l3EG, 'class', 39, e, s, gg);
            var a4EG = _oz(z, 40, e, s, gg);
            _(l3EG, a4EG);
            _(o2EG, l3EG);
            var t5EG = _n('v');
            _rz(z, t5EG, 'class', 41, e, s, gg);
            var e6EG = _oz(z, 42, e, s, gg);
            _(t5EG, e6EG);
            _(o2EG, t5EG);
            _(lOEG, o2EG);
            var b7EG = _n('v');
            _rz(z, b7EG, 'class', 43, e, s, gg);
            var o8EG = _n('v');
            _rz(z, o8EG, 'class', 44, e, s, gg);
            var x9EG = _oz(z, 45, e, s, gg);
            _(o8EG, x9EG);
            _(b7EG, o8EG);
            var o0EG = _n('v');
            _rz(z, o0EG, 'class', 46, e, s, gg);
            var fAFG = _oz(z, 47, e, s, gg);
            _(o0EG, fAFG);
            _(b7EG, o0EG);
            _(lOEG, b7EG);
            var cBFG = _n('v');
            _rz(z, cBFG, 'class', 48, e, s, gg);
            var hCFG = _n('v');
            _rz(z, hCFG, 'class', 49, e, s, gg);
            var oDFG = _oz(z, 50, e, s, gg);
            _(hCFG, oDFG);
            _(cBFG, hCFG);
            var cEFG = _n('v');
            _rz(z, cEFG, 'class', 51, e, s, gg);
            var oFFG = _oz(z, 52, e, s, gg);
            _(cEFG, oFFG);
            _(cBFG, cEFG);
            _(lOEG, cBFG);
            var lGFG = _n('v');
            _rz(z, lGFG, 'class', 53, e, s, gg);
            var aHFG = _n('v');
            _rz(z, aHFG, 'class', 54, e, s, gg);
            var tIFG = _oz(z, 55, e, s, gg);
            _(aHFG, tIFG);
            _(lGFG, aHFG);
            var eJFG = _n('v');
            _rz(z, eJFG, 'class', 56, e, s, gg);
            var bKFG = _oz(z, 57, e, s, gg);
            _(eJFG, bKFG);
            _(lGFG, eJFG);
            _(lOEG, lGFG);
            _(oLEG, lOEG);
            _(f5DG, oLEG);
            var oLFG = _n('v');
            _rz(z, oLFG, 'class', 58, e, s, gg);
            var xMFG = _n('v');
            _rz(z, xMFG, 'class', 59, e, s, gg);
            var oNFG = _n('v');
            var fOFG = _oz(z, 60, e, s, gg);
            _(oNFG, fOFG);
            _(xMFG, oNFG);
            var cPFG = _mz(z, 'v', ['bindtap', 61, 'class', 1], [], e, s, gg);
            var hQFG = _oz(z, 63, e, s, gg);
            _(cPFG, hQFG);
            var oRFG = _n('v');
            _rz(z, oRFG, 'class', 64, e, s, gg);
            _(cPFG, oRFG);
            _(xMFG, cPFG);
            _(oLFG, xMFG);
            var cSFG = _n('v');
            _rz(z, cSFG, 'class', 65, e, s, gg);
            var oTFG = _n('v');
            _rz(z, oTFG, 'class', 66, e, s, gg);
            var lUFG = _v();
            _(oTFG, lUFG);
            if (_oz(z, 67, e, s, gg)) {
                lUFG.wxVkey = 1;
                var aVFG = _n('v');
                _rz(z, aVFG, 'class', 68, e, s, gg);
                var tWFG = _n('text');
                var eXFG = _oz(z, 69, e, s, gg);
                _(tWFG, eXFG);
                _(aVFG, tWFG);
                var bYFG = _oz(z, 70, e, s, gg);
                _(aVFG, bYFG);
                _(lUFG, aVFG);
            } else {
                lUFG.wxVkey = 2;
                var oZFG = _n('v');
                _rz(z, oZFG, 'class', 71, e, s, gg);
                var x1FG = _oz(z, 72, e, s, gg);
                _(oZFG, x1FG);
                _(lUFG, oZFG);
            }
            var o2FG = _n('v');
            _rz(z, o2FG, 'class', 73, e, s, gg);
            var f3FG = _oz(z, 74, e, s, gg);
            _(o2FG, f3FG);
            _(oTFG, o2FG);
            lUFG.wxXCkey = 1;
            _(cSFG, oTFG);
            var c4FG = _n('v');
            _rz(z, c4FG, 'class', 75, e, s, gg);
            var h5FG = _v();
            _(c4FG, h5FG);
            if (_oz(z, 76, e, s, gg)) {
                h5FG.wxVkey = 1;
                var o6FG = _n('v');
                _rz(z, o6FG, 'class', 77, e, s, gg);
                var c7FG = _oz(z, 78, e, s, gg);
                _(o6FG, c7FG);
                var o8FG = _n('text');
                var l9FG = _oz(z, 79, e, s, gg);
                _(o8FG, l9FG);
                _(o6FG, o8FG);
                _(h5FG, o6FG);
            } else {
                h5FG.wxVkey = 2;
                var a0FG = _n('v');
                _rz(z, a0FG, 'class', 80, e, s, gg);
                var tAGG = _oz(z, 81, e, s, gg);
                _(a0FG, tAGG);
                _(h5FG, a0FG);
            }
            var eBGG = _n('v');
            _rz(z, eBGG, 'class', 82, e, s, gg);
            var bCGG = _oz(z, 83, e, s, gg);
            _(eBGG, bCGG);
            _(c4FG, eBGG);
            h5FG.wxXCkey = 1;
            _(cSFG, c4FG);
            _(oLFG, cSFG);
            _(f5DG, oLFG);
            var oDGG = _n('v');
            _rz(z, oDGG, 'class', 84, e, s, gg);
            var xEGG = _n('v');
            _rz(z, xEGG, 'class', 85, e, s, gg);
            var oFGG = _oz(z, 86, e, s, gg);
            _(xEGG, oFGG);
            _(oDGG, xEGG);
            var fGGG = _n('v');
            _rz(z, fGGG, 'class', 87, e, s, gg);
            var cHGG = _n('v');
            var hIGG = _oz(z, 88, e, s, gg);
            _(cHGG, hIGG);
            _(fGGG, cHGG);
            var oJGG = _n('v');
            var cKGG = _oz(z, 89, e, s, gg);
            _(oJGG, cKGG);
            _(fGGG, oJGG);
            var oLGG = _n('v');
            var lMGG = _oz(z, 90, e, s, gg);
            _(oLGG, lMGG);
            _(fGGG, oLGG);
            var aNGG = _n('v');
            var tOGG = _oz(z, 91, e, s, gg);
            _(aNGG, tOGG);
            var ePGG = _n('text');
            var bQGG = _oz(z, 92, e, s, gg);
            _(ePGG, bQGG);
            _(aNGG, ePGG);
            _(fGGG, aNGG);
            var oRGG = _n('v');
            var xSGG = _oz(z, 93, e, s, gg);
            _(oRGG, xSGG);
            _(fGGG, oRGG);
            _(oDGG, fGGG);
            _(f5DG, oDGG);
            var c6DG = _v();
            _(f5DG, c6DG);
            if (_oz(z, 94, e, s, gg)) {
                c6DG.wxVkey = 1;
                var oTGG = _mz(z, 'hw', ['bind:cancel', 95, 'bind:confirm', 1, 'cancelText', 2, 'okText', 3, 'type', 4], [], e, s, gg);
                _(c6DG, oTGG);
            }
            c6DG.wxXCkey = 1;
            c6DG.wxXCkey = 3;
            _(x3DG, f5DG);
            var fUGG = _mz(z, 'p', ['slow', -1, 'bindclose', 100, 'show', 1, 'title', 2], [], e, s, gg);
            var cVGG = _mz(z, 'v', ['class', 103, 'slot', 1], [], e, s, gg);
            var hWGG = _v();
            _(cVGG, hWGG);
            if (_oz(z, 105, e, s, gg)) {
                hWGG.wxVkey = 1;
                var oXGG = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 106], [], e, s, gg);
                var cYGG = _mz(z, 's', ['bind:loadMore', 107, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var oZGG = _v();
                _(cYGG, oZGG);
                var l1GG = function (t3GG, a2GG, e4GG, gg) {
                    var o6GG = _n('v');
                    _rz(z, o6GG, 'class', 114, t3GG, a2GG, gg);
                    var x7GG = _mz(z, 'j', ['externalClass', 115, 'src', 1], [], t3GG, a2GG, gg);
                    _(o6GG, x7GG);
                    var o8GG = _n('v');
                    _rz(z, o8GG, 'class', 117, t3GG, a2GG, gg);
                    var f9GG = _oz(z, 118, t3GG, a2GG, gg);
                    _(o8GG, f9GG);
                    _(o6GG, o8GG);
                    var c0GG = _n('v');
                    _rz(z, c0GG, 'class', 119, t3GG, a2GG, gg);
                    var hAHG = _oz(z, 120, t3GG, a2GG, gg);
                    _(c0GG, hAHG);
                    _(o6GG, c0GG);
                    _(e4GG, o6GG);
                    return e4GG;
                };
                oZGG.wxXCkey = 4;
                _2z(z, 112, l1GG, e, s, gg, oZGG, 'item', 'index', 'index');
                _(oXGG, cYGG);
                _(hWGG, oXGG);
            } else if (_oz(z, 121, e, s, gg)) {
                hWGG.wxVkey = 2;
                var oBHG = _n('v');
                _rz(z, oBHG, 'class', 122, e, s, gg);
                var cCHG = _n('bw');
                _rz(z, cCHG, 'hintText', 123, e, s, gg);
                _(oBHG, cCHG);
                _(hWGG, oBHG);
            }
            var oDHG = _n('t');
            _(cVGG, oDHG);
            hWGG.wxXCkey = 1;
            hWGG.wxXCkey = 3;
            hWGG.wxXCkey = 3;
            _(fUGG, cVGG);
            _(x3DG, fUGG);
            var lEHG = _n('an');
            _rz(z, lEHG, 'id', 124, e, s, gg);
            _(x3DG, lEHG);
            _(r, x3DG);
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
                g = '$gwx10_XC_58';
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
    $gwx10_XC_58();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxml'] = [$gwx10_XC_58, './packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxml'] = $gwx10_XC_58('./packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'bww{background:#fff;color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 96],
            ';justify-content:space-between;line-height:1;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'bww,.',
            [1],
            'bww .',
            [1],
            'd9-{align-items:center;display:flex}\n.',
            [1],
            'bww .',
            [1],
            'd9- wx-text{color:#ff6722}\n.',
            [1],
            'bww .',
            [1],
            'd9- .',
            [1],
            'dq{color:#ff6722;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'bww .',
            [1],
            'd9- .',
            [1],
            'dq wx-text{font-size:',
            [0, 30],
            '!important}\n.',
            [1],
            'bww .',
            [1],
            'dms{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 30],
            ';font-weight:400;line-height:1}\n.',
            [1],
            'bww .',
            [1],
            'dms .',
            [1],
            'c3k{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/1823.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'bww .',
            [1],
            'fp{align-items:center;border:',
            [0, 2],
            ' solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 26],
            ';font-weight:400;height:',
            [0, 42],
            ';justify-content:center;line-height:1;width:',
            [0, 136],
            '}\n.',
            [1],
            'q4{background:#fff;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'q4 .',
            [1],
            'bwv{border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'q4 .',
            [1],
            'bwv .',
            [1],
            'vy{align-items:flex-start;display:flex;font-size:',
            [0, 30],
            ';line-height:',
            [0, 44],
            '}\n.',
            [1],
            'q4 .',
            [1],
            'bwv .',
            [1],
            'vy:not(:first-child){margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'q4 .',
            [1],
            'bwv .',
            [1],
            'vy .',
            [1],
            'd_a{color:#58595b;flex-shrink:0;width:',
            [0, 250],
            '}\n.',
            [1],
            'q4 .',
            [1],
            'bwv .',
            [1],
            'vy .',
            [1],
            'f6{color:#151516}\n.',
            [1],
            'q4 .',
            [1],
            'bwv .',
            [1],
            'vy .',
            [1],
            'f6 wx-text{color:#ff6722}\n.',
            [1],
            'q4 .',
            [1],
            'a3z{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex}\n.',
            [1],
            'q4 .',
            [1],
            'a3z .',
            [1],
            'dl2{align-items:flex-start;border-right:1px solid rgba(0,0,0,.03);display:flex;flex-direction:column;height:',
            [0, 148],
            ';justify-content:center;padding:0 ',
            [0, 32],
            ';width:50%}\n.',
            [1],
            'q4 .',
            [1],
            'a3z .',
            [1],
            'dl2 .',
            [1],
            'd_b{color:#ff6722;font-family:ktt-number;font-size:',
            [0, 36],
            ';line-height:1}\n.',
            [1],
            'q4 .',
            [1],
            'a3z .',
            [1],
            'dl2 .',
            [1],
            'd_b wx-text{font-size:',
            [0, 24],
            ';margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'q4 .',
            [1],
            'a3z .',
            [1],
            'dl2 .',
            [1],
            'dmq{color:#58595b;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'q4 .',
            [1],
            'a3z .',
            [1],
            'dl2 .',
            [1],
            'd_c{color:#151516;font-family:ktt-number;font-size:',
            [0, 36],
            ';line-height:1}\n.',
            [1],
            'q4 .',
            [1],
            'a3z .',
            [1],
            'dl2 .',
            [1],
            'd_c wx-text{font-size:',
            [0, 24],
            ';margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'af-{background:#fff;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'af- .',
            [1],
            'u{border-top:1px solid rgba(0,0,0,.03);color:#9c9c9c;font-size:',
            [0, 30],
            ';line-height:',
            [0, 44],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'af- .',
            [1],
            'u wx-v,.',
            [1],
            'af- .',
            [1],
            'u wx-view{margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'af- .',
            [1],
            'u wx-text{color:#ff6722}\n.',
            [1],
            'dns{background:#fff}\n.',
            [1],
            'dns .',
            [1],
            'ux{height:60vh;width:100%}\n.',
            [1],
            'dns .',
            [1],
            'a5o{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 112],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'dns .',
            [1],
            'a5o .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';flex-shrink:0;height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'dns .',
            [1],
            'a5o .',
            [1],
            'j{color:#151516;flex-grow:1;font-size:',
            [0, 28],
            ';line-height:',
            [0, 36],
            ';margin-left:',
            [0, 16],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'dns .',
            [1],
            'a5o .',
            [1],
            'd1{color:#9c9c9c;flex-shrink:0;font-size:',
            [0, 24],
            ';line-height:1;margin-left:',
            [0, 48],
            '}\n.',
            [1],
            'dns .',
            [1],
            'tt{height:',
            [0, 656],
            ';width:100%}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxss:1:2129)',
        {
            path: './packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxss'
        }
    );
}
