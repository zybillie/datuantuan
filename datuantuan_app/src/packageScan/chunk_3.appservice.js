$gwx12_XC_3 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx12_XC_3 || [];
        function gz$gwx12_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ads item-wrap-class']);
                Z([3, 'nR']);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'lazyRender']]
                    ],
                    [[7], [3, 'impred']]
                ]);
                Z([3, 'en']);
                Z([[6], [[7], [3, 'item']], [3, 'helpSellNickname']]);
                Z([[7], [3, 'ignoreEmoji']]);
                Z([[7], [3, 'item']]);
                Z(z[3]);
                Z(z[5]);
                Z(z[6]);
                Z([[7], [3, 'trackingData']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'applicationInfoList']],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'applicationInfoList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'applicationInfoList']]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'displayType']],
                    [[6], [[7], [3, 'DISPLAY_TYPE']], [3, 'localLifeServer']]
                ]);
                Z([[6], [[7], [3, 'LOCAL_LIFE_COUPON_APPOINTMENT_TYPE']], [3, 'LOCAL_SCAN']]);
                Z([3, 'eh']);
                Z([3, 'em']);
                Z([3, 'changeModifyOrderAddressPanel']);
                Z([3, 'showRemarkDialog']);
                Z([3, 'toggleRealReceiveInfo']);
                Z([3, 'ek']);
                Z([3, 'el']);
                Z([[6], [[7], [3, 'operationControl']], [3, 'canCallPhone']]);
                Z([[6], [[7], [3, 'operationControl']], [3, 'canEditAddressInfo']]);
                Z([[6], [[7], [3, 'operationControl']], [3, 'canEditMentionAddress']]);
                Z([[6], [[7], [3, 'operationControl']], [3, 'canEditRemark']]);
                Z(z[6]);
                Z([[6], [[7], [3, 'operationControl']], [3, 'showPrivateBtn']]);
                Z([[6], [[7], [3, 'operationControl']], [3, 'showReceiveAddress']]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'item']], [3, 'appointmentTime']], [3, 'applyStatus']],
                    [[6], [[7], [3, 'APPOINTMENT_APPLY_STATUS']], [3, 'UNHANDLE']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'appointmentTime']]);
                Z(z[14]);
                Z([3, 'refreshPage']);
                Z([[6], [[7], [3, 'item']], [3, 'parentOrderSn']]);
                Z([[7], [3, 'remarkDialogVisible']]);
                Z([3, 'hideRemarkDialog']);
                Z([3, 'submitRemark']);
                Z([[6], [[7], [3, 'item']], [3, 'businessRemarkMediaList']]);
                Z([[6], [[7], [3, 'operationControl']], [3, 'canEditPrivateRemark']]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'businessNote']]
                    ]
                ]);
                Z([[7], [3, 'isSelectPrivateRemark']]);
                Z([[6], [[7], [3, 'item']], [3, 'secretRemark']]);
                Z([[6], [[7], [3, 'item']], [3, 'businessNote']]);
                Z([[7], [3, 'cancelOrderDialogVisible']]);
                Z([[7], [3, 'cancelOrderDialogIsAfterFullRefund']]);
                Z([3, 'closeCancelOrderDialog']);
                Z([3, 'handleCancelOrder']);
                Z([[7], [3, 'confirmRefundDialogVisible']]);
                Z([3, 'eE']);
                Z([3, 'ey']);
                Z([[7], [3, 'chooseRefundDialogVisible']]);
                Z([3, 'eq']);
                Z([3, 'er']);
                Z([3, 'es']);
                Z([[7], [3, 'mentionAddressDialogVisible']]);
                Z([[6], [[7], [3, 'item']], [3, 'activityNo']]);
                Z([3, 'ej']);
                Z([3, 'ei']);
                Z(z[33]);
                Z([[6], [[7], [3, 'item']], [3, 'selfPickSiteNo']]);
                Z([[7], [3, 'showEditAddressDialog']]);
                Z(z[16]);
                Z([3, 'editSuccess']);
                Z(z[6]);
                Z(z[60]);
                Z([[7], [3, 'chooseCancelDialogVisible']]);
                Z([3, 'bg']);
                Z([3, 'bf']);
                Z([3, 'ba']);
                Z([[7], [3, 'singleCancelDialogVisible']]);
                Z([3, 'be']);
                Z([3, 'bb']);
                Z(z[6]);
                Z([[7], [3, 'showModifyOrderAddressPanel']]);
                Z(z[17]);
                Z([3, 'eF']);
                Z([[6], [[7], [3, 'item']], [3, 'customModifyAddress']]);
                Z(z[6]);
                Z([[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'FrontBillStatus', [[7], [3, 'FrontBillStatus']]]]);
                Z([3, 'orderBehavior']);
            })(__WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1;
        }
        function gz$gwx12_XC_3_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_3_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '卡券核销']);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTab']],
                    [1, 'scan']
                ]);
                Z([3, 'handleScan']);
                Z([[6], [[7], [3, 'tracking']], [3, 'scanBtn']]);
                Z([3, 'fpq']);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTab']],
                    [1, 'input']
                ]);
                Z([[7], [3, 'verifyCode']]);
                Z([3, 'loadMoreOrderList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isFetching']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'orderList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 1000]);
                Z([[7], [3, 'orderList']]);
                Z([3, '*this']);
                Z([3, 'refreshList']);
                Z([3, 'updateListItem']);
                Z([3, 'updateListItemWithData']);
                Z([[6], [[7], [3, '$gray']], [3, 'orderListIgnoreEmoji']]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([3, 'item-wrap']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'orderList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, '暂无订单']);
                Z([3, 'order']);
            })(__WXML_GLOBAL__.ops_cached.$gwx12_XC_3_2);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx12_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx12_XC_3 = true;
        var x = ['./packageScan/pages/localLifeScan/a/a.wxml', '../../../../c/b2/b.wxml', './packageScan/pages/localLifeScan/localLifeScan.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx12_XC_3_1();
            var aBD = e_[x[0]].i;
            _ai(aBD, x[1], e_, x[0], 1, 1);
            var oLD = _n('v');
            _rz(z, oLD, 'class', 0, e, s, gg);
            var oND = _n('e');
            _rz(z, oND, 'bind:onImpr', 1, e, s, gg);
            _(oLD, oND);
            var cMD = _v();
            _(oLD, cMD);
            if (_oz(z, 2, e, s, gg)) {
                cMD.wxVkey = 1;
                var eRD = _mz(z, 'gk', ['showActivity', -1, 'bind:onTapWrap', 3, 'helpSellName', 1, 'ignoreEmoji', 2, 'item', 3], [], e, s, gg);
                _(cMD, eRD);
                var bSD = _mz(z, 'gl', ['bind:onTapWrap', 7, 'ignoreEmoji', 1, 'item', 2, 'tracking', 3], [], e, s, gg);
                _(cMD, bSD);
                var lOD = _v();
                _(cMD, lOD);
                if (_oz(z, 11, e, s, gg)) {
                    lOD.wxVkey = 1;
                    var oTD = _n('gt');
                    _rz(z, oTD, 'applicationInfoList', 12, e, s, gg);
                    _(lOD, oTD);
                }
                var aPD = _v();
                _(cMD, aPD);
                if (_oz(z, 13, e, s, gg)) {
                    aPD.wxVkey = 1;
                    var xUD = _mz(
                        z,
                        'gm',
                        [
                            'canCopyRemark',
                            -1,
                            'showSecretRemark',
                            -1,
                            'showPurchaseCancelRemark',
                            -1,
                            'showMentionDetail',
                            -1,
                            'showLogisticInfo',
                            -1,
                            'canCopyAddress',
                            -1,
                            'canCallMentionPhone',
                            -1,
                            'appointmentType',
                            14,
                            'bind:onModifySite',
                            1,
                            'bind:onToggleEditAddressDialog',
                            2,
                            'bind:showModifyAddressPanel',
                            3,
                            'bind:showRemarkDialog',
                            4,
                            'bind:toggleRealReceiveInfo',
                            5,
                            'bind:updateLogistics',
                            6,
                            'bind:viewExpress',
                            7,
                            'canCallPhone',
                            8,
                            'canEditAddressInfo',
                            9,
                            'canEditMentionAddress',
                            10,
                            'canEditRemark',
                            11,
                            'item',
                            12,
                            'showPrivateBtn',
                            13,
                            'showReceiveAddress',
                            14
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(aPD, xUD);
                }
                var tQD = _v();
                _(cMD, tQD);
                if (_oz(z, 29, e, s, gg)) {
                    tQD.wxVkey = 1;
                    var oVD = _mz(z, 'c6', ['appointmentTime', 30, 'appointmentType', 1, 'bind:update', 2, 'parentOrderSn', 3], [], e, s, gg);
                    _(tQD, oVD);
                }
                lOD.wxXCkey = 1;
                lOD.wxXCkey = 3;
                aPD.wxXCkey = 1;
                aPD.wxXCkey = 3;
                tQD.wxXCkey = 1;
                tQD.wxXCkey = 3;
            }
            cMD.wxXCkey = 1;
            cMD.wxXCkey = 3;
            _(r, oLD);
            var tCD = _v();
            _(r, tCD);
            if (_oz(z, 34, e, s, gg)) {
                tCD.wxVkey = 1;
                var fWD = _mz(
                    z,
                    'ct',
                    [
                        'bind:close',
                        35,
                        'bind:submit',
                        1,
                        'businessRemarkMediaList',
                        2,
                        'canEditPrivateRemark',
                        3,
                        'isModify',
                        4,
                        'isSelectPrivateRemark',
                        5,
                        'privateRemark',
                        6,
                        'remark',
                        7
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(tCD, fWD);
            }
            var eDD = _v();
            _(r, eDD);
            if (_oz(z, 43, e, s, gg)) {
                eDD.wxVkey = 1;
                var cXD = _mz(z, 'c9', ['afterFullRefund', 44, 'bind:cancel', 1, 'bind:confirm', 2], [], e, s, gg);
                _(eDD, cXD);
            }
            var bED = _v();
            _(r, bED);
            if (_oz(z, 47, e, s, gg)) {
                bED.wxVkey = 1;
                var hYD = _mz(z, 'go', ['bind:cancel', 48, 'bind:confirm', 1], [], e, s, gg);
                _(bED, hYD);
            }
            var oFD = _v();
            _(r, oFD);
            if (_oz(z, 50, e, s, gg)) {
                oFD.wxVkey = 1;
                var oZD = _mz(z, 'gs', ['bind:hide', 51, 'bind:refund', 1, 'bind:refundAndCancel', 2], [], e, s, gg);
                _(oFD, oZD);
            }
            var xGD = _v();
            _(r, xGD);
            if (_oz(z, 54, e, s, gg)) {
                xGD.wxVkey = 1;
                var c1D = _mz(z, 'gp', ['activityNo', 55, 'bind:close', 1, 'bind:submit', 2, 'orderSn', 3, 'selfPickSiteNo', 4], [], e, s, gg);
                _(xGD, c1D);
            }
            var oHD = _v();
            _(r, oHD);
            if (_oz(z, 60, e, s, gg)) {
                oHD.wxVkey = 1;
                var o2D = _mz(z, 'gq', ['bind:close', 61, 'bind:editSuccess', 1, 'item', 2, 'show', 3], [], e, s, gg);
                _(oHD, o2D);
            }
            var fID = _v();
            _(r, fID);
            if (_oz(z, 65, e, s, gg)) {
                fID.wxVkey = 1;
                var l3D = _mz(z, 'c7', ['bind:cancelAll', 66, 'bind:cancelSingle', 1, 'bind:hide', 2], [], e, s, gg);
                _(fID, l3D);
            }
            var cJD = _v();
            _(r, cJD);
            if (_oz(z, 69, e, s, gg)) {
                cJD.wxVkey = 1;
                var a4D = _mz(z, 'c8', ['bind:close', 70, 'bind:confirm', 1, 'item', 2], [], e, s, gg);
                _(cJD, a4D);
            }
            var hKD = _v();
            _(r, hKD);
            if (_oz(z, 73, e, s, gg)) {
                hKD.wxVkey = 1;
                var t5D = _mz(z, 'gu', ['isB', -1, 'bind:close', 74, 'bind:reviewModifyAddress', 1, 'customModifyAddress', 2, 'orderInfo', 3], [], e, s, gg);
                _(hKD, t5D);
            }
            var e6D = _v();
            _(r, e6D);
            var b7D = _oz(z, 79, e, s, gg);
            var o8D = _gd(x[0], b7D, e_, d_);
            if (o8D) {
                var x9D = _1z(z, 78, e, s, gg) || {};
                var cur_globalf = gg.f;
                e6D.wxXCkey = 3;
                o8D(x9D, x9D, e6D, gg);
                gg.f = cur_globalf;
            } else {
                _w(b7D, x[0], 13, 14);
            }
            tCD.wxXCkey = 1;
            tCD.wxXCkey = 3;
            eDD.wxXCkey = 1;
            eDD.wxXCkey = 3;
            bED.wxXCkey = 1;
            bED.wxXCkey = 3;
            oFD.wxXCkey = 1;
            oFD.wxXCkey = 3;
            xGD.wxXCkey = 1;
            xGD.wxXCkey = 3;
            oHD.wxXCkey = 1;
            oHD.wxXCkey = 3;
            fID.wxXCkey = 1;
            fID.wxXCkey = 3;
            cJD.wxXCkey = 1;
            cJD.wxXCkey = 3;
            hKD.wxXCkey = 1;
            hKD.wxXCkey = 3;
            aBD.pop();
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [x[1]],
            ic: []
        };
        d_[x[2]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx12_XC_3_2();
            var fAE = _n('r');
            _rz(z, fAE, 'style', 0, e, s, gg);
            var oDE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fAE, oDE);
            var cBE = _v();
            _(fAE, cBE);
            if (_oz(z, 2, e, s, gg)) {
                cBE.wxVkey = 1;
                var cEE = _mz(z, 'e', ['useNew', -1, 'bindtap', 3, 'log', 1, 'observerClass', 2], [], e, s, gg);
                _(cBE, cEE);
            } else if (_oz(z, 6, e, s, gg)) {
                cBE.wxVkey = 2;
                var oFE = _v();
                _(cBE, oFE);
                if (_oz(z, 7, e, s, gg)) {
                    oFE.wxVkey = 1;
                }
                oFE.wxXCkey = 1;
            } else {
                cBE.wxVkey = 3;
                var lGE = _mz(z, 's', ['bind:loadMore', 8, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var aHE = _v();
                _(lGE, aHE);
                var tIE = function (bKE, eJE, oLE, gg) {
                    var oNE = _mz(
                        z,
                        'b2',
                        ['bind:refreshPage', 16, 'bind:updateListItem', 1, 'bind:updateListItemWithData', 2, 'ignoreEmoji', 3, 'index', 4, 'item', 5, 'itemWrapClass', 6],
                        [],
                        bKE,
                        eJE,
                        gg
                    );
                    _(oLE, oNE);
                    return oLE;
                };
                aHE.wxXCkey = 4;
                _2z(z, 14, tIE, e, s, gg, aHE, 'item', 'index', '*this');
                _(cBE, lGE);
            }
            var hCE = _v();
            _(fAE, hCE);
            if (_oz(z, 23, e, s, gg)) {
                hCE.wxVkey = 1;
                var fOE = _mz(z, 'bw', ['hintText', 24, 'type', 1], [], e, s, gg);
                _(hCE, fOE);
            }
            cBE.wxXCkey = 1;
            cBE.wxXCkey = 3;
            cBE.wxXCkey = 3;
            hCE.wxXCkey = 1;
            hCE.wxXCkey = 3;
            _(r, fAE);
            return r;
        };
        e_[x[2]] = {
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
                g = '$gwx12_XC_3';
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
    $gwx12_XC_3();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/pages/localLifeScan/a/a.wxml'] = [$gwx12_XC_3, './packageScan/pages/localLifeScan/a/a.wxml'];
} else {
    __wxAppCode__['packageScan/pages/localLifeScan/a/a.wxml'] = $gwx12_XC_3('./packageScan/pages/localLifeScan/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/pages/localLifeScan/localLifeScan.wxml'] = [$gwx12_XC_3, './packageScan/pages/localLifeScan/localLifeScan.wxml'];
} else {
    __wxAppCode__['packageScan/pages/localLifeScan/localLifeScan.wxml'] = $gwx12_XC_3('./packageScan/pages/localLifeScan/localLifeScan.wxml');
}
__wxRoute = 'packageScan/pages/localLifeScan/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageScan/pages/localLifeScan/a/a.js';
define(
    'packageScan/pages/localLifeScan/a/a.js',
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
        require('../../../../n/bh/a');
        (0, e.p)({
            b: [e.d1],
            externalClasses: ['item-wrap-class'],
            p: {
                item: [
                    3,
                    {},
                    function () {
                        if (this.hasAttached) {
                            this.eo();
                        }
                    }
                ],
                index: Number,
                trackingInfo: [
                    3,
                    {},
                    function (a) {
                        if (a && a.orderCard) {
                            if (
                                (0, e.d2)(
                                    {
                                        trackingData: a.orderCard
                                    },
                                    this
                                )
                            ) {
                                return;
                            }
                            this.s({
                                trackingData: a.orderCard
                            });
                        }
                    }
                ],
                ignoreEmoji: [2, false],
                lazyRender: [2, false]
            },
            d: {
                DISPLAY_TYPE: e.bG,
                trackingData: {},
                impred: false,
                LOCAL_LIFE_COUPON_APPOINTMENT_TYPE: e.df,
                APPOINTMENT_APPLY_STATUS: e.e4
            },
            isRefunded: false,
            isCanceled: false,
            hasAttached: false,
            pageLifetimes: {},
            lifetimes: {
                attached() {
                    this.hasAttached = true;
                    this.eo();
                }
            },
            m: {
                emptyFunction() {},
                nR() {
                    var { trackingInfo: a, index: r } = this;
                    var t = (0, e.k)(a, 'orderCard.orderCardEle');
                    if (t) {
                        this.$impr({
                            page_el_sn: t,
                            extParams: {
                                index: r
                            }
                        });
                    }
                    this.s({
                        impred: true
                    });
                },
                refreshPage() {
                    this.t('refreshPage');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageScan/pages/localLifeScan/a/a.js'
    }
);
require('./packageScan/pages/localLifeScan/a/a.js');
__wxRoute = 'packageScan/pages/localLifeScan/localLifeScan';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageScan/pages/localLifeScan/localLifeScan.js';
define(
    'packageScan/pages/localLifeScan/localLifeScan.js',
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

        var e = require('../../../@babel/runtime/a');
        var r = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var t = require('../../$/a5');
        var i = require('../../c');
        var n = {
            scanBtn: 7885302
        };
        (0, t.p)({
            pageProperties: i.L,
            staticData: {
                pageNumber: 1
            },
            data: {
                tracking: n,
                activeTab: 'scan',
                verifyCode: '',
                TABS: [
                    {
                        tabKey: 'scan',
                        title: '扫码核销'
                    },
                    {
                        tabKey: 'input',
                        title: '输码核销'
                    },
                    {
                        tabKey: 'appointment',
                        title: '预约时间审核'
                    }
                ],
                hasMore: true,
                orderList: [],
                isFetching: false,
                loadMoreError: false
            },
            handleScan: (0, a._)(function () {
                var e;
                var that = this;
                that.$click({
                    page_el_sn: n.scanBtn
                });
                return (0, a.o)(
                    function () {
                        return (0, a.f)(
                            a.w.scanCode({
                                onlyFromCamera: true,
                                scanType: ['qrCode']
                            }),
                            function (e) {
                                var t = (null == e ? void 0 : e.result) || '';
                                var { ktt_alias: i, voucher_id: n } = (0, a.bB)(t);
                                if (t.indexOf('/wdrpplbr.html') > -1 && 'ktt_local_life_verify_launch' === i && n) {
                                    return (0, a.O)({
                                        url: a.L.localLifeVerify,
                                        params: {
                                            voucher_id: n
                                        }
                                    });
                                }
                                that.handleScanFail();
                            }
                        );
                    },
                    function (a) {
                        (null === (e = null == a ? void 0 : a.errMsg) || void 0 === e ? void 0 : e.indexOf('cancel')) > -1 || that.handleScanFail(a);
                    }
                );
            }),
            handleScanFail(e) {
                if (e) {
                    this.$error({
                        e: e,
                        msg: 'scan local life code fail'
                    });
                }
                this.$showToast({
                    title: '无法识别，请重试'
                });
            },
            changeTab(e) {
                var { tabKey: r } = (0, a.g)(e);
                this.setData({
                    activeTab: r
                });
            },
            changeInput(e) {
                var { value: r } = (0, a.g)(e);
                this.setData({
                    verifyCode: r
                });
            },
            handleClear() {
                this.setData({
                    verifyCode: ''
                });
            },
            handleConfirm: (0, a.bM)(
                (0, a._)(function () {
                    var { verifyCode: e } = this;
                    if (e) {
                        return (0, a.f)(
                            this.$baseRequest({
                                url: '/api/ktt_order/business/verification/query_order_by_voucher',
                                $c: true,
                                data: {
                                    number_voucher: e
                                }
                            }).catch(a.e),
                            function (e) {
                                if (null == e ? void 0 : e.result) {
                                    var { voucherId: r } = e.result;
                                    (0, a.O)({
                                        url: a.L.localLifeVerify,
                                        params: {
                                            voucher_id: r
                                        }
                                    });
                                }
                            }
                        );
                    }
                })
            ),
            fetchSingleOrderItem: (0, a._)(function (e) {
                var r = false;
                var that = this;
                var { parentOrderSn: i } = e;
                return (0, a.n)(
                    (0, a.o)(function () {
                        return (0, a.f)(
                            that.$baseRequest({
                                url: '/api/ktt_order/business/query/order_detail',
                                $c: true,
                                $s: true,
                                data: {
                                    parentOrderSn: i
                                }
                            }),
                            function (e) {
                                var t = null == e ? void 0 : e.result;
                                if (t) {
                                    var i = (0, a.cM)(t);
                                    r = true;
                                    return i;
                                }
                            }
                        );
                    }, a.q),
                    function (e) {
                        return r ? e : {};
                    }
                );
            }),
            updateListItemWithData(t) {
                var { index: i, updateInfo: n } = (0, a.g)(t);
                var s = this.orderList[i];
                if (s) {
                    this.setData(e({}, 'orderList[' + i + ']', r(r({}, s), n)));
                }
            },
            refreshList() {
                this.setData({
                    hasMore: true,
                    orderList: [],
                    isFetching: false,
                    loadMoreError: false
                });
                this.staticData.pageNumber = 1;
                this.loadMoreOrderList({
                    showLoading: true
                });
            },
            loadMoreOrderList: (0, a._)(function (e) {
                var { showLoading: r = false } = e;
                var that = this;
                that.setData({
                    isFetching: true,
                    loadMoreError: false
                });
                if (r) {
                    that.$showLoading();
                }
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_order/business/search/search_apply_appointment_time_order',
                            $c: true,
                            $s: true,
                            data: {
                                pageNumber: that.staticData.pageNumber,
                                pageSize: 10
                            }
                        })
                        .catch(a.e),
                    function (e) {
                        if (e) {
                            if (r) {
                                that.$hideLoading();
                            }
                            that.staticData.pageNumber += 1;
                            var i = (0, a.k)(e, 'result.list') || [];
                            var n = {
                                isFetching: false,
                                hasMore: !!(0, a.k)(e, 'result.hasNext')
                            };
                            if (i.length > 0) {
                                var s = i.map((e) => (0, a.cM)(e));
                                n.orderList = [...that.orderList, ...s];
                            }
                            that.setData(n);
                        } else {
                            that.setData({
                                isFetching: false,
                                hasMore: false,
                                loadMoreError: true
                            });
                        }
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageScan/pages/localLifeScan/localLifeScan.js'
    }
);
require('./packageScan/pages/localLifeScan/localLifeScan.js');
