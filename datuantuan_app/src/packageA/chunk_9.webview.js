$gwx6_XC_18 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_18 || [];
        function gz$gwx6_XC_18_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeSetPanel']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isPreviewLive']],
                    [1, '预约红包'],
                    [1, '直播红包']
                ]);
                Z([3, 'af-']);
                Z([3, 'body']);
                Z([3, 'bzw']);
                Z([3, 'bzx']);
                Z([3, 'aga']);
                Z([3, 'bz0 bz1']);
                Z([3, '红包类型']);
                Z([3, 'v5']);
                Z([3, 'bz2 bz3']);
                Z([3, 'isNormal']);
                Z([1, 1]);
                Z([[7], [3, 'isNormal']]);
                Z([3, '无门槛券']);
                Z(z[9]);
                Z([3, 'bz2']);
                Z(z[11]);
                Z([1, false]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isNormal']]
                ]);
                Z([3, '满减券']);
                Z(z[6]);
                Z([3, 'bz0']);
                Z([3, '单个金额(元)']);
                Z(z[13]);
                Z([3, 'v6']);
                Z(z[25]);
                Z([3, 'mz bz4']);
                Z([3, 'couponAmount']);
                Z([3, '请输入金额']);
                Z([3, 'color: #9c9c9c;']);
                Z([3, 'digit']);
                Z([[7], [3, 'couponAmount']]);
                Z([3, 'bz6']);
                Z([3, '满']);
                Z(z[25]);
                Z(z[25]);
                Z([3, 'mz bz5']);
                Z([3, 'couponThreshold']);
                Z([3, '请输入']);
                Z(z[30]);
                Z(z[31]);
                Z([[7], [3, 'couponThreshold']]);
                Z([3, '元']);
                Z(z[33]);
                Z([3, '减']);
                Z(z[25]);
                Z(z[25]);
                Z(z[37]);
                Z(z[28]);
                Z(z[39]);
                Z(z[30]);
                Z(z[31]);
                Z(z[32]);
                Z(z[43]);
                Z(z[6]);
                Z(z[22]);
                Z([3, '有效期(天)']);
                Z(z[25]);
                Z(z[25]);
                Z([3, 'mz']);
                Z([3, 'couponPeriod']);
                Z([3, '请输入天数(领取后开始算)']);
                Z(z[30]);
                Z([3, 'number']);
                Z([[7], [3, 'couponPeriod']]);
                Z(z[6]);
                Z(z[22]);
                Z([3, '券总数(张)']);
                Z(z[25]);
                Z(z[25]);
                Z(z[60]);
                Z([3, 'couponNum']);
                Z([3, '请输入数量']);
                Z(z[30]);
                Z(z[64]);
                Z([[7], [3, 'couponNum']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isPreviewLive']]
                ]);
                Z([3, 'v7']);
                Z([3, 'bz8']);
                Z([3, 'bz9']);
                Z([3, 'bz_']);
                Z([3, '需满足时长']);
                Z([3, '用户满足设置的观看时长后才可领取红包']);
                Z([3, 'bz-']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'viewDuration']],
                    [
                        [2, '!=='],
                        [[7], [3, 'viewDuration']],
                        [1, '0']
                    ]
                ]);
                Z([a, [[7], [3, 'viewDuration']], [3, '分钟']]);
                Z([3, '无需满足']);
                Z([3, 'by_']);
                Z(z[77]);
                Z([3, 'aga bzy']);
                Z(z[7]);
                Z([3, '领取条件']);
                Z(z[9]);
                Z(z[10]);
                Z([3, 'needSubscribe']);
                Z([1, 0]);
                Z([
                    [2, '!'],
                    [[7], [3, 'needSubscribe']]
                ]);
                Z([3, '无需订阅']);
                Z(z[9]);
                Z(z[16]);
                Z(z[95]);
                Z(z[12]);
                Z([[7], [3, 'needSubscribe']]);
                Z([3, '订阅后可领']);
                Z(z[90]);
                Z(z[7]);
                Z([3, '适用范围']);
                Z(z[9]);
                Z(z[10]);
                Z([3, 'isAllGroup']);
                Z(z[12]);
                Z([[7], [3, 'isAllGroup']]);
                Z([3, '全部团购可用']);
                Z(z[9]);
                Z(z[16]);
                Z(z[110]);
                Z(z[96]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isAllGroup']]
                ]);
                Z([3, '指定团购可用']);
                Z(z[118]);
                Z([3, 'aga bzz']);
                Z(z[22]);
                Z([3, '适用团购']);
                Z([3, 'v8']);
                Z([3, 'bz7']);
                Z([3, 'ek']);
                Z([[7], [3, 'activityNo']]);
                Z([a, [[7], [3, 'activityTitle']]]);
                Z([3, '未选择']);
                Z(z[88]);
                Z([3, 'b0a']);
                Z([3, 'b0b']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/4f94.png.slim.png']);
                Z([3, 'cz5']);
                Z([3, 'gr']);
                Z([
                    3,
                    '\u7EA2\u5305\u6210\u672C\u7531\u56E2\u957F\u627F\u62C5\uFF0C\u8BA2\u5355\u6263\u9664\uFF0C\u56E2\u5458\u4F7F\u7528\u4F18\u60E0\u5238\u540E\uFF0C\u4F60\u6536\u5230\u7684\u8BA2\u5355\u91D1\u989D=\u539F\u91D1\u989D-\u7EA2\u5305\u91D1\u989D'
                ]);
                Z([[7], [3, 'isPreviewLive']]);
                Z(z[135]);
                Z([3, '预约红包并非直播间专享优惠券，团员领取后即刻生效，可直接在指定范围内的团购中使用']);
                Z(z[135]);
                Z([3, '红包发送后不会立即在直播间生效，会有1-2分钟的延迟，请耐心等待']);
                Z([3, 'jr']);
                Z([3, 'handleCreate']);
                Z([3, 'btn']);
                Z([3, '发红包']);
                Z(z[78]);
                Z([3, 'onChooseChange']);
                Z([[7], [3, 'operateList']]);
                Z([[7], [3, 'showOperatePanel']]);
                Z(z[18]);
                Z([3, '需满足时长']);
                Z([[7], [3, 'viewDuration']]);
                Z([3, 'v_']);
                Z([[7], [3, 'customIndex']]);
                Z([[7], [3, 'showSelectPanel']]);
                Z([3, '选择团购']);
                Z([3, 'b0c']);
                Z(z[3]);
                Z([3, 'b0d']);
                Z([3, 'handleSearchActivity']);
                Z([3, 'bys']);
                Z([3, '搜索团购标题']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'v9']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#F5F5F5']);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'handleSelectActivity']);
                Z([3, 'fi']);
                Z([[7], [3, 'index']]);
                Z([3, 'a8x']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'activityNo']],
                    [[7], [3, 'selectActivityNo']]
                ]);
                Z([3, 't']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'activityTitle']]]);
                Z([3, 'ag1']);
                Z([3, '¥']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'fmtPrice']]]);
                Z([3, 'e9']);
                Z([3, 'imgItem']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsPicList']]);
                Z([3, '*this']);
                Z([3, 'uz']);
                Z([3, 'e_']);
                Z([3, 'aspectFill']);
                Z([3, '318']);
                Z([[6], [[7], [3, 'imgItem']], [3, 'picUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'imgItem']], [3, 'type']],
                        [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'imgItem']], [3, 'picUrl']]
                ]);
                Z([3, 'ea']);
                Z([[7], [3, 'playIcon']]);
                Z([3, 'by2']);
                Z([[6], [[7], [3, 'item']], [3, 'isPreview']]);
                Z([3, 'e2']);
                Z([3, '未发布']);
                Z([[6], [[7], [3, 'item']], [3, 'isOver']]);
                Z([3, 'e3']);
                Z([3, '已结束']);
                Z([[6], [[7], [3, 'item']], [3, 'isDelete']]);
                Z(z[201]);
                Z([3, '已删除']);
                Z([[6], [[7], [3, 'item']], [3, 'notStarted']]);
                Z([3, 'e4']);
                Z([3, '未开始']);
                Z([3, '正在跟团中']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无团购']);
                Z([3, 'a80']);
                Z([3, '最多可选一个团购']);
                Z(z[142]);
                Z([3, 'wa']);
                Z(z[144]);
                Z([3, '确定']);
                Z([3, 'lt']);
                Z([3, 'confirmCreatePacket']);
                Z([3, 'b0e']);
                Z(z[137]);
                Z([3, 'b0f']);
                Z([3, '预约红包每场直播只可设置一次且后续无法更改，请确认各项配置']);
                Z(z[223]);
                Z([
                    a,
                    [3, '红包为'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isNormal']],
                        [1, '无门槛'],
                        [1, '满减']
                    ],
                    [3, '券，成本由团长承担']
                ]);
                Z([3, 'b0g']);
                Z(z[137]);
                Z([3, 'b0h']);
                Z([3, 'b0i']);
                Z(z[8]);
                Z([a, z[226][2], [3, '券 ']]);
                Z(z[229]);
                Z(z[230]);
                Z(z[23]);
                Z(z[13]);
                Z([a, [[7], [3, 'couponAmount']]]);
                Z([a, z[34], [[7], [3, 'couponThreshold']], z[45], z[237][1]]);
                Z(z[229]);
                Z(z[230]);
                Z(z[57]);
                Z([a, [[7], [3, 'couponPeriod']], [3, ' ']]);
                Z(z[229]);
                Z(z[230]);
                Z(z[68]);
                Z([a, [[7], [3, 'couponNum']], z[242][2]]);
                Z(z[77]);
                Z(z[229]);
                Z(z[230]);
                Z(z[82]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'viewDuration']],
                            [
                                [2, '!=='],
                                [[7], [3, 'viewDuration']],
                                [1, '0']
                            ]
                        ],
                        [
                            [2, '+'],
                            [[7], [3, 'viewDuration']],
                            [1, '分钟']
                        ],
                        [1, '无需满足']
                    ],
                    z[242][2]
                ]);
                Z(z[229]);
                Z(z[230]);
                Z(z[92]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'needSubscribe']],
                        [1, '订阅后可领'],
                        [1, '无需订阅']
                    ],
                    z[242][2]
                ]);
                Z(z[229]);
                Z(z[230]);
                Z(z[107]);
                Z(z[112]);
                Z(z[113]);
                Z([3, 'b0j']);
                Z([a, z[128][1]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_18 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_18 = true;
        var x = ['./packageA/a/e/b.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_18_1();
            var oNAC = _mz(z, 'p', ['show', -1, 'bind:close', 0, 'title', 1], [], e, s, gg);
            var xOAC = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var oPAC = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 4], [], e, s, gg);
            var oTAC = _n('v');
            _rz(z, oTAC, 'class', 5, e, s, gg);
            var cUAC = _n('v');
            _rz(z, cUAC, 'class', 6, e, s, gg);
            var oVAC = _n('v');
            _rz(z, oVAC, 'class', 7, e, s, gg);
            var lWAC = _oz(z, 8, e, s, gg);
            _(oVAC, lWAC);
            _(cUAC, oVAC);
            var aXAC = _mz(z, 'v', ['bindtap', 9, 'class', 1, 'data-type', 2, 'data-value', 3], [], e, s, gg);
            var tYAC = _n('m');
            _rz(z, tYAC, 'select', 13, e, s, gg);
            _(aXAC, tYAC);
            var eZAC = _n('text');
            var b1AC = _oz(z, 14, e, s, gg);
            _(eZAC, b1AC);
            _(aXAC, eZAC);
            _(cUAC, aXAC);
            var o2AC = _mz(z, 'v', ['bindtap', 15, 'class', 1, 'data-type', 2, 'data-value', 3], [], e, s, gg);
            var x3AC = _n('m');
            _rz(z, x3AC, 'select', 19, e, s, gg);
            _(o2AC, x3AC);
            var o4AC = _n('text');
            var f5AC = _oz(z, 20, e, s, gg);
            _(o4AC, f5AC);
            _(o2AC, o4AC);
            _(cUAC, o2AC);
            _(oTAC, cUAC);
            var c6AC = _n('v');
            _rz(z, c6AC, 'class', 21, e, s, gg);
            var o8AC = _n('v');
            _rz(z, o8AC, 'class', 22, e, s, gg);
            var c9AC = _oz(z, 23, e, s, gg);
            _(o8AC, c9AC);
            _(c6AC, o8AC);
            var h7AC = _v();
            _(c6AC, h7AC);
            if (_oz(z, 24, e, s, gg)) {
                h7AC.wxVkey = 1;
                var o0AC = _mz(
                    z,
                    'input',
                    ['bindblur', 25, 'bindinput', 1, 'class', 2, 'data-type', 3, 'placeholder', 4, 'placeholderStyle', 5, 'type', 6, 'value', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(h7AC, o0AC);
            } else {
                h7AC.wxVkey = 2;
                var lABC = _n('v');
                _rz(z, lABC, 'class', 33, e, s, gg);
                var aBBC = _n('text');
                var tCBC = _oz(z, 34, e, s, gg);
                _(aBBC, tCBC);
                _(lABC, aBBC);
                var eDBC = _mz(
                    z,
                    'input',
                    ['bindblur', 35, 'bindinput', 1, 'class', 2, 'data-type', 3, 'placeholder', 4, 'placeholderStyle', 5, 'type', 6, 'value', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(lABC, eDBC);
                var bEBC = _n('text');
                var oFBC = _oz(z, 43, e, s, gg);
                _(bEBC, oFBC);
                _(lABC, bEBC);
                _(h7AC, lABC);
                var xGBC = _n('v');
                _rz(z, xGBC, 'class', 44, e, s, gg);
                var oHBC = _n('text');
                var fIBC = _oz(z, 45, e, s, gg);
                _(oHBC, fIBC);
                _(xGBC, oHBC);
                var cJBC = _mz(
                    z,
                    'input',
                    ['bindblur', 46, 'bindinput', 1, 'class', 2, 'data-type', 3, 'placeholder', 4, 'placeholderStyle', 5, 'type', 6, 'value', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(xGBC, cJBC);
                var hKBC = _n('text');
                var oLBC = _oz(z, 54, e, s, gg);
                _(hKBC, oLBC);
                _(xGBC, hKBC);
                _(h7AC, xGBC);
            }
            h7AC.wxXCkey = 1;
            _(oTAC, c6AC);
            var cMBC = _n('v');
            _rz(z, cMBC, 'class', 55, e, s, gg);
            var oNBC = _n('v');
            _rz(z, oNBC, 'class', 56, e, s, gg);
            var lOBC = _oz(z, 57, e, s, gg);
            _(oNBC, lOBC);
            _(cMBC, oNBC);
            var aPBC = _mz(z, 'input', ['bindblur', 58, 'bindinput', 1, 'class', 2, 'data-type', 3, 'placeholder', 4, 'placeholderStyle', 5, 'type', 6, 'value', 7], [], e, s, gg);
            _(cMBC, aPBC);
            _(oTAC, cMBC);
            var tQBC = _n('v');
            _rz(z, tQBC, 'class', 66, e, s, gg);
            var eRBC = _n('v');
            _rz(z, eRBC, 'class', 67, e, s, gg);
            var bSBC = _oz(z, 68, e, s, gg);
            _(eRBC, bSBC);
            _(tQBC, eRBC);
            var oTBC = _mz(z, 'input', ['bindblur', 69, 'bindinput', 1, 'class', 2, 'data-type', 3, 'placeholder', 4, 'placeholderStyle', 5, 'type', 6, 'value', 7], [], e, s, gg);
            _(tQBC, oTBC);
            _(oTAC, tQBC);
            _(oPAC, oTAC);
            var fQAC = _v();
            _(oPAC, fQAC);
            if (_oz(z, 77, e, s, gg)) {
                fQAC.wxVkey = 1;
                var xUBC = _mz(z, 'v', ['bindtap', 78, 'class', 1], [], e, s, gg);
                var oVBC = _n('v');
                _rz(z, oVBC, 'class', 80, e, s, gg);
                var fWBC = _n('v');
                _rz(z, fWBC, 'class', 81, e, s, gg);
                var cXBC = _oz(z, 82, e, s, gg);
                _(fWBC, cXBC);
                _(oVBC, fWBC);
                var hYBC = _n('v');
                var oZBC = _oz(z, 83, e, s, gg);
                _(hYBC, oZBC);
                _(oVBC, hYBC);
                _(xUBC, oVBC);
                var c1BC = _n('v');
                _rz(z, c1BC, 'class', 84, e, s, gg);
                var o2BC = _v();
                _(c1BC, o2BC);
                if (_oz(z, 85, e, s, gg)) {
                    o2BC.wxVkey = 1;
                    var l3BC = _oz(z, 86, e, s, gg);
                    _(o2BC, l3BC);
                } else {
                    o2BC.wxVkey = 2;
                    var a4BC = _oz(z, 87, e, s, gg);
                    _(o2BC, a4BC);
                }
                o2BC.wxXCkey = 1;
                _(xUBC, c1BC);
                var t5BC = _n('v');
                _rz(z, t5BC, 'class', 88, e, s, gg);
                _(xUBC, t5BC);
                _(fQAC, xUBC);
            }
            var cRAC = _v();
            _(oPAC, cRAC);
            if (_oz(z, 89, e, s, gg)) {
                cRAC.wxVkey = 1;
                var e6BC = _n('v');
                _rz(z, e6BC, 'class', 90, e, s, gg);
                var b7BC = _n('v');
                _rz(z, b7BC, 'class', 91, e, s, gg);
                var o8BC = _oz(z, 92, e, s, gg);
                _(b7BC, o8BC);
                _(e6BC, b7BC);
                var x9BC = _mz(z, 'v', ['bindtap', 93, 'class', 1, 'data-type', 2, 'data-value', 3], [], e, s, gg);
                var o0BC = _n('m');
                _rz(z, o0BC, 'select', 97, e, s, gg);
                _(x9BC, o0BC);
                var fACC = _n('text');
                var cBCC = _oz(z, 98, e, s, gg);
                _(fACC, cBCC);
                _(x9BC, fACC);
                _(e6BC, x9BC);
                var hCCC = _mz(z, 'v', ['bindtap', 99, 'class', 1, 'data-type', 2, 'data-value', 3], [], e, s, gg);
                var oDCC = _n('m');
                _rz(z, oDCC, 'select', 103, e, s, gg);
                _(hCCC, oDCC);
                var cECC = _n('text');
                var oFCC = _oz(z, 104, e, s, gg);
                _(cECC, oFCC);
                _(hCCC, cECC);
                _(e6BC, hCCC);
                _(cRAC, e6BC);
            }
            var lGCC = _n('v');
            _rz(z, lGCC, 'class', 105, e, s, gg);
            var aHCC = _n('v');
            _rz(z, aHCC, 'class', 106, e, s, gg);
            var tICC = _oz(z, 107, e, s, gg);
            _(aHCC, tICC);
            _(lGCC, aHCC);
            var eJCC = _mz(z, 'v', ['bindtap', 108, 'class', 1, 'data-type', 2, 'data-value', 3], [], e, s, gg);
            var bKCC = _n('m');
            _rz(z, bKCC, 'select', 112, e, s, gg);
            _(eJCC, bKCC);
            var oLCC = _n('text');
            var xMCC = _oz(z, 113, e, s, gg);
            _(oLCC, xMCC);
            _(eJCC, oLCC);
            _(lGCC, eJCC);
            var oNCC = _mz(z, 'v', ['bindtap', 114, 'class', 1, 'data-type', 2, 'data-value', 3], [], e, s, gg);
            var fOCC = _n('m');
            _rz(z, fOCC, 'select', 118, e, s, gg);
            _(oNCC, fOCC);
            var cPCC = _n('text');
            var hQCC = _oz(z, 119, e, s, gg);
            _(cPCC, hQCC);
            _(oNCC, cPCC);
            _(lGCC, oNCC);
            _(oPAC, lGCC);
            var hSAC = _v();
            _(oPAC, hSAC);
            if (_oz(z, 120, e, s, gg)) {
                hSAC.wxVkey = 1;
                var oRCC = _n('v');
                _rz(z, oRCC, 'class', 121, e, s, gg);
                var cSCC = _n('v');
                _rz(z, cSCC, 'class', 122, e, s, gg);
                var oTCC = _oz(z, 123, e, s, gg);
                _(cSCC, oTCC);
                _(oRCC, cSCC);
                var lUCC = _mz(z, 'v', ['bindtap', 124, 'class', 1], [], e, s, gg);
                var aVCC = _n('v');
                _rz(z, aVCC, 'class', 126, e, s, gg);
                var tWCC = _v();
                _(aVCC, tWCC);
                if (_oz(z, 127, e, s, gg)) {
                    tWCC.wxVkey = 1;
                    var eXCC = _oz(z, 128, e, s, gg);
                    _(tWCC, eXCC);
                } else {
                    tWCC.wxVkey = 2;
                    var bYCC = _n('text');
                    var oZCC = _oz(z, 129, e, s, gg);
                    _(bYCC, oZCC);
                    _(tWCC, bYCC);
                }
                tWCC.wxXCkey = 1;
                _(lUCC, aVCC);
                var x1CC = _n('v');
                _rz(z, x1CC, 'class', 130, e, s, gg);
                _(lUCC, x1CC);
                _(oRCC, lUCC);
                _(hSAC, oRCC);
            }
            var o2CC = _n('v');
            _rz(z, o2CC, 'class', 131, e, s, gg);
            var f3CC = _mz(z, 'g', ['externalClass', 132, 'src', 1], [], e, s, gg);
            _(o2CC, f3CC);
            var c4CC = _n('v');
            _rz(z, c4CC, 'class', 134, e, s, gg);
            var o6CC = _n('v');
            _rz(z, o6CC, 'class', 135, e, s, gg);
            var c7CC = _oz(z, 136, e, s, gg);
            _(o6CC, c7CC);
            _(c4CC, o6CC);
            var h5CC = _v();
            _(c4CC, h5CC);
            if (_oz(z, 137, e, s, gg)) {
                h5CC.wxVkey = 1;
                var o8CC = _n('v');
                _rz(z, o8CC, 'class', 138, e, s, gg);
                var l9CC = _oz(z, 139, e, s, gg);
                _(o8CC, l9CC);
                _(h5CC, o8CC);
            } else {
                h5CC.wxVkey = 2;
                var a0CC = _n('v');
                _rz(z, a0CC, 'class', 140, e, s, gg);
                var tADC = _oz(z, 141, e, s, gg);
                _(a0CC, tADC);
                _(h5CC, a0CC);
            }
            h5CC.wxXCkey = 1;
            _(o2CC, c4CC);
            _(oPAC, o2CC);
            fQAC.wxXCkey = 1;
            cRAC.wxXCkey = 1;
            cRAC.wxXCkey = 3;
            hSAC.wxXCkey = 1;
            _(xOAC, oPAC);
            var eBDC = _n('v');
            _rz(z, eBDC, 'class', 142, e, s, gg);
            var bCDC = _mz(z, 'v', ['bindtap', 143, 'class', 1], [], e, s, gg);
            var oDDC = _oz(z, 145, e, s, gg);
            _(bCDC, oDDC);
            _(eBDC, bCDC);
            var xEDC = _n('t');
            _(eBDC, xEDC);
            _(xOAC, eBDC);
            _(oNAC, xOAC);
            _(r, oNAC);
            var oFDC = _mz(
                z,
                'd2',
                ['showGrayBottomLine', -1, 'showSelectIcon', -1, 'bind:cancel', 146, 'bind:onValueChange', 1, 'options', 2, 'show', 3, 'showCancel', 4, 'title', 5, 'value', 6],
                [],
                e,
                s,
                gg
            );
            _(r, oFDC);
            var fGDC = _mz(z, 'p', ['bind:close', 153, 'customIndex', 1, 'show', 2, 'title', 3], [], e, s, gg);
            var cHDC = _mz(z, 'v', ['class', 157, 'slot', 1], [], e, s, gg);
            var hIDC = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 159], [], e, s, gg);
            var cKDC = _mz(z, 'eg', ['bindonSearch', 160, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(hIDC, cKDC);
            var oJDC = _v();
            _(hIDC, oJDC);
            if (_oz(z, 165, e, s, gg)) {
                oJDC.wxVkey = 1;
                var oLDC = _mz(z, 's', ['bind:loadMore', 166, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var lMDC = _v();
                _(oLDC, lMDC);
                var aNDC = function (ePDC, tODC, bQDC, gg) {
                    var xSDC = _mz(z, 'v', ['bindtap', 174, 'class', 1, 'data-index', 2], [], ePDC, tODC, gg);
                    var oTDC = _n('v');
                    _rz(z, oTDC, 'class', 177, ePDC, tODC, gg);
                    var fUDC = _n('m');
                    _rz(z, fUDC, 'select', 178, ePDC, tODC, gg);
                    _(oTDC, fUDC);
                    var cVDC = _n('v');
                    _rz(z, cVDC, 'class', 179, ePDC, tODC, gg);
                    var hWDC = _oz(z, 180, ePDC, tODC, gg);
                    _(cVDC, hWDC);
                    _(oTDC, cVDC);
                    _(xSDC, oTDC);
                    var oXDC = _n('v');
                    _rz(z, oXDC, 'class', 181, ePDC, tODC, gg);
                    var cYDC = _n('text');
                    var oZDC = _oz(z, 182, ePDC, tODC, gg);
                    _(cYDC, oZDC);
                    _(oXDC, cYDC);
                    var l1DC = _oz(z, 183, ePDC, tODC, gg);
                    _(oXDC, l1DC);
                    _(xSDC, oXDC);
                    var a2DC = _n('v');
                    _rz(z, a2DC, 'class', 184, ePDC, tODC, gg);
                    var t3DC = _v();
                    _(a2DC, t3DC);
                    var e4DC = function (o6DC, b5DC, x7DC, gg) {
                        var f9DC = _n('v');
                        _rz(z, f9DC, 'class', 188, o6DC, b5DC, gg);
                        var hAEC = _n('j');
                        var oBEC = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 189, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], o6DC, b5DC, gg);
                        _(hAEC, oBEC);
                        _(f9DC, hAEC);
                        var c0DC = _v();
                        _(f9DC, c0DC);
                        if (_oz(z, 193, o6DC, b5DC, gg)) {
                            c0DC.wxVkey = 1;
                            var cCEC = _mz(z, 'g', ['externalClass', 194, 'src', 1], [], o6DC, b5DC, gg);
                            _(c0DC, cCEC);
                        }
                        c0DC.wxXCkey = 1;
                        c0DC.wxXCkey = 3;
                        _(x7DC, f9DC);
                        return x7DC;
                    };
                    t3DC.wxXCkey = 4;
                    _2z(z, 186, e4DC, ePDC, tODC, gg, t3DC, 'imgItem', 'index', '*this');
                    _(xSDC, a2DC);
                    var oDEC = _n('v');
                    _rz(z, oDEC, 'class', 196, ePDC, tODC, gg);
                    var lEEC = _v();
                    _(oDEC, lEEC);
                    if (_oz(z, 197, ePDC, tODC, gg)) {
                        lEEC.wxVkey = 1;
                        var aFEC = _n('text');
                        _rz(z, aFEC, 'class', 198, ePDC, tODC, gg);
                        var tGEC = _oz(z, 199, ePDC, tODC, gg);
                        _(aFEC, tGEC);
                        _(lEEC, aFEC);
                    } else if (_oz(z, 200, ePDC, tODC, gg)) {
                        lEEC.wxVkey = 2;
                        var eHEC = _n('text');
                        _rz(z, eHEC, 'class', 201, ePDC, tODC, gg);
                        var bIEC = _oz(z, 202, ePDC, tODC, gg);
                        _(eHEC, bIEC);
                        _(lEEC, eHEC);
                    } else if (_oz(z, 203, ePDC, tODC, gg)) {
                        lEEC.wxVkey = 3;
                        var oJEC = _n('text');
                        _rz(z, oJEC, 'class', 204, ePDC, tODC, gg);
                        var xKEC = _oz(z, 205, ePDC, tODC, gg);
                        _(oJEC, xKEC);
                        _(lEEC, oJEC);
                    } else if (_oz(z, 206, ePDC, tODC, gg)) {
                        lEEC.wxVkey = 4;
                        var oLEC = _n('text');
                        _rz(z, oLEC, 'class', 207, ePDC, tODC, gg);
                        var fMEC = _oz(z, 208, ePDC, tODC, gg);
                        _(oLEC, fMEC);
                        _(lEEC, oLEC);
                    } else {
                        lEEC.wxVkey = 5;
                        var cNEC = _n('text');
                        var hOEC = _oz(z, 209, ePDC, tODC, gg);
                        _(cNEC, hOEC);
                        _(lEEC, cNEC);
                    }
                    lEEC.wxXCkey = 1;
                    _(xSDC, oDEC);
                    _(bQDC, xSDC);
                    return bQDC;
                };
                lMDC.wxXCkey = 4;
                _2z(z, 172, aNDC, e, s, gg, lMDC, 'item', 'index', 'index');
                _(oJDC, oLDC);
            } else if (_oz(z, 210, e, s, gg)) {
                oJDC.wxVkey = 2;
                var oPEC = _n('v');
                _rz(z, oPEC, 'class', 211, e, s, gg);
                var cQEC = _n('bw');
                _rz(z, cQEC, 'hintText', 212, e, s, gg);
                _(oPEC, cQEC);
                _(oJDC, oPEC);
            }
            oJDC.wxXCkey = 1;
            oJDC.wxXCkey = 3;
            oJDC.wxXCkey = 3;
            _(cHDC, hIDC);
            var oREC = _n('v');
            _rz(z, oREC, 'class', 213, e, s, gg);
            var lSEC = _oz(z, 214, e, s, gg);
            _(oREC, lSEC);
            _(cHDC, oREC);
            var aTEC = _n('v');
            _rz(z, aTEC, 'class', 215, e, s, gg);
            var tUEC = _mz(z, 'v', ['bindtap', 216, 'class', 1], [], e, s, gg);
            var eVEC = _oz(z, 218, e, s, gg);
            _(tUEC, eVEC);
            _(aTEC, tUEC);
            _(cHDC, aTEC);
            var bWEC = _n('t');
            _(cHDC, bWEC);
            _(fGDC, cHDC);
            _(r, fGDC);
            var oXEC = _mz(z, 'i', ['customWXContentSlot', -1, 'overDialog', -1, 'wxModal', -1, 'contentClass', 219, 'id', 1], [], e, s, gg);
            var xYEC = _n('v');
            _rz(z, xYEC, 'class', 221, e, s, gg);
            var oZEC = _v();
            _(xYEC, oZEC);
            if (_oz(z, 222, e, s, gg)) {
                oZEC.wxVkey = 1;
                var f1EC = _n('v');
                _rz(z, f1EC, 'class', 223, e, s, gg);
                var c2EC = _oz(z, 224, e, s, gg);
                _(f1EC, c2EC);
                _(oZEC, f1EC);
            } else {
                oZEC.wxVkey = 2;
                var h3EC = _n('v');
                _rz(z, h3EC, 'class', 225, e, s, gg);
                var o4EC = _oz(z, 226, e, s, gg);
                _(h3EC, o4EC);
                _(oZEC, h3EC);
            }
            var c5EC = _n('v');
            _rz(z, c5EC, 'class', 227, e, s, gg);
            var o6EC = _v();
            _(c5EC, o6EC);
            if (_oz(z, 228, e, s, gg)) {
                o6EC.wxVkey = 1;
                var a8EC = _n('v');
                _rz(z, a8EC, 'class', 229, e, s, gg);
                var t9EC = _n('v');
                _rz(z, t9EC, 'class', 230, e, s, gg);
                var e0EC = _oz(z, 231, e, s, gg);
                _(t9EC, e0EC);
                _(a8EC, t9EC);
                var bAFC = _oz(z, 232, e, s, gg);
                _(a8EC, bAFC);
                _(o6EC, a8EC);
            }
            var oBFC = _n('v');
            _rz(z, oBFC, 'class', 233, e, s, gg);
            var oDFC = _n('v');
            _rz(z, oDFC, 'class', 234, e, s, gg);
            var fEFC = _oz(z, 235, e, s, gg);
            _(oDFC, fEFC);
            _(oBFC, oDFC);
            var xCFC = _v();
            _(oBFC, xCFC);
            if (_oz(z, 236, e, s, gg)) {
                xCFC.wxVkey = 1;
                var cFFC = _oz(z, 237, e, s, gg);
                _(xCFC, cFFC);
            } else {
                xCFC.wxVkey = 2;
                var hGFC = _oz(z, 238, e, s, gg);
                _(xCFC, hGFC);
            }
            xCFC.wxXCkey = 1;
            _(c5EC, oBFC);
            var oHFC = _n('v');
            _rz(z, oHFC, 'class', 239, e, s, gg);
            var cIFC = _n('v');
            _rz(z, cIFC, 'class', 240, e, s, gg);
            var oJFC = _oz(z, 241, e, s, gg);
            _(cIFC, oJFC);
            _(oHFC, cIFC);
            var lKFC = _oz(z, 242, e, s, gg);
            _(oHFC, lKFC);
            _(c5EC, oHFC);
            var aLFC = _n('v');
            _rz(z, aLFC, 'class', 243, e, s, gg);
            var tMFC = _n('v');
            _rz(z, tMFC, 'class', 244, e, s, gg);
            var eNFC = _oz(z, 245, e, s, gg);
            _(tMFC, eNFC);
            _(aLFC, tMFC);
            var bOFC = _oz(z, 246, e, s, gg);
            _(aLFC, bOFC);
            _(c5EC, aLFC);
            var l7EC = _v();
            _(c5EC, l7EC);
            if (_oz(z, 247, e, s, gg)) {
                l7EC.wxVkey = 1;
                var oPFC = _n('v');
                _rz(z, oPFC, 'class', 248, e, s, gg);
                var xQFC = _n('v');
                _rz(z, xQFC, 'class', 249, e, s, gg);
                var oRFC = _oz(z, 250, e, s, gg);
                _(xQFC, oRFC);
                _(oPFC, xQFC);
                var fSFC = _oz(z, 251, e, s, gg);
                _(oPFC, fSFC);
                _(l7EC, oPFC);
                var cTFC = _n('v');
                _rz(z, cTFC, 'class', 252, e, s, gg);
                var hUFC = _n('v');
                _rz(z, hUFC, 'class', 253, e, s, gg);
                var oVFC = _oz(z, 254, e, s, gg);
                _(hUFC, oVFC);
                _(cTFC, hUFC);
                var cWFC = _oz(z, 255, e, s, gg);
                _(cTFC, cWFC);
                _(l7EC, cTFC);
            }
            var oXFC = _n('v');
            _rz(z, oXFC, 'class', 256, e, s, gg);
            var aZFC = _n('v');
            _rz(z, aZFC, 'class', 257, e, s, gg);
            var t1FC = _oz(z, 258, e, s, gg);
            _(aZFC, t1FC);
            _(oXFC, aZFC);
            var lYFC = _v();
            _(oXFC, lYFC);
            if (_oz(z, 259, e, s, gg)) {
                lYFC.wxVkey = 1;
                var e2FC = _oz(z, 260, e, s, gg);
                _(lYFC, e2FC);
            } else {
                lYFC.wxVkey = 2;
                var b3FC = _n('v');
                _rz(z, b3FC, 'class', 261, e, s, gg);
                var o4FC = _oz(z, 262, e, s, gg);
                _(b3FC, o4FC);
                _(lYFC, b3FC);
            }
            lYFC.wxXCkey = 1;
            _(c5EC, oXFC);
            o6EC.wxXCkey = 1;
            l7EC.wxXCkey = 1;
            _(xYEC, c5EC);
            oZEC.wxXCkey = 1;
            _(oXEC, xYEC);
            _(r, oXEC);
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
                g = '$gwx6_XC_18';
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
    $gwx6_XC_18();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/a/e/b.wxml'] = [$gwx6_XC_18, './packageA/a/e/b.wxml'];
} else {
    __wxAppCode__['packageA/a/e/b.wxml'] = $gwx6_XC_18('./packageA/a/e/b.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageA/a/e/b.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'af-{background:#f5f5f5}\n.',
            [1],
            'af- .',
            [1],
            'bzw{height:60vh;width:100%}\n.',
            [1],
            'af- .',
            [1],
            'bzx{background:#fff}\n.',
            [1],
            'af- .',
            [1],
            'bzx .',
            [1],
            'aga{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'af- .',
            [1],
            'bzx .',
            [1],
            'aga:first-child{border-top:none}\n.',
            [1],
            'af- .',
            [1],
            'aga{align-items:center;background:#fff;display:flex;height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'af- .',
            [1],
            'aga.',
            [1],
            'bzy{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'af- .',
            [1],
            'aga.',
            [1],
            'bzz{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'bz0{color:#151516;font-size:',
            [0, 30],
            ';line-height:1;width:',
            [0, 210],
            '}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'bz0.',
            [1],
            'bz1{font-weight:700}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'bz2{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 96],
            ';line-height:1}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'bz2.',
            [1],
            'bz3{width:',
            [0, 260],
            '}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'bz2 wx-text{margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'mz{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 80],
            ';line-height:1;width:',
            [0, 400],
            '}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'mz.',
            [1],
            'bz4{color:#ff6722}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'mz.',
            [1],
            'bz5{color:#ff6722;margin:0 ',
            [0, 16],
            ';width:',
            [0, 106],
            '}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'bz6{align-items:center;border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 66],
            ';line-height:1;padding:0 ',
            [0, 16],
            ';width:',
            [0, 230],
            '}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'bz6:last-of-type{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'bz7{align-items:center;display:flex;flex-grow:1;justify-content:flex-end}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'ek{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 36],
            ';max-width:',
            [0, 448],
            ';overflow:hidden;text-align:end;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'af- .',
            [1],
            'aga .',
            [1],
            'ek wx-text{color:#9c9c9c}\n.',
            [1],
            'af- .',
            [1],
            'bz8{align-items:center;background:#fff;display:flex;height:',
            [0, 136],
            ';margin-top:',
            [0, 16],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'af- .',
            [1],
            'bz8 .',
            [1],
            'bz9{color:#9c9c9c;flex-grow:1;font-size:',
            [0, 24],
            ';line-height:1}\n.',
            [1],
            'af- .',
            [1],
            'bz8 .',
            [1],
            'bz9 .',
            [1],
            'bz_{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700;line-height:1;margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'af- .',
            [1],
            'bz8 .',
            [1],
            'bz-{color:#58595b;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'af- .',
            [1],
            'by_{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6e4e.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 30],
            ';width:',
            [0, 30],
            '}\n.',
            [1],
            'af- .',
            [1],
            'b0a{align-items:flex-start;display:flex;justify-content:space-between;padding:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 48],
            '}\n.',
            [1],
            'af- .',
            [1],
            'b0a .',
            [1],
            'b0b{height:',
            [0, 28],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'af- .',
            [1],
            'b0a .',
            [1],
            'gr{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 28],
            ';width:',
            [0, 646],
            '}\n.',
            [1],
            'af- .',
            [1],
            'b0a .',
            [1],
            'gr:last-child{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'jr{background:#fff;padding:',
            [0, 24],
            '}\n.',
            [1],
            'jr .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 702],
            '}\n.',
            [1],
            'b0c{background:#f5f5f5}\n.',
            [1],
            'b0c .',
            [1],
            'b0d{height:46vh;width:100%}\n.',
            [1],
            'b0c .',
            [1],
            'b0d .',
            [1],
            'bys{padding:',
            [0, 16],
            ' ',
            [0, 32],
            '!important}\n.',
            [1],
            'b0c .',
            [1],
            'fi{background:#fff;border-radius:',
            [0, 16],
            ';margin:',
            [0, 16],
            ' ',
            [0, 24],
            ';padding:',
            [0, 32],
            ' ',
            [0, 24],
            ';width:',
            [0, 702],
            '}\n.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'a8x{align-items:center;display:flex}\n.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'a8x .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 40],
            ';margin-left:',
            [0, 12],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 604],
            '}\n.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'ag1{color:#ff6722;font-family:ktt-number;font-size:',
            [0, 44],
            ';line-height:1;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'ag1 wx-text{font-size:',
            [0, 28],
            ';font-weight:700}\n.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'e9{align-items:center;display:flex;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'e9 .',
            [1],
            'e_,.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'e9 .',
            [1],
            'uz{border-radius:',
            [0, 8],
            ';height:',
            [0, 212],
            ';width:',
            [0, 212],
            '}\n.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'e9 .',
            [1],
            'uz{position:relative}\n.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'e9 .',
            [1],
            'uz:not(:first-child){margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'e9 .',
            [1],
            'uz .',
            [1],
            'ea{height:',
            [0, 62],
            ';left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:',
            [0, 62],
            '}\n.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'e9 .',
            [1],
            'by2{align-items:center;color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 22],
            ';font-weight:700;line-height:1;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'e9 .',
            [1],
            'by2 .',
            [1],
            'e2,.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'e9 .',
            [1],
            'by2 .',
            [1],
            'e4{color:#ff6722}\n.',
            [1],
            'b0c .',
            [1],
            'fi .',
            [1],
            'e9 .',
            [1],
            'by2 .',
            [1],
            'e3{color:#9c9c9c}\n.',
            [1],
            'b0c .',
            [1],
            'a80{align-items:center;background:#fff9e4;color:#58595b;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 70],
            ';justify-content:center}\n.',
            [1],
            'b0e .',
            [1],
            'b0f{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            '}\n.',
            [1],
            'b0e .',
            [1],
            'b0g{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';margin:',
            [0, 24],
            ' auto 0;padding:',
            [0, 24],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'b0e .',
            [1],
            'b0g .',
            [1],
            'b0h{align-items:center;color:#151516;display:flex;font-size:',
            [0, 26],
            ';line-height:1;text-align:left}\n.',
            [1],
            'b0e .',
            [1],
            'b0g .',
            [1],
            'b0h:not(:first-child){margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'b0e .',
            [1],
            'b0g .',
            [1],
            'b0h .',
            [1],
            'b0i{color:#58595b;width:',
            [0, 188],
            '}\n.',
            [1],
            'b0e .',
            [1],
            'b0g .',
            [1],
            'b0h .',
            [1],
            'b0j{max-width:',
            [0, 260],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'tt{min-height:39vh}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/a/e/b.wxss:1:2986)',
        {
            path: './packageA/a/e/b.wxss'
        }
    );
}
