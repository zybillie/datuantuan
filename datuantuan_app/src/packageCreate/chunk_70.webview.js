$gwx10_XC_68 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_68 || [];
        function gz$gwx10_XC_68_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_68_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_68_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_68_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isModify']],
                        [1, '编辑'],
                        [1, '新增']
                    ],
                    [3, '实物奖品']
                ]);
                Z([3, 'b11']);
                Z([3, 't']);
                Z([3, '填写奖品信息']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isModify']]
                ]);
                Z([3, 'handleGoToGoodsLibrary']);
                Z([3, 'ea9']);
                Z([3, '从商品库选择']);
                Z([3, 'd6z']);
                Z([3, 'xe']);
                Z([3, 'boe']);
                Z([3, '名称']);
                Z([3, 'dok']);
                Z([3, '*']);
                Z([3, 'c2w']);
                Z([3, 'handleEditBlurByKey']);
                Z([3, 'handleEditInputByKey']);
                Z([3, 'a_e']);
                Z([3, 'goodsName']);
                Z([[6], [[7], [3, 'confirmDialogConfig']], [3, 'visible']]);
                Z([3, '请输入商品名称']);
                Z([3, 'c']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsName']]);
                Z([3, 'gw']);
                Z([3, 'changeShowSelectCategoryPanel']);
                Z([[7], [3, 'canPassQualification']]);
                Z([[7], [3, 'qualificationCheckType']]);
                Z([[7], [3, 'missingQualificationAuditing']]);
                Z([[7], [3, 'qualificationMsg']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'showCategoryName']]);
                Z(z[10]);
                Z(z[11]);
                Z([3, '商品描述']);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z([3, 'c2y']);
                Z([3, '10']);
                Z([3, 'goodsDesc']);
                Z([[7], [3, 'maxlength']]);
                Z([3, '请输入商品描述']);
                Z([3, 'color: #9c9c9c']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsDesc']]);
                Z([3, 'xe dp5']);
                Z([3, 'c_a']);
                Z([3, 'a9s']);
                Z([3, '商品图片 ']);
                Z([3, 'dp9']);
                Z([a, [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'galleryUrl']], [3, 'length']]]);
                Z([3, 'dp8']);
                Z([3, '/9']);
                Z([3, 'handleAddImage']);
                Z([3, 'handleChangeImage']);
                Z([3, 'handleDeleteGallery']);
                Z([3, 'handleGalleryUrlChange']);
                Z([1, 5]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'galleryUrl']]);
                Z([1, 24]);
                Z([3, 'doe']);
                Z([3, 'dod']);
                Z([1, 6]);
                Z([1, 118]);
                Z(z[62]);
                Z([1, 9]);
                Z(z[44]);
                Z(z[45]);
                Z(z[46]);
                Z([3, '商品视频 ']);
                Z(z[48]);
                Z([a, [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'videoList']], [3, 'length']]]);
                Z(z[50]);
                Z([3, '/1']);
                Z(z[62]);
                Z(z[62]);
                Z([3, 'appendVideoByUnique']);
                Z([3, 'handleDeleteVideo']);
                Z([[7], [3, 'isPlaying']]);
                Z([[6], [[6], [[7], [3, 'goodsInfo']], [3, 'videoList']], [1, 0]]);
                Z([1, 2]);
                Z(z[10]);
                Z(z[11]);
                Z([3, '原价']);
                Z([3, 'dz8']);
                Z([3, '(¥)']);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z([1, 10]);
                Z([3, 'priceInYuan']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'priceInYuan']]);
                Z([3, 'input']);
                Z(z[18]);
                Z([3, '请输入原价']);
                Z(z[42]);
                Z([3, 'width: 100%']);
                Z([3, 'typing']);
                Z([3, 'digit']);
                Z([3, 'xe ea_']);
                Z(z[11]);
                Z([3, '兑换优惠']);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
                Z([3, 'ea-']);
                Z([3, 'bvw']);
                Z([3, '用']);
                Z([3, 'ckq']);
                Z(z[16]);
                Z(z[17]);
                Z(z[90]);
                Z([3, 'costPoints']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'costPoints']]);
                Z(z[93]);
                Z(z[18]);
                Z([3, '请输入']);
                Z(z[42]);
                Z(z[97]);
                Z(z[98]);
                Z([3, 'number']);
                Z([3, '积分']);
                Z([3, 'handleCouponAmountYuanClick']);
                Z([
                    a,
                    [3, 'bvw '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isModify']],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([3, '抵扣']);
                Z(z[109]);
                Z([[7], [3, 'isModify']]);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'couponAmountYuan']]]);
                Z(z[16]);
                Z(z[17]);
                Z(z[90]);
                Z([3, 'couponAmountYuan']);
                Z(z[127]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'couponAmountYuan']]);
                Z(z[93]);
                Z(z[18]);
                Z(z[117]);
                Z(z[42]);
                Z(z[97]);
                Z(z[98]);
                Z(z[99]);
                Z([3, '元']);
                Z([[12], [[6], [[7], [3, 'pointGoodsEditUtil']], [3, 'getRuleDesc']], [[5], [[7], [3, 'rulePreview']]]]);
                Z([3, 'eba']);
                Z([3, ' 团员可使用 ']);
                Z([a, [[12], [[6], [[7], [3, 'pointGoodsEditUtil']], [3, 'getRuleDesc']], [[5], [[7], [3, 'rulePreview']]]]]);
                Z([3, ' 兑换 ']);
                Z([3, 'xe ebb']);
                Z(z[11]);
                Z([3, '库存']);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
                Z([3, 'ebc']);
                Z(z[16]);
                Z(z[17]);
                Z(z[90]);
                Z([3, 'prizeQuantity']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'prizeQuantity']]);
                Z(z[93]);
                Z(z[18]);
                Z([3, '请输入库存']);
                Z(z[42]);
                Z(z[97]);
                Z(z[98]);
                Z(z[121]);
                Z(z[127]);
                Z([3, 'ebd']);
                Z([
                    a,
                    [3, ' 已兑换'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'exchangedQuantity']],
                    [3, '件，可发放'],
                    [
                        [2, '||'],
                        [
                            [2, '-'],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'prizeQuantity']],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'exchangedQuantity']]
                        ],
                        [1, 0]
                    ],
                    [3, '件 ']
                ]);
                Z([[7], [3, 'isChargeByWeight']]);
                Z(z[10]);
                Z(z[11]);
                Z([3, '重量']);
                Z(z[83]);
                Z([3, '(kg)']);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z(z[90]);
                Z([3, 'weightInKg']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'weightInKg']]);
                Z(z[93]);
                Z(z[18]);
                Z([3, '含包装，不填默认为0']);
                Z(z[42]);
                Z(z[97]);
                Z(z[98]);
                Z(z[99]);
                Z(z[10]);
                Z(z[11]);
                Z([3, '使用期限']);
                Z(z[13]);
                Z(z[14]);
                Z([3, 'handleEditPhysicalAvailablePeriod']);
                Z([a, [3, 'c2w '], z[124][2]]);
                Z(z[127]);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'physicalAvailablePeriod']]]);
                Z(z[16]);
                Z(z[17]);
                Z(z[90]);
                Z([3, 'physicalAvailablePeriod']);
                Z(z[127]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'physicalAvailablePeriod']]);
                Z(z[93]);
                Z(z[18]);
                Z([3, '请输入期限']);
                Z(z[42]);
                Z(z[98]);
                Z(z[99]);
                Z([3, '天内']);
                Z(z[10]);
                Z(z[11]);
                Z([3, '上架时间']);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'prizeStartTime']]);
                Z([3, 'dd']);
                Z([3, 'onPrizeStartTimeChange']);
                Z([3, '#58595b']);
                Z([3, 'goodsInfo.prizeStartTime']);
                Z([[7], [3, 'defaultStartTime']]);
                Z(z[217]);
                Z(z[22]);
                Z([3, '请输入上架时间']);
                Z([3, 'd']);
                Z([[6], [[7], [3, 'goodsPropTemplateList']], [3, 'length']]);
                Z([3, 'drv']);
                Z([3, 'gt']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'categoryInfo']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'isDroneRegulatedGoods']]);
                Z([[7], [3, 'goodsPropDataMp']]);
                Z([[7], [3, 'goodsPropTemplateList']]);
                Z([3, 'goods-property-list']);
                Z([3, '152']);
                Z([3, 'tl']);
                Z([3, 'handleSubmit']);
                Z([3, 'btn']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isModify']],
                        [1, '保存'],
                        [1, '确认添加']
                    ]
                ]);
                Z([3, 'gs']);
                Z([3, 'gq']);
                Z(z[230]);
                Z([[7], [3, 'categoryScene']]);
                Z([[7], [3, 'showSelectCategoryPanel']]);
                Z([[7], [3, 'subActivityType']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_68_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_68_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_68 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_68 = true;
        var x = ['./packageCreate/pages/pointGoodsEdit/pointGoodsEdit.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_68_1();
            var cD6G = _n('r');
            _rz(z, cD6G, 'style', 0, e, s, gg);
            var oF6G = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cD6G, oF6G);
            var cG6G = _n('v');
            _rz(z, cG6G, 'class', 2, e, s, gg);
            var lI6G = _n('v');
            _rz(z, lI6G, 'class', 3, e, s, gg);
            var aJ6G = _oz(z, 4, e, s, gg);
            _(lI6G, aJ6G);
            _(cG6G, lI6G);
            var oH6G = _v();
            _(cG6G, oH6G);
            if (_oz(z, 5, e, s, gg)) {
                oH6G.wxVkey = 1;
                var tK6G = _mz(z, 'v', ['bindtap', 6, 'class', 1], [], e, s, gg);
                var eL6G = _oz(z, 8, e, s, gg);
                _(tK6G, eL6G);
                _(oH6G, tK6G);
            }
            oH6G.wxXCkey = 1;
            _(cD6G, cG6G);
            var bM6G = _n('v');
            _rz(z, bM6G, 'class', 9, e, s, gg);
            var xO6G = _n('v');
            _rz(z, xO6G, 'class', 10, e, s, gg);
            var oP6G = _n('v');
            _rz(z, oP6G, 'class', 11, e, s, gg);
            var fQ6G = _n('text');
            var cR6G = _oz(z, 12, e, s, gg);
            _(fQ6G, cR6G);
            _(oP6G, fQ6G);
            var hS6G = _n('text');
            _rz(z, hS6G, 'class', 13, e, s, gg);
            var oT6G = _oz(z, 14, e, s, gg);
            _(hS6G, oT6G);
            _(oP6G, hS6G);
            _(xO6G, oP6G);
            var cU6G = _n('v');
            _rz(z, cU6G, 'class', 15, e, s, gg);
            var oV6G = _mz(
                z,
                'input',
                ['bindblur', 16, 'bindinput', 1, 'class', 2, 'data-edit-key', 3, 'disabled', 4, 'placeholder', 5, 'placeholderClass', 6, 'value', 7],
                [],
                e,
                s,
                gg
            );
            _(cU6G, oV6G);
            _(xO6G, cU6G);
            _(bM6G, xO6G);
            var lW6G = _mz(
                z,
                'li',
                [
                    'bind:handleCheck',
                    24,
                    'bind:select',
                    1,
                    'canPassQualification',
                    2,
                    'checkType',
                    3,
                    'missingQualificationAuditing',
                    4,
                    'qualificationMsg',
                    5,
                    'showCategoryName',
                    6
                ],
                [],
                e,
                s,
                gg
            );
            _(bM6G, lW6G);
            var aX6G = _n('v');
            _rz(z, aX6G, 'class', 31, e, s, gg);
            var tY6G = _n('v');
            _rz(z, tY6G, 'class', 32, e, s, gg);
            var eZ6G = _oz(z, 33, e, s, gg);
            _(tY6G, eZ6G);
            _(aX6G, tY6G);
            var b16G = _n('v');
            _rz(z, b16G, 'class', 34, e, s, gg);
            var o26G = _mz(
                z,
                'textarea',
                [
                    'autoHeight',
                    -1,
                    'disableDefaultPadding',
                    -1,
                    'bindblur',
                    35,
                    'bindinput',
                    1,
                    'class',
                    2,
                    'cursorSpacing',
                    3,
                    'data-edit-key',
                    4,
                    'maxlength',
                    5,
                    'placeholder',
                    6,
                    'placeholderStyle',
                    7,
                    'value',
                    8
                ],
                [],
                e,
                s,
                gg
            );
            _(b16G, o26G);
            _(aX6G, b16G);
            _(bM6G, aX6G);
            var x36G = _n('v');
            _rz(z, x36G, 'class', 44, e, s, gg);
            var o46G = _n('v');
            _rz(z, o46G, 'class', 45, e, s, gg);
            var f56G = _n('v');
            _rz(z, f56G, 'class', 46, e, s, gg);
            var c66G = _oz(z, 47, e, s, gg);
            _(f56G, c66G);
            var h76G = _n('text');
            _rz(z, h76G, 'class', 48, e, s, gg);
            var o86G = _oz(z, 49, e, s, gg);
            _(h76G, o86G);
            _(f56G, h76G);
            var c96G = _n('text');
            _rz(z, c96G, 'class', 50, e, s, gg);
            var o06G = _oz(z, 51, e, s, gg);
            _(c96G, o06G);
            _(f56G, c96G);
            _(o46G, f56G);
            _(x36G, o46G);
            var lA7G = _mz(
                z,
                'ee',
                [
                    'bind:addImage',
                    52,
                    'bind:changeImage',
                    1,
                    'bind:deleteGallery',
                    2,
                    'bind:onGalleryUrlChange',
                    3,
                    'countOneLine',
                    4,
                    'galleryUrl',
                    5,
                    'grap',
                    6,
                    'imgClass',
                    7,
                    'itemClass',
                    8,
                    'itemBorderRadius',
                    9,
                    'itemHeight',
                    10,
                    'itemWidth',
                    11,
                    'length',
                    12
                ],
                [],
                e,
                s,
                gg
            );
            _(x36G, lA7G);
            _(bM6G, x36G);
            var aB7G = _n('v');
            _rz(z, aB7G, 'class', 65, e, s, gg);
            var tC7G = _n('v');
            _rz(z, tC7G, 'class', 66, e, s, gg);
            var eD7G = _n('v');
            _rz(z, eD7G, 'class', 67, e, s, gg);
            var bE7G = _oz(z, 68, e, s, gg);
            _(eD7G, bE7G);
            var oF7G = _n('text');
            _rz(z, oF7G, 'class', 69, e, s, gg);
            var xG7G = _oz(z, 70, e, s, gg);
            _(oF7G, xG7G);
            _(eD7G, oF7G);
            var oH7G = _n('text');
            _rz(z, oH7G, 'class', 71, e, s, gg);
            var fI7G = _oz(z, 72, e, s, gg);
            _(oH7G, fI7G);
            _(eD7G, oH7G);
            _(tC7G, eD7G);
            _(aB7G, tC7G);
            var cJ7G = _mz(z, 'hv', ['addHeight', 73, 'addWidth', 1, 'bind:add', 2, 'bind:onDelete', 3, 'isPlaying', 4, 'itemContent', 5, 'videoType', 6], [], e, s, gg);
            _(aB7G, cJ7G);
            _(bM6G, aB7G);
            var hK7G = _n('v');
            _rz(z, hK7G, 'class', 80, e, s, gg);
            var oL7G = _n('v');
            _rz(z, oL7G, 'class', 81, e, s, gg);
            var cM7G = _n('text');
            var oN7G = _oz(z, 82, e, s, gg);
            _(cM7G, oN7G);
            _(oL7G, cM7G);
            var lO7G = _n('text');
            _rz(z, lO7G, 'class', 83, e, s, gg);
            var aP7G = _oz(z, 84, e, s, gg);
            _(lO7G, aP7G);
            _(oL7G, lO7G);
            var tQ7G = _n('text');
            _rz(z, tQ7G, 'class', 85, e, s, gg);
            var eR7G = _oz(z, 86, e, s, gg);
            _(tQ7G, eR7G);
            _(oL7G, tQ7G);
            _(hK7G, oL7G);
            var bS7G = _n('v');
            _rz(z, bS7G, 'class', 87, e, s, gg);
            var oT7G = _mz(
                z,
                'f3',
                [
                    'data-need-preview',
                    -1,
                    'focus',
                    -1,
                    'bindblur',
                    88,
                    'bindinput',
                    1,
                    'cursorSpacing',
                    2,
                    'data-edit-key',
                    3,
                    'initValue',
                    4,
                    'inputType',
                    5,
                    'inputareaClass',
                    6,
                    'placeholder',
                    7,
                    'placeholderStyle',
                    8,
                    'style',
                    9,
                    'switchType',
                    10,
                    'type',
                    11
                ],
                [],
                e,
                s,
                gg
            );
            _(bS7G, oT7G);
            _(hK7G, bS7G);
            _(bM6G, hK7G);
            var xU7G = _n('v');
            _rz(z, xU7G, 'class', 100, e, s, gg);
            var oV7G = _n('v');
            _rz(z, oV7G, 'class', 101, e, s, gg);
            var fW7G = _n('text');
            var cX7G = _oz(z, 102, e, s, gg);
            _(fW7G, cX7G);
            _(oV7G, fW7G);
            var hY7G = _n('text');
            _rz(z, hY7G, 'class', 103, e, s, gg);
            var oZ7G = _oz(z, 104, e, s, gg);
            _(hY7G, oZ7G);
            _(oV7G, hY7G);
            _(xU7G, oV7G);
            var c17G = _n('v');
            _rz(z, c17G, 'class', 105, e, s, gg);
            var l37G = _n('v');
            _rz(z, l37G, 'class', 106, e, s, gg);
            var a47G = _n('v');
            _rz(z, a47G, 'class', 107, e, s, gg);
            var t57G = _n('text');
            var e67G = _oz(z, 108, e, s, gg);
            _(t57G, e67G);
            _(a47G, t57G);
            var b77G = _n('v');
            _rz(z, b77G, 'class', 109, e, s, gg);
            var o87G = _mz(
                z,
                'f3',
                [
                    'data-need-preview',
                    -1,
                    'focus',
                    -1,
                    'bindblur',
                    110,
                    'bindinput',
                    1,
                    'cursorSpacing',
                    2,
                    'data-edit-key',
                    3,
                    'initValue',
                    4,
                    'inputType',
                    5,
                    'inputareaClass',
                    6,
                    'placeholder',
                    7,
                    'placeholderStyle',
                    8,
                    'style',
                    9,
                    'switchType',
                    10,
                    'type',
                    11
                ],
                [],
                e,
                s,
                gg
            );
            _(b77G, o87G);
            _(a47G, b77G);
            var x97G = _n('text');
            var o07G = _oz(z, 122, e, s, gg);
            _(x97G, o07G);
            _(a47G, x97G);
            _(l37G, a47G);
            var fA8G = _mz(z, 'v', ['bindtap', 123, 'class', 1], [], e, s, gg);
            var cB8G = _n('text');
            var hC8G = _oz(z, 125, e, s, gg);
            _(cB8G, hC8G);
            _(fA8G, cB8G);
            var oD8G = _n('v');
            _rz(z, oD8G, 'class', 126, e, s, gg);
            var cE8G = _v();
            _(oD8G, cE8G);
            if (_oz(z, 127, e, s, gg)) {
                cE8G.wxVkey = 1;
                var oF8G = _n('text');
                var lG8G = _oz(z, 128, e, s, gg);
                _(oF8G, lG8G);
                _(cE8G, oF8G);
            } else {
                cE8G.wxVkey = 2;
                var aH8G = _mz(
                    z,
                    'f3',
                    [
                        'data-need-preview',
                        -1,
                        'focus',
                        -1,
                        'bindblur',
                        129,
                        'bindinput',
                        1,
                        'cursorSpacing',
                        2,
                        'data-edit-key',
                        3,
                        'disabled',
                        4,
                        'initValue',
                        5,
                        'inputType',
                        6,
                        'inputareaClass',
                        7,
                        'placeholder',
                        8,
                        'placeholderStyle',
                        9,
                        'style',
                        10,
                        'switchType',
                        11,
                        'type',
                        12
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(cE8G, aH8G);
            }
            cE8G.wxXCkey = 1;
            cE8G.wxXCkey = 3;
            _(fA8G, oD8G);
            var tI8G = _n('text');
            var eJ8G = _oz(z, 142, e, s, gg);
            _(tI8G, eJ8G);
            _(fA8G, tI8G);
            _(l37G, fA8G);
            _(c17G, l37G);
            var o27G = _v();
            _(c17G, o27G);
            if (_oz(z, 143, e, s, gg)) {
                o27G.wxVkey = 1;
                var bK8G = _n('v');
                _rz(z, bK8G, 'class', 144, e, s, gg);
                var oL8G = _oz(z, 145, e, s, gg);
                _(bK8G, oL8G);
                var xM8G = _n('text');
                var oN8G = _oz(z, 146, e, s, gg);
                _(xM8G, oN8G);
                _(bK8G, xM8G);
                var fO8G = _oz(z, 147, e, s, gg);
                _(bK8G, fO8G);
                _(o27G, bK8G);
            }
            o27G.wxXCkey = 1;
            _(xU7G, c17G);
            _(bM6G, xU7G);
            var cP8G = _n('v');
            _rz(z, cP8G, 'class', 148, e, s, gg);
            var hQ8G = _n('v');
            _rz(z, hQ8G, 'class', 149, e, s, gg);
            var oR8G = _n('text');
            var cS8G = _oz(z, 150, e, s, gg);
            _(oR8G, cS8G);
            _(hQ8G, oR8G);
            var oT8G = _n('text');
            _rz(z, oT8G, 'class', 151, e, s, gg);
            var lU8G = _oz(z, 152, e, s, gg);
            _(oT8G, lU8G);
            _(hQ8G, oT8G);
            _(cP8G, hQ8G);
            var aV8G = _n('v');
            _rz(z, aV8G, 'class', 153, e, s, gg);
            var eX8G = _n('v');
            _rz(z, eX8G, 'class', 154, e, s, gg);
            var bY8G = _mz(
                z,
                'f3',
                [
                    'data-force-render',
                    -1,
                    'focus',
                    -1,
                    'bindblur',
                    155,
                    'bindinput',
                    1,
                    'cursorSpacing',
                    2,
                    'data-edit-key',
                    3,
                    'initValue',
                    4,
                    'inputType',
                    5,
                    'inputareaClass',
                    6,
                    'placeholder',
                    7,
                    'placeholderStyle',
                    8,
                    'style',
                    9,
                    'switchType',
                    10,
                    'type',
                    11
                ],
                [],
                e,
                s,
                gg
            );
            _(eX8G, bY8G);
            _(aV8G, eX8G);
            var tW8G = _v();
            _(aV8G, tW8G);
            if (_oz(z, 167, e, s, gg)) {
                tW8G.wxVkey = 1;
                var oZ8G = _n('v');
                _rz(z, oZ8G, 'class', 168, e, s, gg);
                var x18G = _oz(z, 169, e, s, gg);
                _(oZ8G, x18G);
                _(tW8G, oZ8G);
            }
            tW8G.wxXCkey = 1;
            _(cP8G, aV8G);
            _(bM6G, cP8G);
            var oN6G = _v();
            _(bM6G, oN6G);
            if (_oz(z, 170, e, s, gg)) {
                oN6G.wxVkey = 1;
                var o28G = _n('v');
                _rz(z, o28G, 'class', 171, e, s, gg);
                var f38G = _n('v');
                _rz(z, f38G, 'class', 172, e, s, gg);
                var c48G = _n('text');
                var h58G = _oz(z, 173, e, s, gg);
                _(c48G, h58G);
                _(f38G, c48G);
                var o68G = _n('text');
                _rz(z, o68G, 'class', 174, e, s, gg);
                var c78G = _oz(z, 175, e, s, gg);
                _(o68G, c78G);
                _(f38G, o68G);
                _(o28G, f38G);
                var o88G = _n('v');
                _rz(z, o88G, 'class', 176, e, s, gg);
                var l98G = _mz(
                    z,
                    'f3',
                    [
                        'data-need-preview',
                        -1,
                        'focus',
                        -1,
                        'bindblur',
                        177,
                        'bindinput',
                        1,
                        'cursorSpacing',
                        2,
                        'data-edit-key',
                        3,
                        'initValue',
                        4,
                        'inputType',
                        5,
                        'inputareaClass',
                        6,
                        'placeholder',
                        7,
                        'placeholderStyle',
                        8,
                        'style',
                        9,
                        'switchType',
                        10,
                        'type',
                        11
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(o88G, l98G);
                _(o28G, o88G);
                _(oN6G, o28G);
            }
            var a08G = _n('v');
            _rz(z, a08G, 'class', 189, e, s, gg);
            var tA9G = _n('v');
            _rz(z, tA9G, 'class', 190, e, s, gg);
            var eB9G = _n('text');
            var bC9G = _oz(z, 191, e, s, gg);
            _(eB9G, bC9G);
            _(tA9G, eB9G);
            var oD9G = _n('text');
            _rz(z, oD9G, 'class', 192, e, s, gg);
            var xE9G = _oz(z, 193, e, s, gg);
            _(oD9G, xE9G);
            _(tA9G, oD9G);
            _(a08G, tA9G);
            var oF9G = _mz(z, 'v', ['bindtap', 194, 'class', 1], [], e, s, gg);
            var fG9G = _v();
            _(oF9G, fG9G);
            if (_oz(z, 196, e, s, gg)) {
                fG9G.wxVkey = 1;
                var cH9G = _n('text');
                var hI9G = _oz(z, 197, e, s, gg);
                _(cH9G, hI9G);
                _(fG9G, cH9G);
            } else {
                fG9G.wxVkey = 2;
                var oJ9G = _mz(
                    z,
                    'f3',
                    [
                        'data-need-preview',
                        -1,
                        'focus',
                        -1,
                        'bindblur',
                        198,
                        'bindinput',
                        1,
                        'cursorSpacing',
                        2,
                        'data-edit-key',
                        3,
                        'disabled',
                        4,
                        'initValue',
                        5,
                        'inputType',
                        6,
                        'inputareaClass',
                        7,
                        'placeholder',
                        8,
                        'placeholderStyle',
                        9,
                        'switchType',
                        10,
                        'type',
                        11
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(fG9G, oJ9G);
            }
            var cK9G = _n('text');
            var oL9G = _oz(z, 210, e, s, gg);
            _(cK9G, oL9G);
            _(oF9G, cK9G);
            fG9G.wxXCkey = 1;
            fG9G.wxXCkey = 3;
            _(a08G, oF9G);
            _(bM6G, a08G);
            var lM9G = _n('v');
            _rz(z, lM9G, 'class', 211, e, s, gg);
            var aN9G = _n('v');
            _rz(z, aN9G, 'class', 212, e, s, gg);
            var tO9G = _n('text');
            var eP9G = _oz(z, 213, e, s, gg);
            _(tO9G, eP9G);
            _(aN9G, tO9G);
            var bQ9G = _n('text');
            _rz(z, bQ9G, 'class', 214, e, s, gg);
            var oR9G = _oz(z, 215, e, s, gg);
            _(bQ9G, oR9G);
            _(aN9G, bQ9G);
            _(lM9G, aN9G);
            var xS9G = _n('v');
            _rz(z, xS9G, 'class', 216, e, s, gg);
            var oT9G = _v();
            _(xS9G, oT9G);
            if (_oz(z, 217, e, s, gg)) {
                oT9G.wxVkey = 1;
                var fU9G = _n('v');
                _rz(z, fU9G, 'class', 218, e, s, gg);
                var cV9G = _mz(z, 'g3', ['bind:change', 219, 'customTextColor', 1, 'data-path', 2, 'startTime', 3, 'value', 4], [], e, s, gg);
                _(fU9G, cV9G);
                _(oT9G, fU9G);
            } else {
                oT9G.wxVkey = 2;
                var hW9G = _n('v');
                _rz(z, hW9G, 'class', 224, e, s, gg);
                var oX9G = _oz(z, 225, e, s, gg);
                _(hW9G, oX9G);
                _(oT9G, hW9G);
            }
            var cY9G = _n('v');
            _rz(z, cY9G, 'class', 226, e, s, gg);
            _(xS9G, cY9G);
            oT9G.wxXCkey = 1;
            oT9G.wxXCkey = 3;
            _(lM9G, xS9G);
            _(bM6G, lM9G);
            oN6G.wxXCkey = 1;
            oN6G.wxXCkey = 3;
            _(cD6G, bM6G);
            var hE6G = _v();
            _(cD6G, hE6G);
            if (_oz(z, 227, e, s, gg)) {
                hE6G.wxVkey = 1;
                var oZ9G = _n('v');
                _rz(z, oZ9G, 'class', 228, e, s, gg);
                var l19G = _mz(
                    z,
                    'lg',
                    ['bind:changeGoodsPropSelect', 229, 'categoryInfo', 1, 'disabled', 2, 'goodsPropDataMp', 3, 'goodsPropTemplateList', 4, 'id', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(oZ9G, l19G);
                _(hE6G, oZ9G);
            }
            var a29G = _n('t');
            _rz(z, a29G, 'deltaHeight', 235, e, s, gg);
            _(cD6G, a29G);
            var t39G = _n('v');
            _rz(z, t39G, 'class', 236, e, s, gg);
            var e49G = _mz(z, 'v', ['bindtap', 237, 'class', 1], [], e, s, gg);
            var b59G = _oz(z, 239, e, s, gg);
            _(e49G, b59G);
            _(t39G, e49G);
            var o69G = _n('t');
            _(t39G, o69G);
            _(cD6G, t39G);
            var x79G = _mz(z, 'lh', ['bind:close', 240, 'bind:select', 1, 'categoryInfo', 2, 'categoryScene', 3, 'show', 4, 'subActivityType', 5], [], e, s, gg);
            _(cD6G, x79G);
            var o89G = _n('an');
            _rz(z, o89G, 'id', 246, e, s, gg);
            _(cD6G, o89G);
            hE6G.wxXCkey = 1;
            hE6G.wxXCkey = 3;
            _(r, cD6G);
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
                g = '$gwx10_XC_68';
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
    $gwx10_XC_68();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/pointGoodsEdit/pointGoodsEdit.wxml'] = [$gwx10_XC_68, './packageCreate/pages/pointGoodsEdit/pointGoodsEdit.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/pointGoodsEdit/pointGoodsEdit.wxml'] = $gwx10_XC_68('./packageCreate/pages/pointGoodsEdit/pointGoodsEdit.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/pointGoodsEdit/pointGoodsEdit.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'b11{align-items:center;background-color:#fff;display:flex;height:',
            [0, 94],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'b11 .',
            [1],
            't{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700}\n.',
            [1],
            'b11 .',
            [1],
            'ea9{align-items:center;border:1px solid var(--theme-color-green,#07c160);border-radius:',
            [0, 4],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 42],
            ';justify-content:center;line-height:1;width:',
            [0, 172],
            '}\n.',
            [1],
            'drv{background:#fff;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'd6z{background-color:#fff;width:100%}\n.',
            [1],
            'd6z .',
            [1],
            'xe{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;font-size:',
            [0, 30],
            ';justify-content:flex-start;line-height:',
            [0, 44],
            ';min-height:',
            [0, 92],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'd6z .',
            [1],
            'xe .',
            [1],
            'boe{color:#151516;flex-shrink:0;width:',
            [0, 176],
            '}\n.',
            [1],
            'd6z .',
            [1],
            'xe .',
            [1],
            'boe .',
            [1],
            'dz8{font-size:',
            [0, 24],
            '}\n.',
            [1],
            'd6z .',
            [1],
            'xe .',
            [1],
            'boe .',
            [1],
            'dok{color:#ff6722;font-size:',
            [0, 28],
            ';margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'd6z .',
            [1],
            'xe .',
            [1],
            'c2w{align-items:center;color:#58595b;display:flex;flex-grow:1;justify-content:space-between;position:relative}\n.',
            [1],
            'd6z .',
            [1],
            'xe .',
            [1],
            'c2w .',
            [1],
            'dd{flex-grow:1}\n.',
            [1],
            'd6z .',
            [1],
            'xe .',
            [1],
            'c2w .',
            [1],
            'c{color:#9c9c9c}\n.',
            [1],
            'd6z .',
            [1],
            'xe .',
            [1],
            'c2w .',
            [1],
            'a_e{width:100%}\n.',
            [1],
            'd6z .',
            [1],
            'xe .',
            [1],
            'c2w .',
            [1],
            'c2y{max-height:',
            [0, 450],
            ';width:100%}\n.',
            [1],
            'd6z .',
            [1],
            'xe .',
            [1],
            'c2w.',
            [1],
            'b{color:#9c9c9c}\n.',
            [1],
            'd6z .',
            [1],
            'dp5{display:block;padding-bottom:',
            [0, 34],
            '}\n.',
            [1],
            'd6z .',
            [1],
            'dp5 .',
            [1],
            'a9s,.',
            [1],
            'd6z .',
            [1],
            'dp5 .',
            [1],
            'c_a{align-items:center;display:flex}\n.',
            [1],
            'd6z .',
            [1],
            'dp5 .',
            [1],
            'c_a{justify-content:space-between;margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'd6z .',
            [1],
            'dp5 .',
            [1],
            'c_a .',
            [1],
            'dp8{color:#9c9c9c;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'd6z .',
            [1],
            'dp5 .',
            [1],
            'c_a .',
            [1],
            'dp9{color:#58595b;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'd6z .',
            [1],
            'dp5 .',
            [1],
            'dod,.',
            [1],
            'd6z .',
            [1],
            'dp5 .',
            [1],
            'doe{height:',
            [0, 118],
            ';width:',
            [0, 118],
            '}\n.',
            [1],
            'd6z .',
            [1],
            'ea_{align-items:flex-start}\n.',
            [1],
            'd6z .',
            [1],
            'ea_ .',
            [1],
            'boe{line-height:',
            [0, 66],
            '}\n.',
            [1],
            'd6z .',
            [1],
            'ea_ .',
            [1],
            'c2w{align-items:flex-start;flex-direction:column;width:100%}\n.',
            [1],
            'd6z .',
            [1],
            'ea_ .',
            [1],
            'c2w .',
            [1],
            'ea-{align-items:center;display:flex;justify-content:space-between;width:100%}\n.',
            [1],
            'd6z .',
            [1],
            'ea_ .',
            [1],
            'c2w .',
            [1],
            'ea- .',
            [1],
            'bvw{align-items:center;border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 8],
            ';display:flex;height:',
            [0, 66],
            ';overflow:hidden;padding:0 ',
            [0, 16],
            ';width:',
            [0, 248],
            '}\n.',
            [1],
            'd6z .',
            [1],
            'ea_ .',
            [1],
            'c2w .',
            [1],
            'ea- .',
            [1],
            'bvw wx-text{flex-shrink:0}\n.',
            [1],
            'd6z .',
            [1],
            'ea_ .',
            [1],
            'c2w .',
            [1],
            'ea- .',
            [1],
            'bvw .',
            [1],
            'ckq{flex-grow:1;margin:0 ',
            [0, 8],
            ';overflow:hidden}\n.',
            [1],
            'd6z .',
            [1],
            'ea_ .',
            [1],
            'c2w .',
            [1],
            'ea- .',
            [1],
            'bvw.',
            [1],
            'b{color:#9c9c9c}\n.',
            [1],
            'd6z .',
            [1],
            'ea_ .',
            [1],
            'c2w .',
            [1],
            'eba{line-height:1;margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'd6z .',
            [1],
            'ea_ .',
            [1],
            'c2w .',
            [1],
            'eba wx-text{color:#ff6722}\n.',
            [1],
            'd6z .',
            [1],
            'ebb{align-items:flex-start}\n.',
            [1],
            'd6z .',
            [1],
            'ebb .',
            [1],
            'boe{line-height:',
            [0, 46],
            '}\n.',
            [1],
            'd6z .',
            [1],
            'ebb .',
            [1],
            'c2w{align-items:flex-start;flex-direction:column;width:100%}\n.',
            [1],
            'd6z .',
            [1],
            'ebb .',
            [1],
            'c2w .',
            [1],
            'ebc{line-height:',
            [0, 46],
            ';width:100%}\n.',
            [1],
            'd6z .',
            [1],
            'ebb .',
            [1],
            'c2w .',
            [1],
            'ebd{color:#9c9c9c;font-size:',
            [0, 30],
            ';line-height:1;margin-top:',
            [0, 4],
            '}\n.',
            [1],
            'tl{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;right:0;z-index:99}\n.',
            [1],
            'tl .',
            [1],
            'btn{align-items:center;background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/pointGoodsEdit/pointGoodsEdit.wxss:1:2086)',
        {
            path: './packageCreate/pages/pointGoodsEdit/pointGoodsEdit.wxss'
        }
    );
}
