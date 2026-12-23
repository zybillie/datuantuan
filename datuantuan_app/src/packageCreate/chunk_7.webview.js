$gwx10_XC_67 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_67 || [];
        function gz$gwx10_XC_67_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_67_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'a1e '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showPCLinkPrompt']],
                        [1, 'a1h'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'tabBarList']]);
                Z([3, 'tabKey']);
                Z([3, 'changeTab']);
                Z([
                    a,
                    [3, 'a1f '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'tabKey']],
                            [[7], [3, 'selectTabKey']]
                        ],
                        [1, 'a1g'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'tabKey']]);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'value']], [3, ' ']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_67_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_1;
        }
        function gz$gwx10_XC_67_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_67_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleChoose']);
                Z([
                    a,
                    [3, 'a0v '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'info']], [3, 'existInChainStatus']],
                        [1, 'hpe'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'highLight']],
                        [1, 'ajo'],
                        [1, '']
                    ]
                ]);
                Z([3, 'left']);
                Z([3, 'vr']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'GOODS_MATERIAL_TYPE']], [3, 'SYNCHRONIZE']],
                        [[6], [[7], [3, 'info']], [3, 'goodsMaterialType']]
                    ],
                    [[6], [[7], [3, 'info']], [3, 'existInChainStatus']]
                ]);
                Z([[6], [[7], [3, 'choosedGoodsListMap']], [[6], [[7], [3, 'info']], [3, 'materialId']]]);
                Z([3, 'right']);
                Z([3, 'gk']);
                Z([3, 'a0w']);
                Z([3, 'sk']);
                Z([3, 'aspectFill']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'info']], [3, 'goodsCover']],
                        [[6], [[6], [[7], [3, 'info']], [3, 'imageUrls']], [1, 0]]
                    ],
                    [[7], [3, 'defaultGoodsImg']]
                ]);
                Z([[6], [[7], [3, 'info']], [3, 'existInChainStatus']]);
                Z([3, 'dpi']);
                Z([a, [[6], [[7], [3, 'info']], [3, 'existInChainStatus']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'GOODS_MATERIAL_TYPE']], [3, 'SYNCHRONIZE']],
                    [[6], [[7], [3, 'info']], [3, 'goodsMaterialType']]
                ]);
                Z([3, 'hpa']);
                Z([3, '库存同步']);
                Z([3, 'dd']);
                Z([[6], [[7], [3, 'info']], [3, 'goodsName']]);
                Z([3, 'j2']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'info']], [3, 'goodsName']],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'info']], [3, 'skuInfoList']]);
                Z([3, 'dsl']);
                Z(z[22]);
                Z([3, 'index']);
                Z([3, 'd9d']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'parentName']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'parentName']],
                        [1, '默认规格']
                    ]
                ]);
                Z([3, 'd-_']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'parentName']], [3, '：']]);
                Z([3, 'ag5']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'specs']]]);
                Z([3, 'agp']);
                Z([
                    a,
                    [3, '库存：'],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'info']], [3, 'quantityType']],
                            [1, 1]
                        ],
                        [1, '不限'],
                        [
                            [2, '||'],
                            [[6], [[7], [3, 'info']], [3, 'totalQuantity']],
                            [1, 0]
                        ]
                    ]
                ]);
                Z(z[15]);
                Z([3, 'hpb']);
                Z([
                    a,
                    [3, '可售库存：'],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'info']], [3, 'quantityType']],
                            [1, 1]
                        ],
                        [1, '不限'],
                        [
                            [2, '||'],
                            [[6], [[7], [3, 'info']], [3, 'remainQuantity']],
                            [1, 0]
                        ]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'info']], [3, 'quantityType']],
                        [1, 1]
                    ],
                    [
                        [2, '<='],
                        [
                            [2, '||'],
                            [[6], [[7], [3, 'info']], [3, 'remainQuantity']],
                            [1, 0]
                        ],
                        [1, 0]
                    ]
                ]);
                Z([3, 'hpc']);
                Z([3, '该商品已售罄，请及时补充库存']);
                Z([[6], [[7], [3, 'info']], [3, 'hasSoldOutPartSku']]);
                Z(z[38]);
                Z([3, '部分规格已售罄，请及时补充库存']);
                Z([3, 'ct1']);
                Z([3, 'tm']);
                Z([3, 'au_']);
                Z([3, '￥']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'info']], [3, 'minPriceYuan']],
                    [[6], [[7], [3, 'info']], [3, 'maxPriceYuan']]
                ]);
                Z([3, 'ep']);
                Z([a, [[6], [[7], [3, 'info']], [3, 'minPriceYuan']]]);
                Z(z[48]);
                Z([a, z[49][1], [3, '-'], [[6], [[7], [3, 'info']], [3, 'maxPriceYuan']]]);
                Z([[6], [[7], [3, 'info']], [3, 'marketPriceYuan']]);
                Z([3, '_z']);
                Z([a, [[6], [[7], [3, 'info']], [3, 'marketPriceYuan']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'noEditBtns']]
                ]);
                Z([3, 'e1j']);
                Z([3, 'handleCopy']);
                Z([3, 'bm1']);
                Z([3, 'd4']);
                Z([3, '复制']);
                Z([3, 'handleEdit']);
                Z(z[58]);
                Z(z[59]);
                Z([3, '编辑']);
                Z([3, 'handleDelete']);
                Z(z[58]);
                Z(z[59]);
                Z([3, '删除']);
                Z([3, 'hpd']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_67_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_2;
        }
        function gz$gwx10_XC_67_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_67_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'isInit']]);
                Z([
                    a,
                    [3, 'abd '],
                    [
                        [2, '?:'],
                        [[7], [3, 'visible']],
                        [1, ''],
                        [1, 'ae2']
                    ]
                ]);
                Z([3, 'loadData']);
                Z([3, 'bux']);
                Z([[7], [3, 'hasMore']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'visible']],
                    [[7], [3, 'loading']]
                ]);
                Z([3, '#ffffff']);
                Z([[7], [3, 'list']]);
                Z([3, 'materialId']);
                Z([3, 'handleCopyGoods']);
                Z([3, 'handleGoodsChoose']);
                Z([3, 'handleGoodsDelete']);
                Z([3, 'handleGoodsEdit']);
                Z([[7], [3, 'choosedGoodsListMap']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'highLightTarget']],
                    [[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]], [3, 'materialId']]
                ]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]]);
                Z([[7], [3, 'noEditBtns']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_67_3);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_3;
        }
        function gz$gwx10_XC_67_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_67_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '商品库']);
                Z([3, 'with-goods']);
                Z([3, 'd63']);
                Z([a, [3, 'padding-top: '], [[7], [3, 'navBarHeight']], [3, 'px']]);
                Z([3, 'd64']);
                Z([3, 'd65']);
                Z([3, 'd66']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'tabGoodsList']], [[7], [3, 'selectTabIndex']]],
                        [[6], [[6], [[7], [3, 'tabGoodsList']], [[7], [3, 'selectTabIndex']]], [3, 'showSelectAll']]
                    ],
                    [
                        [2, '>'],
                        [[7], [3, 'maxGoodsLimit']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'handleSelectAll']);
                Z([3, 'b-c']);
                Z([[6], [[7], [3, 'selectAllMap']], [[7], [3, 'selectTabKey']]]);
                Z([3, 'dd']);
                Z([a, [3, '全选 ('], [[6], [[7], [3, 'choosedGoodsList']], [3, 'length']], [3, ')']]);
                Z([3, 'ars']);
                Z([
                    [2, '!'],
                    [[7], [3, '$isGroupAdmin']]
                ]);
                Z([3, 'handleGoodsBatchDelete']);
                Z([3, 'd67']);
                Z([3, 'd68']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/ab08a0ce-2fdc-47aa-b9cd-e2a8bcbb1f47.png.slim.png']);
                Z([3, 'd69']);
                Z([3, '批量删除']);
                Z([3, 'handleOpenGroup']);
                Z([
                    a,
                    [3, 'hk '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'choosedGoodsList']], [3, 'length']],
                        [1, ''],
                        [1, 'c3u']
                    ]
                ]);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isBackImport']],
                        [1, '确认选择'],
                        [1, '去开团']
                    ],
                    [3, ' ']
                ]);
                Z([3, 'fo']);
                Z([a, z[4][1], z[4][2], z[4][3]]);
                Z([3, 'd6_']);
                Z([3, 'd6-']);
                Z([3, '如需快速编辑商品，前往电脑端 ktt.pinduoduo.com']);
                Z([3, 'handleCopy']);
                Z([3, 'd7a']);
                Z([3, '复制']);
                Z([3, 'd7b']);
                Z([3, 'handleImportGoods']);
                Z([
                    a,
                    [3, 'btn '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '!'],
                                [[7], [3, 'canImportGoodsNum']]
                            ],
                            [[7], [3, '$isGroupAdmin']]
                        ],
                        [1, 'bk0'],
                        [1, '']
                    ]
                ]);
                Z([3, 'd7c']);
                Z([3, '导入团购/店铺商品']);
                Z([3, 'a1v']);
                Z([a, [3, '('], [[7], [3, 'canImportGoodsNum']], z[13][3]]);
                Z([3, 'handleAddGoods']);
                Z([
                    a,
                    [3, 'akt btn '],
                    [
                        [2, '?:'],
                        [[7], [3, '$isGroupAdmin']],
                        [1, 'bk0'],
                        [1, '']
                    ]
                ]);
                Z([3, 'gp']);
                Z([3, '添加商品']);
                Z([3, 'feeds-list']);
                Z([3, 'sticky-area']);
                Z([3, 'search-wrap']);
                Z([a, [3, 'top: '], z[4][2], z[4][3]]);
                Z([3, 't7']);
                Z([3, 'background:rgba(0, 0, 0, 0.03);font-size: 28rpx;']);
                Z([3, 'trySearch']);
                Z([3, 'aea']);
                Z([3, '搜索商品名称']);
                Z([3, 'color: #9C9C9C']);
                Z([3, 'flex: 1']);
                Z(z[15]);
                Z([3, 'handManageTab']);
                Z([3, 'd7d']);
                Z([3, 'd7e']);
                Z([3, 'bkp']);
                Z([3, '管理分类']);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'd7i']);
                Z([3, 'showQuantitySynchronizeOptions']);
                Z([
                    [2, '==='],
                    [[7], [3, 'synchronizeType']],
                    [[6], [[7], [3, 'SYNCHRONIZE_TYPE']], [3, 'ALL']]
                ]);
                Z([3, '全部商品']);
                Z([
                    [2, '==='],
                    [[7], [3, 'synchronizeType']],
                    [[6], [[7], [3, 'SYNCHRONIZE_TYPE']], [3, 'SYNC']]
                ]);
                Z([3, '库存同步商品']);
                Z([
                    a,
                    [3, 'd '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showQuantitySynchronizeOptions']],
                        [1, 'ccw'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'showQuantitySynchronizeOptions']]);
                Z([3, 'd7j']);
                Z([3, 'handleChangeSynchronize']);
                Z([3, 'a6o']);
                Z([[6], [[7], [3, 'SYNCHRONIZE_TYPE']], [3, 'ALL']]);
                Z(z[65]);
                Z(z[71]);
                Z(z[72]);
                Z([[6], [[7], [3, 'SYNCHRONIZE_TYPE']], [3, 'SYNC']]);
                Z(z[67]);
                Z(z[69]);
                Z(z[61]);
                Z([3, 'd7m']);
                Z(z[63]);
                Z([3, 'd7f']);
                Z([3, 'd7g d7h']);
                Z([3, 'handleChangeTab']);
                Z([[7], [3, 'selectTabKey']]);
                Z([[7], [3, 'tabBarList']]);
                Z([3, 'main-content']);
                Z([3, 'main-content-area content-had-pc-tips']);
                Z([[7], [3, 'tabGoodsList']]);
                Z([3, 'tabKey']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'tabKey']],
                    [[7], [3, 'selectTabKey']]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'hasMore']],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'list']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'handleCopyGoods']);
                Z([3, 'handleGoodsChoose']);
                Z([3, 'handleGoodsDelete']);
                Z([3, 'handleGoodsEdit']);
                Z([3, 'handleLoadData']);
                Z([[7], [3, 'choosedGoodsListMap']]);
                Z([[7], [3, 'goodsMap']]);
                Z([[6], [[7], [3, 'item']], [3, 'hasMore']]);
                Z([[7], [3, 'highLightTarget']]);
                Z([[6], [[7], [3, 'item']], [3, 'list']]);
                Z([[7], [3, 'loading']]);
                Z([[7], [3, '$isGroupAdmin']]);
                Z([[6], [[7], [3, 'item']], [3, 'tabKey']]);
                Z(z[92]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'item']], [3, 'list']], [3, 'length']],
                        [1, 0]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'hasMore']]
                    ]
                ]);
                Z([3, 'd7k']);
                Z([3, 'tt']);
                Z([3, '0']);
                Z([3, 'goods']);
                Z([3, 'dl']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'tabKey']],
                    [[7], [3, 'AllTabKey']]
                ]);
                Z([3, '你的商品库还是空的哦']);
                Z([3, '建好商品库，开团更简单！']);
                Z([3, '该分类暂无商品']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_67_4);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_4;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_67 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_67 = true;
        var x = [
            './packageCreate/$/ep.wxml',
            './packageCreate/pages/goodsLibrary/b/a.wxml',
            './packageCreate/pages/goodsLibrary/c/a.wxml',
            './packageCreate/pages/goodsLibrary/goodsLibrary.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_67_1();
            var lG1G = _n('v');
            _rz(z, lG1G, 'class', 0, e, s, gg);
            var aH1G = _v();
            _(lG1G, aH1G);
            var tI1G = function (bK1G, eJ1G, oL1G, gg) {
                var oN1G = _mz(z, 'v', ['bindtap', 3, 'class', 1, 'data-tab', 2], [], bK1G, eJ1G, gg);
                var fO1G = _oz(z, 6, bK1G, eJ1G, gg);
                _(oN1G, fO1G);
                _(oL1G, oN1G);
                return oL1G;
            };
            aH1G.wxXCkey = 2;
            _2z(z, 1, tI1G, e, s, gg, aH1G, 'item', 'index', 'tabKey');
            _(r, lG1G);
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
            var z = gz$gwx10_XC_67_2();
            var hQ1G = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var oR1G = _n('v');
            _rz(z, oR1G, 'class', 2, e, s, gg);
            var cS1G = _n('v');
            _rz(z, cS1G, 'class', 3, e, s, gg);
            var oT1G = _mz(z, 'm', ['disabled', 4, 'select', 1], [], e, s, gg);
            _(cS1G, oT1G);
            _(oR1G, cS1G);
            _(hQ1G, oR1G);
            var lU1G = _n('v');
            _rz(z, lU1G, 'class', 6, e, s, gg);
            var aV1G = _n('v');
            _rz(z, aV1G, 'class', 7, e, s, gg);
            var tW1G = _n('v');
            _rz(z, tW1G, 'class', 8, e, s, gg);
            var oZ1G = _mz(z, 'j', ['externalClass', 9, 'mode', 1, 'src', 2], [], e, s, gg);
            _(tW1G, oZ1G);
            var eX1G = _v();
            _(tW1G, eX1G);
            if (_oz(z, 12, e, s, gg)) {
                eX1G.wxVkey = 1;
                var x11G = _n('text');
                _rz(z, x11G, 'class', 13, e, s, gg);
                var o21G = _oz(z, 14, e, s, gg);
                _(x11G, o21G);
                _(eX1G, x11G);
            }
            var bY1G = _v();
            _(tW1G, bY1G);
            if (_oz(z, 15, e, s, gg)) {
                bY1G.wxVkey = 1;
                var f31G = _n('v');
                _rz(z, f31G, 'class', 16, e, s, gg);
                var c41G = _oz(z, 17, e, s, gg);
                _(f31G, c41G);
                _(bY1G, f31G);
            }
            eX1G.wxXCkey = 1;
            bY1G.wxXCkey = 1;
            _(aV1G, tW1G);
            var h51G = _n('v');
            _rz(z, h51G, 'class', 18, e, s, gg);
            var o61G = _v();
            _(h51G, o61G);
            if (_oz(z, 19, e, s, gg)) {
                o61G.wxVkey = 1;
                var a01G = _n('v');
                _rz(z, a01G, 'class', 20, e, s, gg);
                var tA2G = _oz(z, 21, e, s, gg);
                _(a01G, tA2G);
                _(o61G, a01G);
            }
            var c71G = _v();
            _(h51G, c71G);
            if (_oz(z, 22, e, s, gg)) {
                c71G.wxVkey = 1;
                var eB2G = _n('v');
                _rz(z, eB2G, 'class', 23, e, s, gg);
                var bC2G = _v();
                _(eB2G, bC2G);
                var oD2G = function (oF2G, xE2G, fG2G, gg) {
                    var hI2G = _n('v');
                    _rz(z, hI2G, 'class', 26, oF2G, xE2G, gg);
                    var oJ2G = _v();
                    _(hI2G, oJ2G);
                    if (_oz(z, 27, oF2G, xE2G, gg)) {
                        oJ2G.wxVkey = 1;
                        var cK2G = _n('text');
                        _rz(z, cK2G, 'class', 28, oF2G, xE2G, gg);
                        var oL2G = _oz(z, 29, oF2G, xE2G, gg);
                        _(cK2G, oL2G);
                        _(oJ2G, cK2G);
                    }
                    var lM2G = _n('text');
                    _rz(z, lM2G, 'class', 30, oF2G, xE2G, gg);
                    var aN2G = _oz(z, 31, oF2G, xE2G, gg);
                    _(lM2G, aN2G);
                    _(hI2G, lM2G);
                    oJ2G.wxXCkey = 1;
                    _(fG2G, hI2G);
                    return fG2G;
                };
                bC2G.wxXCkey = 2;
                _2z(z, 24, oD2G, e, s, gg, bC2G, 'item', 'index', 'index');
                _(c71G, eB2G);
            }
            var tO2G = _n('v');
            _rz(z, tO2G, 'class', 32, e, s, gg);
            var eP2G = _oz(z, 33, e, s, gg);
            _(tO2G, eP2G);
            _(h51G, tO2G);
            var o81G = _v();
            _(h51G, o81G);
            if (_oz(z, 34, e, s, gg)) {
                o81G.wxVkey = 1;
                var oR2G = _n('v');
                _rz(z, oR2G, 'class', 35, e, s, gg);
                var xS2G = _oz(z, 36, e, s, gg);
                _(oR2G, xS2G);
                _(o81G, oR2G);
                var bQ2G = _v();
                _(o81G, bQ2G);
                if (_oz(z, 37, e, s, gg)) {
                    bQ2G.wxVkey = 1;
                    var oT2G = _n('v');
                    _rz(z, oT2G, 'class', 38, e, s, gg);
                    var fU2G = _oz(z, 39, e, s, gg);
                    _(oT2G, fU2G);
                    _(bQ2G, oT2G);
                } else if (_oz(z, 40, e, s, gg)) {
                    bQ2G.wxVkey = 2;
                    var cV2G = _n('v');
                    _rz(z, cV2G, 'class', 41, e, s, gg);
                    var hW2G = _oz(z, 42, e, s, gg);
                    _(cV2G, hW2G);
                    _(bQ2G, cV2G);
                }
                bQ2G.wxXCkey = 1;
            }
            var oX2G = _n('v');
            _rz(z, oX2G, 'class', 43, e, s, gg);
            var cY2G = _n('v');
            _rz(z, cY2G, 'class', 44, e, s, gg);
            var a22G = _n('text');
            _rz(z, a22G, 'class', 45, e, s, gg);
            var t32G = _oz(z, 46, e, s, gg);
            _(a22G, t32G);
            _(cY2G, a22G);
            var oZ2G = _v();
            _(cY2G, oZ2G);
            if (_oz(z, 47, e, s, gg)) {
                oZ2G.wxVkey = 1;
                var e42G = _n('text');
                _rz(z, e42G, 'class', 48, e, s, gg);
                var b52G = _oz(z, 49, e, s, gg);
                _(e42G, b52G);
                _(oZ2G, e42G);
            } else {
                oZ2G.wxVkey = 2;
                var o62G = _n('text');
                _rz(z, o62G, 'class', 50, e, s, gg);
                var x72G = _oz(z, 51, e, s, gg);
                _(o62G, x72G);
                _(oZ2G, o62G);
            }
            var l12G = _v();
            _(cY2G, l12G);
            if (_oz(z, 52, e, s, gg)) {
                l12G.wxVkey = 1;
                var o82G = _n('text');
                _rz(z, o82G, 'class', 53, e, s, gg);
                var f92G = _oz(z, 54, e, s, gg);
                _(o82G, f92G);
                _(l12G, o82G);
            }
            oZ2G.wxXCkey = 1;
            l12G.wxXCkey = 1;
            _(oX2G, cY2G);
            _(h51G, oX2G);
            var l91G = _v();
            _(h51G, l91G);
            if (_oz(z, 55, e, s, gg)) {
                l91G.wxVkey = 1;
                var c02G = _n('v');
                _rz(z, c02G, 'class', 56, e, s, gg);
                var hA3G = _mz(z, 'v', ['catchtap', 57, 'class', 1], [], e, s, gg);
                var oB3G = _n('v');
                _rz(z, oB3G, 'class', 59, e, s, gg);
                var cC3G = _oz(z, 60, e, s, gg);
                _(oB3G, cC3G);
                _(hA3G, oB3G);
                _(c02G, hA3G);
                var oD3G = _mz(z, 'v', ['catchtap', 61, 'class', 1], [], e, s, gg);
                var lE3G = _n('v');
                _rz(z, lE3G, 'class', 63, e, s, gg);
                var aF3G = _oz(z, 64, e, s, gg);
                _(lE3G, aF3G);
                _(oD3G, lE3G);
                _(c02G, oD3G);
                var tG3G = _mz(z, 'v', ['catchtap', 65, 'class', 1], [], e, s, gg);
                var eH3G = _n('v');
                _rz(z, eH3G, 'class', 67, e, s, gg);
                var bI3G = _oz(z, 68, e, s, gg);
                _(eH3G, bI3G);
                _(tG3G, eH3G);
                _(c02G, tG3G);
                _(l91G, c02G);
            } else {
                l91G.wxVkey = 2;
                var oJ3G = _n('v');
                _rz(z, oJ3G, 'class', 69, e, s, gg);
                _(l91G, oJ3G);
            }
            o61G.wxXCkey = 1;
            c71G.wxXCkey = 1;
            o81G.wxXCkey = 1;
            l91G.wxXCkey = 1;
            _(aV1G, h51G);
            _(lU1G, aV1G);
            _(hQ1G, lU1G);
            _(r, hQ1G);
            var xK3G = _n('an');
            _rz(z, xK3G, 'id', 70, e, s, gg);
            _(r, xK3G);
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
            var z = gz$gwx10_XC_67_3();
            var fM3G = _v();
            _(r, fM3G);
            if (_oz(z, 0, e, s, gg)) {
                fM3G.wxVkey = 1;
                var cN3G = _n('v');
                _rz(z, cN3G, 'class', 1, e, s, gg);
                var hO3G = _mz(z, 's', ['bind:loadMore', 2, 'exClsNoMoreClass', 1, 'hasMore', 2, 'loading', 3, 'noMoreBgColor', 4], [], e, s, gg);
                var oP3G = _v();
                _(hO3G, oP3G);
                var cQ3G = function (lS3G, oR3G, aT3G, gg) {
                    var eV3G = _mz(
                        z,
                        'pw',
                        [
                            'bind:onCopy',
                            9,
                            'bind:onGoodsChoose',
                            1,
                            'bind:onGoodsDelete',
                            2,
                            'bind:onGoodsEdit',
                            3,
                            'choosedGoodsListMap',
                            4,
                            'highLight',
                            5,
                            'index',
                            6,
                            'info',
                            7,
                            'noEditBtns',
                            8
                        ],
                        [],
                        lS3G,
                        oR3G,
                        gg
                    );
                    _(aT3G, eV3G);
                    return aT3G;
                };
                oP3G.wxXCkey = 4;
                _2z(z, 7, cQ3G, e, s, gg, oP3G, 'item', 'index', 'materialId');
                _(cN3G, hO3G);
                _(fM3G, cN3G);
            }
            fM3G.wxXCkey = 1;
            fM3G.wxXCkey = 3;
            return r;
        };
        e_[x[2]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[3]] = {};
        var m3 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_67_4();
            var oX3G = _n('r');
            _rz(z, oX3G, 'style', 0, e, s, gg);
            var oZ3G = _n('el');
            _rz(z, oZ3G, 'title', 1, e, s, gg);
            _(oX3G, oZ3G);
            var f13G = _n('v');
            _rz(z, f13G, 'class', 2, e, s, gg);
            var c23G = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
            var h33G = _n('v');
            _rz(z, h33G, 'class', 5, e, s, gg);
            var o43G = _n('v');
            _rz(z, o43G, 'class', 6, e, s, gg);
            var c53G = _n('v');
            _rz(z, c53G, 'class', 7, e, s, gg);
            var o63G = _v();
            _(c53G, o63G);
            if (_oz(z, 8, e, s, gg)) {
                o63G.wxVkey = 1;
                var l73G = _mz(z, 'v', ['bindtap', 9, 'class', 1], [], e, s, gg);
                var a83G = _n('m');
                _rz(z, a83G, 'select', 11, e, s, gg);
                _(l73G, a83G);
                var t93G = _n('v');
                _rz(z, t93G, 'class', 12, e, s, gg);
                var e03G = _oz(z, 13, e, s, gg);
                _(t93G, e03G);
                _(l73G, t93G);
                _(o63G, l73G);
            }
            o63G.wxXCkey = 1;
            o63G.wxXCkey = 3;
            _(o43G, c53G);
            var bA4G = _n('v');
            _rz(z, bA4G, 'class', 14, e, s, gg);
            var oB4G = _v();
            _(bA4G, oB4G);
            if (_oz(z, 15, e, s, gg)) {
                oB4G.wxVkey = 1;
                var xC4G = _mz(z, 'v', ['bindtap', 16, 'class', 1], [], e, s, gg);
                var oD4G = _mz(z, 'g', ['externalClass', 18, 'src', 1], [], e, s, gg);
                _(xC4G, oD4G);
                var fE4G = _n('v');
                _rz(z, fE4G, 'class', 20, e, s, gg);
                var cF4G = _oz(z, 21, e, s, gg);
                _(fE4G, cF4G);
                _(xC4G, fE4G);
                _(oB4G, xC4G);
            }
            var hG4G = _mz(z, 'v', ['bindtap', 22, 'class', 1], [], e, s, gg);
            var oH4G = _oz(z, 24, e, s, gg);
            _(hG4G, oH4G);
            _(bA4G, hG4G);
            oB4G.wxXCkey = 1;
            oB4G.wxXCkey = 3;
            _(o43G, bA4G);
            _(h33G, o43G);
            _(c23G, h33G);
            _(f13G, c23G);
            var cI4G = _mz(z, 'v', ['class', 25, 'style', 1], [], e, s, gg);
            var oJ4G = _n('v');
            _rz(z, oJ4G, 'class', 27, e, s, gg);
            var lK4G = _n('v');
            _rz(z, lK4G, 'class', 28, e, s, gg);
            var aL4G = _oz(z, 29, e, s, gg);
            _(lK4G, aL4G);
            _(oJ4G, lK4G);
            var tM4G = _mz(z, 'v', ['bindtap', 30, 'class', 1], [], e, s, gg);
            var eN4G = _oz(z, 32, e, s, gg);
            _(tM4G, eN4G);
            _(oJ4G, tM4G);
            _(cI4G, oJ4G);
            var bO4G = _n('v');
            _rz(z, bO4G, 'class', 33, e, s, gg);
            var oP4G = _mz(z, 'v', ['bindtap', 34, 'class', 1], [], e, s, gg);
            var xQ4G = _n('v');
            _rz(z, xQ4G, 'class', 36, e, s, gg);
            var oR4G = _oz(z, 37, e, s, gg);
            _(xQ4G, oR4G);
            var fS4G = _n('v');
            _rz(z, fS4G, 'class', 38, e, s, gg);
            var cT4G = _oz(z, 39, e, s, gg);
            _(fS4G, cT4G);
            _(xQ4G, fS4G);
            _(oP4G, xQ4G);
            _(bO4G, oP4G);
            var hU4G = _mz(z, 'v', ['bindtap', 40, 'class', 1], [], e, s, gg);
            var oV4G = _n('v');
            _rz(z, oV4G, 'class', 42, e, s, gg);
            _(hU4G, oV4G);
            var cW4G = _n('v');
            var oX4G = _oz(z, 43, e, s, gg);
            _(cW4G, oX4G);
            _(hU4G, cW4G);
            _(bO4G, hU4G);
            _(cI4G, bO4G);
            _(f13G, cI4G);
            var lY4G = _n('v');
            _rz(z, lY4G, 'id', 44, e, s, gg);
            _(f13G, lY4G);
            var aZ4G = _mz(z, 'v', ['class', 45, 'id', 1, 'style', 2], [], e, s, gg);
            var e24G = _n('v');
            _rz(z, e24G, 'class', 48, e, s, gg);
            var o44G = _mz(z, 'cq', ['backStyle', 49, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'style', 5], [], e, s, gg);
            _(e24G, o44G);
            var b34G = _v();
            _(e24G, b34G);
            if (_oz(z, 55, e, s, gg)) {
                b34G.wxVkey = 1;
                var x54G = _mz(z, 'v', ['bindtap', 56, 'class', 1], [], e, s, gg);
                var o64G = _n('v');
                _rz(z, o64G, 'class', 58, e, s, gg);
                _(x54G, o64G);
                var f74G = _n('v');
                _rz(z, f74G, 'class', 59, e, s, gg);
                var c84G = _oz(z, 60, e, s, gg);
                _(f74G, c84G);
                _(x54G, f74G);
                _(b34G, x54G);
            }
            b34G.wxXCkey = 1;
            _(aZ4G, e24G);
            var h94G = _mz(z, 'v', ['bindtap', 61, 'class', 1, 'data-path', 2], [], e, s, gg);
            var o04G = _v();
            _(h94G, o04G);
            if (_oz(z, 64, e, s, gg)) {
                o04G.wxVkey = 1;
                var oB5G = _oz(z, 65, e, s, gg);
                _(o04G, oB5G);
            } else if (_oz(z, 66, e, s, gg)) {
                o04G.wxVkey = 2;
                var lC5G = _oz(z, 67, e, s, gg);
                _(o04G, lC5G);
            }
            var aD5G = _n('v');
            _rz(z, aD5G, 'class', 68, e, s, gg);
            _(h94G, aD5G);
            var cA5G = _v();
            _(h94G, cA5G);
            if (_oz(z, 69, e, s, gg)) {
                cA5G.wxVkey = 1;
                var tE5G = _n('v');
                _rz(z, tE5G, 'class', 70, e, s, gg);
                var eF5G = _mz(z, 'v', ['bindtap', 71, 'class', 1, 'data-type', 2], [], e, s, gg);
                var bG5G = _oz(z, 74, e, s, gg);
                _(eF5G, bG5G);
                _(tE5G, eF5G);
                var oH5G = _mz(z, 'v', ['bindtap', 75, 'class', 1, 'data-type', 2], [], e, s, gg);
                var xI5G = _oz(z, 78, e, s, gg);
                _(oH5G, xI5G);
                _(tE5G, oH5G);
                _(cA5G, tE5G);
            }
            o04G.wxXCkey = 1;
            cA5G.wxXCkey = 1;
            _(aZ4G, h94G);
            var t14G = _v();
            _(aZ4G, t14G);
            if (_oz(z, 79, e, s, gg)) {
                t14G.wxVkey = 1;
                var oJ5G = _mz(z, 'v', ['bindtap', 80, 'class', 1, 'data-path', 2], [], e, s, gg);
                _(t14G, oJ5G);
            }
            var fK5G = _n('v');
            _rz(z, fK5G, 'class', 83, e, s, gg);
            var cL5G = _n('v');
            _rz(z, cL5G, 'class', 84, e, s, gg);
            var hM5G = _mz(z, 'mk', ['bind:onChangeTab', 85, 'selectTabKey', 1, 'tabBarList', 2], [], e, s, gg);
            _(cL5G, hM5G);
            _(fK5G, cL5G);
            _(aZ4G, fK5G);
            t14G.wxXCkey = 1;
            _(f13G, aZ4G);
            var oN5G = _n('v');
            _rz(z, oN5G, 'class', 88, e, s, gg);
            var cO5G = _n('v');
            _rz(z, cO5G, 'class', 89, e, s, gg);
            var oP5G = _v();
            _(cO5G, oP5G);
            var lQ5G = function (tS5G, aR5G, eT5G, gg) {
                var oV5G = _v();
                _(eT5G, oV5G);
                if (_oz(z, 92, tS5G, aR5G, gg)) {
                    oV5G.wxVkey = 1;
                    var xW5G = _v();
                    _(oV5G, xW5G);
                    if (_oz(z, 93, tS5G, aR5G, gg)) {
                        xW5G.wxVkey = 1;
                        var fY5G = _mz(
                            z,
                            'f0',
                            [
                                'bind:onCopy',
                                94,
                                'bind:onGoodsChoose',
                                1,
                                'bind:onGoodsDelete',
                                2,
                                'bind:onGoodsEdit',
                                3,
                                'bind:onLoadData',
                                4,
                                'choosedGoodsListMap',
                                5,
                                'goodsMap',
                                6,
                                'hasMore',
                                7,
                                'highLightTarget',
                                8,
                                'list',
                                9,
                                'loading',
                                10,
                                'noEditBtns',
                                11,
                                'tabKey',
                                12,
                                'visible',
                                13
                            ],
                            [],
                            tS5G,
                            aR5G,
                            gg
                        );
                        _(xW5G, fY5G);
                    }
                    var oX5G = _v();
                    _(oV5G, oX5G);
                    if (_oz(z, 108, tS5G, aR5G, gg)) {
                        oX5G.wxVkey = 1;
                        var cZ5G = _n('v');
                        _rz(z, cZ5G, 'class', 109, tS5G, aR5G, gg);
                        var h15G = _n('v');
                        _rz(z, h15G, 'class', 110, tS5G, aR5G, gg);
                        var o25G = _mz(z, 'bw', ['bottomMarginRatio', 111, 'type', 1], [], tS5G, aR5G, gg);
                        _(h15G, o25G);
                        _(cZ5G, h15G);
                        var c35G = _n('v');
                        _rz(z, c35G, 'class', 113, tS5G, aR5G, gg);
                        var o45G = _v();
                        _(c35G, o45G);
                        if (_oz(z, 114, tS5G, aR5G, gg)) {
                            o45G.wxVkey = 1;
                            var l55G = _n('v');
                            var a65G = _oz(z, 115, tS5G, aR5G, gg);
                            _(l55G, a65G);
                            _(o45G, l55G);
                            var t75G = _n('v');
                            var e85G = _oz(z, 116, tS5G, aR5G, gg);
                            _(t75G, e85G);
                            _(o45G, t75G);
                        } else {
                            o45G.wxVkey = 2;
                            var b95G = _n('v');
                            var o05G = _oz(z, 117, tS5G, aR5G, gg);
                            _(b95G, o05G);
                            _(o45G, b95G);
                        }
                        o45G.wxXCkey = 1;
                        _(cZ5G, c35G);
                        _(oX5G, cZ5G);
                    }
                    xW5G.wxXCkey = 1;
                    xW5G.wxXCkey = 3;
                    oX5G.wxXCkey = 1;
                    oX5G.wxXCkey = 3;
                }
                oV5G.wxXCkey = 1;
                oV5G.wxXCkey = 3;
                return eT5G;
            };
            oP5G.wxXCkey = 4;
            _2z(z, 90, lQ5G, e, s, gg, oP5G, 'item', 'index', 'tabKey');
            _(oN5G, cO5G);
            _(f13G, oN5G);
            _(oX3G, f13G);
            var xY3G = _v();
            _(oX3G, xY3G);
            if (_oz(z, 118, e, s, gg)) {
                xY3G.wxVkey = 1;
                var xA6G = _mz(z, 'a1', ['bind:close', 119, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(xY3G, xA6G);
            }
            var oB6G = _n('an');
            _rz(z, oB6G, 'id', 122, e, s, gg);
            _(oX3G, oB6G);
            xY3G.wxXCkey = 1;
            xY3G.wxXCkey = 3;
            _(r, oX3G);
            return r;
        };
        e_[x[3]] = {
            f: m3,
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
                g = '$gwx10_XC_67';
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
    $gwx10_XC_67();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/$/ep.wxml'] = [$gwx10_XC_67, './packageCreate/$/ep.wxml'];
} else {
    __wxAppCode__['packageCreate/$/ep.wxml'] = $gwx10_XC_67('./packageCreate/$/ep.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/goodsLibrary/b/a.wxml'] = [$gwx10_XC_67, './packageCreate/pages/goodsLibrary/b/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/goodsLibrary/b/a.wxml'] = $gwx10_XC_67('./packageCreate/pages/goodsLibrary/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/goodsLibrary/c/a.wxml'] = [$gwx10_XC_67, './packageCreate/pages/goodsLibrary/c/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/goodsLibrary/c/a.wxml'] = $gwx10_XC_67('./packageCreate/pages/goodsLibrary/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/goodsLibrary/goodsLibrary.wxml'] = [$gwx10_XC_67, './packageCreate/pages/goodsLibrary/goodsLibrary.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/goodsLibrary/goodsLibrary.wxml'] = $gwx10_XC_67('./packageCreate/pages/goodsLibrary/goodsLibrary.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/$/ep.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a1e{background-color:#f4f4f4;box-sizing:border-box;height:100%;overflow-y:auto;padding-bottom:calc(',
            [0, 304],
            ' + env(safe-area-inset-bottom));width:',
            [0, 178],
            ';z-index:10}\n.',
            [1],
            'a1e .',
            [1],
            'a1f{color:#151516;font-size:',
            [0, 30],
            ';height:',
            [0, 96],
            ';line-height:',
            [0, 96],
            ';overflow:hidden;padding:0 ',
            [0, 2],
            ' 0 ',
            [0, 4],
            ';position:relative;text-align:center}\n.',
            [1],
            'a1e .',
            [1],
            'a1f.',
            [1],
            'a1g{background:#fff;color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'a1e .',
            [1],
            'a1f.',
            [1],
            'a1g::before{background:var(--theme-color-green,#07c160);content:"";height:',
            [0, 96],
            ';left:0;position:absolute;top:0;width:',
            [0, 8],
            '}\n.',
            [1],
            'a1h{padding-top:',
            [0, 414],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/$/ep.wxss'
        }
    );
    __wxAppCode__['packageCreate/pages/goodsLibrary/b/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a0v{align-items:flex-start;display:flex;padding:',
            [0, 32],
            ' ',
            [0, 24],
            ' 0}\n.',
            [1],
            'a0v.',
            [1],
            'ajo{background:rgba(7,193,96,.04)}\n.',
            [1],
            'a0v .',
            [1],
            'left{align-items:center;display:flex;flex-shrink:0;height:',
            [0, 168],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'left .',
            [1],
            'vr{border-radius:100%;height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'right{flex-grow:1;margin-left:',
            [0, 28],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk{border-bottom:1px solid #f4f4f4;display:flex}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'a0w{flex-shrink:0;height:',
            [0, 168],
            ';overflow:hidden;position:relative;width:',
            [0, 168],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'hpa{background-color:rgba(0,0,0,.4);border-bottom-left-radius:',
            [0, 4],
            ';bottom:0;height:',
            [0, 40],
            ';line-height:',
            [0, 40],
            ';right:0}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dpi,.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'hpa{border-bottom-right-radius:',
            [0, 4],
            ';color:#fff;font-size:',
            [0, 24],
            ';left:0;position:absolute;text-align:center}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dpi{background-color:var(--theme-color-green,#07c160);border-top-left-radius:',
            [0, 4],
            ';height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            ';padding:0 ',
            [0, 4],
            ';top:0}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'sk{border-radius:',
            [0, 4],
            ';display:block;flex-shrink:0;height:',
            [0, 168],
            ';overflow:hidden;width:',
            [0, 168],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd{flex-grow:1;height:100%;margin-left:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'j2{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';max-height:',
            [0, 80],
            ';overflow:hidden;text-overflow:ellipsis;width:',
            [0, 268],
            ';word-break:break-all}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dsl{margin-top:',
            [0, 14],
            ';width:',
            [0, 268],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dsl .',
            [1],
            'd9d{align-items:center;color:#9c9c9c;display:flex;flex-wrap:wrap;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';margin-top:',
            [0, 6],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dsl .',
            [1],
            'd9d,.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dsl .',
            [1],
            'd9d .',
            [1],
            'd-_{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;word-break:break-all}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dsl .',
            [1],
            'd9d .',
            [1],
            'd-_{flex-shrink:0;max-width:',
            [0, 134],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dsl .',
            [1],
            'd9d .',
            [1],
            'ag5{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 134],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'agp,.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'hpb{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'agp{margin-top:',
            [0, 14],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'hpb{margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'hpc{color:#ff6722;font-size:',
            [0, 24],
            ';line-height:',
            [0, 28],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'ct1{align-items:flex-end;align-items:center;display:flex;justify-content:space-between;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'ct1 .',
            [1],
            'tm{color:#ff6722;font-size:0;font-weight:700;line-height:1;max-width:',
            [0, 268],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'ct1 .',
            [1],
            'au_{font-size:',
            [0, 28],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'ct1 .',
            [1],
            'ep{font-size:',
            [0, 36],
            ';max-width:',
            [0, 140],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'ct1 .',
            [1],
            '_z{color:#9c9c9c;font-size:',
            [0, 26],
            ';font-weight:400;margin-left:',
            [0, 8],
            ';text-decoration:line-through}\n.',
            [1],
            'a0v .',
            [1],
            'e1j{color:var(--theme-color-green,#07c160);line-height:1;margin-left:',
            [0, -20],
            ';padding:',
            [0, 24],
            ' 0 ',
            [0, 44],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'e1j,.',
            [1],
            'a0v .',
            [1],
            'e1j .',
            [1],
            'bm1{align-items:center;display:flex}\n.',
            [1],
            'a0v .',
            [1],
            'e1j .',
            [1],
            'bm1{border-right:1px solid rgba(0,0,0,.03);padding:0 ',
            [0, 20],
            ';white-space:nowrap}\n.',
            [1],
            'a0v .',
            [1],
            'e1j .',
            [1],
            'bm1:last-child{border:none;margin-right:0}\n.',
            [1],
            'a0v .',
            [1],
            'e1j .',
            [1],
            'bm1 .',
            [1],
            'd4{color:#58595b;font-size:',
            [0, 26],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'hpd{height:',
            [0, 32],
            '}\n.',
            [1],
            'hpe{background:#f2fcf7}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/goodsLibrary/b/a.wxss'
        }
    );
    __wxAppCode__['packageCreate/pages/goodsLibrary/c/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'abd{height:100%;overflow-y:auto;padding-bottom:calc(',
            [0, 104],
            ' + env(safe-area-inset-bottom))}\n.',
            [1],
            'abd .',
            [1],
            'bux{padding-top:',
            [0, 40],
            '}\n.',
            [1],
            'ae2{display:none}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/goodsLibrary/c/a.wxss'
        }
    );
    __wxAppCode__['packageCreate/pages/goodsLibrary/goodsLibrary.wxss'] = setCssToHead(
        [
            'body{background:#fff}\nwx-v,wx-view{box-sizing:border-box;margin:0;padding:0}\n.',
            [1],
            'd63{height:100vh;left:0;position:fixed;top:0;z-index:10}\n.',
            [1],
            'd63 .',
            [1],
            'd64{height:100%;position:relative}\n.',
            [1],
            'd63 .',
            [1],
            'd65{background:#fff;bottom:0;box-shadow:0 -1px 0 0 #f0f0f0;color:#58595b;height:',
            [0, 104],
            ';height:calc(',
            [0, 104],
            ' + constant(safe-area-inset-bottom));height:calc(',
            [0, 104],
            ' + env(safe-area-inset-bottom));justify-content:space-between;left:0;padding-bottom:env(safe-area-inset-bottom);padding-left:',
            [0, 28],
            ';position:absolute;width:100vw}\n.',
            [1],
            'd63 .',
            [1],
            'd65,.',
            [1],
            'd63 .',
            [1],
            'd65 .',
            [1],
            'd66 .',
            [1],
            'b-c{align-items:center;display:flex}\n.',
            [1],
            'd63 .',
            [1],
            'd65 .',
            [1],
            'd66 .',
            [1],
            'b-c .',
            [1],
            'dd{color:#151516;font-size:',
            [0, 28],
            ';font-weight:0;height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            ';margin-left:',
            [0, 20],
            '}\n.',
            [1],
            'd63 .',
            [1],
            'd65 .',
            [1],
            'ars,.',
            [1],
            'd63 .',
            [1],
            'd65 .',
            [1],
            'd67{align-items:center;display:flex}\n.',
            [1],
            'd63 .',
            [1],
            'd65 .',
            [1],
            'd67{flex-direction:column;height:100%;width:',
            [0, 118],
            '}\n.',
            [1],
            'd63 .',
            [1],
            'd65 .',
            [1],
            'd67 .',
            [1],
            'd68{height:',
            [0, 40],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'd63 .',
            [1],
            'd65 .',
            [1],
            'd67 .',
            [1],
            'd69{color:#9c9c9c;font-size:',
            [0, 22],
            ';line-height:',
            [0, 22],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'd63 .',
            [1],
            'd65 .',
            [1],
            'hk{background:var(--theme-color-green,#07c160);color:#fff;font-size:',
            [0, 32],
            ';height:100%;line-height:',
            [0, 104],
            ';margin-left:',
            [0, 18],
            ';text-align:center;width:',
            [0, 254],
            '}\n.',
            [1],
            'd63 .',
            [1],
            'd65 .',
            [1],
            'hk.',
            [1],
            'c3u{opacity:.5}\n.',
            [1],
            'fo{margin-bottom:',
            [0, -18],
            ';position:relative;z-index:8}\n.',
            [1],
            'fo .',
            [1],
            'd6_{align-items:center;background:#fff9e4;display:flex;height:',
            [0, 70],
            ';justify-content:space-between;padding-left:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'fo .',
            [1],
            'd6_ .',
            [1],
            'd6-{color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            '}\n.',
            [1],
            'fo .',
            [1],
            'd6_ .',
            [1],
            'd7a{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 72],
            ';padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'fo .',
            [1],
            'd7b{background-color:#fff;height:',
            [0, 130],
            ';padding:',
            [0, 32],
            ' 0 ',
            [0, 18],
            '}\n.',
            [1],
            'fo .',
            [1],
            'd7b,.',
            [1],
            'fo .',
            [1],
            'd7b .',
            [1],
            'btn{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'fo .',
            [1],
            'd7b .',
            [1],
            'btn{border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 28],
            ';height:',
            [0, 80],
            ';line-height:',
            [0, 28],
            ';margin:0 ',
            [0, 11],
            ';width:',
            [0, 340],
            '}\n.',
            [1],
            'fo .',
            [1],
            'd7b .',
            [1],
            'btn .',
            [1],
            'gp{background-repeat:no-repeat;background-size:contain}\n.',
            [1],
            'fo .',
            [1],
            'd7b .',
            [1],
            'btn.',
            [1],
            'bk0{border-color:#ccc;color:#ccc}\n.',
            [1],
            'fo .',
            [1],
            'd7b .',
            [1],
            'btn .',
            [1],
            'd7c{font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'fo .',
            [1],
            'd7b .',
            [1],
            'btn .',
            [1],
            'a1v{display:inline-block;font-size:',
            [0, 22],
            ';line-height:',
            [0, 22],
            '}\n.',
            [1],
            'fo .',
            [1],
            'd7b .',
            [1],
            'akt .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4941.png.slim.png");height:',
            [0, 40],
            ';margin-right:',
            [0, 4],
            ';margin-top:',
            [0, -2],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'fo .',
            [1],
            'd7b .',
            [1],
            'akt.',
            [1],
            'bk0 .',
            [1],
            'gp{display:none}\n.',
            [1],
            'sticky-area{background:#fff;position:-webkit-sticky;position:sticky;z-index:9}\n.',
            [1],
            'sticky-area .',
            [1],
            't7{align-items:center;background-color:#fff;border-bottom:1px solid #f4f4f4;box-sizing:border-box;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 126],
            ';justify-content:space-between;padding:',
            [0, 32],
            ' ',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'sticky-area .',
            [1],
            't7 .',
            [1],
            'aea{margin:0;padding:0;width:auto}\n.',
            [1],
            'sticky-area .',
            [1],
            't7 .',
            [1],
            'd7d{align-items:center;display:flex;flex-shrink:0;margin-left:',
            [0, 32],
            '}\n.',
            [1],
            'sticky-area .',
            [1],
            't7 .',
            [1],
            'd7d .',
            [1],
            'd7e{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6d47.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'sticky-area .',
            [1],
            't7 .',
            [1],
            'd7d .',
            [1],
            'bkp{color:#58595b;line-height:1;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'sticky-area .',
            [1],
            'd7f{box-sizing:border-box;float:left;margin-top:',
            [0, -96],
            ';width:',
            [0, 178],
            '}\n.',
            [1],
            'sticky-area .',
            [1],
            'd7f .',
            [1],
            'd7g{height:100vh;height:calc(100vh - ',
            [0, 230],
            ')}\n.',
            [1],
            'sticky-area .',
            [1],
            'd7f .',
            [1],
            'd7h{height:100vh;height:calc(100vh - ',
            [0, 384],
            ')}\n.',
            [1],
            'sticky-area .',
            [1],
            'd7f{padding-bottom:calc(',
            [0, 104],
            ' + env(safe-area-inset-bottom))}\n.',
            [1],
            'sticky-area .',
            [1],
            'd7i{align-items:center;background-color:#fff;color:#58595b;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 96],
            ';justify-content:flex-end;margin-left:',
            [0, 178],
            ';padding-right:',
            [0, 28],
            ';position:relative}\n.',
            [1],
            'sticky-area .',
            [1],
            'd7i .',
            [1],
            'd{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c687.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'sticky-area .',
            [1],
            'd7i .',
            [1],
            'd.',
            [1],
            'ccw{transform:rotate(180deg)}\n.',
            [1],
            'sticky-area .',
            [1],
            'd7i .',
            [1],
            'd7j{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/98d8.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 218],
            ';line-height:',
            [0, 88],
            ';padding:',
            [0, 26],
            ' 0 ',
            [0, 16],
            ';position:absolute;right:',
            [0, 8],
            ';text-align:center;top:',
            [0, 54],
            ';width:',
            [0, 272],
            ';z-index:30}\n.',
            [1],
            'main-content{margin-right:',
            [0, -178],
            ';padding-bottom:calc(',
            [0, 104],
            ' + env(safe-area-inset-bottom));width:100%}\n.',
            [1],
            'main-content .',
            [1],
            'd7k{align-items:center;display:flex;flex-direction:column;padding-left:0;text-align:center}\n.',
            [1],
            'main-content .',
            [1],
            'd7k .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/aa40.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 216],
            ';margin:',
            [0, 342],
            ' auto 0;width:',
            [0, 284],
            '}\n.',
            [1],
            'main-content .',
            [1],
            'd7k .',
            [1],
            'dl{color:#9c9c9c;display:inline-block;font-size:',
            [0, 28],
            ';font-weight:300;line-height:',
            [0, 40],
            ';margin:0 auto}\n.',
            [1],
            'main-content .',
            [1],
            'd7k .',
            [1],
            'btn{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 36],
            ';color:#fff;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 60],
            ';line-height:',
            [0, 60],
            ';margin:',
            [0, 32],
            ' auto 0;padding:0 ',
            [0, 50],
            ';width:',
            [0, 212],
            '}\n.',
            [1],
            'd7m{bottom:0;left:0;position:fixed;right:0;top:0;z-index:20}\n.',
            [1],
            'tt{height:',
            [0, 400],
            ';position:relative}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/goodsLibrary/goodsLibrary.wxss:1:22)',
        {
            path: './packageCreate/pages/goodsLibrary/goodsLibrary.wxss'
        }
    );
}
