$gwx7_XC_2 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_2 || [];
        function gz$gwx7_XC_2_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'afe']);
                Z([[7], [3, 'editAddressWindowVisible']]);
                Z([[7], [3, 'windowTitle']]);
                Z([3, 'xc']);
                Z([3, 'body']);
                Z([3, 'scroll-container']);
                Z([3, 'xd']);
                Z([3, 'yp']);
                Z([3, 'wx/898c']);
                Z([3, 'yq']);
                Z([
                    [2, '!'],
                    [[7], [3, 'canParseAddress']]
                ]);
                Z([3, 'yr']);
                Z([3, 'uT']);
                Z([3, 'yt']);
                Z([3, '粘贴并识别']);
                Z([3, 'gr']);
                Z([3, '按示例复制地址后点此按钮, 将自动填充以下信息']);
                Z([[7], [3, 'canParseAddress']]);
                Z([3, 'ys']);
                Z([3, 'uP']);
                Z([3, 'handleFocus']);
                Z([3, 'yu']);
                Z([3, '40']);
                Z([3, '粘贴地址信息，自动识别拆分姓名，电话和地址']);
                Z([[7], [3, 'addressText']]);
                Z([3, 'yv']);
                Z([3, 'uQ']);
                Z([3, 'btn']);
                Z([3, '清除']);
                Z([3, 'parseAddressText']);
                Z([3, 'btn yw']);
                Z([3, '识别']);
                Z([3, 'y1']);
                Z([3, 'xe']);
                Z([3, 'xf']);
                Z([3, '收货人']);
                Z([3, 'xg']);
                Z(z[20]);
                Z([3, 'uB']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isNameError']],
                    [1, 'xh'],
                    [1, '']
                ]);
                Z([3, '0']);
                Z([3, 'name']);
                Z([3, '输入收货人姓名']);
                Z([3, 'color:#9C9C9C;']);
                Z([[6], [[7], [3, 'curAddress']], [3, 'name']]);
                Z(z[33]);
                Z(z[34]);
                Z([3, '联系电话']);
                Z(z[36]);
                Z(z[20]);
                Z([3, 'uC']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isMobileError']],
                    [1, 'xh'],
                    [1, '']
                ]);
                Z(z[40]);
                Z([3, 'mobile']);
                Z([3, '输入联系电话']);
                Z(z[43]);
                Z([3, 'number']);
                Z([[6], [[7], [3, 'curAddress']], [3, 'mobile']]);
                Z([3, 'xe xi']);
                Z(z[34]);
                Z([3, '省市区']);
                Z(z[36]);
                Z([3, 'ui']);
                Z([3, 'xj']);
                Z([3, 'xk']);
                Z([[6], [[7], [3, 'districtAddress']], [3, 'hasSelectedDistrict']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'alreadyChooseDistrict']],
                    [1, ''],
                    [1, 'xb']
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'curAddress']], [3, 'isProviceValid']]
                    ],
                    [1, 'xm'],
                    [1, '']
                ]);
                Z([a, [[6], [[7], [3, 'districtAddress']], [3, 'provinceName']]]);
                Z([
                    a,
                    [3, 'xl '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'curAddress']], [3, 'isCityValid']]
                        ],
                        [1, 'xm'],
                        [1, '']
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'districtAddress']], [3, 'cityName']]]);
                Z([3, 'xl']);
                Z([a, [[6], [[7], [3, 'districtAddress']], [3, 'districtName']]]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'curAddress']], [3, 'isValid']]
                ]);
                Z([3, 'xn']);
                Z([3, '行政区划有变动，需更新地址信息']);
                Z([3, 'xb']);
                Z([a, [[6], [[7], [3, 'districtAddress']], [3, 'selectTitle']]]);
                Z([3, 'ev']);
                Z([3, 'xe xo']);
                Z(z[34]);
                Z([3, '详细地址']);
                Z(z[36]);
                Z([3, 'xp']);
                Z([3, 'xq']);
                Z([3, 'uF']);
                Z(z[20]);
                Z([3, 'uD']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isAddressDetailError']],
                    [1, 'xh'],
                    [1, '']
                ]);
                Z([3, '126']);
                Z([[7], [3, 'showLocationAuth']]);
                Z([3, 'addressDetail']);
                Z([3, '请输入详细地址']);
                Z(z[43]);
                Z([[6], [[7], [3, 'curAddress']], [3, 'address']]);
                Z([3, 'xr']);
                Z([3, 'xs']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isDetailEmpty']]
                    ],
                    [[7], [3, 'isDetailFocus']]
                ]);
                Z([3, 'ur']);
                Z([3, 'xt']);
                Z([3, 'uo']);
                Z([3, 'xu']);
                Z([3, 'xv']);
                Z([3, 'xw']);
                Z([3, '定位']);
                Z([3, 'fe']);
                Z([3, 'uH']);
                Z([3, 'x4']);
                Z([[7], [3, 'imprTime']]);
                Z([a, [[7], [3, 'btnText']]]);
                Z([
                    a,
                    [3, 'x5 '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'regionsSelectVisible']],
                            [[7], [3, 'editAddressWindowVisible']]
                        ],
                        [1, 'h4'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [3, 'x6 '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'regionsSelectVisible']],
                            [[7], [3, 'editAddressWindowVisible']]
                        ],
                        [1, 'yf'],
                        [1, 'yg']
                    ]
                ]);
                Z([3, 'yc']);
                Z([3, 'o7']);
                Z([3, 'yd']);
                Z([3, '取消']);
                Z([3, 'uu']);
                Z([3, 'ye']);
                Z([3, '确认']);
                Z([3, 'o8']);
                Z([3, 'x7']);
                Z([3, 'height: 38px;']);
                Z([
                    [4],
                    [
                        [5],
                        [[5], [[5], [[6], [[7], [3, 'curAddress']], [3, 'provinceIndex']]], [[6], [[7], [3, 'curAddress']], [3, 'cityIndex']]],
                        [[6], [[7], [3, 'curAddress']], [3, 'districtIndex']]
                    ]
                ]);
                Z([[7], [3, 'provinces']]);
                Z([3, 'regionId']);
                Z([3, 'line-height: 38px; text-align: center']);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'regionName']], [3, ' ']]);
                Z([[7], [3, 'cities']]);
                Z(z[124]);
                Z(z[125]);
                Z([a, z[126][1], z[126][2], z[126][1]]);
                Z([[7], [3, 'districts']]);
                Z(z[124]);
                Z(z[125]);
                Z([a, z[126][1], z[126][2], z[126][1]]);
                Z([3, 'um']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'addressSelectVisible']],
                    [[7], [3, 'editAddressWindowVisible']]
                ]);
                Z([3, '请选择位置']);
                Z([3, 'x_']);
                Z(z[4]);
                Z([3, 'index']);
                Z([[7], [3, 'nearbyPOIs']]);
                Z([3, 'address']);
                Z([3, 'un']);
                Z([3, 'yb']);
                Z([[7], [3, 'index']]);
                Z([3, 'x-']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'thumb_address']]]);
                Z([3, 'ya']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'address']]]);
                Z([3, 'preventTouchMove']);
                Z([
                    a,
                    [3, 'yh '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showLocationAuth']],
                        [1, 'yi'],
                        [1, 'yj']
                    ]
                ]);
                Z([3, 'yk']);
                Z([3, 't']);
                Z([3, '定位服务未开启，请在设置中开启“定位服务”']);
                Z([3, 'z']);
                Z([3, 'uw']);
                Z([3, 'yl ym']);
                Z([3, '暂不']);
                Z([3, 'ux']);
                Z([3, 'yl yn']);
                Z([3, '去设置']);
                Z([[7], [3, 'showPermissionDialog']]);
                Z([3, 'uO']);
                Z([3, 'inner']);
                Z([3, 'yx']);
                Z(z[153]);
                Z([3, '请允许系统获取剪贴板内容']);
                Z([3, 'jz']);
                Z([3, '用于智能识别并自动填充地址信息']);
                Z([3, 'uS']);
                Z([3, 'yy']);
                Z([3, '2']);
                Z([3, '始终允许']);
                Z(z[170]);
                Z([3, 'yz']);
                Z([3, '1']);
                Z([3, '仅本次允许']);
                Z(z[170]);
                Z([3, 'y0']);
                Z(z[40]);
                Z([3, '不允许']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1;
        }
        function gz$gwx7_XC_2_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '退货地址']);
                Z([3, 'a68']);
                Z([[7], [3, 'isInit']]);
                Z([3, 't7']);
                Z([3, 'handleSearch']);
                Z([3, 'aea']);
                Z([3, '搜索收货人姓名/手机号/地址']);
                Z([3, 'color: #9C9C9C']);
                Z([[6], [[7], [3, 'addressIdList']], [3, 'length']]);
                Z([3, 'handleLoadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([1, 300]);
                Z([3, 'a_3']);
                Z([[7], [3, 'addressIdList']]);
                Z([3, 'index']);
                Z([3, 'item']);
                Z([3, 'handleChoose']);
                Z([3, 'dd']);
                Z([[6], [[7], [3, 'addressMap']], [[7], [3, 'item']]]);
                Z([3, 'bml']);
                Z([3, 'j2']);
                Z([a, [[6], [[6], [[7], [3, 'addressMap']], [[7], [3, 'item']]], [3, 'name']]]);
                Z([3, 'f4k']);
                Z([a, [[6], [[6], [[7], [3, 'addressMap']], [[7], [3, 'item']]], [3, 'mobile']]]);
                Z([3, 'e4i']);
                Z([a, [[6], [[6], [[7], [3, 'addressMap']], [[7], [3, 'item']]], [3, 'addressDetail']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isCtrAddress']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'chooseId']],
                    [[7], [3, 'item']]
                ]);
                Z([3, 'bnh']);
                Z([3, 'u5']);
                Z([3, '使用']);
                Z([3, 'f4o']);
                Z([3, 'left']);
                Z([
                    [2, '==='],
                    [[7], [3, 'activityLastUsedAddrId']],
                    [[7], [3, 'item']]
                ]);
                Z([3, 'f4q']);
                Z([3, '此团购上次使用']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isCtrAddress']],
                    [[6], [[6], [[7], [3, 'addressMap']], [[7], [3, 'item']]], [3, 'recentUseTimeStr']]
                ]);
                Z([3, 'f4p']);
                Z([a, [3, '最近使用：'], [[6], [[6], [[7], [3, 'addressMap']], [[7], [3, 'item']]], [3, 'recentUseTimeStr']]]);
                Z([3, 'right']);
                Z([3, 'deleteAddress']);
                Z(z[32]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'index']]);
                Z([3, '删除']);
                Z([3, 'editAddress']);
                Z(z[32]);
                Z(z[46]);
                Z([3, '修改']);
                Z(z[9]);
                Z([3, 'none']);
                Z([3, 'ha']);
                Z([3, 'body']);
                Z([3, 'addAddress']);
                Z([3, 'hk']);
                Z([3, 'dsy']);
                Z([3, ' 添加新地址 ']);
                Z([3, 'a9p']);
                Z([3, '暂无收货地址']);
                Z([3, 'default']);
                Z(z[53]);
                Z(z[54]);
                Z(z[55]);
                Z(z[56]);
                Z(z[57]);
                Z(z[58]);
                Z(z[59]);
                Z([3, 'editAddrInvalid']);
                Z([3, 'saveAddrSuc']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isCtrAddress']],
                    [1, '保存'],
                    [1, '保存并使用']
                ]);
                Z([3, 'editAddressModule']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_2 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_2 = true;
        var x = ['./packageToB/$/cu.wxml', './packageToB/pages/addressManage/addressManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_2_1();
            var bAV = _mz(z, 'p', ['bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var oBV = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var xCV = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 5], [], e, s, gg);
            var oDV = _n('v');
            _rz(z, oDV, 'class', 6, e, s, gg);
            var fEV = _n('v');
            _rz(z, fEV, 'class', 7, e, s, gg);
            var oHV = _mz(z, 'a', ['src', 8, 'vClass', 1], [], e, s, gg);
            _(fEV, oHV);
            var cFV = _v();
            _(fEV, cFV);
            if (_oz(z, 10, e, s, gg)) {
                cFV.wxVkey = 1;
                var cIV = _n('v');
                _rz(z, cIV, 'class', 11, e, s, gg);
                var oJV = _mz(z, 'button', ['bindtap', 12, 'class', 1], [], e, s, gg);
                var lKV = _oz(z, 14, e, s, gg);
                _(oJV, lKV);
                _(cIV, oJV);
                var aLV = _n('text');
                _rz(z, aLV, 'class', 15, e, s, gg);
                var tMV = _oz(z, 16, e, s, gg);
                _(aLV, tMV);
                _(cIV, aLV);
                _(cFV, cIV);
            }
            var hGV = _v();
            _(fEV, hGV);
            if (_oz(z, 17, e, s, gg)) {
                hGV.wxVkey = 1;
                var eNV = _n('v');
                _rz(z, eNV, 'class', 18, e, s, gg);
                var bOV = _mz(
                    z,
                    'textarea',
                    ['disableDefaultPadding', -1, 'bindblur', 19, 'bindfocus', 1, 'class', 2, 'cursorSpacing', 3, 'placeholder', 4, 'value', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(eNV, bOV);
                var oPV = _n('v');
                _rz(z, oPV, 'class', 25, e, s, gg);
                var xQV = _mz(z, 'v', ['bindtap', 26, 'class', 1], [], e, s, gg);
                var oRV = _oz(z, 28, e, s, gg);
                _(xQV, oRV);
                _(oPV, xQV);
                var fSV = _mz(z, 'v', ['bindtap', 29, 'class', 1], [], e, s, gg);
                var cTV = _oz(z, 31, e, s, gg);
                _(fSV, cTV);
                _(oPV, fSV);
                _(eNV, oPV);
                _(hGV, eNV);
            }
            cFV.wxXCkey = 1;
            hGV.wxXCkey = 1;
            _(oDV, fEV);
            var hUV = _n('v');
            _rz(z, hUV, 'class', 32, e, s, gg);
            _(oDV, hUV);
            var oVV = _n('v');
            _rz(z, oVV, 'class', 33, e, s, gg);
            var cWV = _n('v');
            _rz(z, cWV, 'class', 34, e, s, gg);
            var oXV = _oz(z, 35, e, s, gg);
            _(cWV, oXV);
            _(oVV, cWV);
            var lYV = _n('v');
            _rz(z, lYV, 'class', 36, e, s, gg);
            var aZV = _mz(
                z,
                'input',
                ['bindfocus', 37, 'bindinput', 1, 'class', 2, 'cursorSpacing', 3, 'id', 4, 'placeholder', 5, 'placeholderStyle', 6, 'value', 7],
                [],
                e,
                s,
                gg
            );
            _(lYV, aZV);
            _(oVV, lYV);
            _(oDV, oVV);
            var t1V = _n('v');
            _rz(z, t1V, 'class', 45, e, s, gg);
            var e2V = _n('v');
            _rz(z, e2V, 'class', 46, e, s, gg);
            var b3V = _oz(z, 47, e, s, gg);
            _(e2V, b3V);
            _(t1V, e2V);
            var o4V = _n('v');
            _rz(z, o4V, 'class', 48, e, s, gg);
            var x5V = _mz(
                z,
                'input',
                ['bindfocus', 49, 'bindinput', 1, 'class', 2, 'cursorSpacing', 3, 'id', 4, 'placeholder', 5, 'placeholderStyle', 6, 'type', 7, 'value', 8],
                [],
                e,
                s,
                gg
            );
            _(o4V, x5V);
            _(t1V, o4V);
            _(oDV, t1V);
            var o6V = _n('v');
            _rz(z, o6V, 'class', 58, e, s, gg);
            var f7V = _n('v');
            _rz(z, f7V, 'class', 59, e, s, gg);
            var c8V = _oz(z, 60, e, s, gg);
            _(f7V, c8V);
            _(o6V, f7V);
            var h9V = _n('v');
            _rz(z, h9V, 'class', 61, e, s, gg);
            var o0V = _mz(z, 'v', ['catchtap', 62, 'class', 1], [], e, s, gg);
            var cAW = _n('v');
            _rz(z, cAW, 'class', 64, e, s, gg);
            var oBW = _v();
            _(cAW, oBW);
            if (_oz(z, 65, e, s, gg)) {
                oBW.wxVkey = 1;
                var aDW = _n('v');
                _rz(z, aDW, 'class', 66, e, s, gg);
                var tEW = _n('text');
                _rz(z, tEW, 'class', 67, e, s, gg);
                var eFW = _oz(z, 68, e, s, gg);
                _(tEW, eFW);
                _(aDW, tEW);
                var bGW = _n('text');
                _rz(z, bGW, 'class', 69, e, s, gg);
                var oHW = _oz(z, 70, e, s, gg);
                _(bGW, oHW);
                _(aDW, bGW);
                var xIW = _n('text');
                _rz(z, xIW, 'class', 71, e, s, gg);
                var oJW = _oz(z, 72, e, s, gg);
                _(xIW, oJW);
                _(aDW, xIW);
                _(oBW, aDW);
                var lCW = _v();
                _(oBW, lCW);
                if (_oz(z, 73, e, s, gg)) {
                    lCW.wxVkey = 1;
                    var fKW = _n('v');
                    _rz(z, fKW, 'class', 74, e, s, gg);
                    var cLW = _oz(z, 75, e, s, gg);
                    _(fKW, cLW);
                    _(lCW, fKW);
                }
                lCW.wxXCkey = 1;
            } else {
                oBW.wxVkey = 2;
                var hMW = _n('v');
                _rz(z, hMW, 'class', 76, e, s, gg);
                var oNW = _oz(z, 77, e, s, gg);
                _(hMW, oNW);
                _(oBW, hMW);
            }
            oBW.wxXCkey = 1;
            _(o0V, cAW);
            var cOW = _n('v');
            _rz(z, cOW, 'class', 78, e, s, gg);
            _(o0V, cOW);
            _(h9V, o0V);
            _(o6V, h9V);
            _(oDV, o6V);
            var oPW = _n('v');
            _rz(z, oPW, 'class', 79, e, s, gg);
            var lQW = _n('v');
            _rz(z, lQW, 'class', 80, e, s, gg);
            var aRW = _oz(z, 81, e, s, gg);
            _(lQW, aRW);
            _(oPW, lQW);
            var tSW = _n('v');
            _rz(z, tSW, 'class', 82, e, s, gg);
            var eTW = _n('v');
            _rz(z, eTW, 'class', 83, e, s, gg);
            var bUW = _n('v');
            _rz(z, bUW, 'class', 84, e, s, gg);
            var oVW = _mz(
                z,
                'textarea',
                [
                    'autoHeight',
                    -1,
                    'disableDefaultPadding',
                    -1,
                    'fixed',
                    -1,
                    'bindblur',
                    85,
                    'bindfocus',
                    1,
                    'bindinput',
                    2,
                    'class',
                    3,
                    'cursorSpacing',
                    4,
                    'disabled',
                    5,
                    'id',
                    6,
                    'placeholder',
                    7,
                    'placeholderStyle',
                    8,
                    'value',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(bUW, oVW);
            _(eTW, bUW);
            var xWW = _n('v');
            _rz(z, xWW, 'class', 95, e, s, gg);
            var oXW = _n('v');
            _rz(z, oXW, 'class', 96, e, s, gg);
            var fYW = _v();
            _(oXW, fYW);
            if (_oz(z, 97, e, s, gg)) {
                fYW.wxVkey = 1;
                var cZW = _mz(z, 'v', ['catchtap', 98, 'class', 1], [], e, s, gg);
                _(fYW, cZW);
            }
            fYW.wxXCkey = 1;
            _(xWW, oXW);
            var h1W = _mz(z, 'v', ['catchtap', 100, 'class', 1], [], e, s, gg);
            var o2W = _n('v');
            _rz(z, o2W, 'class', 102, e, s, gg);
            _(h1W, o2W);
            var c3W = _n('v');
            _rz(z, c3W, 'class', 103, e, s, gg);
            var o4W = _oz(z, 104, e, s, gg);
            _(c3W, o4W);
            _(h1W, c3W);
            _(xWW, h1W);
            _(eTW, xWW);
            _(tSW, eTW);
            _(oPW, tSW);
            _(oDV, oPW);
            _(xCV, oDV);
            _(oBV, xCV);
            var l5W = _n('v');
            _rz(z, l5W, 'class', 105, e, s, gg);
            var a6W = _mz(z, 'v', ['catchtap', 106, 'class', 1, 'data-impr-time', 2], [], e, s, gg);
            var t7W = _oz(z, 109, e, s, gg);
            _(a6W, t7W);
            _(l5W, a6W);
            var e8W = _n('t');
            _(l5W, e8W);
            _(oBV, l5W);
            _(bAV, oBV);
            _(r, bAV);
            var b9W = _n('v');
            _rz(z, b9W, 'class', 110, e, s, gg);
            var o0W = _n('v');
            _rz(z, o0W, 'class', 111, e, s, gg);
            var xAX = _n('v');
            _rz(z, xAX, 'class', 112, e, s, gg);
            var oBX = _mz(z, 'v', ['catchtap', 113, 'class', 1], [], e, s, gg);
            var fCX = _oz(z, 115, e, s, gg);
            _(oBX, fCX);
            _(xAX, oBX);
            var cDX = _mz(z, 'v', ['catchtap', 116, 'class', 1], [], e, s, gg);
            var hEX = _oz(z, 118, e, s, gg);
            _(cDX, hEX);
            _(xAX, cDX);
            _(o0W, xAX);
            var oFX = _mz(z, 'picker-view', ['bindchange', 119, 'class', 1, 'indicatorStyle', 2, 'value', 3], [], e, s, gg);
            var cGX = _n('picker-view-column');
            var oHX = _v();
            _(cGX, oHX);
            var lIX = function (tKX, aJX, eLX, gg) {
                var oNX = _n('v');
                _rz(z, oNX, 'style', 125, tKX, aJX, gg);
                var xOX = _oz(z, 126, tKX, aJX, gg);
                _(oNX, xOX);
                _(eLX, oNX);
                return eLX;
            };
            oHX.wxXCkey = 2;
            _2z(z, 123, lIX, e, s, gg, oHX, 'item', 'index', 'regionId');
            _(oFX, cGX);
            var oPX = _n('picker-view-column');
            var fQX = _v();
            _(oPX, fQX);
            var cRX = function (oTX, hSX, cUX, gg) {
                var lWX = _n('v');
                _rz(z, lWX, 'style', 129, oTX, hSX, gg);
                var aXX = _oz(z, 130, oTX, hSX, gg);
                _(lWX, aXX);
                _(cUX, lWX);
                return cUX;
            };
            fQX.wxXCkey = 2;
            _2z(z, 127, cRX, e, s, gg, fQX, 'item', 'index', 'regionId');
            _(oFX, oPX);
            var tYX = _n('picker-view-column');
            var eZX = _v();
            _(tYX, eZX);
            var b1X = function (x3X, o2X, o4X, gg) {
                var c6X = _n('v');
                _rz(z, c6X, 'style', 133, x3X, o2X, gg);
                var h7X = _oz(z, 134, x3X, o2X, gg);
                _(c6X, h7X);
                _(o4X, c6X);
                return o4X;
            };
            eZX.wxXCkey = 2;
            _2z(z, 131, b1X, e, s, gg, eZX, 'item', 'index', 'regionId');
            _(oFX, tYX);
            _(o0W, oFX);
            _(b9W, o0W);
            _(r, b9W);
            var o8X = _mz(z, 'p', ['bind:close', 135, 'show', 1, 'title', 2], [], e, s, gg);
            var c9X = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 138, 'slot', 1], [], e, s, gg);
            var o0X = _v();
            _(c9X, o0X);
            var lAY = function (tCY, aBY, eDY, gg) {
                var oFY = _mz(z, 'v', ['catchtap', 143, 'class', 1, 'data-index', 2], [], tCY, aBY, gg);
                var xGY = _n('v');
                _rz(z, xGY, 'class', 146, tCY, aBY, gg);
                var oHY = _oz(z, 147, tCY, aBY, gg);
                _(xGY, oHY);
                _(oFY, xGY);
                var fIY = _n('v');
                _rz(z, fIY, 'class', 148, tCY, aBY, gg);
                var cJY = _oz(z, 149, tCY, aBY, gg);
                _(fIY, cJY);
                _(oFY, fIY);
                _(eDY, oFY);
                return eDY;
            };
            o0X.wxXCkey = 2;
            _2z(z, 141, lAY, e, s, gg, o0X, 'item', 'index', 'address');
            var hKY = _n('t');
            _(c9X, hKY);
            _(o8X, c9X);
            _(r, o8X);
            var oLY = _mz(z, 'v', ['catchtouchmove', 150, 'class', 1], [], e, s, gg);
            var cMY = _n('v');
            _rz(z, cMY, 'class', 152, e, s, gg);
            var oNY = _n('v');
            _rz(z, oNY, 'class', 153, e, s, gg);
            var lOY = _oz(z, 154, e, s, gg);
            _(oNY, lOY);
            _(cMY, oNY);
            var aPY = _n('v');
            _rz(z, aPY, 'class', 155, e, s, gg);
            var tQY = _mz(z, 'v', ['catchtap', 156, 'class', 1], [], e, s, gg);
            var eRY = _oz(z, 158, e, s, gg);
            _(tQY, eRY);
            _(aPY, tQY);
            var bSY = _mz(z, 'v', ['catchtap', 159, 'class', 1], [], e, s, gg);
            var oTY = _oz(z, 161, e, s, gg);
            _(bSY, oTY);
            _(aPY, bSY);
            _(cMY, aPY);
            _(oLY, cMY);
            _(r, oLY);
            var e0U = _v();
            _(r, e0U);
            if (_oz(z, 162, e, s, gg)) {
                e0U.wxVkey = 1;
                var xUY = _mz(z, 'c', ['bind:close', 163, 'closeType', 1], [], e, s, gg);
                var oVY = _n('v');
                _rz(z, oVY, 'class', 165, e, s, gg);
                var fWY = _n('text');
                _rz(z, fWY, 'class', 166, e, s, gg);
                var cXY = _oz(z, 167, e, s, gg);
                _(fWY, cXY);
                _(oVY, fWY);
                var hYY = _n('text');
                _rz(z, hYY, 'class', 168, e, s, gg);
                var oZY = _oz(z, 169, e, s, gg);
                _(hYY, oZY);
                _(oVY, hYY);
                var c1Y = _mz(z, 'button', ['bindtap', 170, 'class', 1, 'data-pcode', 2], [], e, s, gg);
                var o2Y = _oz(z, 173, e, s, gg);
                _(c1Y, o2Y);
                _(oVY, c1Y);
                var l3Y = _mz(z, 'button', ['bindtap', 174, 'class', 1, 'data-pcode', 2], [], e, s, gg);
                var a4Y = _oz(z, 177, e, s, gg);
                _(l3Y, a4Y);
                _(oVY, l3Y);
                var t5Y = _mz(z, 'text', ['bindtap', 178, 'class', 1, 'data-pcode', 2], [], e, s, gg);
                var e6Y = _oz(z, 181, e, s, gg);
                _(t5Y, e6Y);
                _(oVY, t5Y);
                _(xUY, oVY);
                _(e0U, xUY);
            }
            e0U.wxXCkey = 1;
            e0U.wxXCkey = 3;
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
            var z = gz$gwx7_XC_2_2();
            var o8Y = _n('r');
            _rz(z, o8Y, 'style', 0, e, s, gg);
            var x9Y = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o8Y, x9Y);
            var o0Y = _n('v');
            _rz(z, o0Y, 'class', 2, e, s, gg);
            var fAZ = _v();
            _(o0Y, fAZ);
            if (_oz(z, 3, e, s, gg)) {
                fAZ.wxVkey = 1;
                var oDZ = _n('v');
                _rz(z, oDZ, 'class', 4, e, s, gg);
                var cEZ = _mz(z, 'eg', ['bind:onSearch', 5, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
                _(oDZ, cEZ);
                _(fAZ, oDZ);
                var cBZ = _v();
                _(fAZ, cBZ);
                if (_oz(z, 9, e, s, gg)) {
                    cBZ.wxVkey = 1;
                    var oFZ = _mz(z, 's', ['bind:loadMore', 10, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'rootMargin', 4], [], e, s, gg);
                    var lGZ = _n('v');
                    _rz(z, lGZ, 'class', 15, e, s, gg);
                    var aHZ = _v();
                    _(lGZ, aHZ);
                    var tIZ = function (bKZ, eJZ, oLZ, gg) {
                        var oNZ = _n('v');
                        _rz(z, oNZ, 'class', 18, bKZ, eJZ, gg);
                        var fOZ = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-address', 2], [], bKZ, eJZ, gg);
                        var hQZ = _n('v');
                        _rz(z, hQZ, 'class', 22, bKZ, eJZ, gg);
                        var oRZ = _n('v');
                        var cSZ = _n('text');
                        _rz(z, cSZ, 'class', 23, bKZ, eJZ, gg);
                        var oTZ = _oz(z, 24, bKZ, eJZ, gg);
                        _(cSZ, oTZ);
                        _(oRZ, cSZ);
                        var lUZ = _n('text');
                        _rz(z, lUZ, 'class', 25, bKZ, eJZ, gg);
                        var aVZ = _oz(z, 26, bKZ, eJZ, gg);
                        _(lUZ, aVZ);
                        _(oRZ, lUZ);
                        _(hQZ, oRZ);
                        var tWZ = _n('v');
                        _rz(z, tWZ, 'class', 27, bKZ, eJZ, gg);
                        var eXZ = _oz(z, 28, bKZ, eJZ, gg);
                        _(tWZ, eXZ);
                        _(hQZ, tWZ);
                        _(fOZ, hQZ);
                        var cPZ = _v();
                        _(fOZ, cPZ);
                        if (_oz(z, 29, bKZ, eJZ, gg)) {
                            cPZ.wxVkey = 1;
                            var bYZ = _v();
                            _(cPZ, bYZ);
                            if (_oz(z, 30, bKZ, eJZ, gg)) {
                                bYZ.wxVkey = 1;
                                var oZZ = _n('v');
                                _rz(z, oZZ, 'class', 31, bKZ, eJZ, gg);
                                _(bYZ, oZZ);
                            } else {
                                bYZ.wxVkey = 2;
                                var x1Z = _n('v');
                                _rz(z, x1Z, 'class', 32, bKZ, eJZ, gg);
                                var o2Z = _oz(z, 33, bKZ, eJZ, gg);
                                _(x1Z, o2Z);
                                _(bYZ, x1Z);
                            }
                            bYZ.wxXCkey = 1;
                        }
                        cPZ.wxXCkey = 1;
                        _(oNZ, fOZ);
                        var f3Z = _n('v');
                        _rz(z, f3Z, 'class', 34, bKZ, eJZ, gg);
                        var c4Z = _n('v');
                        _rz(z, c4Z, 'class', 35, bKZ, eJZ, gg);
                        var h5Z = _v();
                        _(c4Z, h5Z);
                        if (_oz(z, 36, bKZ, eJZ, gg)) {
                            h5Z.wxVkey = 1;
                            var o6Z = _n('v');
                            _rz(z, o6Z, 'class', 37, bKZ, eJZ, gg);
                            var c7Z = _oz(z, 38, bKZ, eJZ, gg);
                            _(o6Z, c7Z);
                            _(h5Z, o6Z);
                        } else if (_oz(z, 39, bKZ, eJZ, gg)) {
                            h5Z.wxVkey = 2;
                            var o8Z = _n('v');
                            _rz(z, o8Z, 'class', 40, bKZ, eJZ, gg);
                            var l9Z = _oz(z, 41, bKZ, eJZ, gg);
                            _(o8Z, l9Z);
                            _(h5Z, o8Z);
                        }
                        h5Z.wxXCkey = 1;
                        _(f3Z, c4Z);
                        var a0Z = _n('v');
                        _rz(z, a0Z, 'class', 42, bKZ, eJZ, gg);
                        var tA1 = _mz(z, 'v', ['bindtap', 43, 'class', 1, 'data-delete-address-id', 2, 'data-delete-index', 3], [], bKZ, eJZ, gg);
                        var eB1 = _oz(z, 47, bKZ, eJZ, gg);
                        _(tA1, eB1);
                        _(a0Z, tA1);
                        var bC1 = _mz(z, 'v', ['bindtap', 48, 'class', 1, 'data-index', 2], [], bKZ, eJZ, gg);
                        var oD1 = _oz(z, 51, bKZ, eJZ, gg);
                        _(bC1, oD1);
                        _(a0Z, bC1);
                        _(f3Z, a0Z);
                        _(oNZ, f3Z);
                        _(oLZ, oNZ);
                        return oLZ;
                    };
                    aHZ.wxXCkey = 2;
                    _2z(z, 16, tIZ, e, s, gg, aHZ, 'item', 'index', 'index');
                    _(oFZ, lGZ);
                    _(cBZ, oFZ);
                }
                var hCZ = _v();
                _(fAZ, hCZ);
                if (_oz(z, 52, e, s, gg)) {
                    hCZ.wxVkey = 1;
                    var xE1 = _n('hw');
                    _rz(z, xE1, 'type', 53, e, s, gg);
                    var oF1 = _mz(z, 'v', ['class', 54, 'slot', 1], [], e, s, gg);
                    var fG1 = _mz(z, 'v', ['bindtap', 56, 'class', 1], [], e, s, gg);
                    var cH1 = _n('v');
                    _rz(z, cH1, 'class', 58, e, s, gg);
                    _(fG1, cH1);
                    var hI1 = _oz(z, 59, e, s, gg);
                    _(fG1, hI1);
                    _(oF1, fG1);
                    _(xE1, oF1);
                    _(hCZ, xE1);
                } else {
                    hCZ.wxVkey = 2;
                    var oJ1 = _n('v');
                    _rz(z, oJ1, 'class', 60, e, s, gg);
                    var cK1 = _mz(z, 'bw', ['hintText', 61, 'type', 1], [], e, s, gg);
                    _(oJ1, cK1);
                    _(hCZ, oJ1);
                    var oL1 = _n('hw');
                    _rz(z, oL1, 'type', 63, e, s, gg);
                    var lM1 = _mz(z, 'v', ['class', 64, 'slot', 1], [], e, s, gg);
                    var aN1 = _mz(z, 'v', ['bindtap', 66, 'class', 1], [], e, s, gg);
                    var tO1 = _n('v');
                    _rz(z, tO1, 'class', 68, e, s, gg);
                    _(aN1, tO1);
                    var eP1 = _oz(z, 69, e, s, gg);
                    _(aN1, eP1);
                    _(lM1, aN1);
                    _(oL1, lM1);
                    _(hCZ, oL1);
                }
                cBZ.wxXCkey = 1;
                cBZ.wxXCkey = 3;
                hCZ.wxXCkey = 1;
                hCZ.wxXCkey = 3;
                hCZ.wxXCkey = 3;
            }
            fAZ.wxXCkey = 1;
            fAZ.wxXCkey = 3;
            _(o8Y, o0Y);
            var bQ1 = _mz(z, 'iz', ['bind:editAddrInvalid', 70, 'bind:saveAddrSuc', 1, 'btnText', 2, 'id', 3], [], e, s, gg);
            _(o8Y, bQ1);
            var oR1 = _n('an');
            _rz(z, oR1, 'id', 74, e, s, gg);
            _(o8Y, oR1);
            _(r, o8Y);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx7_XC_2';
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
    $gwx7_XC_2();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/$/cu.wxml'] = [$gwx7_XC_2, './packageToB/$/cu.wxml'];
} else {
    __wxAppCode__['packageToB/$/cu.wxml'] = $gwx7_XC_2('./packageToB/$/cu.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/addressManage/addressManage.wxml'] = [$gwx7_XC_2, './packageToB/pages/addressManage/addressManage.wxml'];
} else {
    __wxAppCode__['packageToB/pages/addressManage/addressManage.wxml'] = $gwx7_XC_2('./packageToB/pages/addressManage/addressManage.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/$/cu.wxss'] = setCssToHead(
        [
            'wx-button,wx-button::after{border:none;border-radius:0}\n.',
            [1],
            'xb{color:#9c9c9c}\n.',
            [1],
            'xc{background-color:#ededed;width:100%}\n.',
            [1],
            'scroll-container{max-height:calc(80vh - ',
            [0, 108],
            ' - ',
            [0, 138],
            ')}\n.',
            [1],
            'xd{background-color:#fff;color:#151516;font-size:0;line-height:1;width:100%}\n.',
            [1],
            'xd .',
            [1],
            'xe{align-items:center;display:flex;overflow:hidden;padding:',
            [0, 26],
            ' ',
            [0, 32],
            ';position:relative;white-space:nowrap;width:100%}\n.',
            [1],
            'xd .',
            [1],
            'xe:after{background-color:rgba(0,0,0,.03);bottom:0;content:"";height:1px;left:',
            [0, 32],
            ';position:absolute;right:0}\n.',
            [1],
            'xd .',
            [1],
            'xe:last-of-type::after{opacity:0}\n.',
            [1],
            'xd .',
            [1],
            'xe .',
            [1],
            'xf{color:#151516;flex-shrink:0;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';width:',
            [0, 160],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe .',
            [1],
            'xg{flex-grow:1;overflow:hidden}\n.',
            [1],
            'xd .',
            [1],
            'xe .',
            [1],
            'xg wx-input{color:#58595b;display:block;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';width:100%}\n.',
            [1],
            'xd .',
            [1],
            'xe .',
            [1],
            'xg .',
            [1],
            'xh{color:red}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xi{align-items:flex-start;display:flex}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xi .',
            [1],
            'xg .',
            [1],
            'xj{display:flex;width:100%}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xi .',
            [1],
            'xg .',
            [1],
            'xj .',
            [1],
            'xk{color:#58595b;flex-grow:1;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xi .',
            [1],
            'xg .',
            [1],
            'xj .',
            [1],
            'xk .',
            [1],
            'xl{margin-left:',
            [0, 20],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xi .',
            [1],
            'xg .',
            [1],
            'xj .',
            [1],
            'xk .',
            [1],
            'xm{color:#ff6722}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xi .',
            [1],
            'xg .',
            [1],
            'xj .',
            [1],
            'xk .',
            [1],
            'xn{color:#ff6722;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xi .',
            [1],
            'xg .',
            [1],
            'xj .',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;flex-shrink:0;height:',
            [0, 42],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo{align-items:flex-start;display:flex;padding:',
            [0, 32],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp{display:flex;width:100%}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp .',
            [1],
            'xq{flex-grow:1;overflow:hidden}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp .',
            [1],
            'xq,.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp .',
            [1],
            'xq wx-textarea{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';min-height:',
            [0, 90],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp .',
            [1],
            'xq wx-textarea{display:block;height:auto;margin-top:',
            [0, 4],
            ';width:100%}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp .',
            [1],
            'xr{display:flex;flex-shrink:0;margin-left:',
            [0, 20],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp .',
            [1],
            'xr .',
            [1],
            'xs{border-radius:100%;height:',
            [0, 36],
            ';margin-top:',
            [0, 8],
            ';text-align:center;width:',
            [0, 36],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp .',
            [1],
            'xr .',
            [1],
            'xs .',
            [1],
            'xt{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ffa0.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';position:relative;width:',
            [0, 32],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp .',
            [1],
            'xr .',
            [1],
            'xs .',
            [1],
            'xt:after{bottom:',
            [0, -8],
            ';content:"";left:',
            [0, -15],
            ';position:absolute;right:',
            [0, -15],
            ';top:',
            [0, -8],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp .',
            [1],
            'xr .',
            [1],
            'xu{align-items:center;display:flex;flex-direction:column;margin-left:',
            [0, 30],
            ';margin-top:',
            [0, 6],
            ';position:relative}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp .',
            [1],
            'xr .',
            [1],
            'xu .',
            [1],
            'xv{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9c58.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp .',
            [1],
            'xr .',
            [1],
            'xu .',
            [1],
            'xw{color:#58595b;font-size:',
            [0, 24],
            ';line-height:',
            [0, 34],
            '}\n.',
            [1],
            'xd .',
            [1],
            'xe.',
            [1],
            'xo .',
            [1],
            'xg .',
            [1],
            'xp .',
            [1],
            'xr .',
            [1],
            'xu:after{bottom:',
            [0, -6],
            ';content:"";left:',
            [0, -15],
            ';position:absolute;right:',
            [0, -15],
            ';top:',
            [0, -6],
            '}\n.',
            [1],
            'fe{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            ';width:100%;z-index:10000}\n.',
            [1],
            'fe .',
            [1],
            'x4{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:100%}\n.',
            [1],
            'x5{background-color:initial;height:100vh;left:0;position:fixed;top:0;transform:translateY(100%);width:100%}\n.',
            [1],
            'x5,.',
            [1],
            'x5.',
            [1],
            'h4{z-index:9999}\n.',
            [1],
            'x5.',
            [1],
            'h4{background-color:rgba(0,0,0,.5);transform:translateY(0)}\n.',
            [1],
            'x6{background-color:#fff;bottom:-350px;position:fixed;width:100%;z-index:9999}\n.',
            [1],
            'x7{height:190px}\n.',
            [1],
            'x7,.',
            [1],
            'x_{font-size:',
            [0, 34],
            ';width:100%}\n.',
            [1],
            'x_{background-color:#fff;max-height:80vh}\n.',
            [1],
            'x-{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';line-height:',
            [0, 46],
            '}\n.',
            [1],
            'x-,.',
            [1],
            'ya{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ya{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'yb{border-bottom:1px solid #ececec;margin-left:',
            [0, 32],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 26],
            ' 0;position:relative}\n.',
            [1],
            'yc{background-color:#f5f5f5;overflow:hidden;width:100%}\n.',
            [1],
            'yc .',
            [1],
            'yd{color:#999;float:left}\n.',
            [1],
            'yc .',
            [1],
            'yd,.',
            [1],
            'yc .',
            [1],
            'ye{font-size:16px;padding:17px 27px}\n.',
            [1],
            'yc .',
            [1],
            'ye{color:#09bb07;float:right}\n.',
            [1],
            'yf{bottom:0!important}\n.',
            [1],
            'yg{bottom:-100vh!important}\n.',
            [1],
            'yh{height:100vh;position:fixed;top:100vh;transition:top .3s ease-in-out;width:100%;z-index:9999}\n.',
            [1],
            'yi{top:0}\n.',
            [1],
            'yj{top:100vh}\n.',
            [1],
            'yk{background-color:#fff;border-top-left-radius:',
            [0, 14],
            ';border-top-right-radius:',
            [0, 14],
            ';bottom:0;height:',
            [0, 544],
            ';padding:',
            [0, 82],
            ' ',
            [0, 40],
            ' 0;position:absolute;width:100%}\n.',
            [1],
            'yk .',
            [1],
            't{color:#141415;font-size:',
            [0, 42],
            ';line-height:',
            [0, 70],
            ';padding:0 ',
            [0, 35],
            ';text-align:center}\n.',
            [1],
            'yk .',
            [1],
            'z{align-items:center;display:flex;justify-content:space-between;margin-top:',
            [0, 110],
            '}\n.',
            [1],
            'yk .',
            [1],
            'yl{border-radius:',
            [0, 8],
            ';font-size:',
            [0, 34],
            ';line-height:',
            [0, 88],
            ';text-align:center;width:',
            [0, 320],
            '}\n.',
            [1],
            'yk .',
            [1],
            'ym{background-color:#ececec;color:#07ae56}\n.',
            [1],
            'yk .',
            [1],
            'yn{background-color:#05c160;color:#fff}\n.',
            [1],
            'yp{margin-bottom:',
            [0, 30],
            ';margin-left:auto;margin-right:auto;padding-top:',
            [0, 30],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'yp .',
            [1],
            'yq{height:',
            [0, 70],
            ';width:100%}\n.',
            [1],
            'yp .',
            [1],
            'yr,.',
            [1],
            'yp .',
            [1],
            'ys{background:#f7f7f7;border-radius:0 0 4px 4px;height:',
            [0, 226],
            ';width:100%}\n.',
            [1],
            'yp .',
            [1],
            'yr{align-items:center;display:flex;flex-direction:column;justify-content:center}\n.',
            [1],
            'yp .',
            [1],
            'yr .',
            [1],
            'yt{background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 26],
            ';height:',
            [0, 60],
            ';margin-bottom:',
            [0, 20],
            '}\n.',
            [1],
            'yp .',
            [1],
            'yr .',
            [1],
            'gr{color:#9c9c9c;font-size:',
            [0, 26],
            '}\n.',
            [1],
            'yp .',
            [1],
            'ys .',
            [1],
            'yu{color:#58595b;font-size:',
            [0, 26],
            ';height:',
            [0, 152],
            ';line-height:',
            [0, 38],
            ';padding:',
            [0, 20],
            ';width:100%}\n.',
            [1],
            'yp .',
            [1],
            'ys .',
            [1],
            'yv{justify-content:flex-end;margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'yp .',
            [1],
            'ys .',
            [1],
            'yv,.',
            [1],
            'yp .',
            [1],
            'ys .',
            [1],
            'yv .',
            [1],
            'btn{align-items:center;display:flex}\n.',
            [1],
            'yp .',
            [1],
            'ys .',
            [1],
            'yv .',
            [1],
            'btn{border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';justify-content:center;line-height:1;min-width:',
            [0, 100],
            ';padding:0 ',
            [0, 12],
            '}\n.',
            [1],
            'yp .',
            [1],
            'ys .',
            [1],
            'yv .',
            [1],
            'btn:not(:last-child){margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'yp .',
            [1],
            'ys .',
            [1],
            'yv .',
            [1],
            'btn.',
            [1],
            'yw{border:1px solid rgba(7,193,96,.5);color:#07c160}\n.',
            [1],
            'yx{align-items:center;background-color:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;padding-bottom:',
            [0, 48],
            ';padding-top:',
            [0, 48],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'yx .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:500;margin-bottom:',
            [0, 10],
            '}\n.',
            [1],
            'yx .',
            [1],
            'jz{color:#58595b;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'yx .',
            [1],
            'yy,.',
            [1],
            'yx .',
            [1],
            'yz{border-radius:',
            [0, 8],
            ';font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:',
            [0, 500],
            '}\n.',
            [1],
            'yx .',
            [1],
            'yy{background:#07c160;color:#fff;margin-top:',
            [0, 30],
            '}\n.',
            [1],
            'yx .',
            [1],
            'yy,.',
            [1],
            'yx .',
            [1],
            'yz{margin-bottom:',
            [0, 30],
            '}\n.',
            [1],
            'yx .',
            [1],
            'yz{background-color:#fff;border:1px solid rgba(7,193,96,.5);color:#07c160}\n.',
            [1],
            'yx .',
            [1],
            'y0{color:#9c9c9c;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'y1{background:#f5f5f5;height:',
            [0, 24],
            ';width:100vw}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/$/cu.wxss:1:1631)',
        {
            path: './packageToB/$/cu.wxss'
        }
    );
    __wxAppCode__['packageToB/pages/addressManage/addressManage.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a68{padding-bottom:calc(',
            [0, 138],
            ' + env(safe-area-inset-bottom))}\n.',
            [1],
            'a68 .',
            [1],
            't7{border-bottom:1px solid #f4f4f4}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item{background-color:#fff;width:100%}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item,.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item:not(:last-child){margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'u5{align-items:center;border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';color:#151516;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';justify-content:center;line-height:1;width:',
            [0, 84],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'dd{align-items:center;display:flex;padding:',
            [0, 28],
            ' ',
            [0, 32],
            ' ',
            [0, 30],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'dd .',
            [1],
            'bml{flex-grow:1}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'dd .',
            [1],
            'bml .',
            [1],
            'j2{font-size:',
            [0, 32],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'dd .',
            [1],
            'bml .',
            [1],
            'f4k{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:1;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'dd .',
            [1],
            'bml .',
            [1],
            'e4i{color:#151516;font-size:',
            [0, 28],
            ';line-height:',
            [0, 37],
            ';margin:',
            [0, 16],
            ' 0 ',
            [0, -7],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'dd .',
            [1],
            'bnh{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e515.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;flex-shrink:0;height:',
            [0, 48],
            ';margin-left:',
            [0, 32],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'dd .',
            [1],
            'u5{flex-shrink:0;margin-left:',
            [0, 52],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'f4o{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            ' ',
            [0, 2],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'f4o .',
            [1],
            'left .',
            [1],
            'f4p{color:#9c9c9c;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'f4o .',
            [1],
            'left .',
            [1],
            'f4q{color:var(--theme-color-green,#07c160);font-size:',
            [0, 24],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'f4o .',
            [1],
            'right{align-items:center;display:flex}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'f4o .',
            [1],
            'right .',
            [1],
            'u5{flex-shrink:0}\n.',
            [1],
            'a68 .',
            [1],
            'a_3 .',
            [1],
            'item .',
            [1],
            'f4o .',
            [1],
            'right .',
            [1],
            'u5:not(:last-child){margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'a9p{margin-top:',
            [0, 270],
            ';padding:',
            [0, 70],
            ' 0;position:relative}\n.',
            [1],
            'a68 .',
            [1],
            'hk{align-items:center;background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 90],
            ';margin:auto;text-align:center;width:',
            [0, 702],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'hk .',
            [1],
            'dsy{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/38fd.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 38],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'a68 .',
            [1],
            'ha{padding:',
            [0, 24],
            '}\n'
        ],
        undefined,
        {
            path: './packageToB/pages/addressManage/addressManage.wxss'
        }
    );
}
