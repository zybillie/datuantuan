$gwx8_XC_29 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_29 || [];
        function gz$gwx8_XC_29_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1 = [];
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
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1;
        }
        function gz$gwx8_XC_29_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_29_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_29_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_29_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([3, '批发商申请资料填写']);
                Z([[7], [3, 'inited']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'COMMIT_STATUS']], [3, 'PASS']]
                ]);
                Z([3, '您的申请已通过，无需再次填写申请']);
                Z([3, 'order']);
                Z([
                    [2, '||'],
                    [[7], [3, 'hasSubmitSuccess']],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'COMMIT_STATUS']], [3, 'NO_REVIEWED']]
                    ]
                ]);
                Z([3, 'dd8']);
                Z([3, 'wx/bf1b']);
                Z([3, '添加身份证']);
                Z([3, 'addImage']);
                Z([3, 'deleteGallery']);
                Z([3, 'handleGalleryUrlChange']);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'idCardImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/6cdd.png.slim.png']);
                Z([[7], [3, 'idCardImages']]);
                Z([1, 24]);
                Z([1, 212]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'idCardImages']]], [3, 'max']]);
                Z([3, '上传图片']);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'licenseImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/4b02.png.slim.png']);
                Z([[7], [3, 'licenseImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'licenseImages']]], [3, 'max']]);
                Z(z[21]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'facadeImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/be93.png.slim.png']);
                Z([[7], [3, 'facadeImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'facadeImages']]], [3, 'max']]);
                Z(z[21]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'contractImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/ea77.png.slim.png']);
                Z([[7], [3, 'contractImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'contractImages']]], [3, 'max']]);
                Z(z[21]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'signContractImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/9dc9.png.slim.png']);
                Z([[7], [3, 'signContractImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'signContractImages']]], [3, 'max']]);
                Z(z[21]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'environmentImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/1382.png.slim.png']);
                Z([[7], [3, 'environmentImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'environmentImages']]], [3, 'max']]);
                Z(z[21]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'receiptImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/4a48.png.slim.png']);
                Z([[7], [3, 'receiptImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'receiptImages']]], [3, 'max']]);
                Z(z[21]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'communityChatImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/bf81.png.slim.png']);
                Z([[7], [3, 'communityChatImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'communityChatImages']]], [3, 'max']]);
                Z(z[21]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'harvestImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/255a.png.slim.png']);
                Z([[7], [3, 'harvestImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'harvestImages']]], [3, 'max']]);
                Z(z[21]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'deliveryImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/947e.png.slim.png']);
                Z([[7], [3, 'deliveryImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'deliveryImages']]], [3, 'max']]);
                Z(z[21]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'virtualGoodsSellImages']]);
                Z(z[103]);
                Z([[7], [3, 'virtualGoodsSellImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'virtualGoodsSellImages']]], [3, 'max']]);
                Z(z[21]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'fulfillmentImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/83d4.png.slim.png']);
                Z([[7], [3, 'fulfillmentImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'fulfillmentImages']]], [3, 'max']]);
                Z(z[21]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'billImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/6f6c.png.slim.png']);
                Z([[7], [3, 'billImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'billImages']]], [3, 'max']]);
                Z(z[21]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z([[6], [[7], [3, 'UPLOAD_MAP']], [3, 'payChatImages']]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/d403.png.slim.png']);
                Z([[7], [3, 'payChatImages']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[18]);
                Z([[6], [[6], [[7], [3, 'UPLOAD_CONFIG_MAP']], [[6], [[7], [3, 'UPLOAD_MAP']], [3, 'payChatImages']]], [3, 'max']]);
                Z([3, 'toggleProtocol']);
                Z([3, 'dit']);
                Z([[7], [3, 'protocolSelected']]);
                Z([[7], [3, 'showSubmitConfirm']]);
                Z([3, 'closeSubmitConfirmDialog']);
                Z([3, 'inner']);
                Z([[7], [3, 'avatar']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_29_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_29_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_29 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_29 = true;
        var x = ['./packageCenter/b/g/a.wxml', './packageCenter/pages/wholesalerApply/wholesalerApply.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_29_1();
            var bEQB = _mz(z, 'movable-area', ['bindtouchend', 0, 'style', 1], [], e, s, gg);
            var oFQB = _v();
            _(bEQB, oFQB);
            var xGQB = function (fIQB, oHQB, cJQB, gg) {
                var oLQB = _mz(
                    z,
                    'movable-view',
                    ['bindchange', 5, 'bindlongpress', 1, 'class', 2, 'damping', 3, 'data-index', 4, 'data-url', 5, 'direction', 6, 'disabled', 7, 'style', 8, 'x', 9, 'y', 10],
                    [],
                    fIQB,
                    oHQB,
                    gg
                );
                var cMQB = _v();
                _(oLQB, cMQB);
                if (_oz(z, 16, fIQB, oHQB, gg)) {
                    cMQB.wxVkey = 1;
                }
                var oNQB = _mz(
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
                    fIQB,
                    oHQB,
                    gg
                );
                _(oLQB, oNQB);
                cMQB.wxXCkey = 1;
                _(cJQB, oLQB);
                return cJQB;
            };
            oFQB.wxXCkey = 4;
            _2z(z, 3, xGQB, e, s, gg, oFQB, 'galleryItem', 'index', 'url');
            _(r, bEQB);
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
            var z = gz$gwx8_XC_29_2();
            var aPQB = _n('r');
            _rz(z, aPQB, 'style', 0, e, s, gg);
            var eRQB = _mz(z, 'el', ['usePlace', -1, 'showHomeTip', 1, 'title', 1], [], e, s, gg);
            _(aPQB, eRQB);
            var tQQB = _v();
            _(aPQB, tQQB);
            if (_oz(z, 3, e, s, gg)) {
                tQQB.wxVkey = 1;
                var bSQB = _v();
                _(tQQB, bSQB);
                if (_oz(z, 4, e, s, gg)) {
                    bSQB.wxVkey = 1;
                    var xUQB = _mz(z, 'bw', ['hintText', 5, 'type', 1], [], e, s, gg);
                    _(bSQB, xUQB);
                } else if (_oz(z, 7, e, s, gg)) {
                    bSQB.wxVkey = 2;
                } else {
                    bSQB.wxVkey = 3;
                    var oVQB = _n('v');
                    _rz(z, oVQB, 'class', 8, e, s, gg);
                    var fWQB = _n('a');
                    _rz(z, fWQB, 'src', 9, e, s, gg);
                    _(oVQB, fWQB);
                    var cXQB = _n('v');
                    var hYQB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            10,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(cXQB, hYQB);
                    var oZQB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            21,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(cXQB, oZQB);
                    var c1QB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            32,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(cXQB, c1QB);
                    var o2QB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            43,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(cXQB, o2QB);
                    var l3QB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            54,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(cXQB, l3QB);
                    var a4QB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            65,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(cXQB, a4QB);
                    _(oVQB, cXQB);
                    var t5QB = _n('v');
                    var e6QB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            76,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(t5QB, e6QB);
                    var b7QB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            87,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(t5QB, b7QB);
                    var o8QB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            98,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(t5QB, o8QB);
                    var x9QB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            109,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(t5QB, x9QB);
                    var o0QB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            120,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(t5QB, o0QB);
                    _(oVQB, t5QB);
                    var fARB = _n('v');
                    var cBRB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            131,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(fARB, cBRB);
                    var hCRB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            142,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(fARB, hCRB);
                    var oDRB = _mz(
                        z,
                        'kv',
                        [
                            'addTitle',
                            153,
                            'bind:addImage',
                            1,
                            'bind:deleteGallery',
                            2,
                            'bind:onGalleryUrlChange',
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
                    _(fARB, oDRB);
                    _(oVQB, fARB);
                    var cERB = _mz(z, 'v', ['catchtap', 164, 'class', 1], [], e, s, gg);
                    var oFRB = _n('m');
                    _rz(z, oFRB, 'select', 166, e, s, gg);
                    _(cERB, oFRB);
                    _(oVQB, cERB);
                    var lGRB = _n('t');
                    _(oVQB, lGRB);
                    _(bSQB, oVQB);
                    var aHRB = _n('t');
                    _(bSQB, aHRB);
                }
                var oTQB = _v();
                _(tQQB, oTQB);
                if (_oz(z, 167, e, s, gg)) {
                    oTQB.wxVkey = 1;
                    var tIRB = _mz(z, 'c', ['bind:close', 168, 'closeType', 1], [], e, s, gg);
                    var eJRB = _n('a');
                    _rz(z, eJRB, 'src', 170, e, s, gg);
                    _(tIRB, eJRB);
                    _(oTQB, tIRB);
                }
                bSQB.wxXCkey = 1;
                bSQB.wxXCkey = 3;
                bSQB.wxXCkey = 3;
                oTQB.wxXCkey = 1;
                oTQB.wxXCkey = 3;
            }
            tQQB.wxXCkey = 1;
            tQQB.wxXCkey = 3;
            _(r, aPQB);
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
                g = '$gwx8_XC_29';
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
    $gwx8_XC_29();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/b/g/a.wxml'] = [$gwx8_XC_29, './packageCenter/b/g/a.wxml'];
} else {
    __wxAppCode__['packageCenter/b/g/a.wxml'] = $gwx8_XC_29('./packageCenter/b/g/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/wholesalerApply/wholesalerApply.wxml'] = [$gwx8_XC_29, './packageCenter/pages/wholesalerApply/wholesalerApply.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/wholesalerApply/wholesalerApply.wxml'] = $gwx8_XC_29('./packageCenter/pages/wholesalerApply/wholesalerApply.wxml');
}
__wxRoute = 'packageCenter/b/g/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/b/g/a.js';
define(
    'packageCenter/b/g/a.js',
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
                        var d = Math.ceil(t.length / n);
                        this.originList = this.getSortList(t);
                        this.s({
                            lineCount: d,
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
                        var d = Math.ceil((i + 1) % g) || g;
                        var h = Math.ceil((i + 1) / g);
                        return t(
                            t({}, a),
                            {},
                            {
                                index: r ? a.index : i,
                                x: (0, e.I)((d - 1) * (n + s)),
                                y: (0, e.I)((h - 1) * l + Math.max(0, h - 1) * s)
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
                    var { draging: t, useDefaultUpload: a, _length: i, galleryUrl: r } = this;
                    if (!t) {
                        var l = this.pU();
                        a
                            ? (0, e.bH)(i - r.length, {
                                  anti: true,
                                  onSizeChange: (t) => {
                                      this.t('onGalleryUrlChange', {
                                          galleryUrl: [...l, ...t]
                                      });
                                  }
                              }).catch(e.e)
                            : this.t('addImage');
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
                    var { draging: s, grap: g, itemWidth: d, itemHeight: h, countOneLine: u, list: o, targetIndex: c, lastIndex: p } = this;
                    if ('touch' === n && s) {
                        var f = Math.floor(((0, e.ab)(r) + d / 2) / (d + g));
                        var m = Math.floor(((0, e.ab)(l) + h / 2) / (h + g));
                        var v = Math.min(m * u + f, o.filter((t) => t.type !== a).length - 1);
                        if (v !== p) {
                            var U = (0, e.dB)(this.originList);
                            if (c !== v) {
                                var y = U.splice(c, 1)[0];
                                U.splice(v, 0, y);
                            }
                            var I = this.getSortList(U, {
                                keepIndex: true
                            });
                            this.s(
                                t(
                                    {
                                        lastIndex: v
                                    },
                                    I.reduce((t, e, a) => (a !== v ? ((t['list[' + a + ']'] = e), t) : ((t['list[' + a + '].url'] = e.url), t)), {})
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
        currentFile: 'packageCenter/b/g/a.js'
    }
);
require('./packageCenter/b/g/a.js');
__wxRoute = 'packageCenter/pages/wholesalerApply/wholesalerApply';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/wholesalerApply/wholesalerApply.js';
define(
    'packageCenter/pages/wholesalerApply/wholesalerApply.js',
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

        var e;
        var a;
        var t;
        var s = require('../../../@babel/runtime/w');
        var i = require('../../../@babel/runtime/a');
        var r = require('../../../c');
        var m = require('../../$/a5');
        var n = require('../../c');
        (t = a || (a = {})).idCardImages = 'idCardImages';
        t.licenseImages = 'licenseImages';
        t.facadeImages = 'facadeImages';
        t.contractImages = 'contractImages';
        t.signContractImages = 'signContractImages';
        t.environmentImages = 'environmentImages';
        t.receiptImages = 'receiptImages';
        t.communityChatImages = 'communityChatImages';
        t.harvestImages = 'harvestImages';
        t.deliveryImages = 'deliveryImages';
        t.virtualGoodsSellImages = 'virtualGoodsSellImages';
        t.fulfillmentImages = 'fulfillmentImages';
        t.billImages = 'billImages';
        t.payChatImages = 'payChatImages';
        var o =
            (i(
                i(
                    i(
                        i(
                            i(
                                i(
                                    i(
                                        i(
                                            i(
                                                i((e = {}), a.idCardImages, {
                                                    max: 9,
                                                    require: true,
                                                    name: '货物前手持身份证照片'
                                                }),
                                                a.licenseImages,
                                                {
                                                    max: 9,
                                                    require: true,
                                                    name: '在自家门店前的营业执照'
                                                }
                                            ),
                                            a.facadeImages,
                                            {
                                                max: 9,
                                                require: true,
                                                name: '店面照片'
                                            }
                                        ),
                                        a.contractImages,
                                        {
                                            max: 9,
                                            require: true,
                                            name: '租赁合同'
                                        }
                                    ),
                                    a.signContractImages,
                                    {
                                        max: 9,
                                        require: false,
                                        name: '签约合同'
                                    }
                                ),
                                a.environmentImages,
                                {
                                    max: 9,
                                    require: false,
                                    name: '办公环境照片'
                                }
                            ),
                            a.receiptImages,
                            {
                                max: 9,
                                require: true,
                                name: '商品进货单据'
                            }
                        ),
                        a.communityChatImages,
                        {
                            max: 9,
                            require: true,
                            name: '社群聊天售货截图'
                        }
                    ),
                    a.harvestImages,
                    {
                        max: 9,
                        require: false,
                        name: '用户收货相关凭证'
                    }
                ),
                a.deliveryImages,
                {
                    max: 9,
                    require: false,
                    name: '货物交付现场照片'
                }
            ),
            i(
                i(
                    i(
                        i(e, a.virtualGoodsSellImages, {
                            max: 9,
                            require: false,
                            name: '虚拟商品核销截图'
                        }),
                        a.fulfillmentImages,
                        {
                            max: 9,
                            require: true,
                            name: '履约证明'
                        }
                    ),
                    a.billImages,
                    {
                        max: 9,
                        require: false,
                        name: '会计对账单'
                    }
                ),
                a.payChatImages,
                {
                    max: 9,
                    require: false,
                    name: '涉及大金额的付款截图'
                }
            ));
        var l = {
            INIT: 0,
            NO_REVIEWED: 1,
            NO_PASS: 2,
            PASS: 3
        };
        (0, m.p)({
            pageProperties: n.ds,
            mixins: [r.gf],
            data: {
                inited: false,
                hasSubmitSuccess: false,
                commit: false,
                reject: false,
                status: l.INIT,
                COMMIT_STATUS: l,
                protocolSelected: false,
                showRiskReview: true,
                UPLOAD_MAP: a,
                UPLOAD_CONFIG_MAP: o,
                idCardImages: [],
                licenseImages: [],
                facadeImages: [],
                contractImages: [],
                signContractImages: [],
                environmentImages: [],
                receiptImages: [],
                communityChatImages: [],
                harvestImages: [],
                deliveryImages: [],
                virtualGoodsSellImages: [],
                fulfillmentImages: [],
                billImages: [],
                payChatImages: [],
                note: '',
                currentUserInfo: {},
                showSubmitConfirm: false
            },
            onLoad() {
                this.fetchSubmittals();
            },
            addImage: (0, r._)(function (e) {
                var that = this;
                var t = (0, r.g)(e, 'type');
                var s = that[t];
                var m = o[t].max;
                if (!(s.length >= m)) {
                    return (0, r.a8)(
                        (0, r.bH)(m - s.length, {
                            anti: false,
                            isRect: false,
                            onSizeChange: (e) => {
                                that.setData(i({}, t, [...s, ...e]));
                            }
                        }).catch(r.e)
                    );
                }
                (0, r.h)({
                    title: '最多只能上传' + m + '张图片',
                    icon: 'none'
                });
            }),
            deleteGallery(e) {
                var { index: a } = (0, r.g)(e);
                var t = (0, r.g)(e, 'type');
                var s = [...this[t]];
                s.splice(a, 1);
                this.setData(i({}, t, s));
            },
            handleGalleryUrlChange: (0, r._)(function (e) {
                var a = (0, r.g)(e, 'type');
                var { galleryUrl: t } = (0, r.g)(e);
                this.setData(i({}, a, t));
                return (0, r.f)();
            }),
            onInput(e) {
                var { value: a } = e.detail;
                this.setData({
                    note: a
                });
            },
            toggleProtocol() {
                this.setData({
                    protocolSelected: !this.protocolSelected
                });
            },
            submit: (0, r._)(function () {
                var that = this;
                var { note: a } = that;
                var t = {};
                Object.keys(o).forEach((a) => {
                    t[a] = (that[a] || []).map((e) => e.url || '');
                });
                that.setData({
                    showSubmitConfirm: false
                });
                that.$showLoading({
                    mask: true
                });
                return (0, r.f)(
                    that
                        .$baseRequest(
                            s(
                                s({}, n.cV),
                                {},
                                {
                                    data: s(
                                        s(
                                            {
                                                note: a
                                            },
                                            t
                                        ),
                                        {},
                                        {
                                            type: 2
                                        }
                                    )
                                }
                            )
                        )
                        .catch(r.e),
                    function (a) {
                        that.$hideLoading();
                        (null == a ? void 0 : a.success)
                            ? that.setData({
                                  hasSubmitSuccess: true
                              })
                            : that.$showToast({
                                  title: '提交失败，请重新尝试~'
                              });
                    }
                );
            }),
            back() {
                (0, r.bk)({
                    url: r.L.index
                });
            },
            fetchSubmittals: (0, r._)(function () {
                var that = this;
                that.$showLoading();
                return (0, r.f)(
                    that
                        .$baseRequest(
                            s(
                                s({}, n.cW),
                                {},
                                {
                                    data: {
                                        type: 2
                                    }
                                }
                            )
                        )
                        .catch(r.e),
                    function (a) {
                        that.$hideLoading();
                        if (null == a ? void 0 : a.info) {
                            var t = a.info;
                            Object.entries(t).forEach((e) => {
                                var [a, s] = e;
                                Array.isArray(s)
                                    ? (t[a] = s
                                          .filter((e) => !!e)
                                          .map((e) => ({
                                              url: e
                                          })))
                                    : (t[a] = s || '');
                            });
                            if (t.status === l.NO_PASS) {
                                that.$showToast({
                                    title: '您的资料被驳回，请重新填写认证资料'
                                });
                            }
                            that.setData(
                                s(
                                    {
                                        inited: true
                                    },
                                    t
                                )
                            );
                        } else {
                            that.setData({
                                inited: true
                            });
                        }
                    }
                );
            }),
            read() {
                (0, r.eA)(r.a6.KTT_WHOLESALE_APPLY_PROTOCOL);
            },
            preSubmit() {
                var { currentUserInfo: e, protocolSelected: a } = this;
                var t = new r.bN();
                Object.keys(o).forEach((e) => {
                    var { name: a, require: s } = o[e];
                    if (s) {
                        t.add('minLength', this[e] || [], 1, '请上传' + a);
                    }
                });
                var s = t.validate();
                if (s) {
                    this.$showToast({
                        title: s
                    });
                } else {
                    if (!a) {
                        return this.$showToast({
                            title: '请阅读并同意《特别条款》'
                        });
                    }
                    var i = (null == e ? void 0 : e.avatar) || 'https://promotion.pddpic.com/promo/ktt/wx/1c41.png.slim.png';
                    var m = (null == e ? void 0 : e.nickName) || '快团团用户';
                    this.setData({
                        avatar: i,
                        nickName: m,
                        showSubmitConfirm: true
                    });
                }
            },
            closeSubmitConfirmDialog() {
                this.setData({
                    showSubmitConfirm: false
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/wholesalerApply/wholesalerApply.js'
    }
);
require('./packageCenter/pages/wholesalerApply/wholesalerApply.js');
