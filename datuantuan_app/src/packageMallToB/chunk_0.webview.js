$gwx16_XC_0 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_0 || [];
        function gz$gwx16_XC_0_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([[7], [3, 'show']]);
                Z([3, '切换店铺营业状态']);
                Z([3, 'rs']);
                Z([3, 'body']);
                Z([3, 'br4']);
                Z([3, 'aeV']);
                Z([3, 'rt']);
                Z([[6], [[7], [3, 'MALL_STATUS']], [3, 'ACTIVE']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'MALL_STATUS']], [3, 'ACTIVE']]
                ]);
                Z([3, 'ru']);
                Z([3, 'lj']);
                Z([3, '开始营业']);
                Z([3, 'dl']);
                Z([3, '团长主页将显示店铺入口']);
                Z(z[6]);
                Z(z[7]);
                Z([[6], [[7], [3, 'MALL_STATUS']], [3, 'PAUSED']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'MALL_STATUS']], [3, 'PAUSED']]
                ]);
                Z(z[10]);
                Z(z[11]);
                Z([3, '暂停营业']);
                Z(z[13]);
                Z([3, '团长主页将隐藏店铺入口']);
                Z([3, 'rv']);
                Z([3, 'rw']);
                Z([3, 'setMallBizStatus']);
                Z([3, 'lm']);
                Z([3, '确定']);
                Z([3, '138']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1;
        }
        function gz$gwx16_XC_0_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '!'],
                    [[7], [3, 'hiddenTopShare']]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'mallStyle']]
                ]);
                Z([3, 'a18']);
                Z([[7], [3, 'styles']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hidePositiveInfo']]
                    ],
                    [[7], [3, 'showHelpSellBtn']]
                ]);
                Z([3, 'tm']);
                Z([3, 'btn b5j']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/0443']]]);
                Z([3, 'a19']);
                Z([[7], [3, 'showIconText']]);
                Z([3, 'a14']);
                Z([[6], [[7], [3, 'shareTrackingInfo']], [3, 'recommend']]);
                Z([3, '推荐赚']);
                Z([
                    [2, '!'],
                    [[7], [3, 'noChat']]
                ]);
                Z([3, 'goToChat']);
                Z([3, 'btn a13']);
                Z([[7], [3, 'chatRedPointValue']]);
                Z([[7], [3, 'isUndisturbed']]);
                Z([3, 'nl']);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[7], [3, 'chatRedPointValue']],
                        [1, 999]
                    ],
                    [1, '999+'],
                    [[7], [3, 'chatRedPointValue']]
                ]);
                Z(z[18]);
                Z([
                    [2, '?:'],
                    [[7], [3, '$isAcgTheme']],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/904b.png.slim.png'],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/7148.png.slim.png']
                ]);
                Z(z[8]);
                Z(z[9]);
                Z(z[10]);
                Z([3, '客服']);
                Z([[7], [3, 'showSubscribeInvite']]);
                Z([3, 'to']);
                Z([3, 'btn a17']);
                Z([3, 'position: relative;']);
                Z([3, 'position: relative;height: 52rpx;']);
                Z([[6], [[7], [3, 'shareTrackingInfo']], [3, 'subscribeInvite']]);
                Z([3, 'width: 52rpx;height: 52rpx;']);
                Z([
                    [2, '?:'],
                    [[7], [3, '$isAcgTheme']],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/c285.png.slim.png'],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/c888.png.slim.png']
                ]);
                Z(z[8]);
                Z([
                    [2, '!'],
                    [[7], [3, 'showSubscribeTips']]
                ]);
                Z(z[18]);
                Z(z[9]);
                Z(z[10]);
                Z([3, '订阅邀请']);
                Z(z[35]);
                Z([3, 'a2i']);
                Z([3, '邀请团员订阅，开团消息及时通知']);
                Z([[7], [3, 'canShare']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'noPoster']]
                ]);
                Z([3, 'createPoster']);
                Z([3, 'btn a15']);
                Z([[7], [3, 'showXCMaterialIcon']]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/15f5']]]);
                Z(z[8]);
                Z(z[9]);
                Z(z[10]);
                Z([3, '素材']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/2d69']]]);
                Z(z[8]);
                Z(z[9]);
                Z(z[10]);
                Z([3, '朋友圈']);
                Z([[7], [3, 'customMessageShare']]);
                Z([3, 'rP']);
                Z([3, 'btn _g']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/3f65']]]);
                Z(z[8]);
                Z(z[9]);
                Z(z[10]);
                Z([3, '分享']);
                Z([3, 'handleShare']);
                Z(z[60]);
                Z([[7], [3, 'shareInfo']]);
                Z([3, 'topshare']);
                Z([[7], [3, 'type']]);
                Z([3, 'share']);
                Z(z[61]);
                Z(z[8]);
                Z(z[9]);
                Z(z[10]);
                Z(z[65]);
                Z([3, 'a1_']);
                Z(z[14]);
                Z([3, 'a1- a2e']);
                Z([3, 'a2b']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/24fa']]]);
                Z([3, 'a2a']);
                Z([3, 'a2c']);
                Z(z[25]);
                Z(z[45]);
                Z(z[79]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/7bfa']]]);
                Z(z[82]);
                Z(z[83]);
                Z([3, '海报']);
                Z([3, 'a1- a2f']);
                Z(z[58]);
                Z(z[59]);
                Z([3, 'a2h _g']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/3fc4']]]);
                Z([3, 'a2a inline']);
                Z(z[83]);
                Z(z[65]);
                Z(z[66]);
                Z([3, 'a2h _g a2d']);
                Z(z[68]);
                Z(z[69]);
                Z(z[70]);
                Z(z[71]);
                Z(z[61]);
                Z(z[96]);
                Z([3, 'a2c a2g']);
                Z(z[65]);
                Z([3, 'goToXCMaterial']);
                Z([3, 'saveImage']);
                Z([[7], [3, 'curActBindMoments']]);
                Z([[7], [3, 'defaultLocation']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'showMmpMoments']],
                    [[7], [3, 'momentsForWxVolist']],
                    [[4], [[5]]]
                ]);
                Z([[7], [3, 'multiShareImages']]);
                Z([[7], [3, 'shareImage']]);
                Z([3, 'topShare']);
                Z([[7], [3, 'showShareImage']]);
                Z([[7], [3, 'isB']]);
                Z([[7], [3, 'shareImagePathType']]);
                Z([[7], [3, 'useWxShareImageMenu']]);
                Z(z[27]);
                Z([[7], [3, 'shareCard']]);
                Z([[7], [3, 'showSubscribePanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_2);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_2;
        }
        function gz$gwx16_XC_0_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'ffa']);
                Z([3, 'O0']);
                Z([3, 'b9e']);
                Z([3, 'mallLanding']);
                Z([3, 'dd']);
                Z([3, '新功能上线啦！快来看看吧~满减、秒杀、分享，让你的店铺蹭蹭蹭涨起来']);
                Z([3, 'a4p']);
                Z([3, '查看']);
                Z([3, 'ffb']);
                Z([3, 'mall-info-content']);
                Z([3, 'e8u']);
                Z([3, 'OU']);
                Z([3, 'ais']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'shopLogo']]);
                Z([3, 'ffc']);
                Z([3, 'ait']);
                Z([a, [[7], [3, 'shopName']]]);
                Z([3, 'toggleMallStatusPanelShow']);
                Z([
                    a,
                    [3, 'ffd '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'mallBizStatus']],
                            [[6], [[7], [3, 'MALL_STATUS']], [3, 'PAUSED']]
                        ],
                        [1, 'c61'],
                        [1, 'lz']
                    ]
                ]);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'mallBizStatus']],
                            [[6], [[7], [3, 'MALL_STATUS']], [3, 'PAUSED']]
                        ],
                        [1, '暂停营业'],
                        [1, '正在营业']
                    ],
                    [3, ' ']
                ]);
                Z([3, 'handlePreview']);
                Z([3, 'ffe']);
                Z([3, ' 进店 ']);
                Z([3, 'd']);
                Z([3, 'fff']);
                Z([3, 'OQ']);
                Z([3, 'rP']);
                Z([[6], [[6], [[7], [3, 'redPointMap']], [[6], [[7], [3, 'BADGE_ID']], [3, 'CHAT_MESSAGE']]], [3, 'value']]);
                Z([[7], [3, 'collectionActivityNo']]);
                Z([[7], [3, 'customMessageShare']]);
                Z([[7], [3, 'shareParams']]);
                Z([3, 'wz ffg ffp']);
                Z([3, 'OS']);
                Z([3, 'dum']);
                Z([3, 'j2']);
                Z([3, '店铺订单']);
                Z([3, 'ffh']);
                Z([3, 'ffi']);
                Z([[6], [[7], [3, 'redPointMap']], [[6], [[7], [3, 'BADGE_ID']], [3, 'MALL_ORDER']]]);
                Z([3, '新订单']);
                Z([3, '查看全部']);
                Z(z[40]);
                Z([3, 'ffm']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[6], [[7], [3, 'redPointMap']], [[6], [[7], [3, 'BADGE_ID']], [3, 'MALL_ORDER']]], [3, 'value']],
                            [1, 99]
                        ],
                        [1, '99+'],
                        [[6], [[6], [[7], [3, 'redPointMap']], [[6], [[7], [3, 'BADGE_ID']], [3, 'MALL_ORDER']]], [3, 'value']]
                    ]
                ]);
                Z([3, 'ffo']);
                Z([3, 'OR']);
                Z([3, 'wz ffg']);
                Z(z[35]);
                Z(z[36]);
                Z([3, '店铺商品']);
                Z(z[38]);
                Z(z[39]);
                Z(z[42]);
                Z(z[46]);
                Z([3, 'age']);
                Z([3, 'abe']);
                Z([3, 'ffn']);
                Z([a, [[6], [[7], [3, 'shopGoods']], [3, 'normalGoodsNum']]]);
                Z([3, 'ffv']);
                Z([3, '销售中']);
                Z(z[57]);
                Z(z[58]);
                Z([a, [[6], [[7], [3, 'shopGoods']], [3, 'hideGoodsNum']]]);
                Z(z[60]);
                Z([3, '已下架']);
                Z([3, 'abe d42']);
                Z([3, 'ffn ax3']);
                Z(z[60]);
                Z([3, '新增商品']);
                Z([3, 'OT']);
                Z(z[48]);
                Z(z[35]);
                Z(z[36]);
                Z([3, '店铺数据']);
                Z(z[38]);
                Z(z[39]);
                Z(z[42]);
                Z(z[46]);
                Z(z[56]);
                Z(z[57]);
                Z(z[58]);
                Z([a, [[6], [[7], [3, 'shopStatistics']], [3, 'totalIncomeYuan']]]);
                Z(z[60]);
                Z([3, '总收入']);
                Z(z[57]);
                Z(z[58]);
                Z([a, [[6], [[7], [3, 'shopStatistics']], [3, 'totalOrderNum']]]);
                Z(z[60]);
                Z([3, '总订单']);
                Z(z[57]);
                Z(z[58]);
                Z([a, [[6], [[7], [3, 'shopStatistics']], [3, 'totalVisitorNum']]]);
                Z(z[60]);
                Z([3, '总访客']);
                Z(z[48]);
                Z(z[35]);
                Z(z[36]);
                Z([3, '更多功能']);
                Z([3, 'ffq']);
                Z([3, 'index']);
                Z([3, 'item']);
                Z([[7], [3, 'MORE_OPTS']]);
                Z([3, 'O3']);
                Z([
                    a,
                    [3, 'ffr '],
                    [
                        [2, '?:'],
                        [
                            [2, '!=='],
                            [[7], [3, 'index']],
                            [1, 2]
                        ],
                        [1, 'ffu'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'key']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'item']], [3, 'tip']],
                        [[7], [3, 'showMallNewStyleTemplate']]
                    ],
                    [1, 'NEW'],
                    [1, '']
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'icon']]);
                Z([3, 'ffs']);
                Z([3, 'fft']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'text']]]);
                Z([3, 'OV']);
                Z([3, 'OW']);
                Z([[7], [3, 'customShareDialogConfigObj']]);
                Z([[7], [3, 'showCustomShareDialog']]);
                Z(z[19]);
                Z([3, 'setMallBizStatus']);
                Z([[7], [3, 'mallBizStatus']]);
                Z([[7], [3, 'showMallStatusPanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_3);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_0 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_0 = true;
        var x = ['./packageMallToB/$/bz.wxml', './packageMallToB/$/et.wxml', './packageMallToB/pages/mallHome/mallHome.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_0_1();
            var oB = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var xC = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var oD = _n('v');
            _rz(z, oD, 'class', 5, e, s, gg);
            var fE = _mz(z, 'v', ['bind:tap', 6, 'class', 1, 'data-value', 2], [], e, s, gg);
            var cF = _n('m');
            _rz(z, cF, 'select', 9, e, s, gg);
            _(fE, cF);
            var hG = _n('v');
            _rz(z, hG, 'class', 10, e, s, gg);
            var oH = _n('v');
            _rz(z, oH, 'class', 11, e, s, gg);
            var cI = _oz(z, 12, e, s, gg);
            _(oH, cI);
            _(hG, oH);
            var oJ = _n('v');
            _rz(z, oJ, 'class', 13, e, s, gg);
            var lK = _oz(z, 14, e, s, gg);
            _(oJ, lK);
            _(hG, oJ);
            _(fE, hG);
            _(oD, fE);
            var aL = _mz(z, 'v', ['bind:tap', 15, 'class', 1, 'data-value', 2], [], e, s, gg);
            var tM = _n('m');
            _rz(z, tM, 'select', 18, e, s, gg);
            _(aL, tM);
            var eN = _n('v');
            _rz(z, eN, 'class', 19, e, s, gg);
            var bO = _n('v');
            _rz(z, bO, 'class', 20, e, s, gg);
            var oP = _oz(z, 21, e, s, gg);
            _(bO, oP);
            _(eN, bO);
            var xQ = _n('v');
            _rz(z, xQ, 'class', 22, e, s, gg);
            var oR = _oz(z, 23, e, s, gg);
            _(xQ, oR);
            _(eN, xQ);
            _(aL, eN);
            _(oD, aL);
            _(xC, oD);
            var fS = _n('v');
            _rz(z, fS, 'class', 24, e, s, gg);
            var cT = _n('v');
            _rz(z, cT, 'class', 25, e, s, gg);
            var hU = _mz(z, 'v', ['bindtap', 26, 'class', 1], [], e, s, gg);
            var oV = _oz(z, 28, e, s, gg);
            _(hU, oV);
            _(cT, hU);
            _(fS, cT);
            var cW = _n('t');
            _(fS, cW);
            _(xC, fS);
            var oX = _n('t');
            _rz(z, oX, 'deltaHeight', 29, e, s, gg);
            _(xC, oX);
            _(oB, xC);
            _(r, oB);
            var lY = _n('an');
            _rz(z, lY, 'id', 30, e, s, gg);
            _(r, lY);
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
            var z = gz$gwx16_XC_0_2();
            var t1 = _v();
            _(r, t1);
            if (_oz(z, 0, e, s, gg)) {
                t1.wxVkey = 1;
                var e2 = _v();
                _(t1, e2);
                if (_oz(z, 1, e, s, gg)) {
                    e2.wxVkey = 1;
                    var b3 = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
                    var o4 = _v();
                    _(b3, o4);
                    if (_oz(z, 4, e, s, gg)) {
                        o4.wxVkey = 1;
                        var c8 = _mz(z, 'v', ['bind:tap', 5, 'class', 1], [], e, s, gg);
                        var o0 = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                        _(c8, o0);
                        var h9 = _v();
                        _(c8, h9);
                        if (_oz(z, 9, e, s, gg)) {
                            h9.wxVkey = 1;
                            var cAB = _n('v');
                            _rz(z, cAB, 'class', 10, e, s, gg);
                            var oBB = _n('e');
                            _rz(z, oBB, 'log', 11, e, s, gg);
                            var lCB = _oz(z, 12, e, s, gg);
                            _(oBB, lCB);
                            _(cAB, oBB);
                            _(h9, cAB);
                        }
                        h9.wxXCkey = 1;
                        h9.wxXCkey = 3;
                        _(o4, c8);
                    }
                    var x5 = _v();
                    _(b3, x5);
                    if (_oz(z, 13, e, s, gg)) {
                        x5.wxVkey = 1;
                        var aDB = _mz(z, 'v', ['bindtap', 14, 'class', 1], [], e, s, gg);
                        var tEB = _v();
                        _(aDB, tEB);
                        if (_oz(z, 16, e, s, gg)) {
                            tEB.wxVkey = 1;
                            var bGB = _v();
                            _(tEB, bGB);
                            if (_oz(z, 17, e, s, gg)) {
                                bGB.wxVkey = 1;
                                var oHB = _mz(z, 'b4', ['dot', -1, 'externalClass', 18], [], e, s, gg);
                                _(bGB, oHB);
                            } else {
                                bGB.wxVkey = 2;
                                var xIB = _mz(z, 'b4', ['content', 19, 'externalClass', 1], [], e, s, gg);
                                _(bGB, xIB);
                            }
                            bGB.wxXCkey = 1;
                            bGB.wxXCkey = 3;
                            bGB.wxXCkey = 3;
                        }
                        var oJB = _mz(z, 'a', ['src', 21, 'vClass', 1], [], e, s, gg);
                        _(aDB, oJB);
                        var eFB = _v();
                        _(aDB, eFB);
                        if (_oz(z, 23, e, s, gg)) {
                            eFB.wxVkey = 1;
                            var fKB = _n('v');
                            _rz(z, fKB, 'class', 24, e, s, gg);
                            var cLB = _oz(z, 25, e, s, gg);
                            _(fKB, cLB);
                            _(eFB, fKB);
                        }
                        tEB.wxXCkey = 1;
                        tEB.wxXCkey = 3;
                        eFB.wxXCkey = 1;
                        _(x5, aDB);
                    }
                    var o6 = _v();
                    _(b3, o6);
                    if (_oz(z, 26, e, s, gg)) {
                        o6.wxVkey = 1;
                        var hMB = _mz(z, 'v', ['bind:tap', 27, 'class', 1, 'style', 2], [], e, s, gg);
                        var oPB = _n('v');
                        _rz(z, oPB, 'style', 30, e, s, gg);
                        var lQB = _mz(z, 'e', ['useNew', -1, 'log', 31, 'style', 1], [], e, s, gg);
                        var aRB = _mz(z, 'a', ['src', 33, 'vClass', 1], [], e, s, gg);
                        _(lQB, aRB);
                        _(oPB, lQB);
                        var tSB = _mz(z, 'b4', ['dot', 35, 'externalClass', 1], [], e, s, gg);
                        _(oPB, tSB);
                        _(hMB, oPB);
                        var oNB = _v();
                        _(hMB, oNB);
                        if (_oz(z, 37, e, s, gg)) {
                            oNB.wxVkey = 1;
                            var eTB = _n('v');
                            _rz(z, eTB, 'class', 38, e, s, gg);
                            var bUB = _oz(z, 39, e, s, gg);
                            _(eTB, bUB);
                            _(oNB, eTB);
                        }
                        var cOB = _v();
                        _(hMB, cOB);
                        if (_oz(z, 40, e, s, gg)) {
                            cOB.wxVkey = 1;
                            var oVB = _n('v');
                            _rz(z, oVB, 'class', 41, e, s, gg);
                            var xWB = _oz(z, 42, e, s, gg);
                            _(oVB, xWB);
                            _(cOB, oVB);
                        }
                        oNB.wxXCkey = 1;
                        cOB.wxXCkey = 1;
                        _(o6, hMB);
                    }
                    var f7 = _v();
                    _(b3, f7);
                    if (_oz(z, 43, e, s, gg)) {
                        f7.wxVkey = 1;
                        var oXB = _v();
                        _(f7, oXB);
                        if (_oz(z, 44, e, s, gg)) {
                            oXB.wxVkey = 1;
                            var cZB = _mz(z, 'v', ['bindtap', 45, 'class', 1], [], e, s, gg);
                            var h1B = _v();
                            _(cZB, h1B);
                            if (_oz(z, 47, e, s, gg)) {
                                h1B.wxVkey = 1;
                                var c3B = _mz(z, 'a', ['src', 48, 'vClass', 1], [], e, s, gg);
                                _(h1B, c3B);
                                var o2B = _v();
                                _(h1B, o2B);
                                if (_oz(z, 50, e, s, gg)) {
                                    o2B.wxVkey = 1;
                                    var o4B = _n('v');
                                    _rz(z, o4B, 'class', 51, e, s, gg);
                                    var l5B = _oz(z, 52, e, s, gg);
                                    _(o4B, l5B);
                                    _(o2B, o4B);
                                }
                                o2B.wxXCkey = 1;
                            } else {
                                h1B.wxVkey = 2;
                                var t7B = _mz(z, 'a', ['src', 53, 'vClass', 1], [], e, s, gg);
                                _(h1B, t7B);
                                var a6B = _v();
                                _(h1B, a6B);
                                if (_oz(z, 55, e, s, gg)) {
                                    a6B.wxVkey = 1;
                                    var e8B = _n('v');
                                    _rz(z, e8B, 'class', 56, e, s, gg);
                                    var b9B = _oz(z, 57, e, s, gg);
                                    _(e8B, b9B);
                                    _(a6B, e8B);
                                }
                                a6B.wxXCkey = 1;
                            }
                            h1B.wxXCkey = 1;
                            h1B.wxXCkey = 3;
                            h1B.wxXCkey = 3;
                            _(oXB, cZB);
                        }
                        var fYB = _v();
                        _(f7, fYB);
                        if (_oz(z, 58, e, s, gg)) {
                            fYB.wxVkey = 1;
                            var o0B = _mz(z, 'v', ['bindtap', 59, 'class', 1], [], e, s, gg);
                            var oBC = _mz(z, 'a', ['src', 61, 'vClass', 1], [], e, s, gg);
                            _(o0B, oBC);
                            var xAC = _v();
                            _(o0B, xAC);
                            if (_oz(z, 63, e, s, gg)) {
                                xAC.wxVkey = 1;
                                var fCC = _n('v');
                                _rz(z, fCC, 'class', 64, e, s, gg);
                                var cDC = _oz(z, 65, e, s, gg);
                                _(fCC, cDC);
                                _(xAC, fCC);
                            }
                            xAC.wxXCkey = 1;
                            _(fYB, o0B);
                        } else {
                            fYB.wxVkey = 2;
                            var hEC = _mz(z, 'button', ['bindtap', 66, 'class', 1, 'data-info', 2, 'data-share-position', 3, 'data-type', 4, 'openType', 5], [], e, s, gg);
                            var cGC = _mz(z, 'a', ['src', 72, 'vClass', 1], [], e, s, gg);
                            _(hEC, cGC);
                            var oFC = _v();
                            _(hEC, oFC);
                            if (_oz(z, 74, e, s, gg)) {
                                oFC.wxVkey = 1;
                                var oHC = _n('v');
                                _rz(z, oHC, 'class', 75, e, s, gg);
                                var lIC = _oz(z, 76, e, s, gg);
                                _(oHC, lIC);
                                _(oFC, oHC);
                            }
                            oFC.wxXCkey = 1;
                            _(fYB, hEC);
                        }
                        oXB.wxXCkey = 1;
                        oXB.wxXCkey = 3;
                        fYB.wxXCkey = 1;
                        fYB.wxXCkey = 3;
                        fYB.wxXCkey = 3;
                    }
                    o4.wxXCkey = 1;
                    o4.wxXCkey = 3;
                    x5.wxXCkey = 1;
                    x5.wxXCkey = 3;
                    o6.wxXCkey = 1;
                    o6.wxXCkey = 3;
                    f7.wxXCkey = 1;
                    f7.wxXCkey = 3;
                    _(e2, b3);
                } else {
                    e2.wxVkey = 2;
                    var aJC = _n('v');
                    _rz(z, aJC, 'class', 77, e, s, gg);
                    var tKC = _mz(z, 'v', ['bindtap', 78, 'class', 1], [], e, s, gg);
                    var eLC = _n('v');
                    _rz(z, eLC, 'class', 80, e, s, gg);
                    var bMC = _mz(z, 'a', ['src', 81, 'vClass', 1], [], e, s, gg);
                    _(eLC, bMC);
                    _(tKC, eLC);
                    var oNC = _n('v');
                    _rz(z, oNC, 'class', 83, e, s, gg);
                    var xOC = _oz(z, 84, e, s, gg);
                    _(oNC, xOC);
                    _(tKC, oNC);
                    _(aJC, tKC);
                    var oPC = _mz(z, 'v', ['bindtap', 85, 'class', 1], [], e, s, gg);
                    var fQC = _mz(z, 'a', ['src', 87, 'vClass', 1], [], e, s, gg);
                    _(oPC, fQC);
                    var cRC = _n('v');
                    _rz(z, cRC, 'class', 89, e, s, gg);
                    var hSC = _oz(z, 90, e, s, gg);
                    _(cRC, hSC);
                    _(oPC, cRC);
                    _(aJC, oPC);
                    var oTC = _n('v');
                    _rz(z, oTC, 'class', 91, e, s, gg);
                    var cUC = _v();
                    _(oTC, cUC);
                    if (_oz(z, 92, e, s, gg)) {
                        cUC.wxVkey = 1;
                        var oVC = _mz(z, 'v', ['bindtap', 93, 'class', 1], [], e, s, gg);
                        var lWC = _mz(z, 'a', ['src', 95, 'vClass', 1], [], e, s, gg);
                        _(oVC, lWC);
                        var aXC = _n('text');
                        _rz(z, aXC, 'class', 97, e, s, gg);
                        var tYC = _oz(z, 98, e, s, gg);
                        _(aXC, tYC);
                        _(oVC, aXC);
                        _(cUC, oVC);
                    } else {
                        cUC.wxVkey = 2;
                        var eZC = _mz(z, 'button', ['bindtap', 99, 'class', 1, 'data-info', 2, 'data-share-position', 3, 'data-type', 4, 'openType', 5], [], e, s, gg);
                        var b1C = _mz(z, 'a', ['src', 105, 'vClass', 1], [], e, s, gg);
                        _(eZC, b1C);
                        var o2C = _n('text');
                        _rz(z, o2C, 'class', 107, e, s, gg);
                        var x3C = _oz(z, 108, e, s, gg);
                        _(o2C, x3C);
                        _(eZC, o2C);
                        _(cUC, eZC);
                    }
                    cUC.wxXCkey = 1;
                    cUC.wxXCkey = 3;
                    cUC.wxXCkey = 3;
                    _(aJC, oTC);
                    _(e2, aJC);
                }
                e2.wxXCkey = 1;
                e2.wxXCkey = 3;
                e2.wxXCkey = 3;
            }
            var o4C = _mz(
                z,
                'h',
                [
                    'newVersion',
                    -1,
                    'showClose',
                    -1,
                    'showNumIndicator',
                    -1,
                    'bind:goToXCMaterial',
                    109,
                    'bind:save',
                    1,
                    'curActBindMoments',
                    2,
                    'defaultLocation',
                    3,
                    'momentsForWxVolist',
                    4,
                    'multiShareImages',
                    5,
                    'shareImage',
                    6,
                    'shareRouterPosition',
                    7,
                    'show',
                    8,
                    'showXCMaterialEntry',
                    9,
                    'type',
                    10,
                    'useWxShareImageMenu',
                    11
                ],
                [],
                e,
                s,
                gg
            );
            _(r, o4C);
            var f5C = _mz(z, 'd9', ['bind:close', 121, 'shareCard', 1, 'show', 2], [], e, s, gg);
            _(r, f5C);
            t1.wxXCkey = 1;
            t1.wxXCkey = 3;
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
            var z = gz$gwx16_XC_0_3();
            var h7C = _n('r');
            _rz(z, h7C, 'style', 0, e, s, gg);
            var o8C = _n('el');
            o8C.attr['usePlace'] = true;
            _(h7C, o8C);
            var c9C = _n('v');
            _rz(z, c9C, 'class', 1, e, s, gg);
            var o0C = _mz(z, 'v', ['bindtap', 2, 'class', 1, 'data-pagekey', 2], [], e, s, gg);
            var lAD = _n('text');
            _rz(z, lAD, 'class', 5, e, s, gg);
            var aBD = _oz(z, 6, e, s, gg);
            _(lAD, aBD);
            _(o0C, lAD);
            var tCD = _n('v');
            _rz(z, tCD, 'class', 7, e, s, gg);
            var eDD = _oz(z, 8, e, s, gg);
            _(tCD, eDD);
            _(o0C, tCD);
            _(c9C, o0C);
            var bED = _n('v');
            _rz(z, bED, 'class', 9, e, s, gg);
            var oFD = _n('v');
            _rz(z, oFD, 'class', 10, e, s, gg);
            var xGD = _n('v');
            _rz(z, xGD, 'class', 11, e, s, gg);
            var oHD = _mz(z, 'j', ['bindtap', 12, 'externalClass', 1, 'mode', 2, 'src', 3], [], e, s, gg);
            _(xGD, oHD);
            var fID = _n('v');
            _rz(z, fID, 'class', 16, e, s, gg);
            var cJD = _n('v');
            _rz(z, cJD, 'class', 17, e, s, gg);
            var hKD = _oz(z, 18, e, s, gg);
            _(cJD, hKD);
            _(fID, cJD);
            var oLD = _mz(z, 'v', ['bind:tap', 19, 'class', 1], [], e, s, gg);
            var cMD = _oz(z, 21, e, s, gg);
            _(oLD, cMD);
            _(fID, oLD);
            _(xGD, fID);
            _(oFD, xGD);
            _(bED, oFD);
            var oND = _mz(z, 'v', ['bindtap', 22, 'class', 1], [], e, s, gg);
            var lOD = _oz(z, 24, e, s, gg);
            _(oND, lOD);
            var aPD = _n('v');
            _rz(z, aPD, 'class', 25, e, s, gg);
            _(oND, aPD);
            _(bED, oND);
            var tQD = _n('v');
            _rz(z, tQD, 'class', 26, e, s, gg);
            var eRD = _mz(
                z,
                'eo',
                [
                    'isShowTopShareButton',
                    -1,
                    'mallStyle',
                    -1,
                    'needRefresh',
                    -1,
                    'bind:goToChat',
                    27,
                    'bind:onCustomMessageShare',
                    1,
                    'chatRedPointValue',
                    2,
                    'collectionActivityNo',
                    3,
                    'customMessageShare',
                    4,
                    'shareParams',
                    5
                ],
                [],
                e,
                s,
                gg
            );
            _(tQD, eRD);
            _(bED, tQD);
            _(c9C, bED);
            var bSD = _n('v');
            _rz(z, bSD, 'class', 33, e, s, gg);
            var oTD = _mz(z, 'v', ['bindtap', 34, 'class', 1], [], e, s, gg);
            var xUD = _n('v');
            _rz(z, xUD, 'class', 36, e, s, gg);
            var oVD = _oz(z, 37, e, s, gg);
            _(xUD, oVD);
            _(oTD, xUD);
            var fWD = _n('v');
            _rz(z, fWD, 'class', 38, e, s, gg);
            var cXD = _n('v');
            _rz(z, cXD, 'class', 39, e, s, gg);
            var hYD = _v();
            _(cXD, hYD);
            if (_oz(z, 40, e, s, gg)) {
                hYD.wxVkey = 1;
                var c1D = _n('v');
                var o2D = _oz(z, 41, e, s, gg);
                _(c1D, o2D);
                _(hYD, c1D);
            } else {
                hYD.wxVkey = 2;
                var l3D = _n('v');
                var a4D = _oz(z, 42, e, s, gg);
                _(l3D, a4D);
                _(hYD, l3D);
            }
            var oZD = _v();
            _(cXD, oZD);
            if (_oz(z, 43, e, s, gg)) {
                oZD.wxVkey = 1;
                var t5D = _n('v');
                _rz(z, t5D, 'class', 44, e, s, gg);
                var e6D = _oz(z, 45, e, s, gg);
                _(t5D, e6D);
                _(oZD, t5D);
            }
            var b7D = _n('v');
            _rz(z, b7D, 'class', 46, e, s, gg);
            _(cXD, b7D);
            hYD.wxXCkey = 1;
            oZD.wxXCkey = 1;
            _(fWD, cXD);
            _(oTD, fWD);
            _(bSD, oTD);
            _(c9C, bSD);
            var o8D = _mz(z, 'v', ['bindtap', 47, 'class', 1], [], e, s, gg);
            var x9D = _n('v');
            _rz(z, x9D, 'class', 49, e, s, gg);
            var o0D = _n('v');
            _rz(z, o0D, 'class', 50, e, s, gg);
            var fAE = _oz(z, 51, e, s, gg);
            _(o0D, fAE);
            _(x9D, o0D);
            var cBE = _n('v');
            _rz(z, cBE, 'class', 52, e, s, gg);
            var hCE = _n('v');
            _rz(z, hCE, 'class', 53, e, s, gg);
            var oDE = _n('v');
            var cEE = _oz(z, 54, e, s, gg);
            _(oDE, cEE);
            _(hCE, oDE);
            var oFE = _n('v');
            _rz(z, oFE, 'class', 55, e, s, gg);
            _(hCE, oFE);
            _(cBE, hCE);
            _(x9D, cBE);
            _(o8D, x9D);
            var lGE = _n('v');
            _rz(z, lGE, 'class', 56, e, s, gg);
            var aHE = _n('v');
            _rz(z, aHE, 'class', 57, e, s, gg);
            var tIE = _n('v');
            _rz(z, tIE, 'class', 58, e, s, gg);
            var eJE = _oz(z, 59, e, s, gg);
            _(tIE, eJE);
            _(aHE, tIE);
            var bKE = _n('v');
            _rz(z, bKE, 'class', 60, e, s, gg);
            var oLE = _oz(z, 61, e, s, gg);
            _(bKE, oLE);
            _(aHE, bKE);
            _(lGE, aHE);
            var xME = _n('v');
            _rz(z, xME, 'class', 62, e, s, gg);
            var oNE = _n('v');
            _rz(z, oNE, 'class', 63, e, s, gg);
            var fOE = _oz(z, 64, e, s, gg);
            _(oNE, fOE);
            _(xME, oNE);
            var cPE = _n('v');
            _rz(z, cPE, 'class', 65, e, s, gg);
            var hQE = _oz(z, 66, e, s, gg);
            _(cPE, hQE);
            _(xME, cPE);
            _(lGE, xME);
            var oRE = _n('v');
            _rz(z, oRE, 'class', 67, e, s, gg);
            var cSE = _n('v');
            _rz(z, cSE, 'class', 68, e, s, gg);
            _(oRE, cSE);
            var oTE = _n('v');
            _rz(z, oTE, 'class', 69, e, s, gg);
            var lUE = _oz(z, 70, e, s, gg);
            _(oTE, lUE);
            _(oRE, oTE);
            _(lGE, oRE);
            _(o8D, lGE);
            _(c9C, o8D);
            var aVE = _mz(z, 'v', ['bindtap', 71, 'class', 1], [], e, s, gg);
            var tWE = _n('v');
            _rz(z, tWE, 'class', 73, e, s, gg);
            var eXE = _n('v');
            _rz(z, eXE, 'class', 74, e, s, gg);
            var bYE = _oz(z, 75, e, s, gg);
            _(eXE, bYE);
            _(tWE, eXE);
            var oZE = _n('v');
            _rz(z, oZE, 'class', 76, e, s, gg);
            var x1E = _n('v');
            _rz(z, x1E, 'class', 77, e, s, gg);
            var o2E = _n('v');
            var f3E = _oz(z, 78, e, s, gg);
            _(o2E, f3E);
            _(x1E, o2E);
            var c4E = _n('v');
            _rz(z, c4E, 'class', 79, e, s, gg);
            _(x1E, c4E);
            _(oZE, x1E);
            _(tWE, oZE);
            _(aVE, tWE);
            var h5E = _n('v');
            _rz(z, h5E, 'class', 80, e, s, gg);
            var o6E = _n('v');
            _rz(z, o6E, 'class', 81, e, s, gg);
            var c7E = _n('v');
            _rz(z, c7E, 'class', 82, e, s, gg);
            var o8E = _oz(z, 83, e, s, gg);
            _(c7E, o8E);
            _(o6E, c7E);
            var l9E = _n('v');
            _rz(z, l9E, 'class', 84, e, s, gg);
            var a0E = _oz(z, 85, e, s, gg);
            _(l9E, a0E);
            _(o6E, l9E);
            _(h5E, o6E);
            var tAF = _n('v');
            _rz(z, tAF, 'class', 86, e, s, gg);
            var eBF = _n('v');
            _rz(z, eBF, 'class', 87, e, s, gg);
            var bCF = _oz(z, 88, e, s, gg);
            _(eBF, bCF);
            _(tAF, eBF);
            var oDF = _n('v');
            _rz(z, oDF, 'class', 89, e, s, gg);
            var xEF = _oz(z, 90, e, s, gg);
            _(oDF, xEF);
            _(tAF, oDF);
            _(h5E, tAF);
            var oFF = _n('v');
            _rz(z, oFF, 'class', 91, e, s, gg);
            var fGF = _n('v');
            _rz(z, fGF, 'class', 92, e, s, gg);
            var cHF = _oz(z, 93, e, s, gg);
            _(fGF, cHF);
            _(oFF, fGF);
            var hIF = _n('v');
            _rz(z, hIF, 'class', 94, e, s, gg);
            var oJF = _oz(z, 95, e, s, gg);
            _(hIF, oJF);
            _(oFF, hIF);
            _(h5E, oFF);
            _(aVE, h5E);
            _(c9C, aVE);
            var cKF = _n('v');
            _rz(z, cKF, 'class', 96, e, s, gg);
            var oLF = _n('v');
            _rz(z, oLF, 'class', 97, e, s, gg);
            var lMF = _n('v');
            _rz(z, lMF, 'class', 98, e, s, gg);
            var aNF = _oz(z, 99, e, s, gg);
            _(lMF, aNF);
            _(oLF, lMF);
            _(cKF, oLF);
            var tOF = _n('v');
            _rz(z, tOF, 'class', 100, e, s, gg);
            var ePF = _v();
            _(tOF, ePF);
            var bQF = function (xSF, oRF, oTF, gg) {
                var cVF = _mz(z, 'v', ['bindtap', 104, 'class', 1, 'data-key', 2], [], xSF, oRF, gg);
                var hWF = _n('b4');
                _rz(z, hWF, 'content', 107, xSF, oRF, gg);
                var oXF = _mz(z, 'a', ['src', 108, 'vClass', 1], [], xSF, oRF, gg);
                _(hWF, oXF);
                _(cVF, hWF);
                var cYF = _n('v');
                _rz(z, cYF, 'class', 110, xSF, oRF, gg);
                var oZF = _oz(z, 111, xSF, oRF, gg);
                _(cYF, oZF);
                _(cVF, cYF);
                _(oTF, cVF);
                return oTF;
            };
            ePF.wxXCkey = 4;
            _2z(z, 103, bQF, e, s, gg, ePF, 'item', 'index', '');
            _(cKF, tOF);
            _(c9C, cKF);
            _(h7C, c9C);
            var l1F = _n('t');
            _(h7C, l1F);
            var a2F = _mz(z, 'px', ['bindclose', 112, 'bindconfirm', 1, 'config', 2, 'show', 3], [], e, s, gg);
            _(h7C, a2F);
            var t3F = _mz(z, 'kw', ['bind:close', 116, 'bind:succeed', 1, 'mallBizStatus', 2, 'show', 3], [], e, s, gg);
            _(h7C, t3F);
            _(r, h7C);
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
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx16_XC_0';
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
    $gwx16_XC_0();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/$/bz.wxml'] = [$gwx16_XC_0, './packageMallToB/$/bz.wxml'];
} else {
    __wxAppCode__['packageMallToB/$/bz.wxml'] = $gwx16_XC_0('./packageMallToB/$/bz.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/$/et.wxml'] = [$gwx16_XC_0, './packageMallToB/$/et.wxml'];
} else {
    __wxAppCode__['packageMallToB/$/et.wxml'] = $gwx16_XC_0('./packageMallToB/$/et.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallHome/mallHome.wxml'] = [$gwx16_XC_0, './packageMallToB/pages/mallHome/mallHome.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallHome/mallHome.wxml'] = $gwx16_XC_0('./packageMallToB/pages/mallHome/mallHome.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageMallToB/$/bz.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'rs{background-color:#fff;height:',
            [0, 704],
            ';position:relative;width:',
            [0, 750],
            '}\n.',
            [1],
            'rs .',
            [1],
            'rt{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 132],
            ';line-height:1;padding:',
            [0, 32],
            '}\n.',
            [1],
            'rs .',
            [1],
            'rt .',
            [1],
            'ru{margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'rs .',
            [1],
            'rt .',
            [1],
            'ru .',
            [1],
            'lj{color:#151516;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'rs .',
            [1],
            'rt .',
            [1],
            'ru .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'rs .',
            [1],
            'rv{bottom:0;left:0;position:absolute;right:0}\n.',
            [1],
            'rs .',
            [1],
            'rv .',
            [1],
            'rw{border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            '}\n.',
            [1],
            'rs .',
            [1],
            'rv .',
            [1],
            'rw .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './packageMallToB/$/bz.wxss'
        }
    );
    __wxAppCode__['packageMallToB/$/et.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'btn{align-items:center;background:transparent;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;flex-direction:column;flex-grow:0;flex-shrink:0;font-size:',
            [0, 34],
            ';height:auto;justify-content:center;line-height:normal;padding:0;text-align:center}\n.',
            [1],
            'btn.',
            [1],
            'a13{position:relative}\n.',
            [1],
            'btn:not(:first-child){margin-left:',
            [0, 32],
            '}\n.',
            [1],
            'btn::after{display:none}\n.',
            [1],
            'btn .',
            [1],
            'a14{color:#9c9c9c;font-size:',
            [0, 22],
            ';font-weight:400;height:',
            [0, 22],
            ';line-height:',
            [0, 20],
            ';margin-top:',
            [0, 4],
            ';max-width:',
            [0, 80],
            ';text-align:center;white-space:nowrap}\n.',
            [1],
            'a15{position:relative}\n.',
            [1],
            'a13 .',
            [1],
            'nl,.',
            [1],
            'a17 .',
            [1],
            'nl{position:absolute;right:0;top:0}\n.',
            [1],
            'a18{align-items:center;display:flex;flex-direction:row;justify-content:flex-end;position:absolute;right:',
            [0, 32],
            ';top:',
            [0, 14],
            ';z-index:103}\n.',
            [1],
            'a18 .',
            [1],
            'a19{height:',
            [0, 52],
            ';width:',
            [0, 52],
            '}\n.',
            [1],
            'a1_{background-image:linear-gradient(180deg,hsla(0,0%,100%,.05),#fff);border-radius:0 0 ',
            [0, 16],
            ' ',
            [0, 16],
            ';height:',
            [0, 64],
            ';justify-content:space-between;margin-top:',
            [0, 32],
            ';position:relative;width:',
            [0, 702],
            '}\n.',
            [1],
            'a1-,.',
            [1],
            'a1_{display:flex}\n.',
            [1],
            'a1-{align-items:center;flex:1;justify-content:center}\n.',
            [1],
            'a2a{display:inline-block;height:',
            [0, 40],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'a2b{align-items:center;display:flex;position:relative}\n.',
            [1],
            'a2c{color:#58595b;display:inline;font-size:',
            [0, 24],
            ';font-weight:400;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'a2d{flex-direction:row!important;flex-flow:nowrap}\n.',
            [1],
            'a2e{margin:0 auto ',
            [0, 24],
            '!important;position:relative}\n.',
            [1],
            'a2e::after{background-color:rgba(0,0,0,.12);content:"";height:',
            [0, 24],
            ';position:absolute;right:0;width:1px}\n.',
            [1],
            'a2f{margin:0 auto ',
            [0, 24],
            '!important}\n.',
            [1],
            'a2g{position:relative}\n.',
            [1],
            'a2h{align-items:center;background:transparent;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;flex-direction:row;flex-grow:0;flex-shrink:0;font-size:',
            [0, 34],
            ';height:auto;justify-content:center;line-height:normal;padding:0;text-align:center}\n.',
            [1],
            'a2h:not(:first-child){margin-left:',
            [0, 32],
            '}\n.',
            [1],
            'a2h::after{display:none}\n.',
            [1],
            'a2h .',
            [1],
            'a14{color:#9c9c9c;font-size:',
            [0, 22],
            ';font-weight:400;height:',
            [0, 22],
            ';line-height:',
            [0, 20],
            ';margin-top:',
            [0, 4],
            ';max-width:',
            [0, 80],
            ';text-align:center}\n.',
            [1],
            'a2i{background-color:rgba(0,0,0,.8);border-radius:',
            [0, 8],
            ';bottom:',
            [0, 86],
            ';color:#fff;font-size:',
            [0, 24],
            ';line-height:1;padding:',
            [0, 8],
            ';right:',
            [0, 4],
            ';white-space:nowrap}\n.',
            [1],
            'a2i,.',
            [1],
            'a2i::after{position:absolute}\n.',
            [1],
            'a2i::after{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/00b9.png.slim.png");background-repeat:no-repeat;background-size:cover;bottom:',
            [0, -6],
            ';content:"";height:',
            [0, 6],
            ';right:',
            [0, 32],
            ';transform:rotate(180deg);width:',
            [0, 16],
            '}\n'
        ],
        undefined,
        {
            path: './packageMallToB/$/et.wxss'
        }
    );
    __wxAppCode__['packageMallToB/pages/mallHome/mallHome.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ffa{overflow:hidden}\n.',
            [1],
            'ffa .',
            [1],
            'd{height:',
            [0, 26],
            ';margin-left:',
            [0, 10],
            ';width:',
            [0, 26],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'b9e{align-items:center;background-color:#fff9e4;display:flex;height:',
            [0, 70],
            ';justify-content:center;line-height:',
            [0, 34],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'b9e wx-text{color:#ff6722;flex-grow:1;font-size:',
            [0, 26],
            ';max-width:',
            [0, 626],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ffa .',
            [1],
            'b9e .',
            [1],
            'a4p{color:#9c9c9c;flex-shrink:0;font-size:',
            [0, 26],
            ';margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffb{background-image:linear-gradient(180deg,#fff,#fff 33%,hsla(0,0%,100%,0) 94%);margin-bottom:',
            [0, 16],
            ';padding:',
            [0, 40],
            ' ',
            [0, 40],
            ' 0;position:relative;width:',
            [0, 750],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'e8u{align-items:center;display:flex}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'ais{border-radius:',
            [0, 8],
            ';display:block;height:',
            [0, 108],
            ';margin-right:',
            [0, 16],
            ';overflow:hidden;width:',
            [0, 108],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'ffc{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1;padding-bottom:',
            [0, 2],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'ait{color:#151516;font-size:',
            [0, 36],
            ';font-weight:700;margin-bottom:',
            [0, 12],
            ';max-width:',
            [0, 474],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'ffd{align-items:center;border:',
            [0, 2],
            ' solid transparent;border-radius:',
            [0, 8],
            ';display:flex;font-size:',
            [0, 22],
            ';height:',
            [0, 44],
            ';justify-content:center;line-height:1;width:',
            [0, 146],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'ffd,.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'ffd.',
            [1],
            'lz{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'ffd.',
            [1],
            'lz{border-color:rgba(7,193,96,.3)}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'ffd.',
            [1],
            'lz::after{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/bfda.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 20],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'ffd.',
            [1],
            'c61{border-color:rgba(255,103,34,.3);color:#ff6722}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'ffd.',
            [1],
            'c61::after{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ad93.png");background-position:50%;background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 20],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'ffe{align-items:center;background-color:rgba(7,193,96,.08);border-radius:',
            [0, 200],
            ' 0 0 ',
            [0, 200],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 54],
            ';justify-content:flex-end;line-height:1;padding-right:',
            [0, 16],
            ';position:absolute!important;right:0;top:',
            [0, 68],
            ';width:',
            [0, 120],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'ffe .',
            [1],
            'd{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/82a2.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 44],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffb .',
            [1],
            'fff{background-image:linear-gradient(180deg,hsla(0,0%,100%,.05),#fff);border-radius:0 0 ',
            [0, 16],
            ' ',
            [0, 16],
            ';height:',
            [0, 64],
            ';left:',
            [0, -16],
            ';position:relative}\n.',
            [1],
            'ffa .',
            [1],
            'wz{background-color:#fff}\n.',
            [1],
            'ffa .',
            [1],
            'ffg{border-radius:',
            [0, 16],
            ';font-size:',
            [0, 30],
            ';line-height:1;margin:',
            [0, 16],
            ' ',
            [0, 24],
            ';overflow:hidden}\n.',
            [1],
            'ffa .',
            [1],
            'ffg .',
            [1],
            'dum{background-color:#fff;color:#151516;height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffg .',
            [1],
            'dum,.',
            [1],
            'ffa .',
            [1],
            'ffg .',
            [1],
            'ffh{align-items:center;display:flex}\n.',
            [1],
            'ffa .',
            [1],
            'ffg .',
            [1],
            'ffh{color:#9c9c9c;flex-grow:1;font-size:',
            [0, 30],
            ';justify-content:flex-end;text-align:right;white-space:nowrap}\n.',
            [1],
            'ffa .',
            [1],
            'ffg .',
            [1],
            'ffi{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffg .',
            [1],
            'ffm{background-color:#ff6722;border-radius:',
            [0, 18],
            ';color:#fff;font-size:',
            [0, 24],
            ';margin:0 ',
            [0, 8],
            ';padding:',
            [0, 6],
            ' ',
            [0, 12],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffg .',
            [1],
            'age{align-items:flex-start;display:flex;height:',
            [0, 130],
            ';justify-content:space-around;text-align:center}\n.',
            [1],
            'ffa .',
            [1],
            'ffg .',
            [1],
            'abe{color:#58595b;font-size:',
            [0, 28],
            ';position:relative;width:30%}\n.',
            [1],
            'ffa .',
            [1],
            'ffg .',
            [1],
            'ffn{color:#151516;font-family:ktt-number;font-size:',
            [0, 44],
            ';font-weight:700;line-height:',
            [0, 48],
            ';margin-bottom:',
            [0, 14],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffg .',
            [1],
            'ax3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/95d9.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'ffa .',
            [1],
            'ffg .',
            [1],
            'd42{align-items:center;color:var(--theme-color-green,#07c160);display:flex;flex-direction:column}\n.',
            [1],
            'ffo{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/58c9.png.slim.png");background-repeat:no-repeat;background-size:contain;display:inline-block;height:',
            [0, 44],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'ffp{margin:0 ',
            [0, 24],
            ' ',
            [0, 16],
            '!important}\n.',
            [1],
            'j2{font-weight:500}\n.',
            [1],
            'ffq{flex-flow:wrap;margin:',
            [0, 8],
            ' ',
            [0, 64],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'ffq,.',
            [1],
            'ffr{display:flex}\n.',
            [1],
            'ffr{align-items:center;background:#fff;flex-direction:column;height:',
            [0, 128],
            ';padding-top:',
            [0, 12],
            ';position:relative;width:',
            [0, 140],
            '}\n.',
            [1],
            'ffs{height:',
            [0, 56],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'fft{color:#58595b;font-size:',
            [0, 24],
            ';font-weight:400;line-height:',
            [0, 24],
            ';margin-top:',
            [0, 16],
            ';text-align:center}\n.',
            [1],
            'ffu{margin-right:',
            [0, 77],
            '}\n.',
            [1],
            'ffv{font-size:',
            [0, 24],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageMallToB/pages/mallHome/mallHome.wxss:1:220)',
        {
            path: './packageMallToB/pages/mallHome/mallHome.wxss'
        }
    );
}
