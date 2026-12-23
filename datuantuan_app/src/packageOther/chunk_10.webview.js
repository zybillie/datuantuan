$gwx15_XC_2 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_2 || [];
        function gz$gwx15_XC_2_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[6], [[7], [3, '$gray']], [3, 'canShowBackdoor']]);
                Z([3, 'gk']);
                Z([3, 'am_']);
                Z([3, 'onSetAK']);
                Z([3, 'fh7']);
                Z([3, '设置access_token']);
                Z([3, 'onCopyAK']);
                Z(z[5]);
                Z([3, '复制access_token']);
                Z([3, 'onCopyUid']);
                Z(z[5]);
                Z([3, '复制uid']);
                Z([3, 'handleScan']);
                Z(z[5]);
                Z([3, '扫码']);
                Z([3, 'handleForward']);
                Z(z[5]);
                Z([3, '跳转特定页面']);
                Z([3, 'handleForwardEmbedded']);
                Z(z[5]);
                Z([3, '打开快团团（体验版）半屏小程序']);
                Z([3, 'goWebDefault']);
                Z(z[5]);
                Z([3, '默认h5页']);
                Z([3, 'goWeb']);
                Z(z[5]);
                Z([3, '自定义h5页']);
                Z([3, 'traversalPages']);
                Z(z[5]);
                Z([3, '遍历页面']);
                Z([3, 'toggleCloudStorage']);
                Z(z[5]);
                Z([3, '清除云存储']);
                Z([3, 'toggleTitanHttp']);
                Z(z[5]);
                Z([
                    a,
                    [3, ' 长连接灰度：'],
                    [
                        [2, '?:'],
                        [[7], [3, 'titanHttp']],
                        [1, '开'],
                        [1, '关']
                    ],
                    [3, '； 本地禁用：'],
                    [
                        [2, '?:'],
                        [[7], [3, 'titanHttpDisable']],
                        [1, '开'],
                        [1, '关']
                    ],
                    [3, ' ']
                ]);
                Z([3, 'dfl']);
                Z([3, '\u7070\u5EA6\u5F00+\u672C\u5730\u7981\u7528\u5173=>\u8D70\u957F\u8FDE(\u4F46\u53D6\u51B3\u4E8E\u957F\u8FDE\u72B6\u6001)']);
                Z([3, 'onNavWxapp']);
                Z(z[5]);
                Z([3, '跳转其他小程序']);
                Z([[7], [3, 'showAKInput']]);
                Z([1, false]);
                Z([3, 'ba3']);
                Z([3, 'aw2']);
                Z([3, 't']);
                Z([3, '输入uid']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'L']);
                Z([3, 'ans']);
                Z([3, 'uidInputValue']);
                Z([[7], [3, 'uidInputValue']]);
                Z(z[46]);
                Z([3, '输入access_token']);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z([3, 'akInputValue']);
                Z([[7], [3, 'akInputValue']]);
                Z([3, 'ha']);
                Z([3, 'cancelAKInput']);
                Z([3, 'u6']);
                Z([3, '取消']);
                Z([3, 'confirmAKInput']);
                Z([3, 'lf']);
                Z([3, '确定']);
                Z([[7], [3, 'showWebInput']]);
                Z(z[43]);
                Z(z[44]);
                Z(z[45]);
                Z(z[46]);
                Z([3, '输入h5页面路径']);
                Z([3, 'webInputChange']);
                Z(z[73]);
                Z(z[50]);
                Z([3, '\u5982abc.html?d=1']);
                Z([[7], [3, 'webPath']]);
                Z(z[60]);
                Z([3, 'cancelWebInput']);
                Z(z[62]);
                Z(z[63]);
                Z([3, 'confirmWebInput']);
                Z(z[65]);
                Z(z[66]);
                Z([[7], [3, 'forwardDialog']]);
                Z(z[43]);
                Z(z[44]);
                Z(z[45]);
                Z(z[46]);
                Z([3, '输入URL']);
                Z([3, 'handleForwardChange']);
                Z(z[91]);
                Z(z[50]);
                Z([3, '-1']);
                Z(z[59]);
                Z(z[60]);
                Z([3, 'handleCancelForward']);
                Z(z[62]);
                Z(z[63]);
                Z([3, 'handleConfirForward']);
                Z(z[65]);
                Z(z[66]);
                Z([[7], [3, 'forwardEmbeddedDialog']]);
                Z(z[43]);
                Z(z[44]);
                Z(z[45]);
                Z(z[46]);
                Z(z[90]);
                Z([3, 'handleForwardEmbeddedChange']);
                Z(z[109]);
                Z(z[50]);
                Z(z[94]);
                Z(z[59]);
                Z(z[60]);
                Z([3, 'handleCancelForwardEmbedded']);
                Z(z[62]);
                Z(z[63]);
                Z([3, 'handleConfirForwardEmbedded']);
                Z(z[65]);
                Z(z[66]);
                Z([[7], [3, 'cloudStorageDialog']]);
                Z(z[43]);
                Z(z[44]);
                Z(z[45]);
                Z(z[46]);
                Z([3, '输入场景值']);
                Z([3, 'handleSceneChange']);
                Z(z[127]);
                Z(z[50]);
                Z([[7], [3, 'cloudStorageScene']]);
                Z(z[60]);
                Z(z[31]);
                Z(z[62]);
                Z(z[63]);
                Z([3, 'handleConfirmScene']);
                Z(z[65]);
                Z(z[66]);
                Z([[7], [3, 'showAppIDInput']]);
                Z(z[43]);
                Z(z[44]);
                Z(z[45]);
                Z(z[46]);
                Z([3, '输入appid']);
                Z([3, 'appidInputChange']);
                Z(z[144]);
                Z(z[50]);
                Z([[7], [3, 'appidInputValue']]);
                Z(z[60]);
                Z([3, 'hideAppIDInput']);
                Z(z[62]);
                Z(z[63]);
                Z([3, 'confirmAppIDInput']);
                Z(z[65]);
                Z(z[66]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_2 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_2 = true;
        var x = ['./packageOther/pages/backdoor/backdoor.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_2_1();
            var hQZ = _n('r');
            _rz(z, hQZ, 'style', 0, e, s, gg);
            var oRZ = _v();
            _(hQZ, oRZ);
            if (_oz(z, 1, e, s, gg)) {
                oRZ.wxVkey = 1;
                var bYZ = _n('v');
                _rz(z, bYZ, 'class', 2, e, s, gg);
                var oZZ = _n('v');
                _rz(z, oZZ, 'class', 3, e, s, gg);
                var x1Z = _mz(z, 'button', ['bind:tap', 4, 'class', 1], [], e, s, gg);
                var o2Z = _oz(z, 6, e, s, gg);
                _(x1Z, o2Z);
                _(oZZ, x1Z);
                var f3Z = _mz(z, 'button', ['bind:tap', 7, 'class', 1], [], e, s, gg);
                var c4Z = _oz(z, 9, e, s, gg);
                _(f3Z, c4Z);
                _(oZZ, f3Z);
                var h5Z = _mz(z, 'button', ['bind:tap', 10, 'class', 1], [], e, s, gg);
                var o6Z = _oz(z, 12, e, s, gg);
                _(h5Z, o6Z);
                _(oZZ, h5Z);
                var c7Z = _mz(z, 'button', ['bind:tap', 13, 'class', 1], [], e, s, gg);
                var o8Z = _oz(z, 15, e, s, gg);
                _(c7Z, o8Z);
                _(oZZ, c7Z);
                var l9Z = _mz(z, 'button', ['bind:tap', 16, 'class', 1], [], e, s, gg);
                var a0Z = _oz(z, 18, e, s, gg);
                _(l9Z, a0Z);
                _(oZZ, l9Z);
                var tA1 = _mz(z, 'button', ['bind:tap', 19, 'class', 1], [], e, s, gg);
                var eB1 = _oz(z, 21, e, s, gg);
                _(tA1, eB1);
                _(oZZ, tA1);
                var bC1 = _mz(z, 'button', ['bind:tap', 22, 'class', 1], [], e, s, gg);
                var oD1 = _oz(z, 24, e, s, gg);
                _(bC1, oD1);
                _(oZZ, bC1);
                var xE1 = _mz(z, 'button', ['bind:tap', 25, 'class', 1], [], e, s, gg);
                var oF1 = _oz(z, 27, e, s, gg);
                _(xE1, oF1);
                _(oZZ, xE1);
                var fG1 = _mz(z, 'button', ['bind:tap', 28, 'class', 1], [], e, s, gg);
                var cH1 = _oz(z, 30, e, s, gg);
                _(fG1, cH1);
                _(oZZ, fG1);
                var hI1 = _mz(z, 'button', ['bind:tap', 31, 'class', 1], [], e, s, gg);
                var oJ1 = _oz(z, 33, e, s, gg);
                _(hI1, oJ1);
                _(oZZ, hI1);
                var cK1 = _mz(z, 'button', ['bind:tap', 34, 'class', 1], [], e, s, gg);
                var oL1 = _oz(z, 36, e, s, gg);
                _(cK1, oL1);
                _(oZZ, cK1);
                var lM1 = _n('v');
                _rz(z, lM1, 'class', 37, e, s, gg);
                var aN1 = _oz(z, 38, e, s, gg);
                _(lM1, aN1);
                _(oZZ, lM1);
                var tO1 = _mz(z, 'button', ['bind:tap', 39, 'class', 1], [], e, s, gg);
                var eP1 = _oz(z, 41, e, s, gg);
                _(tO1, eP1);
                _(oZZ, tO1);
                _(bYZ, oZZ);
                _(oRZ, bYZ);
            }
            var cSZ = _v();
            _(hQZ, cSZ);
            if (_oz(z, 42, e, s, gg)) {
                cSZ.wxVkey = 1;
                var bQ1 = _n('c');
                _rz(z, bQ1, 'showClose', 43, e, s, gg);
                var oR1 = _n('v');
                _rz(z, oR1, 'class', 44, e, s, gg);
                var xS1 = _n('v');
                _rz(z, xS1, 'class', 45, e, s, gg);
                var oT1 = _n('v');
                _rz(z, oT1, 'class', 46, e, s, gg);
                var fU1 = _oz(z, 47, e, s, gg);
                _(oT1, fU1);
                _(xS1, oT1);
                var cV1 = _mz(z, 'input', ['focus', -1, 'bindblur', 48, 'bindinput', 1, 'class', 2, 'data-path', 3, 'value', 4], [], e, s, gg);
                _(xS1, cV1);
                var hW1 = _n('v');
                _rz(z, hW1, 'class', 53, e, s, gg);
                var oX1 = _oz(z, 54, e, s, gg);
                _(hW1, oX1);
                _(xS1, hW1);
                var cY1 = _mz(z, 'input', ['bindblur', 55, 'bindinput', 1, 'class', 2, 'data-path', 3, 'value', 4], [], e, s, gg);
                _(xS1, cY1);
                _(oR1, xS1);
                var oZ1 = _n('v');
                _rz(z, oZ1, 'class', 60, e, s, gg);
                var l11 = _mz(z, 'v', ['bindtap', 61, 'class', 1], [], e, s, gg);
                var a21 = _oz(z, 63, e, s, gg);
                _(l11, a21);
                _(oZ1, l11);
                var t31 = _mz(z, 'v', ['bindtap', 64, 'class', 1], [], e, s, gg);
                var e41 = _oz(z, 66, e, s, gg);
                _(t31, e41);
                _(oZ1, t31);
                _(oR1, oZ1);
                _(bQ1, oR1);
                _(cSZ, bQ1);
            }
            var oTZ = _v();
            _(hQZ, oTZ);
            if (_oz(z, 67, e, s, gg)) {
                oTZ.wxVkey = 1;
                var b51 = _n('c');
                _rz(z, b51, 'showClose', 68, e, s, gg);
                var o61 = _n('v');
                _rz(z, o61, 'class', 69, e, s, gg);
                var x71 = _n('v');
                _rz(z, x71, 'class', 70, e, s, gg);
                var o81 = _n('v');
                _rz(z, o81, 'class', 71, e, s, gg);
                var f91 = _oz(z, 72, e, s, gg);
                _(o81, f91);
                _(x71, o81);
                var c01 = _mz(z, 'input', ['focus', -1, 'bindblur', 73, 'bindinput', 1, 'class', 2, 'placeholder', 3, 'value', 4], [], e, s, gg);
                _(x71, c01);
                _(o61, x71);
                var hA2 = _n('v');
                _rz(z, hA2, 'class', 78, e, s, gg);
                var oB2 = _mz(z, 'v', ['bindtap', 79, 'class', 1], [], e, s, gg);
                var cC2 = _oz(z, 81, e, s, gg);
                _(oB2, cC2);
                _(hA2, oB2);
                var oD2 = _mz(z, 'v', ['bindtap', 82, 'class', 1], [], e, s, gg);
                var lE2 = _oz(z, 84, e, s, gg);
                _(oD2, lE2);
                _(hA2, oD2);
                _(o61, hA2);
                _(b51, o61);
                _(oTZ, b51);
            }
            var lUZ = _v();
            _(hQZ, lUZ);
            if (_oz(z, 85, e, s, gg)) {
                lUZ.wxVkey = 1;
                var aF2 = _n('c');
                _rz(z, aF2, 'showClose', 86, e, s, gg);
                var tG2 = _n('v');
                _rz(z, tG2, 'class', 87, e, s, gg);
                var eH2 = _n('v');
                _rz(z, eH2, 'class', 88, e, s, gg);
                var bI2 = _n('v');
                _rz(z, bI2, 'class', 89, e, s, gg);
                var oJ2 = _oz(z, 90, e, s, gg);
                _(bI2, oJ2);
                _(eH2, bI2);
                var xK2 = _mz(z, 'input', ['focus', -1, 'bindblur', 91, 'bindinput', 1, 'class', 2, 'maxlength', 3, 'value', 4], [], e, s, gg);
                _(eH2, xK2);
                _(tG2, eH2);
                var oL2 = _n('v');
                _rz(z, oL2, 'class', 96, e, s, gg);
                var fM2 = _mz(z, 'v', ['bindtap', 97, 'class', 1], [], e, s, gg);
                var cN2 = _oz(z, 99, e, s, gg);
                _(fM2, cN2);
                _(oL2, fM2);
                var hO2 = _mz(z, 'v', ['bindtap', 100, 'class', 1], [], e, s, gg);
                var oP2 = _oz(z, 102, e, s, gg);
                _(hO2, oP2);
                _(oL2, hO2);
                _(tG2, oL2);
                _(aF2, tG2);
                _(lUZ, aF2);
            }
            var aVZ = _v();
            _(hQZ, aVZ);
            if (_oz(z, 103, e, s, gg)) {
                aVZ.wxVkey = 1;
                var cQ2 = _n('c');
                _rz(z, cQ2, 'showClose', 104, e, s, gg);
                var oR2 = _n('v');
                _rz(z, oR2, 'class', 105, e, s, gg);
                var lS2 = _n('v');
                _rz(z, lS2, 'class', 106, e, s, gg);
                var aT2 = _n('v');
                _rz(z, aT2, 'class', 107, e, s, gg);
                var tU2 = _oz(z, 108, e, s, gg);
                _(aT2, tU2);
                _(lS2, aT2);
                var eV2 = _mz(z, 'input', ['focus', -1, 'bindblur', 109, 'bindinput', 1, 'class', 2, 'maxlength', 3, 'value', 4], [], e, s, gg);
                _(lS2, eV2);
                _(oR2, lS2);
                var bW2 = _n('v');
                _rz(z, bW2, 'class', 114, e, s, gg);
                var oX2 = _mz(z, 'v', ['bindtap', 115, 'class', 1], [], e, s, gg);
                var xY2 = _oz(z, 117, e, s, gg);
                _(oX2, xY2);
                _(bW2, oX2);
                var oZ2 = _mz(z, 'v', ['bindtap', 118, 'class', 1], [], e, s, gg);
                var f12 = _oz(z, 120, e, s, gg);
                _(oZ2, f12);
                _(bW2, oZ2);
                _(oR2, bW2);
                _(cQ2, oR2);
                _(aVZ, cQ2);
            }
            var tWZ = _v();
            _(hQZ, tWZ);
            if (_oz(z, 121, e, s, gg)) {
                tWZ.wxVkey = 1;
                var c22 = _n('c');
                _rz(z, c22, 'showClose', 122, e, s, gg);
                var h32 = _n('v');
                _rz(z, h32, 'class', 123, e, s, gg);
                var o42 = _n('v');
                _rz(z, o42, 'class', 124, e, s, gg);
                var c52 = _n('v');
                _rz(z, c52, 'class', 125, e, s, gg);
                var o62 = _oz(z, 126, e, s, gg);
                _(c52, o62);
                _(o42, c52);
                var l72 = _mz(z, 'input', ['focus', -1, 'bindblur', 127, 'bindinput', 1, 'class', 2, 'value', 3], [], e, s, gg);
                _(o42, l72);
                _(h32, o42);
                var a82 = _n('v');
                _rz(z, a82, 'class', 131, e, s, gg);
                var t92 = _mz(z, 'v', ['bindtap', 132, 'class', 1], [], e, s, gg);
                var e02 = _oz(z, 134, e, s, gg);
                _(t92, e02);
                _(a82, t92);
                var bA3 = _mz(z, 'v', ['bindtap', 135, 'class', 1], [], e, s, gg);
                var oB3 = _oz(z, 137, e, s, gg);
                _(bA3, oB3);
                _(a82, bA3);
                _(h32, a82);
                _(c22, h32);
                _(tWZ, c22);
            }
            var eXZ = _v();
            _(hQZ, eXZ);
            if (_oz(z, 138, e, s, gg)) {
                eXZ.wxVkey = 1;
                var xC3 = _n('c');
                _rz(z, xC3, 'showClose', 139, e, s, gg);
                var oD3 = _n('v');
                _rz(z, oD3, 'class', 140, e, s, gg);
                var fE3 = _n('v');
                _rz(z, fE3, 'class', 141, e, s, gg);
                var cF3 = _n('v');
                _rz(z, cF3, 'class', 142, e, s, gg);
                var hG3 = _oz(z, 143, e, s, gg);
                _(cF3, hG3);
                _(fE3, cF3);
                var oH3 = _mz(z, 'input', ['focus', -1, 'bindblur', 144, 'bindinput', 1, 'class', 2, 'value', 3], [], e, s, gg);
                _(fE3, oH3);
                _(oD3, fE3);
                var cI3 = _n('v');
                _rz(z, cI3, 'class', 148, e, s, gg);
                var oJ3 = _mz(z, 'v', ['bindtap', 149, 'class', 1], [], e, s, gg);
                var lK3 = _oz(z, 151, e, s, gg);
                _(oJ3, lK3);
                _(cI3, oJ3);
                var aL3 = _mz(z, 'v', ['bindtap', 152, 'class', 1], [], e, s, gg);
                var tM3 = _oz(z, 154, e, s, gg);
                _(aL3, tM3);
                _(cI3, aL3);
                _(oD3, cI3);
                _(xC3, oD3);
                _(eXZ, xC3);
            }
            oRZ.wxXCkey = 1;
            cSZ.wxXCkey = 1;
            cSZ.wxXCkey = 3;
            oTZ.wxXCkey = 1;
            oTZ.wxXCkey = 3;
            lUZ.wxXCkey = 1;
            lUZ.wxXCkey = 3;
            aVZ.wxXCkey = 1;
            aVZ.wxXCkey = 3;
            tWZ.wxXCkey = 1;
            tWZ.wxXCkey = 3;
            eXZ.wxXCkey = 1;
            eXZ.wxXCkey = 3;
            _(r, hQZ);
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
                g = '$gwx15_XC_2';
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
    $gwx15_XC_2();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/backdoor/backdoor.wxml'] = [$gwx15_XC_2, './packageOther/pages/backdoor/backdoor.wxml'];
} else {
    __wxAppCode__['packageOther/pages/backdoor/backdoor.wxml'] = $gwx15_XC_2('./packageOther/pages/backdoor/backdoor.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/backdoor/backdoor.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gk{align-items:center;display:flex;flex-direction:column;justify-content:center}\n.',
            [1],
            'gk .',
            [1],
            'am_{width:100%}\n.',
            [1],
            'gk .',
            [1],
            'dfl,.',
            [1],
            'gk .',
            [1],
            'fh7{margin:',
            [0, 24],
            '}\n.',
            [1],
            'gk .',
            [1],
            'dfl{color:#9c9c9c;font-size:',
            [0, 28],
            ';text-align:center}\n.',
            [1],
            'ba3{background:#fff;border-radius:',
            [0, 16],
            ';padding-top:',
            [0, 56],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'ba3 .',
            [1],
            'aw2{color:#58595b;font-family:PingFangSC-Regular,PingFang SC;font-size:',
            [0, 28],
            ';margin:0 ',
            [0, 38],
            ' ',
            [0, 38],
            ';text-align:center}\n.',
            [1],
            'ba3 .',
            [1],
            'aw2 .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:500;line-height:',
            [0, 34],
            '}\n.',
            [1],
            'ba3 .',
            [1],
            'ans{border:',
            [0, 2],
            ' solid #f4f4f4;color:#151516;font-size:',
            [0, 30],
            ';font-weight:400;height:',
            [0, 100],
            ';line-height:',
            [0, 100],
            ';margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'ba3 .',
            [1],
            'ha{border-top:',
            [0, 1],
            ' solid #f5f5f5;font-family:PingFangSC-Medium,PingFang SC}\n.',
            [1],
            'ba3 .',
            [1],
            'ha .',
            [1],
            'lf,.',
            [1],
            'ba3 .',
            [1],
            'ha .',
            [1],
            'u6{display:inline-block;font-size:',
            [0, 32],
            ';font-weight:500;line-height:',
            [0, 92],
            ';padding:',
            [0, 30],
            ' auto;text-align:center;width:50%}\n.',
            [1],
            'ba3 .',
            [1],
            'ha .',
            [1],
            'lf{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'ba3 .',
            [1],
            'ha .',
            [1],
            'u6{border-right:',
            [0, 1],
            ' solid #f5f5f5;color:#9c9c9c}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/backdoor/backdoor.wxss'
        }
    );
}
