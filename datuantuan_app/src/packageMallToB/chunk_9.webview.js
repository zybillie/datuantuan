$gwx16_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_12 || [];
        function gz$gwx16_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isCreate']],
                    [1, '创建店铺'],
                    [1, '店铺信息']
                ]);
                Z([3, 'ff0']);
                Z([3, 'ffg']);
                Z([3, 'wz']);
                Z([3, 'Pb']);
                Z([3, 'dum']);
                Z([3, 'j2']);
                Z([3, '店铺名称']);
                Z([3, 'ffh']);
                Z([[7], [3, 'shopLogo']]);
                Z([3, 'ffi']);
                Z([a, [3, ' '], [[7], [3, 'shopName']], [3, ' ']]);
                Z([3, 'd']);
                Z(z[4]);
                Z([3, 'Pa']);
                Z(z[6]);
                Z(z[7]);
                Z([3, '店铺头像']);
                Z(z[9]);
                Z(z[10]);
                Z(z[11]);
                Z([3, 'ais']);
                Z([3, 'aspectFill']);
                Z(z[10]);
                Z(z[13]);
                Z(z[3]);
                Z([3, 'Pf']);
                Z(z[4]);
                Z(z[6]);
                Z(z[7]);
                Z([3, '店铺简介']);
                Z(z[9]);
                Z(z[11]);
                Z([3, ' 修改简介 ']);
                Z(z[13]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isCreate']]
                ]);
                Z(z[4]);
                Z([3, 'Pe']);
                Z(z[6]);
                Z(z[7]);
                Z([3, '店铺背景']);
                Z(z[9]);
                Z(z[11]);
                Z([[7], [3, 'bgUrl']]);
                Z([3, 'ff1']);
                Z(z[23]);
                Z(z[44]);
                Z(z[13]);
                Z(z[36]);
                Z(z[4]);
                Z([3, 'Pi']);
                Z(z[6]);
                Z(z[7]);
                Z([3, '店铺分享设置']);
                Z(z[9]);
                Z(z[11]);
                Z(z[13]);
                Z(z[4]);
                Z([3, 'handleChangeLogistics']);
                Z(z[6]);
                Z(z[7]);
                Z([3, '店铺物流']);
                Z(z[9]);
                Z(z[11]);
                Z([3, 'cyy']);
                Z([a, [[7], [3, 'expressText']]]);
                Z(z[13]);
                Z(z[4]);
                Z([3, 'OZ']);
                Z(z[6]);
                Z(z[7]);
                Z([3, '帮卖分销']);
                Z(z[9]);
                Z(z[11]);
                Z([3, 'ffk ffl']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'enableHelpSell']],
                        [1, '已开启'],
                        [1, '未开启']
                    ]
                ]);
                Z(z[13]);
                Z(z[36]);
                Z(z[3]);
                Z([3, 'wz ff4']);
                Z(z[6]);
                Z([3, 'left']);
                Z(z[7]);
                Z([3, '店铺地址展示']);
                Z([3, 'dl']);
                Z([3, '开启后，将在店铺首页显示店铺地址']);
                Z([3, 'right']);
                Z([3, 'O8']);
                Z([[7], [3, 'showPosition']]);
                Z([3, '#07C160']);
                Z(z[89]);
                Z([3, 'ff5']);
                Z([3, 'ff6']);
                Z([3, 'lj']);
                Z([3, '店铺地址']);
                Z([3, 'Pj']);
                Z(z[96]);
                Z([3, 'y4']);
                Z([3, '请填写位置信息']);
                Z([3, 'c']);
                Z([[7], [3, 'addressText']]);
                Z([3, 'vx']);
                Z([3, 'aoi']);
                Z([3, 'ha']);
                Z([3, 'handleConfirm']);
                Z([3, 'lm']);
                Z([
                    a,
                    z[12][1],
                    [
                        [2, '?:'],
                        [[7], [3, 'isCreate']],
                        [1, '一键开店'],
                        [1, '保存修改']
                    ],
                    z[12][1]
                ]);
                Z([[7], [3, 'showShopNameEdit']]);
                Z([3, 'Pc']);
                Z([1, false]);
                Z([3, 'ff7']);
                Z([3, 't']);
                Z(z[8]);
                Z([3, 'dd']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'L']);
                Z([3, 'ash']);
                Z([1, 15]);
                Z([3, 'shopNameValue']);
                Z([3, '请输入你的店铺名称']);
                Z(z[100]);
                Z([[7], [3, 'shopNameValue']]);
                Z([3, 'Pd']);
                Z(z[106]);
                Z([3, '确认']);
                Z(z[109]);
                Z([3, 'a37']);
                Z([[7], [3, 'showMallIntrEdit']]);
                Z([3, 'Pg']);
                Z(z[110]);
                Z([3, 'ff8']);
                Z([
                    a,
                    [3, 'top: '],
                    [
                        [2, '-'],
                        [[7], [3, 'cursorSpacing']]
                    ],
                    [3, 'rpx;']
                ]);
                Z(z[112]);
                Z(z[31]);
                Z(z[114]);
                Z([3, 'handelBlur']);
                Z([3, 'Pk']);
                Z(z[115]);
                Z([3, 'ff9']);
                Z([3, 'shopIntrValue']);
                Z([[7], [3, 'maxlength']]);
                Z([3, '输入店铺简介，跟大家介绍一下你的店铺~~']);
                Z([3, 'color: #9C9C9C;font-size: 30rpx;']);
                Z([[7], [3, 'shopIntrValue']]);
                Z([3, 'ff_']);
                Z([a, [[6], [[7], [3, 'shopIntrValue']], [3, 'length']], [3, '/'], [[7], [3, 'maxlength']]]);
                Z([3, 'Ph']);
                Z(z[106]);
                Z(z[125]);
                Z(z[129]);
                Z(z[127]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
                Z([[7], [3, 'showAuthPhoneDialog']]);
                Z([3, 'hideAuthPhoneDialog']);
                Z([3, 'bn']);
                Z(z[110]);
                Z([[7], [3, 'showAuthPhoneInfo']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_12 = true;
        var x = ['./packageMallToB/pages/mallSetting/mallSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_12_1();
            var cTV = _n('r');
            _rz(z, cTV, 'style', 0, e, s, gg);
            var lYV = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cTV, lYV);
            var aZV = _n('v');
            _rz(z, aZV, 'class', 2, e, s, gg);
            var e2V = _n('v');
            _rz(z, e2V, 'class', 3, e, s, gg);
            var b3V = _n('v');
            _rz(z, b3V, 'class', 4, e, s, gg);
            var o4V = _mz(z, 'v', ['bindtap', 5, 'class', 1], [], e, s, gg);
            var x5V = _n('v');
            _rz(z, x5V, 'class', 7, e, s, gg);
            var o6V = _oz(z, 8, e, s, gg);
            _(x5V, o6V);
            _(o4V, x5V);
            var f7V = _n('v');
            _rz(z, f7V, 'class', 9, e, s, gg);
            var c8V = _v();
            _(f7V, c8V);
            if (_oz(z, 10, e, s, gg)) {
                c8V.wxVkey = 1;
                var h9V = _n('v');
                _rz(z, h9V, 'class', 11, e, s, gg);
                var o0V = _oz(z, 12, e, s, gg);
                _(h9V, o0V);
                var cAW = _n('v');
                _rz(z, cAW, 'class', 13, e, s, gg);
                _(h9V, cAW);
                _(c8V, h9V);
            }
            c8V.wxXCkey = 1;
            _(o4V, f7V);
            _(b3V, o4V);
            _(e2V, b3V);
            var oBW = _n('v');
            _rz(z, oBW, 'class', 14, e, s, gg);
            var lCW = _mz(z, 'v', ['bindtap', 15, 'class', 1], [], e, s, gg);
            var aDW = _n('v');
            _rz(z, aDW, 'class', 17, e, s, gg);
            var tEW = _oz(z, 18, e, s, gg);
            _(aDW, tEW);
            _(lCW, aDW);
            var eFW = _n('v');
            _rz(z, eFW, 'class', 19, e, s, gg);
            var bGW = _v();
            _(eFW, bGW);
            if (_oz(z, 20, e, s, gg)) {
                bGW.wxVkey = 1;
                var oHW = _n('v');
                _rz(z, oHW, 'class', 21, e, s, gg);
                var xIW = _mz(z, 'g', ['externalClass', 22, 'mode', 1, 'src', 2], [], e, s, gg);
                _(oHW, xIW);
                var oJW = _n('v');
                _rz(z, oJW, 'class', 25, e, s, gg);
                _(oHW, oJW);
                _(bGW, oHW);
            }
            bGW.wxXCkey = 1;
            bGW.wxXCkey = 3;
            _(lCW, eFW);
            _(oBW, lCW);
            _(e2V, oBW);
            _(aZV, e2V);
            var fKW = _n('v');
            _rz(z, fKW, 'class', 26, e, s, gg);
            var oNW = _mz(z, 'v', ['bindtap', 27, 'class', 1], [], e, s, gg);
            var cOW = _n('v');
            _rz(z, cOW, 'class', 29, e, s, gg);
            var oPW = _n('v');
            _rz(z, oPW, 'class', 30, e, s, gg);
            var lQW = _oz(z, 31, e, s, gg);
            _(oPW, lQW);
            _(cOW, oPW);
            var aRW = _n('v');
            _rz(z, aRW, 'class', 32, e, s, gg);
            var tSW = _n('v');
            _rz(z, tSW, 'class', 33, e, s, gg);
            var eTW = _oz(z, 34, e, s, gg);
            _(tSW, eTW);
            var bUW = _n('v');
            _rz(z, bUW, 'class', 35, e, s, gg);
            _(tSW, bUW);
            _(aRW, tSW);
            _(cOW, aRW);
            _(oNW, cOW);
            _(fKW, oNW);
            var cLW = _v();
            _(fKW, cLW);
            if (_oz(z, 36, e, s, gg)) {
                cLW.wxVkey = 1;
                var oVW = _n('v');
                _rz(z, oVW, 'class', 37, e, s, gg);
                var xWW = _mz(z, 'v', ['bindtap', 38, 'class', 1], [], e, s, gg);
                var oXW = _n('v');
                _rz(z, oXW, 'class', 40, e, s, gg);
                var fYW = _oz(z, 41, e, s, gg);
                _(oXW, fYW);
                _(xWW, oXW);
                var cZW = _n('v');
                _rz(z, cZW, 'class', 42, e, s, gg);
                var h1W = _n('v');
                _rz(z, h1W, 'class', 43, e, s, gg);
                var o2W = _v();
                _(h1W, o2W);
                if (_oz(z, 44, e, s, gg)) {
                    o2W.wxVkey = 1;
                    var c3W = _mz(z, 'g', ['externalClass', 45, 'mode', 1, 'src', 2], [], e, s, gg);
                    _(o2W, c3W);
                }
                var o4W = _n('v');
                _rz(z, o4W, 'class', 48, e, s, gg);
                _(h1W, o4W);
                o2W.wxXCkey = 1;
                o2W.wxXCkey = 3;
                _(cZW, h1W);
                _(xWW, cZW);
                _(oVW, xWW);
                _(cLW, oVW);
            }
            var hMW = _v();
            _(fKW, hMW);
            if (_oz(z, 49, e, s, gg)) {
                hMW.wxVkey = 1;
                var l5W = _n('v');
                _rz(z, l5W, 'class', 50, e, s, gg);
                var a6W = _mz(z, 'v', ['bindtap', 51, 'class', 1], [], e, s, gg);
                var t7W = _n('v');
                _rz(z, t7W, 'class', 53, e, s, gg);
                var e8W = _oz(z, 54, e, s, gg);
                _(t7W, e8W);
                _(a6W, t7W);
                var b9W = _n('v');
                _rz(z, b9W, 'class', 55, e, s, gg);
                var o0W = _n('v');
                _rz(z, o0W, 'class', 56, e, s, gg);
                var xAX = _n('v');
                _rz(z, xAX, 'class', 57, e, s, gg);
                _(o0W, xAX);
                _(b9W, o0W);
                _(a6W, b9W);
                _(l5W, a6W);
                _(hMW, l5W);
            }
            var oBX = _n('v');
            _rz(z, oBX, 'class', 58, e, s, gg);
            var fCX = _mz(z, 'v', ['bindtap', 59, 'class', 1], [], e, s, gg);
            var cDX = _n('v');
            _rz(z, cDX, 'class', 61, e, s, gg);
            var hEX = _oz(z, 62, e, s, gg);
            _(cDX, hEX);
            _(fCX, cDX);
            var oFX = _n('v');
            _rz(z, oFX, 'class', 63, e, s, gg);
            var cGX = _n('v');
            _rz(z, cGX, 'class', 64, e, s, gg);
            var oHX = _n('v');
            _rz(z, oHX, 'class', 65, e, s, gg);
            var lIX = _oz(z, 66, e, s, gg);
            _(oHX, lIX);
            _(cGX, oHX);
            var aJX = _n('v');
            _rz(z, aJX, 'class', 67, e, s, gg);
            _(cGX, aJX);
            _(oFX, cGX);
            _(fCX, oFX);
            _(oBX, fCX);
            _(fKW, oBX);
            var tKX = _n('v');
            _rz(z, tKX, 'class', 68, e, s, gg);
            var eLX = _mz(z, 'v', ['bindtap', 69, 'class', 1], [], e, s, gg);
            var bMX = _n('v');
            _rz(z, bMX, 'class', 71, e, s, gg);
            var oNX = _oz(z, 72, e, s, gg);
            _(bMX, oNX);
            _(eLX, bMX);
            var xOX = _n('v');
            _rz(z, xOX, 'class', 73, e, s, gg);
            var oPX = _n('v');
            _rz(z, oPX, 'class', 74, e, s, gg);
            var fQX = _n('v');
            _rz(z, fQX, 'class', 75, e, s, gg);
            var cRX = _oz(z, 76, e, s, gg);
            _(fQX, cRX);
            _(oPX, fQX);
            var hSX = _n('v');
            _rz(z, hSX, 'class', 77, e, s, gg);
            _(oPX, hSX);
            _(xOX, oPX);
            _(eLX, xOX);
            _(tKX, eLX);
            _(fKW, tKX);
            cLW.wxXCkey = 1;
            cLW.wxXCkey = 3;
            hMW.wxXCkey = 1;
            _(aZV, fKW);
            var t1V = _v();
            _(aZV, t1V);
            if (_oz(z, 78, e, s, gg)) {
                t1V.wxVkey = 1;
                var oTX = _n('v');
                _rz(z, oTX, 'class', 79, e, s, gg);
                var cUX = _n('v');
                _rz(z, cUX, 'class', 80, e, s, gg);
                var lWX = _n('v');
                _rz(z, lWX, 'class', 81, e, s, gg);
                var aXX = _n('v');
                _rz(z, aXX, 'class', 82, e, s, gg);
                var tYX = _n('v');
                _rz(z, tYX, 'class', 83, e, s, gg);
                var eZX = _oz(z, 84, e, s, gg);
                _(tYX, eZX);
                _(aXX, tYX);
                var b1X = _n('v');
                _rz(z, b1X, 'class', 85, e, s, gg);
                var o2X = _oz(z, 86, e, s, gg);
                _(b1X, o2X);
                _(aXX, b1X);
                _(lWX, aXX);
                var x3X = _n('v');
                _rz(z, x3X, 'class', 87, e, s, gg);
                var o4X = _mz(z, 'switch', ['bindchange', 88, 'checked', 1, 'color', 2], [], e, s, gg);
                _(x3X, o4X);
                _(lWX, x3X);
                _(cUX, lWX);
                var oVX = _v();
                _(cUX, oVX);
                if (_oz(z, 91, e, s, gg)) {
                    oVX.wxVkey = 1;
                    var f5X = _n('v');
                    _rz(z, f5X, 'class', 92, e, s, gg);
                    var c6X = _n('v');
                    _rz(z, c6X, 'class', 93, e, s, gg);
                    var h7X = _n('v');
                    _rz(z, h7X, 'class', 94, e, s, gg);
                    var o8X = _oz(z, 95, e, s, gg);
                    _(h7X, o8X);
                    _(c6X, h7X);
                    var c9X = _mz(z, 'input', ['bindblur', 96, 'bindinput', 1, 'class', 2, 'placeholder', 3, 'placeholderClass', 4, 'value', 5], [], e, s, gg);
                    _(c6X, c9X);
                    var o0X = _mz(z, 'v', ['bindtap', 102, 'class', 1], [], e, s, gg);
                    _(c6X, o0X);
                    _(f5X, c6X);
                    _(oVX, f5X);
                }
                oVX.wxXCkey = 1;
                _(oTX, cUX);
                _(t1V, oTX);
            }
            var lAY = _n('t');
            _(aZV, lAY);
            var aBY = _n('v');
            _rz(z, aBY, 'class', 104, e, s, gg);
            var tCY = _mz(z, 'v', ['bindtap', 105, 'class', 1], [], e, s, gg);
            var eDY = _oz(z, 107, e, s, gg);
            _(tCY, eDY);
            _(aBY, tCY);
            var bEY = _n('t');
            _(aBY, bEY);
            _(aZV, aBY);
            t1V.wxXCkey = 1;
            _(cTV, aZV);
            var hUV = _v();
            _(cTV, hUV);
            if (_oz(z, 108, e, s, gg)) {
                hUV.wxVkey = 1;
                var oFY = _mz(z, 'c', ['bind:close', 109, 'showClose', 1], [], e, s, gg);
                var xGY = _n('v');
                _rz(z, xGY, 'class', 111, e, s, gg);
                var oHY = _n('v');
                _rz(z, oHY, 'class', 112, e, s, gg);
                var fIY = _oz(z, 113, e, s, gg);
                _(oHY, fIY);
                _(xGY, oHY);
                var cJY = _n('v');
                _rz(z, cJY, 'class', 114, e, s, gg);
                var hKY = _mz(
                    z,
                    'input',
                    ['bindblur', 115, 'bindinput', 1, 'class', 2, 'data-maxlength', 3, 'data-path', 4, 'placeholder', 5, 'placeholderClass', 6, 'value', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(cJY, hKY);
                _(xGY, cJY);
                var oLY = _mz(z, 'v', ['bindtap', 123, 'class', 1], [], e, s, gg);
                var cMY = _oz(z, 125, e, s, gg);
                _(oLY, cMY);
                _(xGY, oLY);
                var oNY = _mz(z, 'v', ['bindtap', 126, 'class', 1], [], e, s, gg);
                _(xGY, oNY);
                _(oFY, xGY);
                _(hUV, oFY);
            }
            var oVV = _v();
            _(cTV, oVV);
            if (_oz(z, 128, e, s, gg)) {
                oVV.wxVkey = 1;
                var lOY = _mz(z, 'c', ['bind:close', 129, 'showClose', 1], [], e, s, gg);
                var aPY = _mz(z, 'v', ['class', 131, 'style', 1], [], e, s, gg);
                var tQY = _n('v');
                _rz(z, tQY, 'class', 133, e, s, gg);
                var eRY = _oz(z, 134, e, s, gg);
                _(tQY, eRY);
                _(aPY, tQY);
                var bSY = _n('v');
                _rz(z, bSY, 'class', 135, e, s, gg);
                var oTY = _mz(
                    z,
                    'textarea',
                    ['fixed', -1, 'bindblur', 136, 'bindfocus', 1, 'bindinput', 2, 'class', 3, 'data-path', 4, 'maxlength', 5, 'placeholder', 6, 'placeholderStyle', 7, 'value', 8],
                    [],
                    e,
                    s,
                    gg
                );
                _(bSY, oTY);
                var xUY = _n('v');
                _rz(z, xUY, 'class', 145, e, s, gg);
                var oVY = _oz(z, 146, e, s, gg);
                _(xUY, oVY);
                _(bSY, xUY);
                _(aPY, bSY);
                var fWY = _mz(z, 'v', ['bindtap', 147, 'class', 1], [], e, s, gg);
                var cXY = _oz(z, 149, e, s, gg);
                _(fWY, cXY);
                _(aPY, fWY);
                var hYY = _mz(z, 'v', ['bindtap', 150, 'class', 1], [], e, s, gg);
                _(aPY, hYY);
                _(lOY, aPY);
                _(oVV, lOY);
            }
            var oZY = _n('an');
            _rz(z, oZY, 'id', 152, e, s, gg);
            _(cTV, oZY);
            var cWV = _v();
            _(cTV, cWV);
            if (_oz(z, 153, e, s, gg)) {
                cWV.wxVkey = 1;
                var c1Y = _mz(z, 'a1', ['bind:close', 154, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(cWV, c1Y);
            }
            var oXV = _v();
            _(cTV, oXV);
            if (_oz(z, 157, e, s, gg)) {
                oXV.wxVkey = 1;
                var o2Y = _mz(z, 'aa', ['bind:close', 158, 'bind:success', 1, 'isHelpSell', 2, 'showAuthPhoneInfo', 3], [], e, s, gg);
                _(oXV, o2Y);
            }
            hUV.wxXCkey = 1;
            hUV.wxXCkey = 3;
            oVV.wxXCkey = 1;
            oVV.wxXCkey = 3;
            cWV.wxXCkey = 1;
            cWV.wxXCkey = 3;
            oXV.wxXCkey = 1;
            oXV.wxXCkey = 3;
            _(r, cTV);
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
                g = '$gwx16_XC_12';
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
    $gwx16_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallSetting/mallSetting.wxml'] = [$gwx16_XC_12, './packageMallToB/pages/mallSetting/mallSetting.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallSetting/mallSetting.wxml'] = $gwx16_XC_12('./packageMallToB/pages/mallSetting/mallSetting.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageMallToB/pages/mallSetting/mallSetting.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ff0{margin-bottom:',
            [0, 138],
            '}\n.',
            [1],
            'ff0 .',
            [1],
            'ffg{background-color:#fff;margin-bottom:',
            [0, 24],
            ';padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'ff0 .',
            [1],
            'wz{padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            ' 0}\n.',
            [1],
            'ff0 .',
            [1],
            'wz:not(:last-child){border-bottom:1px solid #f5f5f5}\n.',
            [1],
            'ff0 .',
            [1],
            'dum{align-items:center;color:#151516;display:flex;font-size:',
            [0, 30],
            ';justify-content:space-between;line-height:1}\n.',
            [1],
            'ff0 .',
            [1],
            'dum .',
            [1],
            'j2{margin-right:',
            [0, 32],
            ';min-width:',
            [0, 128],
            '}\n.',
            [1],
            'ff0 .',
            [1],
            'dum .',
            [1],
            'ffh{flex-grow:1;font-size:',
            [0, 30],
            ';height:',
            [0, 32],
            ';justify-content:flex-end;text-align:right;white-space:nowrap}\n.',
            [1],
            'ff0 .',
            [1],
            'dum .',
            [1],
            'ffh,.',
            [1],
            'ff0 .',
            [1],
            'dum .',
            [1],
            'ffi{align-items:center;color:#9c9c9c;display:flex}\n.',
            [1],
            'ff0 .',
            [1],
            'dum .',
            [1],
            'ffi .',
            [1],
            'ffk{font-size:',
            [0, 30],
            '}\n.',
            [1],
            'ff0 .',
            [1],
            'dum .',
            [1],
            'ffi .',
            [1],
            'ffl{margin-bottom:',
            [0, -2],
            '}\n.',
            [1],
            'ff0 .',
            [1],
            'dum .',
            [1],
            'ais,.',
            [1],
            'ff0 .',
            [1],
            'dum .',
            [1],
            'ff1{border-radius:',
            [0, 4],
            ';height:',
            [0, 64],
            ';width:',
            [0, 64],
            '}\n.',
            [1],
            'ff0 .',
            [1],
            'dum .',
            [1],
            'd{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/44ef.png.slim.png");background-position:50% 50%;background-size:cover;height:',
            [0, 48],
            ';margin-left:',
            [0, 12],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'ff0 .',
            [1],
            'ff4 .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'ff0 .',
            [1],
            'ff4 .',
            [1],
            'ff5{margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'ff0 .',
            [1],
            'ff4 .',
            [1],
            'ff5,.',
            [1],
            'ff0 .',
            [1],
            'ff4 .',
            [1],
            'ff5 .',
            [1],
            'ff6{align-items:center;display:flex;height:',
            [0, 90],
            ';width:100%}\n.',
            [1],
            'ff0 .',
            [1],
            'ff4 .',
            [1],
            'ff5 .',
            [1],
            'ff6{background-color:#f7f7f7;font-size:',
            [0, 30],
            ';padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'ff0 .',
            [1],
            'ff4 .',
            [1],
            'ff5 .',
            [1],
            'ff6 .',
            [1],
            'lj{flex-shrink:0;line-height:',
            [0, 30],
            ';margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'ff0 .',
            [1],
            'ff4 .',
            [1],
            'ff5 .',
            [1],
            'ff6 wx-input{flex-grow:1;height:',
            [0, 48],
            ';text-align:right}\n.',
            [1],
            'ff0 .',
            [1],
            'ff4 .',
            [1],
            'ff5 .',
            [1],
            'ff6 .',
            [1],
            'c{color:#9c9c9c}\n.',
            [1],
            'ff0 .',
            [1],
            'ff4 .',
            [1],
            'ff5 .',
            [1],
            'ff6 .',
            [1],
            'aoi{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5de4.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 36],
            ' ',
            [0, 36],
            ';height:',
            [0, 68],
            ';margin-right:',
            [0, -16],
            ';width:',
            [0, 68],
            '}\n.',
            [1],
            'ff0 .',
            [1],
            'ha{background-color:#fff;bottom:0;left:0;padding:',
            [0, 24],
            ' ',
            [0, 32],
            ';position:fixed;right:0}\n.',
            [1],
            'ff0 .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';line-height:1;padding:',
            [0, 28],
            ';text-align:center}\n.',
            [1],
            'ff7,.',
            [1],
            'ff8{background-color:#fff;border-radius:',
            [0, 16],
            ';line-height:1;padding:',
            [0, 48],
            ' ',
            [0, 44],
            ';position:relative;top:0;transition:all .4s ease-in-out;width:',
            [0, 590],
            '}\n.',
            [1],
            'ff7 .',
            [1],
            't,.',
            [1],
            'ff8 .',
            [1],
            't{font-size:',
            [0, 34],
            ';font-weight:700;text-align:center}\n.',
            [1],
            'ff7 .',
            [1],
            'lm,.',
            [1],
            'ff8 .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';margin-top:',
            [0, 32],
            ';padding:',
            [0, 28],
            ';text-align:center}\n.',
            [1],
            'ff7 .',
            [1],
            'a37,.',
            [1],
            'ff8 .',
            [1],
            'a37{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4754.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 24],
            ';top:',
            [0, 24],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'ff7 .',
            [1],
            'dd{align-items:center;border-bottom:1px solid rgba(0,0,0,.04);display:flex;height:',
            [0, 94],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'ff7 .',
            [1],
            'dd .',
            [1],
            'ash{color:#9c9c9c;width:100%}\n.',
            [1],
            'ff8 .',
            [1],
            'dd{background-color:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#9c9c9c;font-size:',
            [0, 30],
            ';height:',
            [0, 312],
            ';margin-top:',
            [0, 32],
            ';padding:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'ff8 .',
            [1],
            'dd .',
            [1],
            'ff9{height:',
            [0, 242],
            ';width:100%}\n.',
            [1],
            'ff8 .',
            [1],
            'dd .',
            [1],
            'ff_{bottom:',
            [0, 16],
            ';color:#9c9c9c;line-height:1;position:absolute;right:',
            [0, 16],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageMallToB/pages/mallSetting/mallSetting.wxss:1:1248)',
        {
            path: './packageMallToB/pages/mallSetting/mallSetting.wxss'
        }
    );
}
