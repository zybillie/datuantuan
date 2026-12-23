$gwx7_XC_36 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_36 || [];
        function gz$gwx7_XC_36_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, 'gf_']);
                Z([3, 'body']);
                Z([3, 'gf-']);
                Z([a, [3, 'height:'], [[7], [3, 'dialogScrollViewHeight']], [3, 'rpx']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'showCustomTime']]
                ]);
                Z([3, 'showCustomTime']);
                Z([3, 'ggb ggd']);
                Z([3, 'a-u']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/c553']]]);
                Z(z[6]);
                Z([[7], [3, 'showCustomTime']]);
                Z(z[12]);
                Z([3, 'handleStartTimeChange']);
                Z([1, 600]);
                Z([3, 'picker-start']);
                Z([[7], [3, 'pickerStartTime']]);
                Z([[7], [3, 'startDate']]);
                Z([3, 'handleEndTimeChange']);
                Z(z[15]);
                Z([3, 'picker-end']);
                Z(z[17]);
                Z([[7], [3, 'endDate']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1;
        }
        function gz$gwx7_XC_36_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_36_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_36_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_2;
        }
        function gz$gwx7_XC_36_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_36_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择消息模板']);
                Z([3, 'gu5']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'receiveInformTemplate']],
                    [[6], [[7], [3, 'receiveInformTemplate']], [3, 'customTemplateId']]
                ]);
                Z([[6], [[7], [3, 'receiveInformTemplate']], [3, 'example']]);
                Z([3, 'gu6']);
                Z([3, 'handleSelect']);
                Z([[6], [[7], [3, 'pickUpInformTemplate']], [3, 'customTemplateId']]);
                Z([3, 'pickUp']);
                Z([
                    [2, '==='],
                    [[7], [3, 'expressType']],
                    [[6], [[7], [3, 'expressTypeConstant']], [3, 'mention']]
                ]);
                Z([[6], [[7], [3, 'pickUpInformTemplate']], [3, 'example']]);
                Z(z[5]);
                Z(z[6]);
                Z([[6], [[7], [3, 'delayInformTemplate']], [3, 'customTemplateId']]);
                Z([3, 'delayInform']);
                Z(z[9]);
                Z([[6], [[7], [3, 'delayInformTemplate']], [3, 'example']]);
                Z([[7], [3, 'customTemplateList']]);
                Z([3, 'customTemplateId']);
                Z([3, 'onCustomTemplateImpr']);
                Z([[6], [[7], [3, 'item']], [3, 'customTemplateId']]);
                Z(z[5]);
                Z(z[6]);
                Z([[7], [3, 'index']]);
                Z(z[20]);
                Z([[6], [[7], [3, 'TEMPLATE_TYPE']], [3, 'CUSTOM']]);
                Z([
                    [2, '!'],
                    [[7], [3, '$isGroupAdmin']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'example']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'noticeChannel']],
                            [[6], [[7], [3, 'NOTIFACTION_TYPE']], [3, 'SERVICE']]
                        ],
                        [
                            [2, '<'],
                            [[6], [[7], [3, 'customTemplateList']], [3, 'length']],
                            [[7], [3, 'CUSTOM_TEMPLATE_LIMIT']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, '$isGroupAdmin']]
                    ]
                ]);
                Z([3, 'onAddCustomTemplateBtnImpr']);
                Z([1, 140]);
                Z([3, 'submit']);
                Z([3, 'ckr']);
                Z([3, 'handleClosePickUpTimeDialog']);
                Z([3, 'handleSubmitPickUpTime']);
                Z([[7], [3, 'pickUpScrollViewHeight']]);
                Z([[7], [3, 'endDate']]);
                Z([[7], [3, 'isCustomTimePickUp']]);
                Z([[7], [3, 'pickUpTimeText']]);
                Z([[7], [3, 'showPickUpTimeDialog']]);
                Z([[7], [3, 'showCustomTime']]);
                Z([[7], [3, 'startDate']]);
                Z([[7], [3, 'pickUpTimeList']]);
                Z([[7], [3, 'PICK_UP_TITLE']]);
                Z([3, 'handleCloseDialog']);
                Z([3, 'handleSubmitSelectedTime']);
                Z([[7], [3, 'deliverScrollViewHeight']]);
                Z([[7], [3, 'delayEndDate']]);
                Z([[7], [3, 'isCustomTimeDelayPickUp']]);
                Z([[7], [3, 'dealyDeliverText']]);
                Z([[7], [3, 'showTimeDialog']]);
                Z([[7], [3, 'showDelayCustomTime']]);
                Z([[7], [3, 'delayStartDate']]);
                Z([[7], [3, 'delayTimeList']]);
                Z([[7], [3, 'DELAY_TITLE']]);
                Z([[7], [3, 'customTemplateDialogVisible']]);
                Z([3, 'hideCustomTemplateDialog']);
                Z([3, 'handleOperateCustomTemplate']);
                Z([[7], [3, 'curCustomTemplateEditType']]);
                Z([[7], [3, 'templateContent']]);
                Z([[7], [3, 'templateName']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_36_3);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_36 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_36 = true;
        var x = ['./packageToB/a/r/a.wxml', './packageToB/pages/selectInfoTemplates/b/a.wxml', './packageToB/pages/selectInfoTemplates/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_36_1();
            var oLKB = _mz(z, 'p', ['bind:close', 0, 'show', 1], [], e, s, gg);
            var xMKB = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var oNKB = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 4, 'style', 1], [], e, s, gg);
            var fOKB = _v();
            _(oNKB, fOKB);
            if (_oz(z, 6, e, s, gg)) {
                fOKB.wxVkey = 1;
                var cSKB = _mz(z, 'v', ['bind:tap', 7, 'class', 1], [], e, s, gg);
                var oTKB = _mz(z, 'g', ['externalClass', 9, 'src', 1], [], e, s, gg);
                _(cSKB, oTKB);
                _(fOKB, cSKB);
            }
            var cPKB = _v();
            _(oNKB, cPKB);
            if (_oz(z, 11, e, s, gg)) {
                cPKB.wxVkey = 1;
            }
            var hQKB = _v();
            _(oNKB, hQKB);
            if (_oz(z, 12, e, s, gg)) {
                hQKB.wxVkey = 1;
            }
            var oRKB = _v();
            _(oNKB, oRKB);
            if (_oz(z, 13, e, s, gg)) {
                oRKB.wxVkey = 1;
            }
            fOKB.wxXCkey = 1;
            fOKB.wxXCkey = 3;
            cPKB.wxXCkey = 1;
            hQKB.wxXCkey = 1;
            oRKB.wxXCkey = 1;
            _(xMKB, oNKB);
            var lUKB = _n('t');
            _(xMKB, lUKB);
            _(oLKB, xMKB);
            _(r, oLKB);
            var aVKB = _mz(z, 'g3', ['hideText', -1, 'bind:change', 14, 'height', 1, 'id', 2, 'startTime', 3, 'value', 4], [], e, s, gg);
            _(r, aVKB);
            var tWKB = _mz(z, 'g3', ['hideText', -1, 'bind:change', 19, 'height', 1, 'id', 2, 'startTime', 3, 'value', 4], [], e, s, gg);
            _(r, tWKB);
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
            var z = gz$gwx7_XC_36_2();
            var bYKB = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            _(r, bYKB);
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
            var z = gz$gwx7_XC_36_3();
            var x1KB = _n('r');
            _rz(z, x1KB, 'style', 0, e, s, gg);
            var f3KB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(x1KB, f3KB);
            var c4KB = _n('v');
            _rz(z, c4KB, 'class', 2, e, s, gg);
            var h5KB = _v();
            _(c4KB, h5KB);
            if (_oz(z, 3, e, s, gg)) {
                h5KB.wxVkey = 1;
                var c7KB = _v();
                _(h5KB, c7KB);
                if (_oz(z, 4, e, s, gg)) {
                    c7KB.wxVkey = 1;
                }
                c7KB.wxXCkey = 1;
            }
            var o8KB = _n('v');
            _rz(z, o8KB, 'class', 5, e, s, gg);
            var a0KB = _mz(z, 'v', ['bindtap', 6, 'data-template-id', 1, 'data-type', 2], [], e, s, gg);
            var tALB = _v();
            _(a0KB, tALB);
            if (_oz(z, 9, e, s, gg)) {
                tALB.wxVkey = 1;
            }
            tALB.wxXCkey = 1;
            _(o8KB, a0KB);
            var l9KB = _v();
            _(o8KB, l9KB);
            if (_oz(z, 10, e, s, gg)) {
                l9KB.wxVkey = 1;
            }
            l9KB.wxXCkey = 1;
            _(c4KB, o8KB);
            var eBLB = _n('v');
            _rz(z, eBLB, 'class', 11, e, s, gg);
            var oDLB = _mz(z, 'v', ['bindtap', 12, 'data-template-id', 1, 'data-type', 2], [], e, s, gg);
            var xELB = _v();
            _(oDLB, xELB);
            if (_oz(z, 15, e, s, gg)) {
                xELB.wxVkey = 1;
            }
            xELB.wxXCkey = 1;
            _(eBLB, oDLB);
            var bCLB = _v();
            _(eBLB, bCLB);
            if (_oz(z, 16, e, s, gg)) {
                bCLB.wxVkey = 1;
            }
            bCLB.wxXCkey = 1;
            _(c4KB, eBLB);
            var oFLB = _v();
            _(c4KB, oFLB);
            var fGLB = function (hILB, cHLB, oJLB, gg) {
                var oLLB = _mz(z, 'e', ['bind:onImpr', 19, 'data-template-id', 1], [], hILB, cHLB, gg);
                var lMLB = _n('v');
                _rz(z, lMLB, 'class', 21, hILB, cHLB, gg);
                var tOLB = _mz(z, 'v', ['bindtap', 22, 'data-index', 1, 'data-template-id', 2, 'data-type', 3], [], hILB, cHLB, gg);
                var ePLB = _v();
                _(tOLB, ePLB);
                if (_oz(z, 26, hILB, cHLB, gg)) {
                    ePLB.wxVkey = 1;
                }
                ePLB.wxXCkey = 1;
                _(lMLB, tOLB);
                var aNLB = _v();
                _(lMLB, aNLB);
                if (_oz(z, 27, hILB, cHLB, gg)) {
                    aNLB.wxVkey = 1;
                }
                aNLB.wxXCkey = 1;
                _(oLLB, lMLB);
                _(oJLB, oLLB);
                return oJLB;
            };
            oFLB.wxXCkey = 4;
            _2z(z, 17, fGLB, e, s, gg, oFLB, 'item', 'index', 'customTemplateId');
            var o6KB = _v();
            _(c4KB, o6KB);
            if (_oz(z, 28, e, s, gg)) {
                o6KB.wxVkey = 1;
                var bQLB = _n('e');
                _rz(z, bQLB, 'bind:onImpr', 29, e, s, gg);
                _(o6KB, bQLB);
            }
            var oRLB = _n('t');
            _rz(z, oRLB, 'deltaHeight', 30, e, s, gg);
            _(c4KB, oRLB);
            var xSLB = _mz(z, 'v', ['bindtap', 31, 'class', 1], [], e, s, gg);
            var oTLB = _n('t');
            _(xSLB, oTLB);
            _(c4KB, xSLB);
            h5KB.wxXCkey = 1;
            o6KB.wxXCkey = 1;
            o6KB.wxXCkey = 3;
            _(x1KB, c4KB);
            var fULB = _mz(
                z,
                'u9',
                [
                    'noYearWithNoon',
                    -1,
                    'bind:close',
                    33,
                    'bind:submit',
                    1,
                    'dialogScrollViewHeight',
                    2,
                    'endDate',
                    3,
                    'isCustomTime',
                    4,
                    'quickSelectTime',
                    5,
                    'show',
                    6,
                    'showCustomTime',
                    7,
                    'startDate',
                    8,
                    'timeList',
                    9,
                    'title',
                    10
                ],
                [],
                e,
                s,
                gg
            );
            _(x1KB, fULB);
            var cVLB = _mz(
                z,
                'u9',
                [
                    'noYearWithNoon',
                    -1,
                    'bind:close',
                    44,
                    'bind:submit',
                    1,
                    'dialogScrollViewHeight',
                    2,
                    'endDate',
                    3,
                    'isCustomTime',
                    4,
                    'quickSelectTime',
                    5,
                    'show',
                    6,
                    'showCustomTime',
                    7,
                    'startDate',
                    8,
                    'timeList',
                    9,
                    'title',
                    10
                ],
                [],
                e,
                s,
                gg
            );
            _(x1KB, cVLB);
            var o2KB = _v();
            _(x1KB, o2KB);
            if (_oz(z, 55, e, s, gg)) {
                o2KB.wxVkey = 1;
                var hWLB = _mz(z, 'u8', ['bindclose', 56, 'bindsubmit', 1, 'editType', 2, 'templateContent', 3, 'templateName', 4], [], e, s, gg);
                _(o2KB, hWLB);
            }
            o2KB.wxXCkey = 1;
            o2KB.wxXCkey = 3;
            _(r, x1KB);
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
                g = '$gwx7_XC_36';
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
    $gwx7_XC_36();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/r/a.wxml'] = [$gwx7_XC_36, './packageToB/a/r/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/r/a.wxml'] = $gwx7_XC_36('./packageToB/a/r/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/selectInfoTemplates/b/a.wxml'] = [$gwx7_XC_36, './packageToB/pages/selectInfoTemplates/b/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/selectInfoTemplates/b/a.wxml'] = $gwx7_XC_36('./packageToB/pages/selectInfoTemplates/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/selectInfoTemplates/index.wxml'] = [$gwx7_XC_36, './packageToB/pages/selectInfoTemplates/index.wxml'];
} else {
    __wxAppCode__['packageToB/pages/selectInfoTemplates/index.wxml'] = $gwx7_XC_36('./packageToB/pages/selectInfoTemplates/index.wxml');
}
__wxRoute = 'packageToB/a/r/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/a/r/a.js';
define(
    'packageToB/a/r/a.js',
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

        var t = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        require('../../../n/bh/a');
        export default {
            data() {
                return {
                    pickerStartTime: '',
                    collectionNo: '',
                    expressType: '',
                    noticeChannel: '',
                    trackingInfo: '',
                    pickUpScrollViewHeight: '',
                    goodsNameTemplate: '',
                    selectedTemplateId: '',
                    showTimeDialog: false,
                    showPickUpTimeDialog: false,
                    pickUpTimeText: '',

                    pickUpInformTemplate: {
                        isChecked: false
                    },

                    pickUpTimeList: '',
                    isCustomTimePickUp: '',
                    dealyDeliverText: '',
                    delayInformTemplate: '',
                    isCustomTimeDelayPickUp: '',
                    delayTimeList: '',
                    delayStartDate: '',
                    delayEndDate: '',
                    showDelayCustomTime: '',
                    confirmDeleteDialogVisible: false,
                    curCustomTemplateEditType: '',
                    templateName: '',
                    templateContent: '',
                    customTemplateId: '',
                    customTemplateDialogVisible: false
                };
            },
            props: {
                showCustomTime: {
                    type: Boolean,
                    default: false
                },
                isCustomTime: {
                    type: Boolean,
                    default: false
                },
                startDate: {
                    type: String,
                    default: ''
                },
                endDate: {
                    type: String,
                    default: ''
                },
                show: {
                    type: Boolean,
                    default: false
                },
                quickSelectTime: {
                    type: String,
                    default: ''
                },
                timeList: {
                    type: Array,
                    default: () => []
                },
                title: {
                    type: String,
                    default: ''
                },
                dialogScrollViewHeight: {
                    type: Number,
                    default: 0
                },
                noYearWithNoon: {
                    type: Boolean,
                    default: false
                }
            },
            methods: {
                close() {
                    this.$emit('close');
                },
                submit() {
                    if (this.isCustomTime) {
                        var { startDate: i, endDate: a } = this;
                        var { timeList: s, noYearWithNoon: r } = this;
                        var m = (0, e.bW)(i).getTime();
                        if ((0, e.bW)(a).getTime() < m) {
                            return void (0, e.h)({
                                title: '开始时间不得晚于结束时间',
                                icon: 'none'
                            });
                        }
                        var o = {};
                        if (r) {
                            var h = this.getNoYearWithNoonStr(i);
                            var n = this.getNoYearWithNoonStr(a);
                            Object.assign(o, {
                                title: h + '到' + n,
                                value: h + '到' + n
                            });
                        }
                        this.$emit('submit', {
                            detail: t(
                                t({}, o),
                                {},
                                {
                                    isCustomTime: true,
                                    showCustomTime: true,
                                    timeList: s,
                                    startDate: i,
                                    endDate: a
                                }
                            )
                        });
                    } else {
                        var { quickSelectTime: l, timeList: u, startDate: d, endDate: c } = this;
                        u.forEach((t) => {
                            t.checked = t.value === l;
                        });
                        this.$emit('submit', {
                            detail: {
                                isCustomTime: false,
                                showCustomTime: false,
                                title: l,
                                value: l,
                                timeList: u,
                                startDate: d,
                                endDate: c
                            }
                        });
                        this.setData({
                            timeList: u
                        });
                    }
                },
                showCustomTime() {
                    var t = e.N.formatTime(+new Date() / 1000, 'YYYY-MM-dd hh:mm');
                    var i = e.N.formatTime(+new Date() / 1000 + 604800, 'YYYY-MM-dd hh:mm');
                    this.setData({
                        pickerStartTime: t,
                        startDate: t,
                        endDate: i,
                        showCustomTime: true,
                        isCustomTime: true,
                        timeList: this.timeList.map((t) => ((t.checked = false), t))
                    });
                },
                selectCustom(t) {
                    this.setData({
                        timeList: this.timeList.map((t) => ((t.checked = false), t)),
                        isCustomTime: true
                    });
                },
                handleChangeRadio(t) {
                    var { value: i, index: a } = (0, e.g)(t);
                    var { isCustomTime: s } = this;
                    this.setData({
                        quickSelectTime: i,
                        timeList: this.timeList.map((t, e) => ((t.checked = a === e), t))
                    });
                    if (s) {
                        this.setData({
                            isCustomTime: false
                        });
                    }
                },
                handleSelectCustom() {
                    var { isCustomTime: t, timeList: e } = this;
                    t ||
                        this.setData({
                            timeList: e.map((t) => ((t.checked = false), t)),
                            isCustomTime: true
                        });
                },
                onStartClick() {
                    this.startPicker || (this.startPicker = this.zpSelectComponent('#picker-start'));
                    if (this.startPicker) {
                        this.startPicker.toggle(true);
                    }
                },
                onEndClick() {
                    this.endPicker || (this.endPicker = this.zpSelectComponent('#picker-end'));
                    if (this.endPicker) {
                        this.endPicker.toggle(true);
                    }
                },
                handleStartTimeChange(t) {
                    this.setData({
                        startDate: t.detail.value
                    });
                },
                handleEndTimeChange(t) {
                    this.setData({
                        endDate: t.detail.value
                    });
                },
                getNoYearWithNoonStr(t) {
                    if (void 0 === t) {
                        t = '';
                    }
                    if (t) {
                        var e = t.substring(5).split(' ');
                        var i = e[1].split(':')[0];
                        e[1] = i < 12 ? '上午' : '下午';
                        return e.join('');
                    }
                    return '';
                }
            },
            created: function () {}
        };
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/a/r/a.js'
    }
);
require('./packageToB/a/r/a.js');
__wxRoute = 'packageToB/pages/selectInfoTemplates/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/selectInfoTemplates/b/a.js';
define(
    'packageToB/pages/selectInfoTemplates/b/a.js',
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

        var t = require('../../../../c');
        var e = require('../../../c');
        (0, t.p)({
            p: {
                templateName: [0, ''],
                templateContent: [0, ''],
                editType: [
                    1,
                    e.dD.CREATE,
                    function (t) {
                        this.s({
                            dialogTitle: t === e.dD.CREATE ? '自定义模板' : '修改模板',
                            submitBtnText: t === e.dD.CREATE ? '添加' : '保存'
                        });
                    }
                ]
            },

            attached() {
                this.ahV();
            },

            d: {
                CUSTOM_TEMPLATE_EDIT_TYPE: e.dD,
                templateNameMaxLength: 15,
                templateContentMaxLength: 20,
                disabledSubmit: true,
                dialogTitle: '自定义模板',
                submitBtnText: '添加'
            },

            m: {
                ahT(e) {
                    var { value: a = '' } = (0, t.g)(e);
                    this.s({
                        templateName: a
                    });
                    if (a.length > this.templateNameMaxLength) {
                        (0, t.h)({
                            title: '模板名称最多输入个' + this.templateNameMaxLength + '字',
                            icon: 'none'
                        });
                    }
                    this.ahV();
                },
                ahU(e) {
                    var { value: a = '' } = (0, t.g)(e);
                    this.s({
                        templateContent: a
                    });
                    if (a.length > this.templateContentMaxLength) {
                        (0, t.h)({
                            title: '模板名称最多输入个' + this.templateContentMaxLength + '字',
                            icon: 'none'
                        });
                    }
                    this.ahV(a);
                },
                ahV: (0, t.t)(function (t) {
                    var { templateContent: e = '' } = void 0 === t ? {} : t;
                    var a = e || this.templateContent || '';
                    this.s({
                        disabledSubmit: !a.length
                    });
                }, 50),
                close() {
                    this.t('close');
                },
                submit() {
                    var { templateName: e = '', templateContent: a = '', templateNameMaxLength: n = 15, templateContentMaxLength: i = 50 } = this;
                    e.length > n
                        ? (0, t.h)({
                              title: '模板名称最多输入个' + n + '字',
                              icon: 'none'
                          })
                        : a.length > i
                        ? (0, t.h)({
                              title: '模板名称最多输入个' + i + '字',
                              icon: 'none'
                          })
                        : a.length
                        ? (this.t('submit', {
                              templateName: e || '自定义模板',
                              templateContent: a
                          }),
                          this.close())
                        : (0, t.h)({
                              title: '请先填写通知内容',
                              icon: 'none'
                          });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/selectInfoTemplates/b/a.js'
    }
);
require('./packageToB/pages/selectInfoTemplates/b/a.js');
__wxRoute = 'packageToB/pages/selectInfoTemplates/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/selectInfoTemplates/index.js';
define(
    'packageToB/pages/selectInfoTemplates/index.js',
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
        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var i = require('../../$/a5');
        var s = require('../../c');
        var l = {
            SELECT_FIRST_TEMPLATE: 3714197,
            SELECT_SECOND_TEMPLATE: 3714198,
            SELECT_SECOND_TEMPLATE_TIME: 3714199,
            CONFIRM: 3714200,
            IMPR: 3714195
        };
        var m = {
            SELECT_FIRST_TEMPLATE: 3714314,
            SELECT_FIRST_TEMPLATE_TIME: 3714315,
            SELECT_SECOND_TEMPLATE: 3714316,
            SELECT_SECOND_TEMPLATE_TIME: 3714317,
            CONFIRM: 3717648,
            IMPR: 3714196
        };
        var { store: o = {} } = getApp();
        var {
            main: { systemInfo: p }
        } = o.getState && o.getState();
        var T = p.windowHeight;
        (0, i.p)({
            pageProperties: s.dE,
            data: {
                collectionNo: '',
                expressType: null,
                NOTIFACTION_TYPE: s.aH,
                noticeChannel: s.aH.SERVICE,
                shipStatus: s.dF.UNSHIPPED,
                dealyDeliverText: '暂不确定',
                pickUpTimeText: '随时',
                selectedTemplateId: '',
                receiveInformTemplate: {},
                pickUpInformTemplate: {},
                delayInformTemplate: {},
                delayTimeList: s.dG,
                DELAY_TITLE: s.dH,
                pickUpTimeList: s.dI,
                PICK_UP_TITLE: s.dJ,
                showTimeDialog: false,
                showPickUpTimeDialog: false,
                goodsNameTemplate: '',
                isCustomTimePickUp: false,
                isCustomTimeDelayPickUp: false,
                startDate: null,
                endDate: null,
                delayStartDate: null,
                delayEndDate: null,
                showCustomTime: false,
                showDelayCustomTime: false,
                pickUpScrollViewHeight: 400,
                deliverScrollViewHeight: 448,
                expressTypeConstant: a.bE,
                trackingInfo: {},
                CUSTOM_TEMPLATE_LIMIT: 10,
                TEMPLATE_TYPE: s.dK,
                confirmDeleteDialogVisible: false,
                customTemplateDialogVisible: false,
                curCustomTemplateEditType: s.dD.CREATE,
                customTemplateList: [],
                templateName: '',
                templateContent: '',
                customTemplateId: ''
            },
            onLoad(e) {
                var { collectionNo: t, expressType: i, noticeChannel: s } = e || {};
                this.setData(
                    {
                        collectionNo: t,
                        expressType: parseInt(i, 10),
                        noticeChannel: parseInt(s, 10),
                        trackingInfo: parseInt(i, 10) === a.bE.mention ? m : l
                    },
                    () => {
                        this.initData();
                        this.setData({
                            pickUpScrollViewHeight: 2 * T * 0.7 - 108 - 138
                        });
                        (0, a.aq)({
                            page_el_sn: this.trackingInfo.IMPR
                        });
                    }
                );
            },
            onUnload() {
                a.J.cancel(169);
            },
            onCustomTemplateImpr(e) {
                var { templateId: t } = (0, a.g)(e);
                var i = this.getCustomTemplatePageElSn();
                if (i) {
                    this.$impr({
                        page_el_sn: i,
                        extParams: {
                            custom_id: t
                        }
                    });
                }
            },
            onCustomTemplateClick(e) {
                var { templateId: t } = (0, a.g)(e);
                var i = this.getCustomTemplatePageElSn();
                if (i) {
                    this.$click({
                        page_el_sn: i,
                        extParams: {
                            custom_id: t
                        }
                    });
                }
            },
            onAddCustomTemplateBtnImpr() {
                var e = this.getAddCustomTemplateBtnPageElSn();
                if (e) {
                    this.$impr({
                        page_el_sn: e
                    });
                }
            },
            onAddCustomTemplateBtnClick() {
                var e = this.getAddCustomTemplateBtnPageElSn();
                if (e) {
                    this.$click({
                        page_el_sn: e
                    });
                }
            },
            getCustomTemplatePageElSn() {
                return this.expressType === a.bE.mention ? 4436609 : 4436437;
            },
            getAddCustomTemplateBtnPageElSn() {
                return this.expressType === a.bE.mention ? 4436608 : 4436414;
            },
            initData() {
                var that = this;
                a.J.listen(
                    169,
                    (0, a._)(function (t) {
                        if (void 0 === t) {
                            t = {};
                        }
                        var { templateData: i } = t;
                        that.setData({
                            goodsNameTemplate: i.goodsNameTemplate
                        });
                        return (0, a.f)(that.getTemplatesInfo(), function () {
                            that.setDefaultCheck(i);
                        });
                    })
                );
            },
            getTemplatesInfo: (0, a._)(function () {
                var that = this;
                return (0, a.G)(
                    (0, a.o)(function () {
                        var { collectionNo: i, noticeChannel: l, expressType: m, shipStatus: o, goodsNameTemplate: p, dealyDeliverText: T, pickUpTimeText: n } = that;
                        return (0, a.f)(
                            (0, a.b)(
                                t(
                                    t({}, s.aI),
                                    {},
                                    {
                                        data: {
                                            activityNo: i,
                                            shipStatus: o,
                                            noticeChannel: l,
                                            page: 1,
                                            size: 1,
                                            expressType: m
                                        }
                                    }
                                )
                            ),
                            function (a) {
                                var { result: i = {} } = a;
                                var m = i.informTemplates || [];
                                if (m.length > 0) {
                                    var o = {
                                        customTemplateList: []
                                    };
                                    m.forEach((e, a) => {
                                        var i = /{goodsNamesAndQuantity}/g;
                                        var m = /{predictTime}/g;
                                        var r = /{siteName}/g;
                                        var c = /{noticeMessage}/g;
                                        var d = e.example;
                                        if (i.test(d)) {
                                            l === s.aH.SERVICE ? (d = d.replace(i, '')) : l === s.aH.MESSAGE && (d = d.replace(i, p.slice(0, 8)));
                                        }
                                        if (r.test(d)) {
                                            d = d.replace(r, '自提点');
                                        }
                                        var u = [];
                                        if (m.test(d)) {
                                            (u = d.replace(m, '#').split('#')).splice(1, 0, T);
                                            d = u.join('');
                                        }
                                        if (c.test(d)) {
                                            (u = d.replace(c, '#').split('#')).splice(1, 0, n);
                                            d = u.join('');
                                        }
                                        var h = t(
                                            t({}, e),
                                            {},
                                            {
                                                example: d,
                                                exampleArr: u,
                                                isChecked: false
                                            }
                                        );
                                        0 === a
                                            ? (o.pickUpInformTemplate = h)
                                            : 1 === a
                                            ? (o.delayInformTemplate = h)
                                            : 2 === a && h.customTemplateId === s.aX
                                            ? (o.receiveInformTemplate = h)
                                            : o.customTemplateList.push(h);
                                    });
                                    that.setData(o);
                                }
                            }
                        );
                    }, a.q)
                );
            }),
            setDefaultCheck(e) {
                var { selectedTemplateId: t } = e || {};
                this.setData({
                    selectedTemplateId: t
                });
            },
            handleSelect(e) {
                var { type: t, templateId: i } = (0, a.g)(e);
                var { trackingInfo: l } = this;
                t === s.dK.CUSTOM
                    ? this.onCustomTemplateClick(e)
                    : (0, a.y)({
                          page_el_sn: t === s.dK.PICK_UP ? l.SELECT_FIRST_TEMPLATE : l.SELECT_SECOND_TEMPLATE
                      });
                this.setData({
                    selectedTemplateId: i
                });
            },
            handleCloseDialog() {
                this.setData({
                    showTimeDialog: false
                });
            },
            handleShowDialog() {
                (0, a.y)({
                    page_el_sn: this.trackingInfo.SELECT_SECOND_TEMPLATE_TIME
                });
                this.setData({
                    showTimeDialog: true
                });
            },
            handleClosePickUpTimeDialog() {
                this.setData({
                    showPickUpTimeDialog: false
                });
            },
            handleShowPickUpTimeDialog() {
                (0, a.y)({
                    page_el_sn: this.trackingInfo.SELECT_FIRST_TEMPLATE_TIME
                });
                this.setData({
                    showPickUpTimeDialog: true
                });
            },
            handleSubmitPickUpTime(e) {
                var { value: t, isCustomTime: i, timeList: s, startDate: l, endDate: m, showCustomTime: o } = (0, a.g)(e);
                var { pickUpInformTemplate: p } = this;
                var { exampleArr: T } = p || {};
                if (null == T ? void 0 : T.length) {
                    T[1] = t;
                    Object.assign(p, {
                        exampleArr: T,
                        example: T.join('')
                    });
                }
                this.setData({
                    pickUpTimeText: t,
                    showPickUpTimeDialog: false,
                    pickUpInformTemplate: p,
                    pickUpTimeList: s,
                    isCustomTimePickUp: i,
                    startDate: l,
                    endDate: m,
                    showCustomTime: o
                });
            },
            handleSubmitSelectedTime(e) {
                var { value: t, isCustomTime: i, timeList: s, startDate: l, endDate: m, showCustomTime: o } = (0, a.g)(e);
                var { delayInformTemplate: p } = this;
                var { exampleArr: T } = p || {};
                if (null == T ? void 0 : T.length) {
                    T[1] = t;
                    Object.assign(p, {
                        exampleArr: T,
                        example: T.join('')
                    });
                }
                this.setData({
                    dealyDeliverText: t,
                    showTimeDialog: false,
                    delayInformTemplate: p,
                    isCustomTimeDelayPickUp: i,
                    delayTimeList: s,
                    delayStartDate: l,
                    delayEndDate: m,
                    showDelayCustomTime: o
                });
            },
            showConfirmDeleteDialog() {
                this.setData({
                    confirmDeleteDialogVisible: true
                });
            },
            hideConfirmDeleteDialog() {
                this.setData({
                    confirmDeleteDialogVisible: false
                });
            },
            handleCreateCustomTemplate(e) {
                this.onAddCustomTemplateBtnClick();
                this.resetCustomTemplate();
                this.setData({
                    curCustomTemplateEditType: s.dD.CREATE
                });
                this.showCustomTemplateDialog();
            },
            handleEditCustomTemplate(e) {
                var { item: t = {} } = (0, a.g)(e);
                var { title: i = '', example: l = '', customTemplateId: m = '' } = t || {};
                this.setData({
                    templateName: i,
                    templateContent: l,
                    customTemplateId: m,
                    curCustomTemplateEditType: s.dD.EDIT
                });
                this.showCustomTemplateDialog();
            },
            handleDeleteCustomTemplate(e) {
                var { item: t = {} } = (0, a.g)(e);
                var { customTemplateId: i = '' } = t || {};
                uni.showModal({
                    title: '确定删除该模版',
                    confirmColor: '#07C160',
                    cancelColor: '#9C9C9C',
                    success: (e) => {
                        if (e.confirm) {
                            this.setData({
                                customTemplateId: i,
                                curCustomTemplateEditType: s.dD.DELETE
                            });
                            this.handleOperateCustomTemplate();
                        }
                    }
                });
            },
            showCustomTemplateDialog() {
                this.setData({
                    customTemplateDialogVisible: true
                });
            },
            hideCustomTemplateDialog() {
                this.setData({
                    customTemplateDialogVisible: false
                });
            },
            operateCustomNoticeTemplate: (0, a._)(function (e) {
                var { title: t, content: i, customTemplateId: l } = void 0 === e ? {} : e;
                return (0, a.f)(
                    (0, s.dL)({
                        data: {
                            noticeChannel: s.aH.SERVICE,
                            operation: this.curCustomTemplateEditType,
                            expressType: this.expressType,
                            title: t,
                            content: i,
                            customTemplateId: l
                        }
                    }).catch(a.e),
                    function (e) {
                        var { success: t, result: a = {} } = e || {};
                        if (e && t) {
                            return a;
                        }
                    }
                );
            }),
            handleOperateCustomTemplate(t) {
                var that = this;
                var { templateName: l, templateContent: m } = (0, a.g)(t);
                var { customTemplateId: o = '', curCustomTemplateEditType: p } = this;
                this.operateCustomNoticeTemplate({
                    title: l,
                    content: m,
                    customTemplateId: o
                }).then(
                    (0, a._)(function (t) {
                        if (t) {
                            return (0, a.f)(that.getTemplatesInfo(), function () {
                                var t = '添加成功';
                                if (p === s.dD.CREATE) {
                                    t = '添加成功';
                                    that.setData(e({}, 'customTemplateList[' + (that.customTemplateList.length - 1) + '].isChecked', true));
                                } else if (p === s.dD.EDIT) {
                                    var l;
                                    that.customTemplateList.find((e, t) => e.customTemplateId === o && (l = t));
                                    t = '保存成功';
                                    that.setData(e({}, 'customTemplateList[' + l + '].isChecked', true));
                                } else {
                                    if (p === s.dD.DELETE) {
                                        t = '删除成功';
                                        that.setData({
                                            'pickUpInformTemplate.isChecked': true
                                        });
                                        a.J.trigger(199, {
                                            customTemplate: {}
                                        });
                                    }
                                }
                                that.resetCustomTemplate();
                                (0, a.h)({
                                    title: t,
                                    icon: 'none'
                                });
                            });
                        }
                    })
                );
            },
            resetCustomTemplate() {
                this.setData({
                    templateName: '',
                    templateContent: '',
                    customTemplateId: '',
                    curCustomTemplateEditType: ''
                });
            },
            submit() {
                var {
                    delayInformTemplate: e,
                    pickUpInformTemplate: i,
                    receiveInformTemplate: s,
                    dealyDeliverText: l = '',
                    pickUpTimeText: m = '',
                    trackingInfo: o,
                    customTemplateList: p,
                    selectedTemplateId: T
                } = this;
                (0, a.y)({
                    page_el_sn: o.CONFIRM
                });
                var n = null;
                if (T === s.customTemplateId) {
                    n = s;
                }
                if (T === i.customTemplateId) {
                    n = i;
                }
                if (T === e.customTemplateId) {
                    n = e;
                }
                n || (n = t({}, p.find((e) => e.customTemplateId === T) || {}));
                a.J.trigger(168, {
                    templateData: {
                        dealyDeliverText: l,
                        pickUpTimeText: m,
                        selectedTemplate: n,
                        selectedTemplateId: T
                    }
                });
                (0, a.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/selectInfoTemplates/index.js'
    }
);
require('./packageToB/pages/selectInfoTemplates/index.js');
