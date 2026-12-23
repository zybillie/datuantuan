$gwx15_XC_34 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_34 || [];
        function gz$gwx15_XC_34_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_34_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_34_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_34_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_34_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_34_1;
        }
        function gz$gwx15_XC_34_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_34_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_34_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_34_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([a, [3, '选择你要'], [[7], [3, 'typeKeyWord']], [3, '的订单']]);
                Z([3, 'b3y']);
                Z([3, 'body']);
                Z([3, 'arz']);
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'orderList']], [3, 'length']],
                        [1, 0]
                    ],
                    [[7], [3, 'typeKeyWord']]
                ]);
                Z([3, 'handleSearch']);
                Z([3, 'ar4']);
                Z([3, 'search_input']);
                Z([a, [3, '搜索你要'], z[2][2], z[2][3]]);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchStr']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'userInfo']], [3, 'hasOrder']],
                    [
                        [2, '!'],
                        [[7], [3, 'activityNo']]
                    ]
                ]);
                Z([3, 'v7']);
                Z([3, 'Qe']);
                Z([3, 'dad']);
                Z([[7], [3, 'showOrderTypeSelectPop']]);
                Z([3, 'Qg']);
                Z([3, 'aph']);
                Z([1, false]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeOrderType']],
                    [[6], [[7], [3, 'ORDER_TYPES']], [3, 'TO_B_HELP_SELL']]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'orderList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'loadOrderList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([1, 200]);
                Z([[7], [3, 'orderList']]);
                Z([3, 'index']);
                Z([3, 'handleSelectChange']);
                Z([3, 'ads']);
                Z([[6], [[7], [3, 'item']], [3, 'parentOrderSn']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'parentOrderSn']],
                    [[7], [3, 'selectedOrderSn']]
                ]);
                Z([3, 'a3d']);
                Z([[6], [[7], [3, 'item']], [3, 'aggregateStatus']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'ownerAvatar']],
                    [[6], [[7], [3, 'item']], [3, 'ownerNickName']]
                ]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'ownerAvatar']]);
                Z([3, 'order']);
                Z([[6], [[7], [3, 'item']], [3, 'subOrderList']]);
                Z(z[30]);
                Z([3, 'abe']);
                Z([3, 'fj']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'order']], [3, 'thumbUrl']],
                    [[7], [3, 'DEFAULT_GOODS_IMG']]
                ]);
                Z([[6], [[7], [3, 'order']], [3, 'goodsSpecification']]);
                Z([[7], [3, 'listInited']]);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z([3, 'handleTimeChange']);
                Z([3, 'e8']);
                Z([3, 'change-time-panel']);
                Z([[7], [3, 'changeTimePanelVisible']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_34_2);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_34_2;
        }
        function gz$gwx15_XC_34_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_34_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_34_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_34_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'pageText']], [3, 'pageTitle']],
                    [1, '反馈与建议']
                ]);
                Z([3, '$onPageViewTouchEnd']);
                Z([3, 'cb8']);
                Z([[6], [[7], [3, 'activeType']], [3, 'title']]);
                Z([[7], [3, 'submitSuccess']]);
                Z([3, 'handleListEntryImpr']);
                Z([[7], [3, 'allowOrderSelect']]);
                Z([3, 'flu']);
                Z([3, 'b4s']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'selectOrderInfo']], [3, 'parentOrderSn']]
                ]);
                Z([[6], [[7], [3, 'selectOrderInfo']], [3, 'parentOrderSn']]);
                Z(z[12]);
                Z([3, 'a6h']);
                Z([[7], [3, 'selectOrderInfo']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'activeType']], [3, 'code']],
                    [[6], [[7], [3, 'FEED_BACK_CODE_MAP']], [3, 'SERVICE_COMPLAINT']]
                ]);
                Z([3, 'dd']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'subTypes']],
                    [[6], [[7], [3, 'subTypes']], [3, 'length']]
                ]);
                Z([3, '相关截图']);
                Z([3, 'addThumbnail']);
                Z([3, 'deleteThumbnail']);
                Z([3, 'handleGalleryUrlChange']);
                Z([[7], [3, 'imageUrls']]);
                Z([1, 24]);
                Z([3, 'doe']);
                Z([3, 'img-item-class']);
                Z([1, 8]);
                Z([1, 212]);
                Z(z[28]);
                Z([3, 'fl2']);
                Z([3, 'handleContactChange']);
                Z([1, 12]);
                Z([3, 'contact']);
                Z([[7], [3, 'contact']]);
                Z([3, 'fl6']);
                Z([1, 20]);
                Z([3, '请输入我们称呼您的方式']);
                Z([3, 'color:#9c9c9c']);
                Z(z[31]);
                Z(z[32]);
                Z([3, 'mobile']);
                Z([[7], [3, 'mobile']]);
                Z(z[35]);
                Z([1, 30]);
                Z([3, '请输入您的联系电话']);
                Z(z[38]);
                Z([1, false]);
                Z(z[7]);
                Z([3, 'fe']);
                Z([[6], [[7], [3, 'tracking']], [3, 'SUBMIT_BTN']]);
                Z([[7], [3, 'activityNo']]);
                Z([3, 'closeOrderSelectPanel']);
                Z([3, 'onSelectOrderChange']);
                Z(z[12]);
                Z([[7], [3, 'showOrderSelectPanel']]);
                Z([[6], [[7], [3, 'pageText']], [3, 'typeKeyWord']]);
                Z([3, '_wxModal']);
                Z(z[16]);
                Z([3, 'switchComplaintReasonPanel']);
                Z([[7], [3, 'showComplaintReasonPanel']]);
                Z([3, '选择投诉原因']);
                Z([3, 'fme']);
                Z([3, 'body']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_34_3);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_34_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_34 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_34 = true;
        var x = ['./packageOther/$/de.wxml', './packageOther/pages/feedBack/b/a.wxml', './packageOther/pages/feedBack/feedBack.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_34_1();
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
            var z = gz$gwx15_XC_34_2();
            var l72 = _mz(z, 'p', ['bindclose', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var a82 = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var t92 = _n('v');
            _rz(z, t92, 'class', 5, e, s, gg);
            var bA3 = _n('v');
            var oB3 = _v();
            _(bA3, oB3);
            if (_oz(z, 6, e, s, gg)) {
                oB3.wxVkey = 1;
                var oD3 = _mz(z, 'eg', ['bind:onSearch', 7, 'exClsSearchClass', 1, 'id', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                _(oB3, oD3);
            }
            var xC3 = _v();
            _(bA3, xC3);
            if (_oz(z, 13, e, s, gg)) {
                xC3.wxVkey = 1;
                var fE3 = _n('v');
                _rz(z, fE3, 'class', 14, e, s, gg);
                var hG3 = _mz(z, 'v', ['bindtap', 15, 'class', 1], [], e, s, gg);
                var oH3 = _v();
                _(hG3, oH3);
                if (_oz(z, 17, e, s, gg)) {
                    oH3.wxVkey = 1;
                    var cI3 = _mz(z, 'bq', ['bindclose', 18, 'popoverClass', 1, 'showArrow', 2], [], e, s, gg);
                    _(oH3, cI3);
                }
                oH3.wxXCkey = 1;
                oH3.wxXCkey = 3;
                _(fE3, hG3);
                var cF3 = _v();
                _(fE3, cF3);
                if (_oz(z, 21, e, s, gg)) {
                    cF3.wxVkey = 1;
                }
                cF3.wxXCkey = 1;
                _(xC3, fE3);
            }
            oB3.wxXCkey = 1;
            oB3.wxXCkey = 3;
            xC3.wxXCkey = 1;
            xC3.wxXCkey = 3;
            _(t92, bA3);
            var e02 = _v();
            _(t92, e02);
            if (_oz(z, 22, e, s, gg)) {
                e02.wxVkey = 1;
                var oJ3 = _mz(z, 's', ['bindloadMore', 23, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreBgColor', 4, 'rootMargin', 5], [], e, s, gg);
                var lK3 = _v();
                _(oJ3, lK3);
                var aL3 = function (eN3, tM3, bO3, gg) {
                    var xQ3 = _mz(z, 'v', ['bindtap', 31, 'class', 1, 'data-order-sn', 2], [], eN3, tM3, gg);
                    var oR3 = _n('m');
                    _rz(z, oR3, 'select', 34, eN3, tM3, gg);
                    _(xQ3, oR3);
                    var fS3 = _n('v');
                    _rz(z, fS3, 'class', 35, eN3, tM3, gg);
                    var hU3 = _n('c0');
                    _rz(z, hU3, 'status', 36, eN3, tM3, gg);
                    _(fS3, hU3);
                    var cT3 = _v();
                    _(fS3, cT3);
                    if (_oz(z, 37, eN3, tM3, gg)) {
                        cT3.wxVkey = 1;
                        var oV3 = _mz(z, 'j', ['externalClass', 38, 'src', 1], [], eN3, tM3, gg);
                        _(cT3, oV3);
                    }
                    var cW3 = _v();
                    _(fS3, cW3);
                    var oX3 = function (aZ3, lY3, t13, gg) {
                        var b33 = _n('v');
                        _rz(z, b33, 'class', 43, aZ3, lY3, gg);
                        var x53 = _mz(z, 'j', ['externalClass', 44, 'src', 1], [], aZ3, lY3, gg);
                        _(b33, x53);
                        var o43 = _v();
                        _(b33, o43);
                        if (_oz(z, 46, aZ3, lY3, gg)) {
                            o43.wxVkey = 1;
                        }
                        o43.wxXCkey = 1;
                        _(t13, b33);
                        return t13;
                    };
                    cW3.wxXCkey = 4;
                    _2z(z, 41, oX3, eN3, tM3, gg, cW3, 'order', 'index', 'index');
                    cT3.wxXCkey = 1;
                    cT3.wxXCkey = 3;
                    _(xQ3, fS3);
                    _(bO3, xQ3);
                    return bO3;
                };
                lK3.wxXCkey = 4;
                _2z(z, 29, aL3, e, s, gg, lK3, 'item', 'index', 'index');
                _(e02, oJ3);
            } else if (_oz(z, 47, e, s, gg)) {
                e02.wxVkey = 2;
                var o63 = _mz(z, 'bw', ['hintText', 48, 'type', 1], [], e, s, gg);
                _(e02, o63);
            }
            e02.wxXCkey = 1;
            e02.wxXCkey = 3;
            e02.wxXCkey = 3;
            _(a82, t92);
            var f73 = _n('t');
            _(a82, f73);
            _(l72, a82);
            _(r, l72);
            var c83 = _mz(z, 'b3', ['onlyFirstType', -1, 'bind:changeTime', 50, 'bind:close', 1, 'id', 2, 'show', 3], [], e, s, gg);
            _(r, c83);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_34_3();
            var o03 = _n('r');
            _rz(z, o03, 'style', 0, e, s, gg);
            var oB4 = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'title', 1], [], e, s, gg);
            _(o03, oB4);
            var lC4 = _mz(z, 'v', ['bind:touchend', 3, 'class', 1], [], e, s, gg);
            var aD4 = _v();
            _(lC4, aD4);
            if (_oz(z, 5, e, s, gg)) {
                aD4.wxVkey = 1;
                var tE4 = _v();
                _(aD4, tE4);
                if (_oz(z, 6, e, s, gg)) {
                    tE4.wxVkey = 1;
                    var eF4 = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 7], [], e, s, gg);
                    _(tE4, eF4);
                } else {
                    tE4.wxVkey = 2;
                    var bG4 = _v();
                    _(tE4, bG4);
                    if (_oz(z, 8, e, s, gg)) {
                        bG4.wxVkey = 1;
                        var oJ4 = _n('v');
                        _rz(z, oJ4, 'class', 9, e, s, gg);
                        var cL4 = _n('v');
                        _rz(z, cL4, 'class', 10, e, s, gg);
                        var hM4 = _v();
                        _(cL4, hM4);
                        if (_oz(z, 11, e, s, gg)) {
                            hM4.wxVkey = 1;
                        }
                        var oN4 = _v();
                        _(cL4, oN4);
                        if (_oz(z, 12, e, s, gg)) {
                            oN4.wxVkey = 1;
                        }
                        hM4.wxXCkey = 1;
                        oN4.wxXCkey = 1;
                        _(oJ4, cL4);
                        var fK4 = _v();
                        _(oJ4, fK4);
                        if (_oz(z, 13, e, s, gg)) {
                            fK4.wxVkey = 1;
                            var cO4 = _mz(z, 'qm', ['externalClass', 14, 'orderInfo', 1], [], e, s, gg);
                            _(fK4, cO4);
                        } else {
                            fK4.wxVkey = 2;
                        }
                        fK4.wxXCkey = 1;
                        fK4.wxXCkey = 3;
                        _(bG4, oJ4);
                    }
                    var oH4 = _v();
                    _(tE4, oH4);
                    if (_oz(z, 16, e, s, gg)) {
                        oH4.wxVkey = 1;
                    }
                    var oP4 = _n('v');
                    _rz(z, oP4, 'class', 17, e, s, gg);
                    var lQ4 = _v();
                    _(oP4, lQ4);
                    if (_oz(z, 18, e, s, gg)) {
                        lQ4.wxVkey = 1;
                    }
                    var aR4 = _mz(
                        z,
                        'ee',
                        [
                            'addTitle',
                            19,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
                            3,
                            'galleryUrl',
                            4,
                            'grap',
                            5,
                            'imgClass',
                            6,
                            'itemClass',
                            7,
                            'itemBorderRadius',
                            8,
                            'itemHeight',
                            9,
                            'itemWidth',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oP4, aR4);
                    lQ4.wxXCkey = 1;
                    _(tE4, oP4);
                    var tS4 = _n('v');
                    _rz(z, tS4, 'class', 30, e, s, gg);
                    var eT4 = _mz(
                        z,
                        'f3',
                        [
                            'customInput',
                            -1,
                            'focus',
                            -1,
                            'bindinput',
                            31,
                            'cursorSpacing',
                            1,
                            'data-key',
                            2,
                            'inputValue',
                            3,
                            'inputareaClass',
                            4,
                            'maxlength',
                            5,
                            'placeholder',
                            6,
                            'placeholderStyle',
                            7
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(tS4, eT4);
                    var bU4 = _mz(
                        z,
                        'f3',
                        [
                            'customInput',
                            -1,
                            'focus',
                            -1,
                            'bindinput',
                            39,
                            'cursorSpacing',
                            1,
                            'data-key',
                            2,
                            'inputValue',
                            3,
                            'inputareaClass',
                            4,
                            'maxlength',
                            5,
                            'placeholder',
                            6,
                            'placeholderStyle',
                            7
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(tS4, bU4);
                    _(tE4, tS4);
                    var xI4 = _v();
                    _(tE4, xI4);
                    if (_oz(z, 47, e, s, gg)) {
                        xI4.wxVkey = 1;
                        var oV4 = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 48], [], e, s, gg);
                        _(xI4, oV4);
                    }
                    var xW4 = _n('t');
                    _(tE4, xW4);
                    var oX4 = _n('v');
                    _rz(z, oX4, 'class', 49, e, s, gg);
                    var fY4 = _mz(z, 'e', ['useNew', -1, 'log', 50], [], e, s, gg);
                    _(oX4, fY4);
                    var cZ4 = _n('t');
                    _(oX4, cZ4);
                    _(tE4, oX4);
                    bG4.wxXCkey = 1;
                    bG4.wxXCkey = 3;
                    oH4.wxXCkey = 1;
                    xI4.wxXCkey = 1;
                    xI4.wxXCkey = 3;
                }
                tE4.wxXCkey = 1;
                tE4.wxXCkey = 3;
                tE4.wxXCkey = 3;
            } else {
                aD4.wxVkey = 2;
                var h14 = _n('t');
                _(aD4, h14);
            }
            var o24 = _mz(z, 'ql', ['activityNo', 51, 'bindclose', 1, 'bindconfirm', 2, 'preSelectedOrderSn', 3, 'show', 4, 'typeKeyWord', 5], [], e, s, gg);
            _(lC4, o24);
            var c34 = _n('an');
            _rz(z, c34, 'id', 57, e, s, gg);
            _(lC4, c34);
            aD4.wxXCkey = 1;
            aD4.wxXCkey = 3;
            aD4.wxXCkey = 3;
            _(o03, lC4);
            var cA4 = _v();
            _(o03, cA4);
            if (_oz(z, 58, e, s, gg)) {
                cA4.wxVkey = 1;
                var o44 = _mz(z, 'p', ['slow', -1, 'bind:close', 59, 'show', 1, 'title', 2], [], e, s, gg);
                var l54 = _mz(z, 'v', ['class', 62, 'slot', 1], [], e, s, gg);
                var a64 = _n('t');
                _(l54, a64);
                _(o44, l54);
                _(cA4, o44);
            }
            cA4.wxXCkey = 1;
            cA4.wxXCkey = 3;
            _(r, o03);
            return r;
        };
        e_[x[2]] = {
            f: m2,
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
                g = '$gwx15_XC_34';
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
    $gwx15_XC_34();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/$/de.wxml'] = [$gwx15_XC_34, './packageOther/$/de.wxml'];
} else {
    __wxAppCode__['packageOther/$/de.wxml'] = $gwx15_XC_34('./packageOther/$/de.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/feedBack/b/a.wxml'] = [$gwx15_XC_34, './packageOther/pages/feedBack/b/a.wxml'];
} else {
    __wxAppCode__['packageOther/pages/feedBack/b/a.wxml'] = $gwx15_XC_34('./packageOther/pages/feedBack/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/feedBack/feedBack.wxml'] = [$gwx15_XC_34, './packageOther/pages/feedBack/feedBack.wxml'];
} else {
    __wxAppCode__['packageOther/pages/feedBack/feedBack.wxml'] = $gwx15_XC_34('./packageOther/pages/feedBack/feedBack.wxml');
}
__wxRoute = 'packageOther/$/de';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/$/de.js';
define(
    'packageOther/$/de.js',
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

        var t = require('../../c');
        require('../../n/bh/a');
        (0, t.p)({
            externalClasses: ['inputarea-class'],
            p: {
                inputType: [0, 'input'],
                switchType: [0, 'typing'],
                externalStyle: [0, ''],
                extTyping: [2, false],
                customInput: [2, false],
                initValue: [0, ''],
                inputValue: [
                    0,
                    '',
                    function (t) {
                        var e = !t;
                        if (e !== this.emptyInputValue) {
                            this.s({
                                emptyInputValue: e
                            });
                        }
                    }
                ],
                placeholder: [0, ''],
                placeholderStyle: [0, ''],
                autoHeight: [2, false],
                cursorSpacing: [1, 0],
                maxlength: [1, 140],
                focus: [2, false],
                autoFocus: [2, false],
                adjustPosition: [2, true],
                type: [0, 'text'],
                disableDefaultPadding: [2, false],
                alwaysEmbed: [2, false],
                disabled: [2, false]
            },
            d: {
                typing: false,
                innerFocus: false,
                emptyInputValue: false
            },
            m: {
                handleType() {
                    var { focus: t, autoFocus: e, disabled: a } = this;
                    this.t('onTap', {
                        disabled: a
                    });
                    a ||
                        this.s({
                            typing: true,
                            innerFocus: e || t
                        });
                },
                input(t) {
                    var e = t.detail.value;
                    this.s({
                        inputValue: e,
                        emptyInputValue: !e
                    });
                    this.t('input', {
                        value: e
                    });
                },
                blur(e) {
                    var a = (0, t.dX)(e.detail.value);
                    this.s({
                        typing: false,
                        innerFocus: false
                    });
                    this.t('blur', {
                        value: a
                    });
                },
                confirm(e) {
                    var a = (0, t.dX)(e.detail.value);
                    this.s({
                        typing: false,
                        innerFocus: false
                    });
                    this.t('confirm', {
                        value: a
                    });
                },
                focus(e) {
                    var { type: a } = (0, t.g)(e);
                    if ('typing' === a) {
                        this.s({
                            typing: true
                        });
                    }
                },
                pY(e) {
                    (0, t.az)({
                        name: 'textarea_rendererror',
                        error: e,
                        errorCode: 17799998
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/$/de.js'
    }
);
require('./packageOther/$/de.js');
__wxRoute = 'packageOther/pages/feedBack/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/feedBack/b/a.js';
define(
    'packageOther/pages/feedBack/b/a.js',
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

        var e = require('../../../../@babel/runtime/w');
        var r = require('../../../../@babel/runtime/a');
        var t = require('../../../../c');
        var a = require('../../../c');
        var s = {
            TO_C: 'to_c',
            TO_B_HELP_SELL: 'to_b_help_sell'
        };
        var i = r(r({}, s.TO_C, '我购买的'), s.TO_B_HELP_SELL, '我帮卖的');
        (0, t.p)({
            b: [
                (0, t.bI)({
                    mapState: {
                        userInfo: t.bL
                    }
                }),
                t.cC
            ],
            p: {
                show: [
                    2,
                    false,
                    function (e) {
                        if (e && 0 === this.orderList.length) {
                            this.reloadOrderList();
                        }
                    }
                ],
                activityNo: [0, ''],
                preSelectedOrderSn: [
                    0,
                    '',
                    function (e) {
                        this.s({
                            selectedOrderSn: e
                        });
                    }
                ],
                typeKeyWord: [0, '']
            },
            d: {
                DEFAULT_GOODS_IMG: (0, t.ed)(),
                searchStr: '',
                loading: false,
                hasMore: false,
                orderList: [],
                listInited: false,
                selectedOrderSn: '',
                showOrderTypeSelectPop: false,
                activeOrderType: s.TO_C,
                ORDER_TYPE_TEXT: i,
                ORDER_TYPES: s,
                ORDER_TYPE_OPTIONS: [
                    {
                        orderType: s.TO_C,
                        desc: i[s.TO_C]
                    },
                    {
                        orderType: s.TO_B_HELP_SELL,
                        desc: i[s.TO_B_HELP_SELL]
                    }
                ],
                scrollTop: 0
            },
            pageNum: 1,
            lifetimes: {
                ready() {
                    this.e6();
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                confirm() {
                    var { selectedOrderSn: e, orderList: r, typeKeyWord: t } = this;
                    var a = r.find((r) => r.parentOrderSn === e);
                    if (a) {
                        this.t('confirm', {
                            orderInfo: a
                        });
                        this.close();
                    } else {
                        this.$showToast({
                            title: '选择你要' + t + '的订单'
                        });
                    }
                },
                reloadOrderList() {
                    this.pageNum = 1;
                    this.loadOrderList();
                    this.s({
                        scrollTop: 0
                    });
                },
                handleSearch(e) {
                    var { value: r } = (0, t.g)(e);
                    this.s({
                        searchStr: r
                    });
                    this.reloadOrderList();
                },
                loadOrderList: (0, t._)(function () {
                    var that = this;
                    var { activityNo: i, searchStr: d, activeOrderType: o, startDate: l, endDate: c } = that;
                    var h = 1 === that.pageNum;
                    if (h) {
                        that.$showLoading();
                    }
                    that.s({
                        loading: true
                    });
                    return (0, t.G)(
                        (0, t.o)(
                            function () {
                                return (0, t.f)(
                                    that
                                        .$baseRequest(
                                            o === s.TO_C
                                                ? e(
                                                      e({}, a.aL),
                                                      {},
                                                      {
                                                          data: {
                                                              activityNo: i || null,
                                                              pageSize: 10,
                                                              pageNumber: that.pageNum++,
                                                              keyword: d
                                                          }
                                                      }
                                                  )
                                                : e(
                                                      e({}, a.aM),
                                                      {},
                                                      {
                                                          data: {
                                                              activityNo: i || null,
                                                              pageSize: 10,
                                                              pageNumber: that.pageNum++,
                                                              keyWord: d,
                                                              character: 2,
                                                              startDate: l,
                                                              endDate: c
                                                          }
                                                      }
                                                  )
                                        )
                                        .catch(t.e),
                                    function (a) {
                                        if (h) {
                                            that.$hideLoading();
                                        }
                                        var i = (0, t.k)(a, 'result.list') || [];
                                        var d = !!(0, t.k)(a, 'result.hasNext');
                                        var l = i.map(t.ec).map((r) =>
                                            e(
                                                e({}, r),
                                                {},
                                                {
                                                    createdAtStr: r.createdAt ? t.N.formatTime(r.createdAt / 1000, 'YYYY/M/d hh:mm') : '',
                                                    isHelpSell: o === s.TO_B_HELP_SELL
                                                }
                                            )
                                        );
                                        that.s({
                                            listInited: true,
                                            loading: false,
                                            orderList: h ? l : that.orderList.concat(l),
                                            hasMore: d || i.length > 0,
                                            loadMoreError: false
                                        });
                                    }
                                );
                            },
                            function () {
                                that.s(
                                    Object.assign(
                                        {
                                            listInited: true,
                                            loading: false,
                                            loadMoreError: true
                                        },
                                        h
                                            ? {
                                                  orderList: []
                                              }
                                            : {}
                                    )
                                );
                            }
                        )
                    );
                }),
                handleSelectChange(e) {
                    var { orderSn: r } = (0, t.g)(e);
                    if (r !== this.selectedOrderSn) {
                        this.s({
                            selectedOrderSn: r
                        });
                    }
                },
                Qe() {
                    this.s({
                        showOrderTypeSelectPop: true
                    });
                },
                Qf(e) {
                    var { orderType: r } = (0, t.g)(e);
                    this.activeOrderType !== r
                        ? (this.s({
                              activeOrderType: r,
                              showOrderTypeSelectPop: false
                          }),
                          this.reloadOrderList())
                        : this.s({
                              showOrderTypeSelectPop: false
                          });
                },
                Qg() {
                    this.s({
                        showOrderTypeSelectPop: false
                    });
                },
                handleTimeChange(e) {
                    this.onTimeChange(e);
                    this.reloadOrderList();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/pages/feedBack/b/a.js'
    }
);
require('./packageOther/pages/feedBack/b/a.js');
__wxRoute = 'packageOther/pages/feedBack/feedBack';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/feedBack/feedBack.js';
define(
    'packageOther/pages/feedBack/feedBack.js',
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
        var i = require('../../$/a5');
        var n = require('../../c');
        var r = {
            SUBMIT_BTN: 5470482,
            FEED_BACK_LIST_ENTRY: 5470483
        };
        var s = t(t({}, 0, '已有申请在审核中'), 1, '申请已通过，无需再次申请');
        (0, i.p)({
            pageProperties: n.aC,
            data: {
                tracking: r,
                feedBackTypes: (0, a.dB)(n.aH),
                MAX_DESC_LEN: n.aD,
                MIN_DESC_LEN: n.aE,
                FEED_BACK_ID_MAP: n.aF,
                FEED_BACK_CODE_MAP: n.aG,
                DEFAULT_GOODS_IMG: (0, a.ed)(),
                activeType: {
                    code: '',
                    title: ''
                },
                allowOrderSelect: false,
                subTypes: [],
                activeSubType: {
                    code: '',
                    subType: ''
                },
                feedBackDesc: '',
                imageUrls: [],
                contact: '',
                mobile: '',
                pageText: {
                    pageTitle: ''
                },
                submitSuccess: false,
                showOrderSelectPanel: false,
                selectOrderInfo: {
                    parentOrderSn: ''
                },
                ownerUserNo: '',
                showComplaintReasonPanel: false,
                selectedComplaintReason: '',
                reasonVOList: [],
                selectedComplaintCode: -1
            },
            onLoad: (0, a._)(function () {
                this.initQuery();
                return (0, a.f)();
            }),
            initQuery() {
                this.setData({
                    activityNo: this.$query.collection_activity_no || null,
                    ownerUserNo: this.$query.owner_user_no
                });
                var { activityNo: e, ownerUserNo: t, feedBackTypes: a } = this;
                if (!e || !t) {
                    var i = a.findIndex((e) => e.id === n.aF.INFRINGEMENT);
                    if (i > -1) {
                        a.splice(i, 1);
                        this.setData({
                            feedBackTypes: a
                        });
                    }
                }
            },
            checkInfringementComplaintStatus: (0, a._)(function () {
                var that = this;
                var { activityNo: i } = that;
                if (i) {
                    return (0, a.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, n.aI),
                                    {},
                                    {
                                        data: {
                                            activityNo: i
                                        }
                                    }
                                )
                            )
                            .catch(a.e),
                        function (e) {
                            e = e || {};
                            var { existComplaintRecord: a, brandComplaintApprovalVo: i = {} } = e;
                            if (!a) {
                                return false;
                            }
                            var { approvalStatus: n } = i;
                            var r = s[n];
                            return (
                                !!r &&
                                (that.$showToast({
                                    title: r,
                                    icon: 'none'
                                }),
                                true)
                            );
                        }
                    );
                }
            }),
            handleTypeChange: (0, a._)(function (e) {
                var t = false;
                var that = this;
                var { title: r, code: s, pageText: o, subTypes: l = [], allowOrderSelect: c = false, id: d } = (0, a.g)(e, 'typeInfo') || {};
                return (0, a.d)(
                    function () {
                        if (n.aF.INFRINGEMENT === d) {
                            return (0, a.f)(that.checkInfringementComplaintStatus(), function (e) {
                                if (e) {
                                    t = true;
                                } else {
                                    if (that.$getCurrentProxyUserNo()) {
                                        var n = that.$showToast({
                                            title: '管理员无权限操作，请切换至创建者账号'
                                        });
                                        t = true;
                                        return n;
                                    }
                                    var { activityNo: r, ownerUserNo: s } = that;
                                    (0, a.T)({
                                        pageName: 'ktt_infringement_complaint_review',
                                        params: {
                                            collection_activity_no: r,
                                            owner_user_no: s
                                        }
                                    });
                                    t = true;
                                }
                            });
                        }
                        if (s === n.aG.SERVICE_COMPLAINT) {
                            that.queryComplaintReason();
                        }
                    },
                    function (e) {
                        if (t) {
                            return e;
                        }
                        if (s !== that.activeType.code) {
                            that.setData({
                                activeType: {
                                    code: s,
                                    title: r
                                },
                                allowOrderSelect: c,
                                subTypes: l,
                                activeSubType: {
                                    code: '',
                                    subType: ''
                                },
                                pageText: o,
                                showOrderSelectPanel: c
                            });
                        }
                    }
                );
            }),
            queryComplaintReason: (0, a._)(function () {
                var that = this;
                return (0, a.f)(that.$baseRequest(e({}, n.aJ)).catch(a.e), function (e) {
                    var { reasonVOList: a = {} } = e || {};
                    that.setData({
                        reasonVOList: a
                    });
                });
            }),
            handleSubTypeChange(e) {
                var { subType: t, code: i } = (0, a.g)(e, 'typeInfo') || {};
                if (i !== this.activeSubType.code) {
                    this.setData({
                        activeSubType: {
                            code: i,
                            subType: t
                        }
                    });
                }
            },
            openOrderSelectPanel() {
                this.setData({
                    showOrderSelectPanel: true
                });
            },
            closeOrderSelectPanel() {
                this.setData({
                    showOrderSelectPanel: false
                });
            },
            onSelectOrderChange(e) {
                var { orderInfo: t } = (0, a.g)(e);
                this.setData({
                    selectOrderInfo: t || {}
                });
            },
            handleDescChange: (0, a.bV)(function (e) {
                var { value: t } = (0, a.g)(e);
                if (t && t.length > n.aD) {
                    this.$showToast({
                        title: '不能超过' + n.aD + '字'
                    });
                    t = t.slice(0, n.aD);
                }
                this.setData({
                    feedBackDesc: t
                });
            }),
            handleContactChange: (0, a.bV)(function (e) {
                var { key: i, value: n } = (0, a.g)(e);
                this.setData(t({}, i, n));
            }),
            handleGalleryUrlChange(e) {
                var { galleryUrl: t } = (0, a.g)(e);
                this.setData({
                    imageUrls: t
                });
            },
            deleteThumbnail(e) {
                var { imageUrls: t = [] } = this;
                var { index: i } = (0, a.g)(e);
                t.splice(i, 1);
                this.setData({
                    imageUrls: t
                });
            },
            addThumbnail: (0, a._)(function () {
                var that = this;
                var { imageUrls: t } = that;
                return (0, a.f)(
                    (0, a.as)({
                        count: 9 - t.length,
                        sizeType: ['original', 'compressed'],
                        sourceType: ['album', 'camera']
                    }).catch(a.e),
                    function (i) {
                        return (0, a.a8)(
                            (0, a.ff)({
                                isRect: false,
                                images: i,
                                anti: true,
                                onSizeChange: (a) => {
                                    var i = {
                                        imageUrls: [...t, ...a]
                                    };
                                    that.setData(i);
                                }
                            }).catch(a.e)
                        );
                    }
                );
            }),
            submit: (0, a.bV)(
                (0, a._)(function () {
                    var that = this;
                    var {
                        activeType: t,
                        feedBackDesc: i,
                        imageUrls: s,
                        contact: o,
                        mobile: l,
                        activityNo: c,
                        activeSubType: d,
                        selectOrderInfo: u,
                        allowOrderSelect: p,
                        selectedComplaintCode: h
                    } = that;
                    that.$click({
                        page_el_sn: r.SUBMIT_BTN
                    });
                    if (!that.validBeforeSubmit() && !that.submiting) {
                        that.submiting = true;
                        that.$showLoading({
                            title: '提交中'
                        });
                        return (0, a.n)(
                            (0, a.o)(function () {
                                var r = {
                                    type: t.code,
                                    description: i || null,
                                    imageUrls: s.map((e) => e.url),
                                    name: o || null,
                                    mobile: l || null,
                                    secondaryType: d.code || 0,
                                    scene: c ? 1 : 0,
                                    activityNo: c || null,
                                    orderSn: (p && u.parentOrderSn) || null,
                                    isHelpSell: p && u.isHelpSell ? 1 : 0
                                };
                                if (t.code === n.aG.SERVICE_COMPLAINT) {
                                    r.complainReasonCode = h;
                                }
                                return (0, a.f)(
                                    (0, n.aK)({
                                        data: r
                                    }),
                                    function () {
                                        that.setData({
                                            submitSuccess: true,
                                            pageText: {}
                                        });
                                    }
                                );
                            }, a.q),
                            function () {
                                that.$hideLoading();
                                that.submiting = false;
                            }
                        );
                    }
                }),
                100
            ),
            validBeforeSubmit() {
                var {
                    activeType: e,
                    feedBackDesc: t,
                    mobile: i,
                    pageText: r,
                    activeSubType: s,
                    subTypes: o,
                    selectOrderInfo: l,
                    selectedComplaintReason: c,
                    selectedComplaintCode: d
                } = this;
                var u = new a.bN();
                u.add('required', e.title, '请选择类型');
                if (o && o.length) {
                    u.add('required', s.code, '请选择' + (r.typeKeyWord || '') + '类型');
                }
                if (e.code === n.aG.SERVICE_COMPLAINT) {
                    u.add('required', (0, a.k)(l, 'parentOrderSn'), '请选择投诉订单');
                    u.add('required', c, '请选择投诉原因');
                    u.add('equalValue', d, -1, '请选择投诉原因');
                }
                u.add('required', t, '请输入' + (r.typeKeyWord || '') + '内容');
                u.add('minLength', t, n.aE, '请输入' + n.aE + '字以上内容');
                if (i) {
                    u.add('mobilePhoneSimple', i, '请输入正确的联系电话');
                }
                var p = u.validate();
                if (p) {
                    this.$showToast({
                        title: p
                    });
                }
                return !!p;
            },
            switchComplaintReasonPanel() {
                this.setData({
                    showComplaintReasonPanel: !this.showComplaintReasonPanel
                });
            },
            handleComplete() {
                (0, a.dy)();
            },
            handleBack: (0, a._)(function () {
                var e = false;
                var that = this;
                var { submitSuccess: i, feedBackDesc: n, imageUrls: r } = that;
                return (0, a.d)(
                    function () {
                        if (!i && (n || r.length)) {
                            return (0, a.f)(
                                that.$showModal({
                                    title: '您的反馈尚未提交，是否确认返回？',
                                    confirmText: '确认返回'
                                }),
                                function (t) {
                                    t.confirm || (e = true);
                                }
                            );
                        }
                    },
                    function (t) {
                        if (e) {
                            return t;
                        }
                        (0, a.dy)();
                    }
                );
            }),
            forwardFeedBackList() {
                this.$click({
                    page_el_sn: r.FEED_BACK_LIST_ENTRY,
                    extParams: {
                        btn_type: this.submitSuccess ? 1 : 0
                    }
                });
                (0, a.O)({
                    url: a.L.feedBackList
                });
            },
            handleListEntryImpr() {
                this.$impr({
                    page_el_sn: r.FEED_BACK_LIST_ENTRY,
                    extParams: {
                        btn_type: this.submitSuccess ? 1 : 0
                    }
                });
            },
            forwardOfficialCustomer() {
                (0, a.es)();
            },
            handleSelectComplaintReason(e) {
                var { item: t } = (0, a.g)(e);
                this.setData({
                    selectedComplaintReason: t.reason,
                    selectedComplaintCode: t.code
                });
                this.switchComplaintReasonPanel();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/feedBack/feedBack.js'
    }
);
require('./packageOther/pages/feedBack/feedBack.js');
