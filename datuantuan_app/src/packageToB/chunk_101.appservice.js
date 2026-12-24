$gwx7_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_4 || [];
        function gz$gwx7_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'openCommentsMaterial']],
                        [[7], [3, 'showHeaderSearch']]
                    ],
                    [1, ''],
                    [1, '晒单管理']
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'openCommentsMaterial']],
                    [[7], [3, 'showHeaderSearch']]
                ]);
                Z([3, 'onMaterialSearch']);
                Z([3, 'gvs']);
                Z([3, 'fxj']);
                Z([3, 'gvt']);
                Z([3, '搜索团购名称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'materialSearchKey']]);
                Z([3, 'gvl']);
                Z([3, 'goToSetting']);
                Z([3, 'a2y']);
                Z([[6], [[7], [3, 'SETTING_TYPE']], [3, 'AWARDS']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'awardDesc']]
                ]);
                Z([3, 'goToWaitAuditShareOrderList']);
                Z(z[13]);
                Z([[7], [3, 'waitAuditCommentsNum']]);
                Z(z[18]);
                Z([3, 'bt']);
                Z([3, 'showAuToShareIntro']);
                Z([3, 'dac']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/86f2.png.slim.png']);
                Z([3, 'gvu']);
                Z([3, 'gvv']);
                Z([[7], [3, 'openCommentsMaterial']]);
                Z([[7], [3, 'showMaterialTip']]);
                Z([[7], [3, 'showInGroupEntry']]);
                Z(z[26]);
                Z(z[4]);
                Z([3, 'gvr']);
                Z(z[8]);
                Z(z[9]);
                Z(z[10]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'openCommentsMaterial']],
                    [[6], [[7], [3, 'materialActivityList']], [3, 'length']]
                ]);
                Z([3, 'loadMaterialActivityList']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'materialHasMore']],
                    [
                        [2, '!'],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [
                                    [2, '>'],
                                    [[6], [[7], [3, 'displayMaterialActivityList']], [3, 'length']],
                                    [1, 0]
                                ],
                                [
                                    [2, '!=='],
                                    [[6], [[7], [3, 'displayMaterialActivityList']], [3, 'length']],
                                    [[6], [[7], [3, 'materialActivityList']], [3, 'length']]
                                ]
                            ],
                            [
                                [2, '!'],
                                [[7], [3, 'expanded']]
                            ]
                        ]
                    ]
                ]);
                Z([[7], [3, 'materialLoading']]);
                Z([3, 'transform']);
                Z([3, '']);
                Z([1, 100]);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [[7], [3, 'expanded']],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'displayMaterialActivityList']], [3, 'length']],
                            [1, 0]
                        ]
                    ],
                    [[7], [3, 'materialActivityList']],
                    [[7], [3, 'displayMaterialActivityList']]
                ]);
                Z([3, 'index']);
                Z([3, 'forwardActivity']);
                Z([3, 'gvz']);
                Z([[7], [3, 'item']]);
                Z([[6], [[6], [[6], [[7], [3, 'materialActivityMap']], [[7], [3, 'item']]], [3, 'goodsPicList']], [3, 'length']]);
                Z([[6], [[6], [[7], [3, 'materialActivityMap']], [[7], [3, 'item']]], [3, 'goodsPicList']]);
                Z(z[43]);
                Z([3, 'uz']);
                Z(z[46]);
                Z([3, 'gv0']);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'materialActivityMap']], [[7], [3, 'item']]], [3, 'waitCopyMaterialNum']],
                    [1, 0]
                ]);
                Z([3, 'goToActivityPostList']);
                Z([3, 'ga']);
                Z([[6], [[6], [[7], [3, 'materialActivityMap']], [[7], [3, 'item']]], [3, 'activityNo']]);
                Z([[6], [[7], [3, 'tracking']], [3, 'MATERIAL_COPY_BTN']]);
                Z(z[57]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'openCommentsMaterial']],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'materialActivityList']], [3, 'length']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'materialHasMore']]
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'materialSearchKey']],
                    [1, '暂无搜索结果'],
                    [1, '暂无可复制的帮卖团购']
                ]);
                Z([3, 'search']);
                Z([1, 164]);
                Z([3, 'hideInvitePanel']);
                Z([3, 'gv8']);
                Z([[7], [3, 'invitePanelVisible']]);
                Z([3, '邀请团员晒单以下团购']);
                Z([3, 'gv9']);
                Z([3, 'gv-']);
                Z([3, 'body']);
                Z([3, 'handleSearchActivity']);
                Z([3, 'epl']);
                Z([3, 'bys']);
                Z([3, '搜索团购标题']);
                Z(z[9]);
                Z([[7], [3, 'searchActivityKeyword']]);
                Z([3, 'gwa']);
                Z([[6], [[7], [3, 'activityList']], [3, 'length']]);
                Z([3, 'loadInviteActivityList']);
                Z([[7], [3, 'hasMoreActivity']]);
                Z([[7], [3, 'isLoadingActivity']]);
                Z([3, '#fff']);
                Z([3, '没有更多了']);
                Z(z[41]);
                Z([[7], [3, 'activityList']]);
                Z(z[43]);
                Z([3, 'handleSelectActivity']);
                Z([3, 'gwe']);
                Z([[6], [[7], [3, 'item']], [3, 'activityNo']]);
                Z([3, 'gwh']);
                Z([3, 'gwi']);
                Z(z[90]);
                Z([[6], [[7], [3, 'item']], [3, 'displayPic']]);
                Z([[6], [[7], [3, 'item']], [3, 'isTestActivity']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'firstLoadedActivity']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'activityList']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无团购']);
                Z([3, 'goods']);
                Z([3, 'gwl']);
                Z([3, 'handleInviteShare']);
                Z([3, 'gwm']);
                Z([[6], [[7], [3, 'SHARE_TYPE']], [3, 'INVITE']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isActivityNoLimited']]
                ]);
                Z([3, 'hideSharePanel']);
                Z(z[1]);
                Z([[7], [3, 'sharePanelVisible']]);
                Z([[7], [3, 'showAutoIntro']]);
                Z([3, 'inner']);
                Z(z[1]);
                Z([3, 'closeAutoIntro']);
                Z([3, 'gwn']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/d17b.png.slim.png']);
                Z([[7], [3, 'showAutoIntroMask']]);
                Z(z[106]);
                Z(z[1]);
                Z([3, 'closeAutoIntroMask']);
                Z([3, 'gwo']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/7440.png.slim.png']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_4 = true;
        var x = ['./packageToB/pages/shareOrderManage/shareOrderManage.wxml', 'a/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_4_1();
            var oNI = _n('r');
            _rz(z, oNI, 'style', 0, e, s, gg);
            var cOI = e_[x[0]].j;
            var tSI = _mz(z, 'el', ['usePlace', -1, 'showHomeTip', 1, 'title', 1], [], e, s, gg);
            var eTI = _v();
            _(tSI, eTI);
            if (_oz(z, 3, e, s, gg)) {
                eTI.wxVkey = 1;
                var bUI = _mz(
                    z,
                    'eg',
                    [
                        'noBtn',
                        -1,
                        'bindonSearch',
                        4,
                        'exClsSearchAreaClass',
                        1,
                        'exClsSearchClass',
                        2,
                        'exClsSearchInputClass',
                        3,
                        'placeholder',
                        4,
                        'placeholderStyle',
                        5,
                        'searchValue',
                        6
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(eTI, bUI);
            }
            eTI.wxXCkey = 1;
            eTI.wxXCkey = 3;
            _(oNI, tSI);
            var oVI = _n('u_');
            _(oNI, oVI);
            var xWI = _n('v');
            _rz(z, xWI, 'class', 11, e, s, gg);
            var oXI = _mz(z, 'v', ['bindtap', 12, 'class', 1, 'data-type', 2], [], e, s, gg);
            var fYI = _v();
            _(oXI, fYI);
            if (_oz(z, 15, e, s, gg)) {
                fYI.wxVkey = 1;
            }
            fYI.wxXCkey = 1;
            _(xWI, oXI);
            var cZI = _mz(z, 'v', ['bindtap', 16, 'class', 1], [], e, s, gg);
            var h1I = _v();
            _(cZI, h1I);
            if (_oz(z, 18, e, s, gg)) {
                h1I.wxVkey = 1;
                var o2I = _mz(z, 'b4', ['pureText', -1, 'content', 19, 'externalClass', 1], [], e, s, gg);
                _(h1I, o2I);
            }
            h1I.wxXCkey = 1;
            h1I.wxXCkey = 3;
            _(xWI, cZI);
            var c3I = _mz(z, 'g', ['bindtap', 21, 'externalClass', 1, 'src', 2], [], e, s, gg);
            _(xWI, c3I);
            _(oNI, xWI);
            var o4I = _n('v');
            _rz(z, o4I, 'class', 24, e, s, gg);
            var t7I = _n('v');
            _rz(z, t7I, 'class', 25, e, s, gg);
            var e8I = _v();
            _(t7I, e8I);
            if (_oz(z, 26, e, s, gg)) {
                e8I.wxVkey = 1;
                var o0I = _v();
                _(e8I, o0I);
                if (_oz(z, 27, e, s, gg)) {
                    o0I.wxVkey = 1;
                }
                o0I.wxXCkey = 1;
            }
            var b9I = _v();
            _(t7I, b9I);
            if (_oz(z, 28, e, s, gg)) {
                b9I.wxVkey = 1;
            }
            e8I.wxXCkey = 1;
            b9I.wxXCkey = 1;
            _(o4I, t7I);
            var l5I = _v();
            _(o4I, l5I);
            if (_oz(z, 29, e, s, gg)) {
                l5I.wxVkey = 1;
                var xAJ = _mz(z, 'eg', ['bindonSearch', 30, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
                _(l5I, xAJ);
            }
            var a6I = _v();
            _(o4I, a6I);
            if (_oz(z, 35, e, s, gg)) {
                a6I.wxVkey = 1;
                var oBJ = _mz(z, 's', ['bindloadMore', 36, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var fCJ = _v();
                _(oBJ, fCJ);
                var cDJ = function (oFJ, hEJ, cGJ, gg) {
                    var lIJ = _mz(z, 'v', ['bindtap', 44, 'class', 1, 'data-activity-no', 2], [], oFJ, hEJ, gg);
                    var aJJ = _v();
                    _(lIJ, aJJ);
                    if (_oz(z, 47, oFJ, hEJ, gg)) {
                        aJJ.wxVkey = 1;
                        var tKJ = _v();
                        _(aJJ, tKJ);
                        var eLJ = function (oNJ, bMJ, xOJ, gg) {
                            var fQJ = _mz(z, 'j', ['externalClass', 50, 'src', 1], [], oNJ, bMJ, gg);
                            _(xOJ, fQJ);
                            return xOJ;
                        };
                        tKJ.wxXCkey = 4;
                        _2z(z, 48, eLJ, oFJ, hEJ, gg, tKJ, 'item', 'index', 'index');
                    }
                    var cRJ = _n('v');
                    _rz(z, cRJ, 'class', 52, oFJ, hEJ, gg);
                    var hSJ = _v();
                    _(cRJ, hSJ);
                    if (_oz(z, 53, oFJ, hEJ, gg)) {
                        hSJ.wxVkey = 1;
                        var oTJ = _mz(z, 'v', ['catchtap', 54, 'class', 1, 'data-activity-no', 2, 'data-el-sn', 3], [], oFJ, hEJ, gg);
                        var cUJ = _n('e');
                        _rz(z, cUJ, 'log', 58, oFJ, hEJ, gg);
                        _(oTJ, cUJ);
                        _(hSJ, oTJ);
                    } else {
                        hSJ.wxVkey = 2;
                    }
                    hSJ.wxXCkey = 1;
                    hSJ.wxXCkey = 3;
                    _(lIJ, cRJ);
                    aJJ.wxXCkey = 1;
                    aJJ.wxXCkey = 3;
                    _(cGJ, lIJ);
                    return cGJ;
                };
                fCJ.wxXCkey = 4;
                _2z(z, 42, cDJ, e, s, gg, fCJ, 'item', 'index', 'index');
                _(a6I, oBJ);
            }
            l5I.wxXCkey = 1;
            l5I.wxXCkey = 3;
            a6I.wxXCkey = 1;
            a6I.wxXCkey = 3;
            _(oNI, o4I);
            var oPI = _v();
            _(oNI, oPI);
            if (_oz(z, 59, e, s, gg)) {
                oPI.wxVkey = 1;
                var oVJ = _mz(z, 'bw', ['hintText', 60, 'type', 1], [], e, s, gg);
                _(oPI, oVJ);
            }
            var lWJ = _n('t');
            _rz(z, lWJ, 'deltaHeight', 62, e, s, gg);
            _(oNI, lWJ);
            var aXJ = _n('t');
            _(oNI, aXJ);
            var tYJ = _mz(z, 'p', ['slow', -1, 'bindclose', 63, 'bodyClass', 1, 'show', 2, 'title', 3, 'titleClass', 4], [], e, s, gg);
            var eZJ = _mz(z, 'v', ['class', 68, 'slot', 1], [], e, s, gg);
            var b1J = _mz(z, 'eg', ['bindonSearch', 70, 'exClsSearchAreaClass', 1, 'exClsSearchClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
            _(eZJ, b1J);
            var o2J = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 76], [], e, s, gg);
            var x3J = _v();
            _(o2J, x3J);
            if (_oz(z, 77, e, s, gg)) {
                x3J.wxVkey = 1;
                var f5J = _mz(z, 's', ['bindloadMore', 78, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var c6J = _v();
                _(f5J, c6J);
                var h7J = function (c9J, o8J, o0J, gg) {
                    var aBK = _mz(z, 'v', ['bindtap', 86, 'class', 1, 'data-activity-no', 2], [], c9J, o8J, gg);
                    var tCK = _n('v');
                    _rz(z, tCK, 'class', 89, c9J, o8J, gg);
                    var bEK = _n('j');
                    _rz(z, bEK, 'externalClass', 90, c9J, o8J, gg);
                    var oFK = _mz(z, 'g', ['externalClass', 91, 'src', 1], [], c9J, o8J, gg);
                    _(bEK, oFK);
                    _(tCK, bEK);
                    var eDK = _v();
                    _(tCK, eDK);
                    if (_oz(z, 93, c9J, o8J, gg)) {
                        eDK.wxVkey = 1;
                    }
                    eDK.wxXCkey = 1;
                    _(aBK, tCK);
                    _(o0J, aBK);
                    return o0J;
                };
                c6J.wxXCkey = 4;
                _2z(z, 84, h7J, e, s, gg, c6J, 'item', 'index', 'index');
                _(x3J, f5J);
            }
            var o4J = _v();
            _(o2J, o4J);
            if (_oz(z, 94, e, s, gg)) {
                o4J.wxVkey = 1;
                var xGK = _mz(z, 'bw', ['hintText', 95, 'type', 1], [], e, s, gg);
                _(o4J, xGK);
            }
            x3J.wxXCkey = 1;
            x3J.wxXCkey = 3;
            o4J.wxXCkey = 1;
            o4J.wxXCkey = 3;
            _(eZJ, o2J);
            var oHK = _n('v');
            _rz(z, oHK, 'class', 97, e, s, gg);
            var fIK = _mz(z, 'button', ['bindtap', 98, 'class', 1, 'data-share-type', 2], [], e, s, gg);
            var cJK = _v();
            _(fIK, cJK);
            if (_oz(z, 101, e, s, gg)) {
                cJK.wxVkey = 1;
            }
            cJK.wxXCkey = 1;
            _(oHK, fIK);
            var hKK = _n('t');
            _(oHK, hKK);
            _(eZJ, oHK);
            _(tYJ, eZJ);
            _(oNI, tYJ);
            var oLK = _mz(z, 'eu', ['noTimeline', -1, 'bindclose', 102, 'preLoad', 1, 'show', 2], [], e, s, gg);
            _(oNI, oLK);
            var lQI = _v();
            _(oNI, lQI);
            if (_oz(z, 105, e, s, gg)) {
                lQI.wxVkey = 1;
                var cMK = _mz(z, 'c', ['closeType', 106, 'showClose', 1], [], e, s, gg);
                var oNK = _mz(z, 'g', ['bind:tap', 108, 'externalClass', 1, 'src', 2], [], e, s, gg);
                _(cMK, oNK);
                _(lQI, cMK);
            }
            var aRI = _v();
            _(oNI, aRI);
            if (_oz(z, 111, e, s, gg)) {
                aRI.wxVkey = 1;
                var lOK = _mz(z, 'c', ['closeType', 112, 'showClose', 1], [], e, s, gg);
                var aPK = _mz(z, 'g', ['bind:tap', 114, 'externalClass', 1, 'src', 2], [], e, s, gg);
                _(lOK, aPK);
                _(aRI, lOK);
            }
            var tQK = _n('an');
            _rz(z, tQK, 'id', 117, e, s, gg);
            _(oNI, tQK);
            _ic(x[1], e_, x[0], e, s, oNI, gg);
            oPI.wxXCkey = 1;
            oPI.wxXCkey = 3;
            lQI.wxXCkey = 1;
            lQI.wxXCkey = 3;
            aRI.wxXCkey = 1;
            aRI.wxXCkey = 3;
            cOI.pop();
            _(r, oNI);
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
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx7_XC_4';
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
    $gwx7_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/shareOrderManage/shareOrderManage.wxml'] = [$gwx7_XC_4, './packageToB/pages/shareOrderManage/shareOrderManage.wxml'];
} else {
    __wxAppCode__['packageToB/pages/shareOrderManage/shareOrderManage.wxml'] = $gwx7_XC_4('./packageToB/pages/shareOrderManage/shareOrderManage.wxml');
}
__wxRoute = 'packageToB/pages/shareOrderManage/shareOrderManage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/shareOrderManage/shareOrderManage.js';
define(
    'packageToB/pages/shareOrderManage/shareOrderManage.js',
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

        var t = require('../../../@babel/runtime/a');
        var e = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var i = require('../../$/a5');
        var r = require('../../$/id');
        var s = require('../../c');
        var o = {
            NAV_TO_ACTIVITY: 4863485,
            NAV_TO_SHARE_ORDER_DETAIL: 4863484,
            DEL_COMMENT: 4863489,
            SHARE_COMMENT: 4863488,
            REJECT_COMMENT: 4863487,
            ACCEPT_COMMENT: 4863486,
            SHOW_INVITE_PANEL: 4863491,
            INVITE_SHARE_HAS_ACTIVITY: 4863493,
            INVITE_SHARE_NO_ACTIVITY: 4863492,
            SHOW_ACTIVITY_SELECT_PANEL: 4863480,
            SHOW_DATE_SELECT_PANEL: 4863481,
            SEARCH_INPUT: 4863482,
            EDIT_SETTINGS: 4863478,
            SWITCH_SHARE_ORDER: 4863477,
            MATERIAL_COPY_BTN: 5411994,
            AUTOMATIC_SHARE_INVITE: 9581893
        };
        var n = {
            data: e(
                {},
                {
                    MAX_ACTIVITY_SIZE: 10,
                    invitePanelVisible: false,
                    isLoadingActivity: false,
                    hasMoreActivity: true,
                    searchActivityKeyword: '',
                    activityList: [],
                    firstLoadedActivity: false,
                    isActivityNoLimited: false,
                    selectedActivityCache: []
                }
            ),
            pageNumber: 1,
            loadInviteActivityListFromFirstPage() {
                this.pageNumber = 1;
                this.setData({
                    hasMoreActivity: true
                });
                this.loadInviteActivityList();
            },
            handleSearchActivity(t) {
                var { value: e } = (0, a.g)(t);
                this.setData({
                    searchActivityKeyword: e
                });
                this.loadInviteActivityListFromFirstPage();
            },
            loadInviteActivityList: (0, a._)(function () {
                var that = this;
                if (!that.isLoadingActivity && that.hasMoreActivity) {
                    that.setData({
                        isLoadingActivity: true
                    });
                    var i = {};
                    if (that.searchActivityKeyword) {
                        Object.assign(i, {
                            keyword: that.searchActivityKeyword
                        });
                    }
                    return (0, a.f)(
                        (0, a.ga)({
                            convertRequestToSnake: true,
                            data: e(
                                e({}, i),
                                {},
                                {
                                    pageSize: 10,
                                    pageNumber: that.pageNumber,
                                    queryType: -1
                                }
                            )
                        }).catch(a.e),
                        function (e) {
                            that.setData({
                                isLoadingActivity: false,
                                firstLoadedActivity: true
                            });
                            if (e && e.success) {
                                var { activityFeeds: i = [] } = e.result || {};
                                var r = i.map((e) => {
                                    var i = ((e.displayImageList || []).find((t) => t.type === a.d4.IMAGE && t.picUrl) || {}).picUrl || (0, a.ed)();
                                    return {
                                        activityNo: e.activityNo,
                                        title: e.title,
                                        isTestActivity: (null == e ? void 0 : e.subActivityType) === a.S.TEST,
                                        displayPic: i,
                                        selected: that.selectedActivityCache.includes(e.activityNo)
                                    };
                                });
                                var s = 1 === that.pageNumber;
                                that.pageNumber++;
                                that.setData({
                                    firstLoadedActivity: that.pageNumber > 1,
                                    activityList: (s ? [] : that.activityList).concat(r),
                                    hasMoreActivity: i && !!i.length
                                });
                            }
                        }
                    );
                }
            }),
            handleSwitchLimitActivity(t) {
                var { value: e } = (0, a.g)(t);
                this.setData({
                    isActivityNoLimited: e
                });
            },
            handleSelectActivity(t) {
                var { activityNo: e } = (0, a.g)(t);
                var { activityList: i = [] } = this;
                var { selectedActivityCache: r = [] } = this;
                i.forEach((t) => {
                    if (t.activityNo === e) {
                        if (!t.selected && r.length >= 10) {
                            return;
                        }
                        t.selected = !t.selected;
                        t.selected ? r.push(t.activityNo) : (r = this.removeActivityFromCache(t.activityNo, r));
                    }
                });
                this.setData({
                    activityList: i,
                    selectedActivityCache: [...new Set(r)]
                });
            },
            removeActivityFromCache: (t, e) => e.filter((e) => e !== t),
            showInvitePanel() {
                this.setData({
                    invitePanelVisible: true
                });
            },
            hideInvitePanel() {
                this.setData({
                    invitePanelVisible: false
                });
            },
            handleShowInvitePanel() {
                this.$click({
                    page_el_sn: o.SHOW_INVITE_PANEL
                });
                this.showInvitePanel();
            },
            handleInviteShare(t) {
                var { shareType: e } = (0, a.g)(t);
                var { isActivityNoLimited: i, selectedActivityCache: r = [] } = this;
                i || r.length
                    ? (this.$click({
                          page_el_sn: i ? o.INVITE_SHARE_NO_ACTIVITY : o.INVITE_SHARE_HAS_ACTIVITY
                      }),
                      this.prepareShare({
                          shareType: e,
                          activityNoList: i ? [] : r
                      }))
                    : this.$showToast({
                          title: '请选择团购'
                      });
            }
        };
        var c = {
            SHARE: 1,
            INVITE: 2
        };
        var l = {
            data: {
                sharePanelVisible: false,
                shareInfo: {}
            },
            shareScene: void 0,
            prepareShare: (0, a._)(function (t) {
                var { shareType: i, activityNo: r, activityNoList: s, parentOrderSn: o } = t;
                var n = false;
                var that = this;
                return (0, a.d)(
                    function () {
                        if (i === c.SHARE) {
                            that.shareScene = 41;
                            that.$showLoading({
                                title: '加载中...',
                                mask: true
                            });
                            return (0, a.f)(
                                that
                                    .$generalShareTicket({
                                        noSignRetry: true,
                                        data: {
                                            shareScene: that.shareScene,
                                            collectionActivityNo: r,
                                            parentOrderSn: o
                                        }
                                    })
                                    .catch(a.e),
                                function (t) {
                                    var { result: e = {} } = t || {};
                                    that.$hideLoading();
                                    var { imageUrl: i, shareText: r } = e || {};
                                    that.setData({
                                        shareInfo: {
                                            title: r,
                                            imageUrl: i,
                                            path: a.L.postOrder,
                                            params: {
                                                show_type: a.a3.SINGLE,
                                                order_sn: o
                                            }
                                        }
                                    });
                                    that.showSharePanel();
                                    n = true;
                                }
                            );
                        }
                    },
                    function (t) {
                        return n
                            ? t
                            : (0, a.D)(function () {
                                  if (i === c.INVITE) {
                                      that.shareScene = 40;
                                      var t = {};
                                      if (s && s.length) {
                                          t.activityNoList = s;
                                      }
                                      that.$showLoading({
                                          title: '加载中...',
                                          mask: true
                                      });
                                      return (0, a.f)(
                                          that
                                              .$generalShareTicket({
                                                  noSignRetry: true,
                                                  data: {
                                                      shareScene: that.shareScene,
                                                      ownerUserNo: that.getRealUserNo(),
                                                      params: t
                                                  }
                                              })
                                              .catch(a.e),
                                          function (t) {
                                              var { result: i = {} } = t || {};
                                              that.$hideLoading();
                                              var { imageUrl: r, shareText: s, ticket: o } = i || {};
                                              var n = {};
                                              if (o) {
                                                  Object.assign(n, {
                                                      ticket_info: o
                                                  });
                                              }
                                              that.setData({
                                                  shareInfo: {
                                                      title: s,
                                                      imageUrl: r,
                                                      path: a.L.inviteShareOrderToC,
                                                      params: e(
                                                          e({}, n),
                                                          {},
                                                          {
                                                              user_no: that.getRealUserNo()
                                                          }
                                                      )
                                                  }
                                              });
                                              that.hideInvitePanel();
                                              that.showSharePanel();
                                          }
                                      );
                                  }
                              });
                    }
                );
            }),
            getRealUserNo() {
                return this.$getCurrentProxyUserNo() || (0, a.ae)();
            },
            showSharePanel() {
                this.setData({
                    sharePanelVisible: true
                });
            },
            hideSharePanel() {
                this.setData({
                    sharePanelVisible: false
                });
            },
            onShareAppMessage(t) {
                var { title: e, imageUrl: i, path: r, params: s } = this.shareInfo;
                return a.gk.call(
                    this,
                    {},
                    {
                        scene: this.shareScene,
                        shareinfo: {
                            title: e,
                            imageUrl: i,
                            path: r,
                            params: s
                        }
                    }
                );
            }
        };
        var h = {
            COMMENTS_MATERIAL: 'openCommentsMaterial',
            COMMENTS_SYNC: 'openCommentsSync'
        };
        var d = (t, e) => {
            var { activityTitle: i, goodsPicList: r, goodsMaxPrice: s, goodsMinPrice: o, waitCopyMaterialNum: n, hasCopyMaterialNum: c } = t;
            t.activityTitle = i || '';
            t.goodsPicList = (r || []).slice(0, 3).map((t) => t.picUrl);
            t.priceRangeYuan = s === o ? a.N.price(o, 100) : a.N.price(o, 100) + '-' + a.N.price(s, 100);
            t.waitCopyMaterialNum = n || 0;
            t.hasCopyMaterialNum = c || 0;
            t.pageNo = e;
            return t;
        };
        (0, i.p)({
            pageProperties: s.dV,
            mixins: [a.gf, n, l, a.gm],
            data: {
                ELEMENTS_INFO_TYPE: a.d4,
                SHARE_TYPE: c,
                SETTING_TYPE: {
                    AWARDS: s.dW.AWARDS,
                    LIMIT: s.dW.LIMIT
                },
                MATERIAL_SWITCH_KEYS: h,
                shareOrderLimitDesc: '',
                awardDesc: '',
                awardType: r.S.NO_PRIZE,
                openCommentsMaterial: true,
                openCommentsSync: true,
                autoInviteComments: null,
                showAutoIntro: false,
                showHeaderSearch: false,
                materialSearchKey: '',
                materialActivityMap: {},
                materialActivityList: [],
                materialHasMore: true,
                materialLoading: false,
                displayMaterialActivityList: [],
                expanded: false,
                waitAuditCommentsNum: '',
                showMaterialTip: false,
                switchKey: '',
                syncMaterialDelete: false,
                showInGroupEntry: false,
                canInGroupUser: false,
                showAutoIntroMask: false,
                tracking: o
            },
            onLoad() {
                (0, a.g2)();
                this.initData();
            },
            onUnload() {
                this.disconnectMaterialSearchObserver();
            },
            initData() {
                this.initQuery();
                this.queryAutomaticInviteContig();
                this.postGuideShowed
                    ? (this.loadOrderCommentsConfig(true),
                      this.loadWaitAuditCommentsNum(),
                      this.reloadMaterialActivityList(),
                      this.loadInviteActivityListFromFirstPage(),
                      this.initMaterialTip())
                    : (0, a.je)({
                          pageName: 'ktt_share_order_guide'
                      });
            },
            initQuery() {
                this.$query.is_from_post_guide ? ((this.postGuideShowed = true), a.w.setStorageSync('80', 1)) : (this.postGuideShowed = !!a.w.getStorageSync('80'));
            },
            loadOrderCommentsConfig: (0, a._)(function (t) {
                if (void 0 === t) {
                    t = false;
                }
                var that = this;
                that.$showLoading({
                    title: '加载中...',
                    mask: true
                });
                return (0, a.f)((0, s.dZ)().catch(a.e), function (t) {
                    that.$hideLoading();
                    if (t && t.success) {
                        var {
                            wordNumBottomLimit: i = 0,
                            picNumBottomLimit: o = 0,
                            awardInfo: n = {},
                            openCommentsMaterial: c = true,
                            openCommentsSync: l = true,
                            showUserEntryInGroup: h,
                            autoInviteComments: d
                        } = t.result || {};
                        var m = '';
                        if (n.awardType === r.S.HAS_PRIZE && n.redPacketAmount) {
                            m = '奖励' + a.N.price(n.redPacketAmount, 100) + '元无门槛券';
                            if (n.limitTime > 0 && 30 === Math.floor(n.limitTime / 24 / 60 / 60 / 1000)) {
                                m += ',30天内可晒单';
                            }
                            if (n.limitTime > 0 && 14 === Math.floor(n.limitTime / 24 / 60 / 60 / 1000)) {
                                m += ',14天内可晒单';
                            }
                            if (n.limitTime > 0 && 7 === Math.floor(n.limitTime / 24 / 60 / 60 / 1000)) {
                                m += ',7天内可晒单';
                            }
                        }
                        that.setData(
                            {
                                shareOrderLimitDesc: '评价文字' + ((0, s.dX)(i).item.text || '') + ',图片' + ((0, s.dY)(o).item.text || ''),
                                awardDesc: m,
                                awardType: n.awardType,
                                openCommentsMaterial: c,
                                openCommentsSync: l,
                                showInGroupEntry: null != h,
                                canInGroupUser: !!h,
                                autoInviteComments: d
                            },
                            () => {
                                that.initMaterialSearchObserver();
                            }
                        );
                    }
                });
            }),
            loadWaitAuditCommentsNum: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    (0, s.d_)({
                        data: {
                            pageNo: 1,
                            pageSize: 10
                        }
                    }).catch(a.e),
                    function (e) {
                        if (e && e.success) {
                            var { commentsData: a = {} } = e.result || {};
                            var { waitAuditCommentsNum: i = 0 } = a;
                            that.setData({
                                waitAuditCommentsNum: i > 99 ? '99+' : i
                            });
                        }
                    }
                );
            }),
            onMaterialSearch(t) {
                var { value: e } = (0, a.g)(t);
                this.setData({
                    materialSearchKey: e
                });
                this.reloadMaterialActivityList();
            },
            reloadMaterialActivityList: (0, a._)(function () {
                this.materialAvtivityPageNo = 1;
                return (0, a.a8)(this.loadMaterialActivityList());
            }),
            loadMaterialActivityList: (0, a._)(function () {
                var that = this;
                var { materialSearchKey: i } = that;
                var r = that.materialAvtivityPageNo;
                var o = 1 === that.materialAvtivityPageNo;
                that.materialAvtivityPageNo++;
                that.setData({
                    materialLoading: true
                });
                return (0, a.f)(
                    (0, s.d$)({
                        data: {
                            pageNo: r,
                            pageSize: 10,
                            keyWord: i || null
                        }
                    }).catch(a.e),
                    function (i) {
                        var { groupList: s = [], hasMore: n = false } = (i && i.result) || {};
                        var c = {};
                        var l = s.map((t) => d(t, r));
                        o
                            ? (c.materialActivityMap = l.reduce((t, e) => ((t[e.activityNo] = e), t), {}))
                            : l.forEach((t) => {
                                  c['materialActivityMap.' + t.activityNo] = t;
                              });
                        that.listHelper ||
                            (that.listHelper = new a.ap({
                                uniqueKey: 'activityNo'
                            }));
                        if (o) {
                            that.listHelper.reset();
                        }
                        var h = that.listHelper.formatListData(l);
                        var m = h.map((t) => t.activityNo);
                        var v = (o ? [] : that.materialActivityList).concat(m);
                        var u = h.filter((t) => t.waitCopyMaterialNum > 0).map((t) => t.activityNo);
                        var y = (o ? [] : that.displayMaterialActivityList).concat(u);
                        that.setData(
                            e(
                                e({}, c),
                                {},
                                {
                                    materialActivityList: v,
                                    displayMaterialActivityList: y,
                                    materialHasMore: n,
                                    materialLoading: false
                                }
                            )
                        );
                    }
                );
            }),
            loadOnePageMaterialActivity: (0, a._)(function (t) {
                var that = this;
                if (t) {
                    var { materialSearchKey: i } = that;
                    return (0, a.f)(
                        (0, s.d$)({
                            data: {
                                pageNo: t,
                                pageSize: 10,
                                keyWord: i || null
                            }
                        }).catch(a.e),
                        function (a) {
                            var { groupList: i = [] } = (a && a.result) || {};
                            if (i.length) {
                                var r = {};
                                i.forEach((e) => {
                                    r['materialActivityMap.' + e.activityNo] = d(e, t);
                                });
                                that.setData(r);
                            }
                        }
                    );
                }
            }),
            goToSetting(t) {
                var { type: e } = (0, a.g)(t);
                this.$addNextShowCallback(this.loadOrderCommentsConfig);
                (0, a.O)({
                    url: a.L.shareOrderSettings,
                    params: {
                        type: e,
                        is_modify_share_order_settings: 1
                    }
                });
            },
            goToWaitAuditShareOrderList() {
                this.$addNextShowCallback(this.loadWaitAuditCommentsNum);
                (0, a.O)({
                    url: a.L.waitAuditShareOrderList
                });
            },
            goToActivityPostList(t) {
                var { activityNo: e, elSn: i } = (0, a.g)(t);
                var { pageNo: r } = this.materialActivityMap[e] || {};
                if (i) {
                    this.$click({
                        page_el_sn: i
                    });
                }
                this.$addNextShowCallback(() => this.loadOnePageMaterialActivity(r));
                (0, a.O)({
                    url: a.L.postList,
                    params: {
                        collection_activity_no: e,
                        tab_key: 'material'
                    }
                });
            },
            forwardActivity(t) {
                var { activityNo: e } = (0, a.g)(t);
                var { pageNo: i } = this.materialActivityMap[e] || {};
                this.$addNextShowCallback(() => this.loadOnePageMaterialActivity(i));
                (0, a.O)({
                    url: a.L.activity,
                    params: {
                        collection_activity_no: e
                    }
                });
            },
            toggleCommentsSwitch: (0, a._)(function (e) {
                var i = false;
                var that = this;
                var { key: o } = (0, a.g)(e);
                if (o === h.COMMENTS_SYNC && that.showMaterialTip) {
                    that.setData({
                        showMaterialTip: false
                    });
                }
                return (0, a.d)(
                    function () {
                        if (that[o]) {
                            that.setData({
                                switchKey: o,
                                syncMaterialDelete: true
                            });
                            return (0, a.f)(
                                that.$showModal({
                                    id: 'closeConfirmModal',
                                    cancelText: '确认关闭',
                                    confirmText: '再想想',
                                    confirmColor: '#07C160'
                                }),
                                function (e) {
                                    (e && !e.confirm) || (that.setData(t({}, o, that[o])), (i = true));
                                }
                            );
                        }
                    },
                    function (e) {
                        return i
                            ? e
                            : that.commentsMaterialLock
                            ? void that.setData(t({}, o, that[o]))
                            : ((that.commentsMaterialLock = true),
                              (0, a.n)(
                                  (0, a.o)(
                                      function () {
                                          return (0, a.f)(
                                              o === h.COMMENTS_MATERIAL
                                                  ? (0, s.e0)({
                                                        data: {
                                                            action: that[o] ? 0 : 1
                                                        }
                                                    })
                                                  : (0, s.e1)({
                                                        data: {
                                                            action: that[o] ? 0 : 1,
                                                            shouldRetrieveCommentsFromCopy: that.syncMaterialDelete
                                                        }
                                                    }),
                                              function () {
                                                  that.setData(t({}, o, !that[o]));
                                                  that.$showToast({
                                                      title: '操作成功'
                                                  });
                                              }
                                          );
                                      },
                                      function () {
                                          that.setData(t({}, o, that[o]));
                                      }
                                  ),
                                  function () {
                                      that.commentsMaterialLock = false;
                                  }
                              ));
                    }
                );
            }),
            toggleSyncMaterialDelete() {
                this.setData({
                    syncMaterialDelete: !this.syncMaterialDelete
                });
            },
            toggleAutomaticInviteSwitch() {
                this.$click({
                    page_el_sn: o.AUTOMATIC_SHARE_INVITE
                });
                return (0, s.e2)({
                    data: {
                        action: this.autoInviteComments ? 0 : 1
                    }
                })
                    .then(() => {
                        this.setData({
                            autoInviteComments: !this.autoInviteComments
                        });
                    })
                    .catch(() => {
                        this.setData({
                            autoInviteComments: this.autoInviteComments
                        });
                    });
            },
            showAuToShareIntro() {
                this.setData({
                    showAutoIntro: true
                });
            },
            closeAutoIntro() {
                this.setData({
                    showAutoIntro: false
                });
            },
            initMaterialTip() {
                var t = parseInt(a.w.getStorageSync('81') || 0);
                if (t < 1) {
                    this.setData({
                        showMaterialTip: true
                    });
                    a.w.setStorageSync('81', t + 1);
                }
            },
            forwardPostList() {
                var t = this.$getCurrentProxyUserNo() || (0, a.ae)();
                if (t) {
                    (0, a.O)({
                        url: a.L.postList,
                        params: {
                            owner_user_no: t,
                            from_post_manage: 1
                        }
                    });
                }
            },
            initMaterialSearchObserver() {
                var { kttHeader: t, openCommentsMaterial: e } = this;
                if (e) {
                    this.disconnectMaterialSearchObserver();
                    this.observer = this.createIntersectionObserver();
                    this.observer
                        .relativeToViewport({
                            top: -t.navBarHeight
                        })
                        .observe('.material-search-container', (t) => {
                            var { intersectionRatio: e } = t || {};
                            0 === e
                                ? this.showHeaderSearch ||
                                  this.setData({
                                      showHeaderSearch: true
                                  })
                                : this.showHeaderSearch &&
                                  this.setData({
                                      showHeaderSearch: false
                                  });
                        });
                }
            },
            disconnectMaterialSearchObserver() {
                if (this.observer) {
                    this.observer.disconnect();
                    this.observer = null;
                }
            },
            handleExpand() {
                this.setData({
                    expanded: true
                });
                if (this.materialHasMore) {
                    this.loadMaterialActivityList();
                }
            },
            changeGroupEntry: (0, a.bM)(
                (0, a._)(function () {
                    var that = this;
                    var { canInGroupUser: e } = that;
                    return that
                        .$baseRequest({
                            url: '/api/order_comments/owner/switch_group_show_user_entry',
                            $c: true,
                            data: {
                                action: e ? 0 : 1
                            }
                        })
                        .then(() => {
                            that.setData({
                                canInGroupUser: !e
                            });
                            that.$showToast({
                                title: e ? '已关闭' : '已开启'
                            });
                        })
                        .catch(() => {
                            that.setData({
                                canInGroupUser: e
                            });
                        });
                })
            ),
            closeAutoIntroMask() {
                this.setCloudStorage({
                    scene: 126,
                    data: true
                });
                this.setData({
                    showAutoIntroMask: false
                });
            },
            queryAutomaticInviteContig: (0, a._)(function () {
                var that = this;
                return (0, a.f)((0, s.e3)().catch(a.e), function (e) {
                    if (e && e.success) {
                        var { autoInviteComments: i } = e.result || {};
                        return (0, a.f)(that.getCloudStorage(126), function (e) {
                            that.setData({
                                autoInviteComments: i,
                                showAutoIntroMask: null !== i && !e
                            });
                        });
                    }
                });
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/shareOrderManage/shareOrderManage.js'
    }
);
require('./packageToB/pages/shareOrderManage/shareOrderManage.js');
