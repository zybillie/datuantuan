$gwx8_XC_26 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_26 || [];
        function gz$gwx8_XC_26_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleTouchEnd']);
                Z([
                    a,
                    [3, 'width: '],
                    [
                        [2, '*'],
                        [
                            [2, '+'],
                            [[7], [3, 'itemWidth']],
                            [[7], [3, 'grap']]
                        ],
                        [[7], [3, 'countOneLine']]
                    ],
                    [3, 'rpx; height: '],
                    [
                        [2, '+'],
                        [
                            [2, '*'],
                            [[7], [3, 'lineCount']],
                            [[7], [3, 'itemHeight']]
                        ],
                        [
                            [2, '*'],
                            [[7], [3, 'grap']],
                            [
                                [2, '-'],
                                [[7], [3, 'lineCount']],
                                [1, 1]
                            ]
                        ]
                    ],
                    [3, 'rpx']
                ]);
                Z([3, 'galleryItem']);
                Z([[7], [3, 'list']]);
                Z([3, 'url']);
                Z([3, 'handleChange']);
                Z([3, 'handleDragStart']);
                Z([
                    a,
                    [3, 'item-class aed '],
                    [
                        [2, '?:'],
                        [
                            [2, '<'],
                            [[7], [3, 'index']],
                            [[7], [3, 'countOneLine']]
                        ],
                        [1, 'aee'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[7], [3, 'targetUrl']],
                                [[6], [[7], [3, 'galleryItem']], [3, 'url']]
                            ],
                            [[7], [3, 'draging']]
                        ],
                        [1, 'p0'],
                        [1, '']
                    ]
                ]);
                Z([1, 40]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'galleryItem']], [3, 'url']]);
                Z([3, 'all']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'galleryItem']], [3, 'type']],
                        [[7], [3, 'ADD_TYPE']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'draging']]
                    ]
                ]);
                Z([a, z[1][1], [[7], [3, 'itemWidth']], [3, 'rpx;height: '], [[7], [3, 'itemHeight']], [3, 'rpx;']]);
                Z([[6], [[7], [3, 'galleryItem']], [3, 'x']]);
                Z([[6], [[7], [3, 'galleryItem']], [3, 'y']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'galleryItem']], [3, 'url']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'galleryItem']], [3, 'isDefault']]
                    ]
                ]);
                Z([[7], [3, 'addBgImg']]);
                Z([[7], [3, 'addTitle']]);
                Z([3, 'addImage']);
                Z([3, 'changeImage']);
                Z([3, 'deleteGallery']);
                Z([3, 'previewGalleries']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'canEdit']],
                        [
                            [2, '!'],
                            [[7], [3, 'draging']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'galleryItem']], [3, 'isDefault']]
                    ]
                ]);
                Z([[7], [3, 'galleryItem']]);
                Z(z[9]);
                Z([3, 'close-class img-class']);
                Z([
                    [2, '||'],
                    [[7], [3, 'hideAddBtn']],
                    [[7], [3, 'draging']]
                ]);
                Z([[7], [3, 'itemBorderRadius']]);
                Z(z[13][4]);
                Z(z[13][2]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 0]
                    ],
                    [[7], [3, 'markInfo']],
                    [1, null]
                ]);
                Z([[7], [3, 'noGrayBg']]);
                Z([1, false]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1;
        }
        function gz$gwx8_XC_26_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_26_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([3, '审核通道']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'COMMIT_STATUS']], [3, 'PASS']]
                ]);
                Z([
                    [2, '||'],
                    [[7], [3, 'hasSubmitSuccess']],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'COMMIT_STATUS']], [3, 'NO_REVIEWED']]
                    ]
                ]);
                Z([[7], [3, 'useNewVersion']]);
                Z([3, 'dd8']);
                Z([[7], [3, 'yellowTip']]);
                Z([[7], [3, 'riskList']]);
                Z([3, 'index']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'elementType']],
                    [[7], [3, 'EL_TYPE']]
                ]);
                Z([3, 'ded']);
                Z([[6], [[7], [3, 'item']], [3, 'required']]);
                Z([3, 'amw']);
                Z([3, 'newAddImage']);
                Z([3, 'newDeleteGallery']);
                Z([3, 'newHandleGalleryUrlChange']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'elementKey']]);
                Z([[6], [[7], [3, 'item']], [3, 'exampleImage']]);
                Z([[6], [[7], [3, 'item']], [3, 'elementValue']]);
                Z([1, 24]);
                Z([1, 212]);
                Z(z[22]);
                Z([[7], [3, 'NEW_MAX']]);
                Z([[6], [[7], [3, 'item']], [3, 'elementEncourage']]);
                Z(z[12]);
                Z([[7], [3, 'isPartShow']]);
                Z(z[6]);
                Z(z[7]);
                Z([3, 'dd_']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'note']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'deliveryType']]
                ]);
                Z([3, 'ari']);
                Z([3, 'b0c']);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'arl']);
                Z([3, 'isLogistics']);
                Z([[7], [3, 'isLogistics']]);
                Z(z[35]);
                Z([3, 'arl dec']);
                Z([3, 'isVirtual']);
                Z([[7], [3, 'isVirtual']]);
                Z(z[35]);
                Z(z[36]);
                Z([3, 'isNoLogistics']);
                Z([[7], [3, 'isNoLogistics']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'idCardImages']]
                ]);
                Z([3, 'addImage']);
                Z([3, 'deleteGallery']);
                Z([3, 'handleGalleryUrlChange']);
                Z([[7], [3, 'canEdit']]);
                Z([3, 'idCardImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/9341.png.slim.png']);
                Z([[7], [3, 'idCardImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z([1, 3]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'licenseImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'licenseImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/23da.png.slim.png']);
                Z([[7], [3, 'licenseImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[58]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'facadeImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'facadeImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/ab2a.png.slim.png']);
                Z([[7], [3, 'facadeImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[58]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'signContractImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'signContractImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/ef19.png.slim.png']);
                Z([[7], [3, 'signContractImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z([1, 8]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'communicateGoodsDetailText']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'environmentImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'environmentImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/a93b.png.slim.png']);
                Z([[7], [3, 'environmentImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'selfPickupDeliveryImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'selfPickupDeliveryImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/3ca8.png.slim.png']);
                Z([[7], [3, 'selfPickupDeliveryImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'virtualDeliveryImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'virtualDeliveryImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/250b.png.slim.png']);
                Z([[7], [3, 'virtualDeliveryImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'receiptImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'receiptImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/f2fa.png.slim.png']);
                Z([[7], [3, 'receiptImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'communicateGoodsDetailImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'communicateGoodsDetailImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/300b.png.slim.png']);
                Z([[7], [3, 'communicateGoodsDetailImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'communityChatImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'communityChatImages']);
                Z(z[150]);
                Z([[7], [3, 'communityChatImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'deliveryChatImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'deliveryChatImages']);
                Z(z[150]);
                Z([[7], [3, 'deliveryChatImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'fulfillmentText']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'harvestImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'harvestImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/a7d7.png.slim.png']);
                Z([[7], [3, 'harvestImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'deliveryImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'deliveryImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/a94a.png.slim.png']);
                Z([[7], [3, 'deliveryImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'transportImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'transportImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/2dfe.png.slim.png']);
                Z([[7], [3, 'transportImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'payChatImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'payChatImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/6f41.png.slim.png']);
                Z([[7], [3, 'payChatImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'virtualGoodsSellImages']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, 'virtualGoodsSellImages']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/b601.png.slim.png']);
                Z([[7], [3, 'virtualGoodsSellImages']]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'refuseData']], [3, 'completeFulfillment']],
                        [1, undefined]
                    ]
                ]);
                Z(z[34]);
                Z([3, 'setCompleteStatusChecked']);
                Z(z[36]);
                Z([3, 'completeFulfillment']);
                Z([[7], [3, 'completeFulfillment']]);
                Z([3, 'setCompleteStatusUnChecked']);
                Z(z[40]);
                Z(z[245]);
                Z([
                    [2, '!'],
                    [[7], [3, 'completeFulfillment']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'refuseData']],
                    [[6], [[7], [3, 'refuseData']], [3, 'unShipOrders']]
                ]);
                Z([[7], [3, 'showRiskPage']]);
                Z(z[6]);
                Z(z[7]);
                Z(z[33]);
                Z(z[34]);
                Z(z[35]);
                Z(z[36]);
                Z(z[37]);
                Z(z[38]);
                Z(z[35]);
                Z(z[40]);
                Z(z[41]);
                Z(z[42]);
                Z(z[35]);
                Z(z[36]);
                Z(z[45]);
                Z(z[46]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[52]);
                Z(z[53]);
                Z(z[54]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[58]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[64]);
                Z(z[65]);
                Z(z[66]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[58]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[76]);
                Z(z[77]);
                Z(z[78]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[58]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[88]);
                Z(z[89]);
                Z(z[90]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z(z[30]);
                Z(z[38]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[101]);
                Z(z[102]);
                Z(z[103]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z(z[46]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[113]);
                Z(z[114]);
                Z(z[115]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z(z[42]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[125]);
                Z(z[126]);
                Z(z[127]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z(z[30]);
                Z([
                    [2, '||'],
                    [[7], [3, 'isLogistics']],
                    [[7], [3, 'isNoLogistics']]
                ]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[137]);
                Z(z[138]);
                Z(z[139]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[149]);
                Z(z[150]);
                Z(z[151]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z(z[30]);
                Z([[7], [3, 'orderSnStr']]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[161]);
                Z(z[150]);
                Z(z[163]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z(z[351]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[173]);
                Z(z[150]);
                Z(z[175]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z(z[30]);
                Z(z[375]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[186]);
                Z(z[187]);
                Z(z[188]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z(z[46]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[198]);
                Z(z[199]);
                Z(z[200]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z(z[46]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[210]);
                Z(z[211]);
                Z(z[212]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z(z[351]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[222]);
                Z(z[223]);
                Z(z[224]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z(z[42]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[234]);
                Z(z[235]);
                Z(z[236]);
                Z(z[21]);
                Z(z[22]);
                Z(z[22]);
                Z(z[94]);
                Z([[7], [3, 'showCancelModal']]);
                Z([3, 'backAndStore']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '确定']);
                Z([3, 'den']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_26_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_26 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_26 = true;
        var x = ['./packageCenter/b/d/a.wxml', './packageCenter/pages/riskCaptainReview/riskCaptainReview.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_26_1();
            var lEMB = _mz(z, 'movable-area', ['bindtouchend', 0, 'style', 1], [], e, s, gg);
            var aFMB = _v();
            _(lEMB, aFMB);
            var tGMB = function (bIMB, eHMB, oJMB, gg) {
                var oLMB = _mz(
                    z,
                    'movable-view',
                    ['bindchange', 5, 'bindlongpress', 1, 'class', 2, 'damping', 3, 'data-index', 4, 'data-url', 5, 'direction', 6, 'disabled', 7, 'style', 8, 'x', 9, 'y', 10],
                    [],
                    bIMB,
                    eHMB,
                    gg
                );
                var fMMB = _v();
                _(oLMB, fMMB);
                if (_oz(z, 16, bIMB, eHMB, gg)) {
                    fMMB.wxVkey = 1;
                }
                var cNMB = _mz(
                    z,
                    'cr',
                    [
                        'noPreview',
                        -1,
                        'addBgImg',
                        17,
                        'addTitle',
                        1,
                        'bind:addImage',
                        2,
                        'bind:changeImage',
                        3,
                        'bind:deleteGallery',
                        4,
                        'bind:onImgClick',
                        5,
                        'canEdit',
                        6,
                        'data',
                        7,
                        'data-index',
                        8,
                        'externalClass',
                        9,
                        'hideAddBtn',
                        10,
                        'itemBorderRadius',
                        11,
                        'itemHeight',
                        12,
                        'itemWidth',
                        13,
                        'markInfo',
                        14,
                        'noGrayBg',
                        15,
                        'useDefaultUpload',
                        16
                    ],
                    [],
                    bIMB,
                    eHMB,
                    gg
                );
                _(oLMB, cNMB);
                fMMB.wxXCkey = 1;
                _(oJMB, oLMB);
                return oJMB;
            };
            aFMB.wxXCkey = 4;
            _2z(z, 3, tGMB, e, s, gg, aFMB, 'galleryItem', 'index', 'url');
            _(r, lEMB);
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
            var z = gz$gwx8_XC_26_2();
            var oPMB = _n('r');
            _rz(z, oPMB, 'style', 0, e, s, gg);
            var lSMB = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(oPMB, lSMB);
            var cQMB = _v();
            _(oPMB, cQMB);
            if (_oz(z, 3, e, s, gg)) {
                cQMB.wxVkey = 1;
            } else if (_oz(z, 4, e, s, gg)) {
                cQMB.wxVkey = 2;
            } else if (_oz(z, 5, e, s, gg)) {
                cQMB.wxVkey = 3;
                var aTMB = _n('v');
                _rz(z, aTMB, 'class', 6, e, s, gg);
                var tUMB = _v();
                _(aTMB, tUMB);
                if (_oz(z, 7, e, s, gg)) {
                    tUMB.wxVkey = 1;
                }
                var eVMB = _v();
                _(aTMB, eVMB);
                var bWMB = function (xYMB, oXMB, oZMB, gg) {
                    var c2MB = _v();
                    _(oZMB, c2MB);
                    if (_oz(z, 10, xYMB, oXMB, gg)) {
                        c2MB.wxVkey = 1;
                        var h3MB = _n('v');
                        _rz(z, h3MB, 'class', 11, xYMB, oXMB, gg);
                        var o4MB = _v();
                        _(h3MB, o4MB);
                        if (_oz(z, 12, xYMB, oXMB, gg)) {
                            o4MB.wxVkey = 1;
                        }
                        var c5MB = _n('v');
                        _rz(z, c5MB, 'class', 13, xYMB, oXMB, gg);
                        var l7MB = _mz(
                            z,
                            'kv',
                            [
                                'bind:addImage',
                                14,
                                'bind:deleteGallery',
                                1,
                                'bind:onGalleryUrlChange',
                                2,
                                'data-idx',
                                3,
                                'data-type',
                                4,
                                'defaultUrl',
                                5,
                                'galleryUrl',
                                6,
                                'grap',
                                7,
                                'itemHeight',
                                8,
                                'itemWidth',
                                9,
                                'length',
                                10
                            ],
                            [],
                            xYMB,
                            oXMB,
                            gg
                        );
                        _(c5MB, l7MB);
                        var o6MB = _v();
                        _(c5MB, o6MB);
                        if (_oz(z, 25, xYMB, oXMB, gg)) {
                            o6MB.wxVkey = 1;
                        }
                        o6MB.wxXCkey = 1;
                        _(h3MB, c5MB);
                        o4MB.wxXCkey = 1;
                        _(c2MB, h3MB);
                    } else {
                        c2MB.wxVkey = 2;
                        var a8MB = _v();
                        _(c2MB, a8MB);
                        if (_oz(z, 26, xYMB, oXMB, gg)) {
                            a8MB.wxVkey = 1;
                        }
                        a8MB.wxXCkey = 1;
                    }
                    c2MB.wxXCkey = 1;
                    c2MB.wxXCkey = 3;
                    return oZMB;
                };
                eVMB.wxXCkey = 4;
                _2z(z, 8, bWMB, e, s, gg, eVMB, 'item', 'index', 'index');
                var t9MB = _n('t');
                _(aTMB, t9MB);
                var e0MB = _n('t');
                _(aTMB, e0MB);
                tUMB.wxXCkey = 1;
                _(cQMB, aTMB);
            } else if (_oz(z, 27, e, s, gg)) {
                cQMB.wxVkey = 4;
                var bANB = _n('v');
                _rz(z, bANB, 'class', 28, e, s, gg);
                var oBNB = _v();
                _(bANB, oBNB);
                if (_oz(z, 29, e, s, gg)) {
                    oBNB.wxVkey = 1;
                }
                var xCNB = _n('v');
                _rz(z, xCNB, 'class', 30, e, s, gg);
                var oDNB = _v();
                _(xCNB, oDNB);
                if (_oz(z, 31, e, s, gg)) {
                    oDNB.wxVkey = 1;
                }
                var fENB = _v();
                _(xCNB, fENB);
                if (_oz(z, 32, e, s, gg)) {
                    fENB.wxVkey = 1;
                    var hUNB = _n('v');
                    _rz(z, hUNB, 'class', 33, e, s, gg);
                    var oVNB = _n('v');
                    _rz(z, oVNB, 'class', 34, e, s, gg);
                    var cWNB = _mz(z, 'v', ['bindtap', 35, 'class', 1, 'data-path', 2], [], e, s, gg);
                    var oXNB = _n('m');
                    _rz(z, oXNB, 'select', 38, e, s, gg);
                    _(cWNB, oXNB);
                    _(oVNB, cWNB);
                    var lYNB = _mz(z, 'v', ['bindtap', 39, 'class', 1, 'data-path', 2], [], e, s, gg);
                    var aZNB = _n('m');
                    _rz(z, aZNB, 'select', 42, e, s, gg);
                    _(lYNB, aZNB);
                    _(oVNB, lYNB);
                    _(hUNB, oVNB);
                    var t1NB = _mz(z, 'v', ['bindtap', 43, 'class', 1, 'data-path', 2], [], e, s, gg);
                    var e2NB = _n('m');
                    _rz(z, e2NB, 'select', 46, e, s, gg);
                    _(t1NB, e2NB);
                    _(hUNB, t1NB);
                    _(fENB, hUNB);
                }
                var b3NB = _n('v');
                var o4NB = _v();
                _(b3NB, o4NB);
                if (_oz(z, 47, e, s, gg)) {
                    o4NB.wxVkey = 1;
                    var h9NB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            48,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(o4NB, h9NB);
                }
                var x5NB = _v();
                _(b3NB, x5NB);
                if (_oz(z, 59, e, s, gg)) {
                    x5NB.wxVkey = 1;
                    var o0NB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            60,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(x5NB, o0NB);
                }
                var o6NB = _v();
                _(b3NB, o6NB);
                if (_oz(z, 71, e, s, gg)) {
                    o6NB.wxVkey = 1;
                    var cAOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            72,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(o6NB, cAOB);
                }
                var f7NB = _v();
                _(b3NB, f7NB);
                if (_oz(z, 83, e, s, gg)) {
                    f7NB.wxVkey = 1;
                    var oBOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            84,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(f7NB, oBOB);
                }
                var c8NB = _v();
                _(b3NB, c8NB);
                if (_oz(z, 95, e, s, gg)) {
                    c8NB.wxVkey = 1;
                }
                o4NB.wxXCkey = 1;
                o4NB.wxXCkey = 3;
                x5NB.wxXCkey = 1;
                x5NB.wxXCkey = 3;
                o6NB.wxXCkey = 1;
                o6NB.wxXCkey = 3;
                f7NB.wxXCkey = 1;
                f7NB.wxXCkey = 3;
                c8NB.wxXCkey = 1;
                _(xCNB, b3NB);
                var cFNB = _v();
                _(xCNB, cFNB);
                if (_oz(z, 96, e, s, gg)) {
                    cFNB.wxVkey = 1;
                    var lCOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            97,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(cFNB, lCOB);
                }
                var hGNB = _v();
                _(xCNB, hGNB);
                if (_oz(z, 108, e, s, gg)) {
                    hGNB.wxVkey = 1;
                    var aDOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            109,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(hGNB, aDOB);
                }
                var oHNB = _v();
                _(xCNB, oHNB);
                if (_oz(z, 120, e, s, gg)) {
                    oHNB.wxVkey = 1;
                    var tEOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            121,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oHNB, tEOB);
                }
                var cINB = _v();
                _(xCNB, cINB);
                if (_oz(z, 132, e, s, gg)) {
                    cINB.wxVkey = 1;
                    var eFOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            133,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(cINB, eFOB);
                }
                var oJNB = _v();
                _(xCNB, oJNB);
                if (_oz(z, 144, e, s, gg)) {
                    oJNB.wxVkey = 1;
                    var bGOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            145,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oJNB, bGOB);
                }
                var lKNB = _v();
                _(xCNB, lKNB);
                if (_oz(z, 156, e, s, gg)) {
                    lKNB.wxVkey = 1;
                    var oHOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            157,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(lKNB, oHOB);
                }
                var aLNB = _v();
                _(xCNB, aLNB);
                if (_oz(z, 168, e, s, gg)) {
                    aLNB.wxVkey = 1;
                    var xIOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            169,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(aLNB, xIOB);
                }
                var tMNB = _v();
                _(xCNB, tMNB);
                if (_oz(z, 180, e, s, gg)) {
                    tMNB.wxVkey = 1;
                }
                var eNNB = _v();
                _(xCNB, eNNB);
                if (_oz(z, 181, e, s, gg)) {
                    eNNB.wxVkey = 1;
                    var oJOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            182,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(eNNB, oJOB);
                }
                var bONB = _v();
                _(xCNB, bONB);
                if (_oz(z, 193, e, s, gg)) {
                    bONB.wxVkey = 1;
                    var fKOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            194,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(bONB, fKOB);
                }
                var oPNB = _v();
                _(xCNB, oPNB);
                if (_oz(z, 205, e, s, gg)) {
                    oPNB.wxVkey = 1;
                    var cLOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            206,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oPNB, cLOB);
                }
                var xQNB = _v();
                _(xCNB, xQNB);
                if (_oz(z, 217, e, s, gg)) {
                    xQNB.wxVkey = 1;
                    var hMOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            218,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(xQNB, hMOB);
                }
                var oRNB = _v();
                _(xCNB, oRNB);
                if (_oz(z, 229, e, s, gg)) {
                    oRNB.wxVkey = 1;
                    var oNOB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            230,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oRNB, oNOB);
                }
                var fSNB = _v();
                _(xCNB, fSNB);
                if (_oz(z, 241, e, s, gg)) {
                    fSNB.wxVkey = 1;
                    var cOOB = _n('v');
                    _rz(z, cOOB, 'class', 242, e, s, gg);
                    var oPOB = _mz(z, 'v', ['bindtap', 243, 'class', 1, 'data-path', 2], [], e, s, gg);
                    var lQOB = _n('m');
                    _rz(z, lQOB, 'select', 246, e, s, gg);
                    _(oPOB, lQOB);
                    _(cOOB, oPOB);
                    var aROB = _mz(z, 'v', ['bindtap', 247, 'class', 1, 'data-path', 2], [], e, s, gg);
                    var tSOB = _n('m');
                    _rz(z, tSOB, 'select', 250, e, s, gg);
                    _(aROB, tSOB);
                    _(cOOB, aROB);
                    _(fSNB, cOOB);
                }
                var cTNB = _v();
                _(xCNB, cTNB);
                if (_oz(z, 251, e, s, gg)) {
                    cTNB.wxVkey = 1;
                }
                oDNB.wxXCkey = 1;
                fENB.wxXCkey = 1;
                fENB.wxXCkey = 3;
                cFNB.wxXCkey = 1;
                cFNB.wxXCkey = 3;
                hGNB.wxXCkey = 1;
                hGNB.wxXCkey = 3;
                oHNB.wxXCkey = 1;
                oHNB.wxXCkey = 3;
                cINB.wxXCkey = 1;
                cINB.wxXCkey = 3;
                oJNB.wxXCkey = 1;
                oJNB.wxXCkey = 3;
                lKNB.wxXCkey = 1;
                lKNB.wxXCkey = 3;
                aLNB.wxXCkey = 1;
                aLNB.wxXCkey = 3;
                tMNB.wxXCkey = 1;
                eNNB.wxXCkey = 1;
                eNNB.wxXCkey = 3;
                bONB.wxXCkey = 1;
                bONB.wxXCkey = 3;
                oPNB.wxXCkey = 1;
                oPNB.wxXCkey = 3;
                xQNB.wxXCkey = 1;
                xQNB.wxXCkey = 3;
                oRNB.wxXCkey = 1;
                oRNB.wxXCkey = 3;
                fSNB.wxXCkey = 1;
                fSNB.wxXCkey = 3;
                cTNB.wxXCkey = 1;
                _(bANB, xCNB);
                var eTOB = _n('t');
                _(bANB, eTOB);
                var bUOB = _n('t');
                _(bANB, bUOB);
                oBNB.wxXCkey = 1;
                _(cQMB, bANB);
            } else if (_oz(z, 252, e, s, gg)) {
                cQMB.wxVkey = 5;
                var oVOB = _n('v');
                _rz(z, oVOB, 'class', 253, e, s, gg);
                var xWOB = _v();
                _(oVOB, xWOB);
                if (_oz(z, 254, e, s, gg)) {
                    xWOB.wxVkey = 1;
                }
                var oXOB = _n('v');
                _rz(z, oXOB, 'class', 255, e, s, gg);
                var fYOB = _n('v');
                _rz(z, fYOB, 'class', 256, e, s, gg);
                var cZOB = _mz(z, 'v', ['bindtap', 257, 'class', 1, 'data-path', 2], [], e, s, gg);
                var h1OB = _n('m');
                _rz(z, h1OB, 'select', 260, e, s, gg);
                _(cZOB, h1OB);
                _(fYOB, cZOB);
                var o2OB = _mz(z, 'v', ['bindtap', 261, 'class', 1, 'data-path', 2], [], e, s, gg);
                var c3OB = _n('m');
                _rz(z, c3OB, 'select', 264, e, s, gg);
                _(o2OB, c3OB);
                _(fYOB, o2OB);
                _(oXOB, fYOB);
                var o4OB = _mz(z, 'v', ['bindtap', 265, 'class', 1, 'data-path', 2], [], e, s, gg);
                var l5OB = _n('m');
                _rz(z, l5OB, 'select', 268, e, s, gg);
                _(o4OB, l5OB);
                _(oXOB, o4OB);
                _(oVOB, oXOB);
                var a6OB = _n('v');
                var t7OB = _mz(
                    z,
                    'kv',
                    [
                        'bind:addImage',
                        269,
                        'bind:deleteGallery',
                        1,
                        'bind:onGalleryUrlChange',
                        2,
                        'canEdit',
                        3,
                        'data-type',
                        4,
                        'defaultUrl',
                        5,
                        'galleryUrl',
                        6,
                        'grap',
                        7,
                        'itemHeight',
                        8,
                        'itemWidth',
                        9,
                        'length',
                        10
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(a6OB, t7OB);
                var e8OB = _mz(
                    z,
                    'kv',
                    [
                        'bind:addImage',
                        280,
                        'bind:deleteGallery',
                        1,
                        'bind:onGalleryUrlChange',
                        2,
                        'canEdit',
                        3,
                        'data-type',
                        4,
                        'defaultUrl',
                        5,
                        'galleryUrl',
                        6,
                        'grap',
                        7,
                        'itemHeight',
                        8,
                        'itemWidth',
                        9,
                        'length',
                        10
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(a6OB, e8OB);
                var b9OB = _mz(
                    z,
                    'kv',
                    [
                        'bind:addImage',
                        291,
                        'bind:deleteGallery',
                        1,
                        'bind:onGalleryUrlChange',
                        2,
                        'canEdit',
                        3,
                        'data-type',
                        4,
                        'defaultUrl',
                        5,
                        'galleryUrl',
                        6,
                        'grap',
                        7,
                        'itemHeight',
                        8,
                        'itemWidth',
                        9,
                        'length',
                        10
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(a6OB, b9OB);
                var o0OB = _mz(
                    z,
                    'kv',
                    [
                        'bind:addImage',
                        302,
                        'bind:deleteGallery',
                        1,
                        'bind:onGalleryUrlChange',
                        2,
                        'canEdit',
                        3,
                        'data-type',
                        4,
                        'defaultUrl',
                        5,
                        'galleryUrl',
                        6,
                        'grap',
                        7,
                        'itemHeight',
                        8,
                        'itemWidth',
                        9,
                        'length',
                        10
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(a6OB, o0OB);
                _(oVOB, a6OB);
                var xAPB = _n('v');
                _rz(z, xAPB, 'class', 313, e, s, gg);
                var oBPB = _v();
                _(xAPB, oBPB);
                if (_oz(z, 314, e, s, gg)) {
                    oBPB.wxVkey = 1;
                    var hEPB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            315,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oBPB, hEPB);
                }
                var fCPB = _v();
                _(xAPB, fCPB);
                if (_oz(z, 326, e, s, gg)) {
                    fCPB.wxVkey = 1;
                    var oFPB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            327,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(fCPB, oFPB);
                }
                var cDPB = _v();
                _(xAPB, cDPB);
                if (_oz(z, 338, e, s, gg)) {
                    cDPB.wxVkey = 1;
                    var cGPB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            339,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(cDPB, cGPB);
                }
                oBPB.wxXCkey = 1;
                oBPB.wxXCkey = 3;
                fCPB.wxXCkey = 1;
                fCPB.wxXCkey = 3;
                cDPB.wxXCkey = 1;
                cDPB.wxXCkey = 3;
                _(oVOB, xAPB);
                var oHPB = _n('v');
                _rz(z, oHPB, 'class', 350, e, s, gg);
                var lIPB = _v();
                _(oHPB, lIPB);
                if (_oz(z, 351, e, s, gg)) {
                    lIPB.wxVkey = 1;
                    var aJPB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            352,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(lIPB, aJPB);
                }
                var tKPB = _mz(
                    z,
                    'kv',
                    [
                        'bind:addImage',
                        363,
                        'bind:deleteGallery',
                        1,
                        'bind:onGalleryUrlChange',
                        2,
                        'canEdit',
                        3,
                        'data-type',
                        4,
                        'defaultUrl',
                        5,
                        'galleryUrl',
                        6,
                        'grap',
                        7,
                        'itemHeight',
                        8,
                        'itemWidth',
                        9,
                        'length',
                        10
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(oHPB, tKPB);
                lIPB.wxXCkey = 1;
                lIPB.wxXCkey = 3;
                _(oVOB, oHPB);
                var eLPB = _n('v');
                _rz(z, eLPB, 'class', 374, e, s, gg);
                var bMPB = _v();
                _(eLPB, bMPB);
                if (_oz(z, 375, e, s, gg)) {
                    bMPB.wxVkey = 1;
                }
                var xOPB = _mz(
                    z,
                    'kv',
                    [
                        'bind:addImage',
                        376,
                        'bind:deleteGallery',
                        1,
                        'bind:onGalleryUrlChange',
                        2,
                        'canEdit',
                        3,
                        'data-type',
                        4,
                        'defaultUrl',
                        5,
                        'galleryUrl',
                        6,
                        'grap',
                        7,
                        'itemHeight',
                        8,
                        'itemWidth',
                        9,
                        'length',
                        10
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(eLPB, xOPB);
                var oNPB = _v();
                _(eLPB, oNPB);
                if (_oz(z, 387, e, s, gg)) {
                    oNPB.wxVkey = 1;
                    var oPPB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            388,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oNPB, oPPB);
                }
                bMPB.wxXCkey = 1;
                oNPB.wxXCkey = 1;
                oNPB.wxXCkey = 3;
                _(oVOB, eLPB);
                var fQPB = _n('v');
                _rz(z, fQPB, 'class', 399, e, s, gg);
                var cRPB = _v();
                _(fQPB, cRPB);
                if (_oz(z, 400, e, s, gg)) {
                    cRPB.wxVkey = 1;
                }
                var lWPB = _mz(
                    z,
                    'kv',
                    [
                        'bind:addImage',
                        401,
                        'bind:deleteGallery',
                        1,
                        'bind:onGalleryUrlChange',
                        2,
                        'canEdit',
                        3,
                        'data-type',
                        4,
                        'defaultUrl',
                        5,
                        'galleryUrl',
                        6,
                        'grap',
                        7,
                        'itemHeight',
                        8,
                        'itemWidth',
                        9,
                        'length',
                        10
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(fQPB, lWPB);
                var hSPB = _v();
                _(fQPB, hSPB);
                if (_oz(z, 412, e, s, gg)) {
                    hSPB.wxVkey = 1;
                    var aXPB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            413,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(hSPB, aXPB);
                }
                var oTPB = _v();
                _(fQPB, oTPB);
                if (_oz(z, 424, e, s, gg)) {
                    oTPB.wxVkey = 1;
                    var tYPB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            425,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oTPB, tYPB);
                }
                var cUPB = _v();
                _(fQPB, cUPB);
                if (_oz(z, 436, e, s, gg)) {
                    cUPB.wxVkey = 1;
                    var eZPB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            437,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(cUPB, eZPB);
                }
                var oVPB = _v();
                _(fQPB, oVPB);
                if (_oz(z, 448, e, s, gg)) {
                    oVPB.wxVkey = 1;
                    var b1PB = _mz(
                        z,
                        'kv',
                        [
                            'bind:addImage',
                            449,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'canEdit',
                            3,
                            'data-type',
                            4,
                            'defaultUrl',
                            5,
                            'galleryUrl',
                            6,
                            'grap',
                            7,
                            'itemHeight',
                            8,
                            'itemWidth',
                            9,
                            'length',
                            10
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oVPB, b1PB);
                }
                cRPB.wxXCkey = 1;
                hSPB.wxXCkey = 1;
                hSPB.wxXCkey = 3;
                oTPB.wxXCkey = 1;
                oTPB.wxXCkey = 3;
                cUPB.wxXCkey = 1;
                cUPB.wxXCkey = 3;
                oVPB.wxXCkey = 1;
                oVPB.wxXCkey = 3;
                _(oVOB, fQPB);
                var o2PB = _n('t');
                _(oVOB, o2PB);
                var x3PB = _n('t');
                _(oVOB, x3PB);
                xWOB.wxXCkey = 1;
                _(cQMB, oVOB);
            }
            var oRMB = _v();
            _(oPMB, oRMB);
            if (_oz(z, 460, e, s, gg)) {
                oRMB.wxVkey = 1;
                var o4PB = _mz(z, 'i', ['bind:cancel', 461, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4], [], e, s, gg);
                _(oRMB, o4PB);
            }
            var f5PB = _n('an');
            _rz(z, f5PB, 'id', 466, e, s, gg);
            _(oPMB, f5PB);
            cQMB.wxXCkey = 1;
            cQMB.wxXCkey = 3;
            cQMB.wxXCkey = 3;
            cQMB.wxXCkey = 3;
            oRMB.wxXCkey = 1;
            oRMB.wxXCkey = 3;
            _(r, oPMB);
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
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx8_XC_26';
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
    $gwx8_XC_26();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/b/d/a.wxml'] = [$gwx8_XC_26, './packageCenter/b/d/a.wxml'];
} else {
    __wxAppCode__['packageCenter/b/d/a.wxml'] = $gwx8_XC_26('./packageCenter/b/d/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/riskCaptainReview/riskCaptainReview.wxml'] = [$gwx8_XC_26, './packageCenter/pages/riskCaptainReview/riskCaptainReview.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/riskCaptainReview/riskCaptainReview.wxml'] = $gwx8_XC_26('./packageCenter/pages/riskCaptainReview/riskCaptainReview.wxml');
}
__wxRoute = 'packageCenter/b/d/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/b/d/a.js';
define(
    'packageCenter/b/d/a.js',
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
        var a = 'add';
        (0, e.p)({
            externalClasses: ['item-class', 'close-class', 'img-class'],
            p: {
                galleryUrl: [
                    4,
                    [],
                    function (t) {
                        var { length: i, canEdit: r, hideAddBtn: l, countOneLine: n, defaultUrl: s } = this;
                        if (s && r && !t.length) {
                            t.push({
                                type: 'default_url',
                                url: s,
                                isDefault: true
                            });
                        }
                        var g = i + t.filter((t) => t.isDefault).length;
                        if ((t.length < g) & (r || !l)) {
                            t = t.concat({
                                type: a
                            });
                        }
                        var h = Math.ceil(t.length / n);
                        this.originList = this.getSortList(t);
                        this.s({
                            lineCount: h,
                            list: (0, e.dB)(this.originList),
                            _length: g
                        });
                    }
                ],
                length: [1, 9],
                hideAddBtn: [2, true],
                canEdit: [2, true],
                itemHeight: [1, 200],
                itemWidth: [1, 200],
                itemBorderRadius: [1, 0],
                grap: [1, 14],
                noPreview: [2, false],
                countOneLine: [1, 3],
                markInfo: [3, {}],
                useDefaultUpload: [2, false],
                addTitle: [0, '添加图片'],
                addBgImg: [0, ''],
                noGrayBg: [2, false],
                defaultUrl: [0, '']
            },
            d: {
                list: [],
                ADD_TYPE: a,
                lineCount: 1,
                draging: false,
                targetUrl: '',
                lastIndex: 0
            },
            m: {
                getSortList(a, i) {
                    var { keepIndex: r = false } = void 0 === i ? {} : i;
                    var { itemHeight: l, itemWidth: n, grap: s, countOneLine: g } = this;
                    return a.map((a, i) => {
                        var h = Math.ceil((i + 1) % g) || g;
                        var d = Math.ceil((i + 1) / g);
                        return t(
                            t({}, a),
                            {},
                            {
                                index: r ? a.index : i,
                                x: (0, e.I)((h - 1) * (n + s)),
                                y: (0, e.I)((d - 1) * l + Math.max(0, d - 1) * s)
                            }
                        );
                    });
                },
                handleTouchEnd() {
                    if (this.draging) {
                        this.originList = this.getSortList(this.list);
                        this.s({
                            draging: false,
                            targetUrl: '',
                            list: (0, e.dB)(this.originList)
                        });
                        this.t('onGalleryUrlChange', {
                            galleryUrl: (0, e.dB)(this.originList).filter((t) => t.type !== a)
                        });
                    }
                },
                handleDragStart(t) {
                    var { index: a, url: i } = (0, e.g)(t);
                    this.draging ||
                        this.s({
                            targetUrl: i,
                            targetIndex: a,
                            lastIndex: a,
                            draging: true
                        });
                },
                pU() {
                    return this.getSortList(this.list).filter((t) => t.type !== a);
                },
                addImage() {
                    var { draging: t, useDefaultUpload: a, _length: i, galleryUrl: r, length: l } = this;
                    if (!t) {
                        var n = this.pU();
                        a
                            ? (0, e.bH)(i - r.length, {
                                  anti: true,
                                  onSizeChange: (t) => {
                                      this.t('onGalleryUrlChange', {
                                          galleryUrl: [...n, ...t]
                                      });
                                  }
                              }).catch(e.e)
                            : this.t('addImage', {
                                  maxSize: l
                              });
                    }
                },
                previewGalleries(t) {
                    var { list: a, noPreview: i } = this;
                    var { index: r } = (0, e.g)(t);
                    var l = a;
                    if (l[r].showChangeHint) {
                        return this.changeImage(t);
                    }
                    i ||
                        e.w.previewImage({
                            current: (0, e.$)(l[r].url),
                            urls: l.map((t) => (0, e.$)(t.url))
                        });
                    this.t('onImgClick', t.target.dataset);
                },
                changeImage: (0, e._)(function (t) {
                    var that = this;
                    var { useDefaultUpload: i } = that;
                    var { index: r } = (0, e.g)(t);
                    return (0, e.D)(function () {
                        if (i) {
                            var l = that.pU();
                            return (0, e.f)(
                                (0, e.bH)(1, {
                                    anti: true
                                }).catch(e.e),
                                function (t) {
                                    if ((t = t || []) && t[0]) {
                                        l.splice(r, 1, t[0]);
                                        that.t('onGalleryUrlChange', {
                                            galleryUrl: l
                                        });
                                    }
                                }
                            );
                        }
                        that.t('changeImage', t.target.dataset);
                    });
                }),
                deleteGallery(t) {
                    var { useDefaultUpload: a } = this;
                    if (a) {
                        var { index: i } = (0, e.g)(t);
                        var r = this.pU();
                        r.splice(i, 1);
                        this.t('onGalleryUrlChange', {
                            galleryUrl: r
                        });
                    } else {
                        this.t('deleteGallery', t.target.dataset);
                    }
                },
                handleChange(i) {
                    var { x: r, y: l, source: n } = (0, e.g)(i);
                    var { draging: s, grap: g, itemWidth: h, itemHeight: d, countOneLine: u, list: o, targetIndex: c, lastIndex: p } = this;
                    if ('touch' === n && s) {
                        var f = Math.floor(((0, e.ab)(r) + h / 2) / (h + g));
                        var m = Math.floor(((0, e.ab)(l) + d / 2) / (d + g));
                        var v = Math.min(m * u + f, o.filter((t) => t.type !== a).length - 1);
                        if (v !== p) {
                            var U = (0, e.dB)(this.originList);
                            if (c !== v) {
                                var y = U.splice(c, 1)[0];
                                U.splice(v, 0, y);
                            }
                            var x = this.getSortList(U, {
                                keepIndex: true
                            });
                            this.s(
                                t(
                                    {
                                        lastIndex: v
                                    },
                                    x.reduce((t, e, a) => (a !== v ? ((t['list[' + a + ']'] = e), t) : ((t['list[' + a + '].url'] = e.url), t)), {})
                                )
                            );
                        }
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/b/d/a.js'
    }
);
require('./packageCenter/b/d/a.js');
__wxRoute = 'packageCenter/pages/riskCaptainReview/riskCaptainReview';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/riskCaptainReview/riskCaptainReview.js';
define(
    'packageCenter/pages/riskCaptainReview/riskCaptainReview.js',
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

        var e = require('../../../@babel/runtime/y');
        var a = require('../../../@babel/runtime/w');
        var t = require('../../../@babel/runtime/a');
        var i = require('../../../c');
        var s = require('../../$/a5');
        var r = require('../../c');
        var l = ['deliveryType', 'orderSnList'];
        var n = {
            INIT: 0,
            NO_REVIEWED: 1,
            NO_PASS: 2,
            PASS: 3,
            PARTIAL_REFUSE: 7
        };
        var u = 'img';
        (0, s.p)({
            pageProperties: r.cU,
            isManualReview: false,
            mixins: [i.gl],
            data: {
                yellowTip: '',
                showCancelModal: false,
                hasSubmitSuccess: false,
                canEdit: true,
                commit: false,
                reject: false,
                status: 0,
                COMMIT_STATUS: n,
                showRiskReview: true,
                idCardImages: [],
                licenseImages: [],
                facadeImages: [],
                signContractImages: [],
                environmentImages: [],
                selfPickupDeliveryImages: [],
                virtualDeliveryImages: [],
                receiptImages: [],
                communicateGoodsDetailImages: [],
                communityChatImages: [],
                deliveryChatImages: [],
                transportImages: [],
                harvestImages: [],
                deliveryImages: [],
                virtualGoodsSellImages: [],
                payChatImages: [],
                note: '',
                NEW_MAX: 9,
                riskList: [],
                userMaterialSn: '',
                useNewVersion: false,
                showRiskPage: false,
                EL_TYPE: u,
                isLogistics: true,
                isVirtual: false,
                isNoLogistics: false,
                orderSnStr: '',
                isPartShow: false,
                partShowMaterials: [],
                refuseData: {},
                communicateGoodsDetailText: '',
                fulfillmentText: '',
                completeFulfillment: false,
                unShipOrders: ''
            },
            onLoad: (0, i._)(function () {
                var that = this;
                var { is_manual_review: a } = that.$query;
                return (0, i.D)(function () {
                    if (a) {
                        that.isManualReview = !!a;
                        return (0, i.f)(that.queryIsCommitCertificate().catch(i.e), function (a) {
                            that.setData({
                                yellowTip: '为快速解决您的问题，请将所需材料尽快提供到审核小组',
                                showRiskPage: true,
                                useNewVersion: a
                            });
                            if (a) {
                                that.queryWithdrawUserInfo();
                            }
                        });
                    }
                    that.setData({
                        showRiskPage: true
                    });
                    that.fetchSubmittals();
                });
            }),
            queryIsCommitCertificate: (0, i._)(function () {
                return (0, i.f)(
                    this.$baseRequest({
                        url: '/api/ktt/safe/withdraw/audit/query/certificate',
                        $c: true,
                        $s: true
                    }).catch(i.e),
                    function (e) {
                        e = e || {};
                        var { tipsInfo: a, commitResult: t, useNewVersion: s } = e || {};
                        return (0, i.d)(
                            function () {
                                if (!t && a) {
                                    return (0, i.f)(
                                        (0, i.aj)({
                                            title: a
                                        }),
                                        function () {
                                            getCurrentPages().length > 1
                                                ? (0, i.dy)()
                                                : (0, i.bk)({
                                                      url: i.L.index
                                                  });
                                        }
                                    );
                                }
                            },
                            function () {
                                return s;
                            }
                        );
                    }
                );
            }),
            addImage: (0, i._)(function (e) {
                var that = this;
                var { type: s, maxSize: r } = (0, i.g)(e);
                var l = (0, i.k)(that, s) || [];
                if (!(l.length >= r)) {
                    return (0, i.a8)(
                        (0, i.bH)(r - l.length, {
                            anti: false,
                            isRect: false,
                            onSizeChange: (e) => {
                                that.setData(t({}, s, [...l, ...e]));
                            }
                        }).catch(i.e)
                    );
                }
                (0, i.h)({
                    title: '最多只能上传' + r + '张图片',
                    icon: 'none'
                });
            }),
            deleteGallery(e) {
                var { index: a, type: s } = (0, i.g)(e);
                var r = [...((0, i.k)(this, s) || [])];
                r.splice(a, 1);
                this.setData(t({}, s, r));
            },
            handleGalleryUrlChange(e) {
                var a = (0, i.g)(e, 'type');
                var { galleryUrl: s } = (0, i.g)(e);
                this.setData(t({}, a, s));
            },
            onInput(e) {
                var { value: a } = e.detail;
                this.setData({
                    note: a
                });
            },
            confirm() {
                this.setData({
                    showCancelModal: false
                });
            },
            submit: (0, i._)(function () {
                var that = this;
                var {
                    note: t,
                    canEdit: s,
                    idCardImages: l,
                    licenseImages: n,
                    facadeImages: u,
                    signContractImages: m,
                    environmentImages: d,
                    selfPickupDeliveryImages: o,
                    virtualDeliveryImages: c,
                    receiptImages: g,
                    communicateGoodsDetailImages: h,
                    communityChatImages: I,
                    deliveryChatImages: p,
                    transportImages: v,
                    harvestImages: f,
                    deliveryImages: y,
                    virtualGoodsSellImages: S,
                    payChatImages: D,
                    isLogistics: b,
                    isVirtual: q,
                    isNoLogistics: w
                } = that;
                if (!s) {
                    return that.$showToast({
                        title: '您已提交过资料'
                    });
                }
                var C = new i.bN();
                C.add('required', t, '请填写生意模式说明');
                C.add('required', b || q || w, '请选择发货类型');
                C.add('required', l.length, '请上传团长手持身份证照片');
                if (b) {
                    C.add('required', d.length, '请上传发货类型证明');
                }
                if (w) {
                    C.add('required', o.length, '请上传发货类型证明');
                    C.add('required', y.length, '自提/同城配送商品货物交付现场照片');
                }
                if (q) {
                    C.add('required', c.length, '请上传发货类型证明');
                    C.add('required', S.length, '虚拟核销证明');
                }
                if (b || w) {
                    C.add('required', g.length, '请上传近期主要售卖商品进货单据');
                    C.add('required', p.length, '商品交付相关聊天截图');
                }
                C.add('required', h.length, '请上传与用户沟通涉及商品明细的证明');
                C.add('required', I.length, '请上传社群聊天售货截图');
                C.add('required', f.length, '用户收货相关凭证');
                var k = C.validate();
                if (!k) {
                    var T = {
                        idCardImages: l.map((e) => e.url),
                        licenseImages: n.map((e) => e.url),
                        facadeImages: u.map((e) => e.url),
                        signContractImages: m.map((e) => e.url),
                        communicateGoodsDetailImages: h.map((e) => e.url),
                        communityChatImages: I.map((e) => e.url),
                        harvestImages: f.map((e) => e.url)
                    };
                    var R = [];
                    if (b) {
                        Object.assign(T, {
                            environmentImages: d.map((e) => e.url)
                        });
                        R.push(0);
                    }
                    if (w) {
                        Object.assign(T, {
                            selfPickupDeliveryImages: o.map((e) => e.url),
                            deliveryImages: y.map((e) => e.url),
                            transportImages: v.map((e) => e.url)
                        });
                        R.push(2);
                    }
                    if (q) {
                        Object.assign(T, {
                            virtualDeliveryImages: c.map((e) => e.url),
                            virtualGoodsSellImages: S.map((e) => e.url)
                        });
                        R.push(1);
                    }
                    if (b || w) {
                        Object.assign(T, {
                            receiptImages: g.map((e) => e.url),
                            deliveryChatImages: p.map((e) => e.url),
                            payChatImages: D.map((e) => e.url)
                        });
                    }
                    return (0, i.f)(
                        that.$showModal(
                            a(
                                a(
                                    {},
                                    n.length
                                        ? {
                                              title: '确认提交材料吗?',
                                              content: '请确保身份证和营业执照上文字清晰可见。如果内容模糊，可能导致申诉不通过。'
                                          }
                                        : {
                                              title: '营业执照未上传，是否继续提交',
                                              content: '如果材料不完整，可能导致申诉不通过。请确保身份证上文字清晰可见。'
                                          }
                                ),
                                {},
                                {
                                    cancelText: '返回修改',
                                    confirmText: '确认提交'
                                }
                            )
                        ),
                        function (s) {
                            if (null == s ? void 0 : s.confirm) {
                                return that
                                    .$baseRequest(
                                        a(
                                            a({}, r.cV),
                                            {},
                                            {
                                                data: a(
                                                    a(
                                                        {
                                                            note: t,
                                                            deliveryTypes: R
                                                        },
                                                        T
                                                    ),
                                                    {},
                                                    {
                                                        type: that.isManualReview ? 1 : 0
                                                    }
                                                )
                                            }
                                        )
                                    )
                                    .then(() => {
                                        that.setData({
                                            hasSubmitSuccess: true
                                        });
                                    })
                                    .catch(i.e);
                            }
                        }
                    );
                }
                that.$showToast({
                    title: k
                });
            }),
            partRefuseSubmit: (0, i._)(function () {
                var that = this;
                var {
                    note: t,
                    canEdit: s,
                    idCardImages: l,
                    licenseImages: n,
                    facadeImages: u,
                    signContractImages: m,
                    environmentImages: d,
                    selfPickupDeliveryImages: o,
                    virtualDeliveryImages: c,
                    receiptImages: g,
                    communicateGoodsDetailImages: h,
                    communityChatImages: I,
                    completeFulfillment: p,
                    deliveryChatImages: v,
                    transportImages: f,
                    harvestImages: y,
                    deliveryImages: S,
                    virtualGoodsSellImages: D,
                    payChatImages: b,
                    communicateGoodsDetailText: q,
                    fulfillmentText: w,
                    unShipOrders: C,
                    isPartShow: k,
                    refuseData: T
                } = that;
                if (!s) {
                    return that.$showToast({
                        title: '您已提交过资料'
                    });
                }
                var R = new i.bN();
                if (T.note) {
                    R.add('required', t, '请填写生意模式说明');
                }
                if (T.idCardImages) {
                    R.add('required', l.length, '请上传团长手持身份证照片');
                }
                if (T.environmentImages) {
                    R.add('required', d.length, '请上传发货类型证明');
                }
                if (T.selfPickupDeliveryImages) {
                    R.add('required', o.length, '请上传发货类型证明');
                }
                if (T.deliveryImages) {
                    R.add('required', S.length, '自提/同城配送商品货物交付现场照片');
                }
                if (T.virtualDeliveryImages) {
                    R.add('required', c.length, '请上传发货类型证明');
                }
                if (T.virtualGoodsSellImages) {
                    R.add('required', D.length, '虚拟核销证明');
                }
                if (T.receiptImages) {
                    R.add('required', g.length, '请上传近期主要售卖商品进货单据');
                }
                if (T.deliveryChatImages) {
                    R.add('required', v.length, '商品交付相关聊天截图');
                }
                if (T.communicateGoodsDetailImages) {
                    R.add('required', h.length, '请上传与用户沟通涉及商品明细的证明');
                }
                if (T.communityChatImages) {
                    R.add('required', I.length, '请上传社群聊天售货截图');
                }
                if (T.harvestImages) {
                    R.add('required', y.length, '用户收货相关凭证');
                }
                if (k) {
                    if (T.communicateGoodsDetailText) {
                        R.add('required', q, '请填写在售商品明细');
                    }
                    if (T.fulfillmentText) {
                        R.add('required', w, '请填写当前履约证明');
                    }
                    if (T.unShipOrders) {
                        R.add('required', C, '请填写未发货订单');
                    }
                }
                var O = R.validate();
                if (!O) {
                    var E = {
                        idCardImages: l.map((e) => e.url),
                        licenseImages: n.map((e) => e.url),
                        facadeImages: u.map((e) => e.url),
                        signContractImages: m.map((e) => e.url),
                        communicateGoodsDetailImages: h.map((e) => e.url),
                        communityChatImages: I.map((e) => e.url),
                        harvestImages: y.map((e) => e.url)
                    };
                    if (T.environmentImages) {
                        Object.assign(E, {
                            environmentImages: d.map((e) => e.url)
                        });
                    }
                    if (T.selfPickupDeliveryImages) {
                        Object.assign(E, {
                            selfPickupDeliveryImages: o.map((e) => e.url)
                        });
                    }
                    if (T.deliveryImages) {
                        Object.assign(E, {
                            deliveryImages: S.map((e) => e.url)
                        });
                    }
                    if (T.transportImages) {
                        Object.assign(E, {
                            transportImages: f.map((e) => e.url)
                        });
                    }
                    if (T.virtualDeliveryImages) {
                        Object.assign(E, {
                            virtualDeliveryImages: c.map((e) => e.url)
                        });
                    }
                    if (T.virtualGoodsSellImages) {
                        Object.assign(E, {
                            virtualGoodsSellImages: D.map((e) => e.url)
                        });
                    }
                    if (T.receiptImages) {
                        Object.assign(E, {
                            receiptImages: g.map((e) => e.url)
                        });
                    }
                    if (T.deliveryChatImages) {
                        Object.assign(E, {
                            deliveryChatImages: v.map((e) => e.url)
                        });
                    }
                    if (T.payChatImages) {
                        Object.assign(E, {
                            payChatImages: b.map((e) => e.url)
                        });
                    }
                    if ('boolean' == typeof T.completeFulfillment) {
                        Object.assign(E, {
                            completeFulfillment: p
                        });
                    }
                    if (k) {
                        Object.assign(E, {
                            communicateGoodsDetailText: q,
                            fulfillmentText: w,
                            unShipOrders: C
                        });
                    }
                    return (0, i.f)(
                        that.$showModal(
                            a(
                                a(
                                    {},
                                    T.licenseImages
                                        ? n.length
                                            ? {
                                                  title: '确认提交材料吗?'
                                              }
                                            : {
                                                  title: '营业执照未上传，是否继续提交',
                                                  content: '如果材料不完整，可能导致申诉不通过'
                                              }
                                        : {
                                              title: '确认提交材料吗?'
                                          }
                                ),
                                {},
                                {
                                    cancelText: '返回修改',
                                    confirmText: '确认提交'
                                }
                            )
                        ),
                        function (s) {
                            if (null == s ? void 0 : s.confirm) {
                                return that
                                    .$baseRequest(
                                        a(
                                            a({}, r.cV),
                                            {},
                                            {
                                                data: a(
                                                    a(
                                                        {
                                                            note: t
                                                        },
                                                        E
                                                    ),
                                                    {},
                                                    {
                                                        type: that.isManualReview ? 1 : 0
                                                    }
                                                )
                                            }
                                        )
                                    )
                                    .then(() => {
                                        that.setData({
                                            hasSubmitSuccess: true
                                        });
                                    })
                                    .catch(i.e);
                            }
                        }
                    );
                }
                that.$showToast({
                    title: O
                });
            }),
            handleBack() {
                var { hasSubmitSuccess: e, note: a, useNewVersion: t, idCardImages: s } = this;
                if (t) {
                    (0, i.dy)();
                } else {
                    var r = a.length || s.length;
                    !e && r && this.canEdit
                        ? this.setData({
                              showCancelModal: true
                          })
                        : (0, i.dy)();
                }
            },
            backAndStore() {
                (0, i.dy)();
            },
            back() {
                (0, i.dy)();
            },
            fetchSubmittals: (0, i._)(function () {
                var that = this;
                return (0, i.f)(that.$baseRequest(a({}, r.cW)).catch(i.e), function (s) {
                    if (null == s ? void 0 : s.info) {
                        var r = (0, i.k)(s, 'info') || {};
                        var { deliveryType: u, orderSnList: m } = r;
                        var d = e(r, l);
                        var o = {
                            isLogistics: (u || []).includes(0),
                            isVirtual: (u || []).includes(1),
                            isNoLogistics: (u || []).includes(2),
                            orderSnStr: (m || []).join('、')
                        };
                        Object.entries(d).forEach((e) => {
                            var [a, t] = e;
                            Array.isArray(t)
                                ? (o[a] = t.map((e) => ({
                                      url: e
                                  })))
                                : null != t && (o[a] = t);
                        });
                        var c = (0, i.k)(s, 'isPartShow');
                        var g = (0, i.k)(s, 'partShowMaterials') || [];
                        if (c) {
                            var h = {};
                            (g || []).forEach((e) => {
                                h[e.name] = true;
                            });
                            return void that.setData(
                                a(
                                    {
                                        yellowTip:
                                            r.status === n.INIT || r.status === n.NO_REVIEWED
                                                ? '您的店铺存在风险，请提交相关资质审核'
                                                : r.refuseReason
                                                ? '驳回原因：' + r.refuseReason
                                                : '您的店铺存在风险，请提交相关资质审核',
                                        isPartShow: c,
                                        partShowMaterials: g,
                                        refuseData: h
                                    },
                                    o
                                ),
                                that.checkEdit
                            );
                        }
                        r.status === n.INIT
                            ? that.setData(
                                  a(
                                      {
                                          yellowTip: '您的店铺存在风险，请提交相关资质审核'
                                      },
                                      o
                                  )
                              )
                            : that.setData(
                                  a(
                                      {
                                          yellowTip: r.refuseReason ? '驳回原因：' + r.refuseReason : '您的店铺存在风险，请提交相关资质审核'
                                      },
                                      o
                                  ),
                                  that.checkEdit
                              );
                    }
                });
            }),
            checkEdit() {
                [n.INIT, n.NO_PASS, n.PARTIAL_REFUSE].includes(this.status)
                    ? this.setData({
                          canEdit: true
                      })
                    : this.setData({
                          canEdit: false
                      });
            },
            queryWithdrawUserInfo: (0, i._)(function () {
                var that = this;
                return (0, i.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt/safe/user_material/base_info/query',
                            $c: true,
                            $s: true
                        })
                        .catch(i.e),
                    function (t) {
                        if (t) {
                            var { elements: s, userMaterialSn: r = '' } = t;
                            var l = (s || []).map((e) => {
                                var { elementType: t, elementValue: s } = e;
                                return a(
                                    a({}, e),
                                    {},
                                    {
                                        elementValue:
                                            t === u
                                                ? (0, i.aF)(() => JSON.parse(s), []).map((e) => ({
                                                      url: e
                                                  }))
                                                : s
                                    }
                                );
                            });
                            that.setData({
                                riskList: l,
                                userMaterialSn: r
                            });
                        }
                    }
                );
            }),
            newHandleGalleryUrlChange(e) {
                var { idx: a } = (0, i.g)(e);
                var { galleryUrl: s } = (0, i.g)(e);
                this.setData(t({}, 'riskList[' + a + '].elementValue', s));
            },
            newDeleteGallery(e) {
                var { index: a, idx: s } = (0, i.g)(e);
                var { riskList: r } = this;
                var l = [...((0, i.k)(r, s + '.elementValue') || [])];
                l.splice(a, 1);
                this.setData(t({}, 'riskList[' + s + '].elementValue', l));
            },
            newAddImage: (0, i._)(function (e) {
                var that = this;
                var { idx: s } = (0, i.g)(e);
                var { riskList: r } = that;
                var l = (0, i.k)(r, s + '.elementValue') || [];
                if (!(l.length >= 9)) {
                    return (0, i.a8)(
                        (0, i.bH)(9 - l.length, {
                            anti: false,
                            isRect: false,
                            onSizeChange: (e) => {
                                that.setData(t({}, 'riskList[' + s + '].elementValue', [...l, ...e]));
                            }
                        }).catch(i.e)
                    );
                }
                (0, i.h)({
                    title: '最多只能上传9张图片',
                    icon: 'none'
                });
            }),
            newOnInput(e) {
                var { value: a, idx: s } = (0, i.g)(e);
                this.setData(t({}, 'riskList[' + s + '].elementValue', a));
            },
            newHandleSubmit: (0, i._)(function () {
                for (var that = this, { riskList: a = [], userMaterialSn: t } = that, s = '', r = 0; r < a.length; r++) {
                    var { required: l, elementValue: n } = a[r];
                    if (l && n.length < 1) {
                        s = '请填写第' + (r + 1) + '项的内容';
                        break;
                    }
                }
                if (!s) {
                    var m = a.map((e) => {
                        var { elementValue: a, elementKey: t, elementType: i } = e;
                        return {
                            elementKey: t,
                            elementValue: i === u ? JSON.stringify(a.map((e) => e.url)) : a
                        };
                    });
                    return (0, i.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt/safe/user_material/base_info/commit',
                                $c: true,
                                $s: true,
                                data: {
                                    elements: m,
                                    userMaterialSn: t
                                }
                            })
                            .catch(i.e),
                        function (a) {
                            if (null == a ? void 0 : a.success) {
                                that.setData({
                                    hasSubmitSuccess: true
                                });
                            }
                        }
                    );
                }
                that.$showToast({
                    title: s
                });
            }),
            partialRefuseInput(e) {
                var { value: a, type: s } = (0, i.g)(e);
                this.setData(t({}, s, a));
            },
            setCompleteStatusChecked() {
                this.setData({
                    completeFulfillment: true
                });
            },
            setCompleteStatusUnChecked() {
                this.setData({
                    completeFulfillment: false
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/riskCaptainReview/riskCaptainReview.js'
    }
);
require('./packageCenter/pages/riskCaptainReview/riskCaptainReview.js');
