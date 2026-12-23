$gwx8_XC_82 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_82 || [];
        function gz$gwx8_XC_82_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_82_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_82_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_82_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '订阅通知设置']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'subscribeTipsBarVisible']],
                    [[7], [3, 'showSubscribeGuide']]
                ]);
                Z([3, 'c96']);
                Z([3, 'c97']);
                Z([3, '关注快团团公众号后可开启以下设置']);
                Z([3, 'c98']);
                Z([3, 'handleSubscribeBtn']);
                Z([3, 'c99']);
                Z([3, 'handleSubscribeTipsBarBtnImpr']);
                Z([1, 0.6]);
                Z([3, 'ca2']);
                Z([3, ' 关注 ']);
                Z([3, 'hideSubscribeTipsBar']);
                Z([3, 'c9_']);
                Z([3, 'listIndex']);
                Z([3, 'listItem']);
                Z([[7], [3, 'msgPushList']]);
                Z(z[15]);
                Z([3, 'ck-']);
                Z([[7], [3, 'listItem']]);
                Z([3, 'index']);
                Z([3, 'c9-']);
                Z([3, 'handleSettingItemImpr']);
                Z([[6], [[7], [3, 'item']], [3, 'extParams']]);
                Z(z[10]);
                Z(z[11]);
                Z([3, 'ct7']);
                Z([3, 'c_a']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([3, 'c_b']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'accountDesc']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'accountId']],
                    [[7], [3, 'HELP_SELL_INFORM_ID']]
                ]);
                Z([3, 'switchSupplyGroupPicker']);
                Z([3, 'c_c']);
                Z([3, 'c_d']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'subscribeAccept']],
                        [[6], [[6], [[7], [3, 'SUPPLY_GROUP_PUSH_TIME_RANGE']], [[6], [[7], [3, 'pickerFrequencyIdIdexMap']], [[7], [3, 'HELP_SELL_INFORM_ID']]]], [3, 'name']],
                        [1, '不开启']
                    ]
                ]);
                Z([3, 'ev']);
                Z([[6], [[7], [3, 'item']], [3, 'canSetFrequency']]);
                Z([3, 'onPushTimeChange']);
                Z([3, 'handleSubscribe']);
                Z([[6], [[7], [3, 'item']], [3, 'accountId']]);
                Z([[7], [3, 'showSubscribeGuide']]);
                Z([[7], [3, 'PUSH_TIME_RANGE']]);
                Z([3, 'name']);
                Z([[6], [[7], [3, 'pickerFrequencyIdIdexMap']], [[6], [[7], [3, 'item']], [3, 'accountId']]]);
                Z(z[34]);
                Z(z[35]);
                Z([a, [[6], [[6], [[7], [3, 'PUSH_TIME_RANGE']], [[6], [[7], [3, 'pickerFrequencyIdIdexMap']], [[6], [[7], [3, 'item']], [3, 'accountId']]]], [3, 'name']]]);
                Z(z[37]);
                Z([3, 'modifyMsgPushSetting']);
                Z(z[40]);
                Z([[6], [[7], [3, 'item']], [3, 'needPush']]);
                Z([3, '#07C160']);
                Z(z[41]);
                Z(z[42]);
                Z([3, 'scale: 0.88']);
                Z([[7], [3, 'guideDialogVisible']]);
                Z([3, 'handleCloseGuideDlg']);
                Z([3, 'c_e']);
                Z([3, 't']);
                Z([3, '关注快团团公众号']);
                Z([3, 'd4']);
                Z([3, '即可接受每日运营日报，新订单等通知']);
                Z([3, 'handleForwardArticle']);
                Z([3, 'btn']);
                Z([3, '立即关注']);
                Z(z[33]);
                Z([[7], [3, 'supplyGroupPickerShow']]);
                Z([3, 'c_f']);
                Z([3, 'body']);
                Z(z[60]);
                Z([3, '供货团长开团定时通知']);
                Z([3, 'dl']);
                Z([3, '为了避免打扰，在晚10点-早7点不做消息推送']);
                Z([3, 'handlePickerViewChange']);
                Z([3, 'width: 100%; height: 336rpx']);
                Z([[4], [[5], [[7], [3, 'supplyGroupPickerIdx']]]]);
                Z([[7], [3, 'SUPPLY_GROUP_PUSH_TIME_RANGE']]);
                Z([3, 'value']);
                Z([3, 'bu4']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([3, 's-']);
                Z(z[33]);
                Z([3, 'btn _']);
                Z([3, '取消']);
                Z([3, 'handleConfirmSupplyGroup']);
                Z([3, 'btn aa']);
                Z([3, '确定']);
                Z([3, 'changeSubscribeGuide']);
                Z([3, 'handleSubscribeInfo']);
                Z([3, 'updateLockSubStatus']);
                Z([[7], [3, 'newGoodsIds']]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/b51b']]]);
                Z([3, 'subscribeGuide']);
                Z([[7], [3, 'triggerSubscribe']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_82_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_82_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_82 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_82 = true;
        var x = ['./packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_82_1();
            var oDNH = _n('r');
            _rz(z, oDNH, 'style', 0, e, s, gg);
            var tGNH = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oDNH, tGNH);
            var lENH = _v();
            _(oDNH, lENH);
            if (_oz(z, 2, e, s, gg)) {
                lENH.wxVkey = 1;
                var eHNH = _n('v');
                _rz(z, eHNH, 'class', 3, e, s, gg);
                var bINH = _n('v');
                _rz(z, bINH, 'class', 4, e, s, gg);
                var oJNH = _oz(z, 5, e, s, gg);
                _(bINH, oJNH);
                _(eHNH, bINH);
                var xKNH = _n('v');
                _rz(z, xKNH, 'class', 6, e, s, gg);
                var oLNH = _mz(z, 'v', ['bindtap', 7, 'class', 1], [], e, s, gg);
                var fMNH = _mz(z, 'e', ['bind:onImpr', 9, 'intersectionRatio', 1, 'observerClass', 2], [], e, s, gg);
                _(oLNH, fMNH);
                var cNNH = _oz(z, 12, e, s, gg);
                _(oLNH, cNNH);
                _(xKNH, oLNH);
                var hONH = _mz(z, 'v', ['bindtap', 13, 'class', 1], [], e, s, gg);
                _(xKNH, hONH);
                _(eHNH, xKNH);
                _(lENH, eHNH);
            }
            var oPNH = _n('v');
            var cQNH = _v();
            _(oPNH, cQNH);
            var oRNH = function (aTNH, lSNH, tUNH, gg) {
                var bWNH = _n('v');
                _rz(z, bWNH, 'class', 19, aTNH, lSNH, gg);
                var oXNH = _n('v');
                var xYNH = _v();
                _(oXNH, xYNH);
                var oZNH = function (c2NH, f1NH, h3NH, gg) {
                    var c5NH = _n('v');
                    _rz(z, c5NH, 'class', 22, c2NH, f1NH, gg);
                    var l7NH = _mz(z, 'e', ['bind:onImpr', 23, 'extParams', 1, 'intersectionRatio', 2, 'observerClass', 3], [], c2NH, f1NH, gg);
                    _(c5NH, l7NH);
                    var a8NH = _n('v');
                    _rz(z, a8NH, 'class', 27, c2NH, f1NH, gg);
                    var t9NH = _n('v');
                    _rz(z, t9NH, 'class', 28, c2NH, f1NH, gg);
                    var e0NH = _oz(z, 29, c2NH, f1NH, gg);
                    _(t9NH, e0NH);
                    _(a8NH, t9NH);
                    var bAOH = _n('v');
                    _rz(z, bAOH, 'class', 30, c2NH, f1NH, gg);
                    var oBOH = _oz(z, 31, c2NH, f1NH, gg);
                    _(bAOH, oBOH);
                    _(a8NH, bAOH);
                    _(c5NH, a8NH);
                    var o6NH = _v();
                    _(c5NH, o6NH);
                    if (_oz(z, 32, c2NH, f1NH, gg)) {
                        o6NH.wxVkey = 1;
                        var xCOH = _mz(z, 'v', ['bind:tap', 33, 'class', 1], [], c2NH, f1NH, gg);
                        var oDOH = _n('v');
                        _rz(z, oDOH, 'class', 35, c2NH, f1NH, gg);
                        var fEOH = _oz(z, 36, c2NH, f1NH, gg);
                        _(oDOH, fEOH);
                        _(xCOH, oDOH);
                        var cFOH = _n('v');
                        _rz(z, cFOH, 'class', 37, c2NH, f1NH, gg);
                        _(xCOH, cFOH);
                        _(o6NH, xCOH);
                    } else if (_oz(z, 38, c2NH, f1NH, gg)) {
                        o6NH.wxVkey = 2;
                        var hGOH = _mz(
                            z,
                            'picker',
                            ['bindchange', 39, 'catchtap', 1, 'data-account-id', 2, 'disabled', 3, 'range', 4, 'rangeKey', 5, 'value', 6],
                            [],
                            c2NH,
                            f1NH,
                            gg
                        );
                        var oHOH = _n('v');
                        _rz(z, oHOH, 'class', 46, c2NH, f1NH, gg);
                        var cIOH = _n('v');
                        _rz(z, cIOH, 'class', 47, c2NH, f1NH, gg);
                        var oJOH = _oz(z, 48, c2NH, f1NH, gg);
                        _(cIOH, oJOH);
                        _(oHOH, cIOH);
                        var lKOH = _n('v');
                        _rz(z, lKOH, 'class', 49, c2NH, f1NH, gg);
                        _(oHOH, lKOH);
                        _(hGOH, oHOH);
                        _(o6NH, hGOH);
                    } else {
                        o6NH.wxVkey = 3;
                        var aLOH = _mz(
                            z,
                            'switch',
                            ['bindchange', 50, 'catchtap', 1, 'checked', 2, 'color', 3, 'data-account-id', 4, 'disabled', 5, 'style', 6],
                            [],
                            c2NH,
                            f1NH,
                            gg
                        );
                        _(o6NH, aLOH);
                    }
                    o6NH.wxXCkey = 1;
                    _(h3NH, c5NH);
                    return h3NH;
                };
                xYNH.wxXCkey = 4;
                _2z(z, 20, oZNH, aTNH, lSNH, gg, xYNH, 'item', 'index', 'index');
                _(bWNH, oXNH);
                _(tUNH, bWNH);
                return tUNH;
            };
            cQNH.wxXCkey = 4;
            _2z(z, 17, oRNH, e, s, gg, cQNH, 'listItem', 'listIndex', 'listIndex');
            _(oDNH, oPNH);
            var aFNH = _v();
            _(oDNH, aFNH);
            if (_oz(z, 57, e, s, gg)) {
                aFNH.wxVkey = 1;
                var tMOH = _n('c');
                _rz(z, tMOH, 'bindclose', 58, e, s, gg);
                var eNOH = _n('v');
                _rz(z, eNOH, 'class', 59, e, s, gg);
                var bOOH = _n('v');
                _rz(z, bOOH, 'class', 60, e, s, gg);
                var oPOH = _oz(z, 61, e, s, gg);
                _(bOOH, oPOH);
                _(eNOH, bOOH);
                var xQOH = _n('v');
                _rz(z, xQOH, 'class', 62, e, s, gg);
                var oROH = _oz(z, 63, e, s, gg);
                _(xQOH, oROH);
                _(eNOH, xQOH);
                var fSOH = _mz(z, 'v', ['catchtap', 64, 'class', 1], [], e, s, gg);
                var cTOH = _oz(z, 66, e, s, gg);
                _(fSOH, cTOH);
                _(eNOH, fSOH);
                _(tMOH, eNOH);
                _(aFNH, tMOH);
            }
            var hUOH = _mz(z, 'p', ['slow', -1, 'bind:close', 67, 'show', 1], [], e, s, gg);
            var oVOH = _mz(z, 'v', ['class', 69, 'slot', 1], [], e, s, gg);
            var cWOH = _n('v');
            _rz(z, cWOH, 'class', 71, e, s, gg);
            var oXOH = _oz(z, 72, e, s, gg);
            _(cWOH, oXOH);
            _(oVOH, cWOH);
            var lYOH = _n('v');
            _rz(z, lYOH, 'class', 73, e, s, gg);
            var aZOH = _oz(z, 74, e, s, gg);
            _(lYOH, aZOH);
            _(oVOH, lYOH);
            var t1OH = _mz(z, 'picker-view', ['bindchange', 75, 'style', 1, 'value', 2], [], e, s, gg);
            var e2OH = _n('picker-view-column');
            var b3OH = _v();
            _(e2OH, b3OH);
            var o4OH = function (o6OH, x5OH, f7OH, gg) {
                var h9OH = _n('v');
                _rz(z, h9OH, 'class', 80, o6OH, x5OH, gg);
                var o0OH = _oz(z, 81, o6OH, x5OH, gg);
                _(h9OH, o0OH);
                _(f7OH, h9OH);
                return f7OH;
            };
            b3OH.wxXCkey = 2;
            _2z(z, 78, o4OH, e, s, gg, b3OH, 'item', 'index', 'value');
            _(t1OH, e2OH);
            _(oVOH, t1OH);
            var cAPH = _n('v');
            _rz(z, cAPH, 'class', 82, e, s, gg);
            var oBPH = _mz(z, 'v', ['bindtap', 83, 'class', 1], [], e, s, gg);
            var lCPH = _oz(z, 85, e, s, gg);
            _(oBPH, lCPH);
            _(cAPH, oBPH);
            var aDPH = _mz(z, 'v', ['bindtap', 86, 'class', 1], [], e, s, gg);
            var tEPH = _oz(z, 88, e, s, gg);
            _(aDPH, tEPH);
            _(cAPH, aDPH);
            _(oVOH, cAPH);
            _(hUOH, oVOH);
            _(oDNH, hUOH);
            var eFPH = _mz(
                z,
                'd8',
                ['bind:changeSubscribeGuide', 89, 'bind:subscribeInfo', 1, 'bind:updateLockSubStatus', 2, 'checkTemplate', 3, 'guideSrc', 4, 'id', 5, 'triggerSubscribe', 6],
                [],
                e,
                s,
                gg
            );
            _(oDNH, eFPH);
            lENH.wxXCkey = 1;
            lENH.wxXCkey = 3;
            aFNH.wxXCkey = 1;
            aFNH.wxXCkey = 3;
            _(r, oDNH);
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
                g = '$gwx8_XC_82';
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
    $gwx8_XC_82();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.wxml'] = [$gwx8_XC_82, './packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.wxml'] = $gwx8_XC_82('./packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ck-{background-color:#fff}\n.',
            [1],
            'ck-:not(:first-child){margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'c96{align-items:center;background:#fff9e4;display:flex;height:',
            [0, 70],
            ';justify-content:space-between;padding:0 ',
            [0, 24],
            ' 0 ',
            [0, 32],
            '}\n.',
            [1],
            'c96 .',
            [1],
            'c97{color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            '}\n.',
            [1],
            'c96 .',
            [1],
            'c98{align-items:center;display:flex}\n.',
            [1],
            'c96 .',
            [1],
            'c99{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 4],
            ';color:#fff;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';padding:',
            [0, 10],
            ' ',
            [0, 22],
            ';position:relative}\n.',
            [1],
            'c96 .',
            [1],
            'c9_{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/954b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 26],
            ';margin-left:',
            [0, 24],
            ';position:relative;width:',
            [0, 26],
            '}\n.',
            [1],
            'c96 .',
            [1],
            'c9_::after{box-sizing:initial;content:"";display:block;height:100%;left:50%;padding:',
            [0, 20],
            ';position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.',
            [1],
            'c9-{align-items:center;display:flex;justify-content:space-between;padding:',
            [0, 30],
            ' ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'c9-:not(:first-child){border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'c9- .',
            [1],
            'ct7{flex:1;text-align:left}\n.',
            [1],
            'c9- .',
            [1],
            'c_a{color:#151516;font-size:',
            [0, 30],
            ';line-height:1;margin-bottom:',
            [0, 18],
            '}\n.',
            [1],
            'c9- .',
            [1],
            'c_b{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'c_c{align-items:center;display:flex;height:',
            [0, 70],
            '}\n.',
            [1],
            'c_c .',
            [1],
            'c_d{color:#9c9c9c;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'c_c .',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c840.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'c_e{align-items:center;background:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;height:',
            [0, 360],
            ';padding-top:',
            [0, 48],
            ';width:',
            [0, 590],
            '}\n.',
            [1],
            'c_e .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700}\n.',
            [1],
            'c_e .',
            [1],
            'd4,.',
            [1],
            'c_e .',
            [1],
            't{line-height:1;margin-bottom:',
            [0, 56],
            '}\n.',
            [1],
            'c_e .',
            [1],
            'd4{color:#58595b;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'c_e .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 502],
            '}\n.',
            [1],
            'ca2{opacity:0;position:absolute;width:',
            [0, 1],
            '!important}\n.',
            [1],
            'c_f{background-color:#fff;line-height:1;padding-bottom:',
            [0, 128],
            ';padding-top:',
            [0, 32],
            '}\n.',
            [1],
            'c_f .',
            [1],
            't{color:#151516;font-size:',
            [0, 36],
            ';font-weight:500;margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'c_f .',
            [1],
            'dl,.',
            [1],
            'c_f .',
            [1],
            't{text-align:center}\n.',
            [1],
            'c_f .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 24],
            ';margin-bottom:',
            [0, 32],
            '}\n.',
            [1],
            'c_f .',
            [1],
            'bu4{height:',
            [0, 112],
            ';line-height:34px;text-align:center}\n.',
            [1],
            'c_f .',
            [1],
            's-{display:flex;justify-content:center;margin-top:',
            [0, 80],
            '}\n.',
            [1],
            'c_f .',
            [1],
            's- .',
            [1],
            'btn{border-radius:4px;height:',
            [0, 76],
            ';line-height:',
            [0, 76],
            ';text-align:center;width:',
            [0, 232],
            '}\n.',
            [1],
            'c_f .',
            [1],
            's- .',
            [1],
            'btn.',
            [1],
            '_{background-color:#f2f2f2;color:#07c160;margin-right:',
            [0, 32],
            '}\n.',
            [1],
            'c_f .',
            [1],
            's- .',
            [1],
            'btn.',
            [1],
            'aa{background-color:#07c160;color:#fff}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.wxss'
        }
    );
}
