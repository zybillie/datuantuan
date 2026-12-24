$gwx14_XC_33 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_33 || [];
        function gz$gwx14_XC_33_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_33_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_33_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_33_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '$onPageViewTouchEnd']);
                Z([3, 'g2s']);
                Z([1, false]);
                Z([
                    [2, '!'],
                    [[7], [3, 'titleImage']]
                ]);
                Z([[7], [3, 'titleImage']]);
                Z([3, 'heightFix']);
                Z(z[5]);
                Z([3, 'ia']);
                Z([3, 'g3d']);
                Z([3, 'Ny']);
                Z([3, 'g3e']);
                Z([
                    [2, '?:'],
                    [
                        [2, '!'],
                        [[7], [3, 'showPopover']]
                    ],
                    [1, 'wx/de2e'],
                    [1, 'wx/6d3f']
                ]);
                Z([3, 'g3f']);
                Z([[7], [3, 'showPopover']]);
                Z([3, 'oe']);
                Z([3, 'Nx']);
                Z([3, 'of']);
                Z([3, 'emptyFunction']);
                Z([
                    a,
                    [3, 'og '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'from']],
                            [[6], [[7], [3, 'searchPageFromEnum']], [3, 'captain']]
                        ],
                        [1, 'e1t'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'from']],
                    [[6], [[7], [3, 'searchPageFromEnum']], [3, 'captain']]
                ]);
                Z([3, 'wx/6e9b']);
                Z([3, 'h9']);
                Z([3, 'handleSearchInput']);
                Z([3, 'handleSearch']);
                Z([3, 'ar4 a9d']);
                Z([[7], [3, 'focus']]);
                Z([3, 'search-index']);
                Z(z[3]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'searchType']],
                        [[6], [[7], [3, 'SEARCH_TYPE']], [3, 'group']]
                    ],
                    [1, '搜索团购标题'],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'searchType']],
                            [[6], [[7], [3, 'SEARCH_TYPE']], [3, 'associate']]
                        ],
                        [1, '输入社群名'],
                        [1, '输入专题']
                    ]
                ]);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [
                            [2, '!=='],
                            [[7], [3, 'searchType']],
                            [[6], [[7], [3, 'SEARCH_TYPE']], [3, 'group']]
                        ],
                        [
                            [2, '!'],
                            [
                                [2, '||'],
                                [
                                    [2, '==='],
                                    [[7], [3, 'from']],
                                    [[6], [[7], [3, 'searchPageFromEnum']], [3, 'index']]
                                ],
                                [
                                    [2, '==='],
                                    [[7], [3, 'from']],
                                    [[6], [[7], [3, 'searchPageFromEnum']], [3, 'captain']]
                                ]
                            ]
                        ]
                    ],
                    [[4], [[5]]],
                    [[7], [3, 'searchScrollWord']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'searchType']],
                        [[6], [[7], [3, 'SEARCH_TYPE']], [3, 'group']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'searchType']],
                        [[6], [[7], [3, 'SEARCH_TYPE']], [3, 'topic']]
                    ]
                ]);
                Z([[6], [[7], [3, 'associatedWordList']], [3, 'length']]);
                Z([3, 'g2t']);
                Z([
                    a,
                    [3, 'padding-bottom: '],
                    [
                        [2, '+'],
                        [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']],
                        [1, 112]
                    ],
                    [3, 'rpx;']
                ]);
                Z([3, 'associatedWord']);
                Z([[7], [3, 'associatedWordList']]);
                Z([3, 'bh']);
                Z([3, 'handleWordSearch']);
                Z([3, '7436491']);
                Z(z[31]);
                Z([[6], [[7], [3, 'associatedWord']], [3, 'requestId']]);
                Z(z[37]);
                Z([[6], [[7], [3, 'associatedWord']], [3, 'word']]);
                Z([3, 'g2u']);
                Z([3, 'pointIndex']);
                Z([[6], [[7], [3, 'associatedWord']], [3, 'list']]);
                Z([
                    [2, '!=='],
                    [[7], [3, 'pointIndex']],
                    [1, 0]
                ]);
                Z([[6], [[7], [3, 'associatedWord']], [3, 'hot']]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'searchValue']]
                    ],
                    [[7], [3, 'jumpUrl']]
                ]);
                Z([3, 'g2v']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'from']],
                        [[6], [[7], [3, 'searchPageFromEnum']], [3, 'captain']]
                    ],
                    [1, 'background-image: linear-gradient(180deg, #FFFFFF 21%, #F6F6F6 88%);'],
                    [1, '']
                ]);
                Z([[6], [[7], [3, 'searchHistoryList']], [3, 'length']]);
                Z([3, 'g2y']);
                Z(z[20]);
                Z([[6], [[7], [3, 'trackingInfo']], [3, 'captainHisSearch']]);
                Z([3, 'clearSearchHistory']);
                Z([3, 'wx/7640']);
                Z([3, 'dnk']);
                Z(z[20]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'hotWords']], [1, 0]],
                    [[6], [[6], [[7], [3, 'hotWords']], [1, 0]], [3, 'length']]
                ]);
                Z([[6], [[7], [3, 'trackingInfo']], [3, 'captainRank']]);
                Z([3, 'widthFix']);
                Z([3, 'wx/3f09']);
                Z([3, 'cr4']);
                Z([[6], [[7], [3, 'hotWords']], [1, 0]]);
                Z([3, 'goToActivity']);
                Z([3, 'item']);
                Z([[6], [[7], [3, 'item']], [3, 'linkParam']]);
                Z([
                    [2, '<'],
                    [[7], [3, 'index']],
                    [1, 3]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'recommendSearchWordList']], [3, 'length']],
                    [[6], [[7], [3, 'guessWordsList']], [3, 'length']]
                ]);
                Z(z[55]);
                Z([3, 'g2w']);
                Z([[7], [3, 'guessWordVisible']]);
                Z([[6], [[7], [3, 'guessWordsList']], [3, 'length']]);
                Z([3, 'Zm']);
                Z([3, 'wx/864d']);
                Z([3, 'gh8']);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'guessWordVisible']);
                Z([3, 'wx/94a8']);
                Z([3, 'g2x']);
                Z(z[80]);
                Z(z[81]);
                Z([3, 'wx/e658']);
                Z([3, 'g2x btn-visible-hidden']);
                Z(z[75]);
                Z([3, 'g27']);
                Z([
                    [2, '<='],
                    [[7], [3, 'guessWordPage']],
                    [1, 1]
                ]);
                Z([[7], [3, 'recommendSearchWordList']]);
                Z([3, 'Zn']);
                Z([[6], [[7], [3, 'item']], [3, 'link']]);
                Z(z[6]);
                Z([[6], [[7], [3, 'item']], [3, 'searchWordImage']]);
                Z([3, 'g28']);
                Z([[7], [3, 'guessWordsList']]);
                Z([3, 'word']);
                Z(z[40]);
                Z([3, 'g29']);
                Z([3, '8170837']);
                Z([[6], [[7], [3, 'item']], [3, 'word']]);
                Z([[6], [[7], [3, 'item']], [3, 'requestId']]);
                Z([3, 'guessWord']);
                Z(z[102]);
                Z(z[101]);
                Z(z[103]);
                Z([3, 'g2_']);
                Z([[7], [3, 'showOftenBuyTopingList']]);
                Z([3, 'e6i']);
                Z([3, '9747352']);
                Z([3, '9747343']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'hotSearchHelpSellWordList']], [3, 'length']],
                        [[6], [[7], [3, 'hotSearchWordList']], [3, 'length']]
                    ],
                    [1, 'g2-'],
                    [1, '']
                ]);
                Z([[6], [[7], [3, 'hotSearchHelpSellWordList']], [3, 'length']]);
                Z([3, 'g20']);
                Z([
                    [2, '==='],
                    [[7], [3, 'from']],
                    [[6], [[7], [3, 'searchPageFromEnum']], [3, 'index']]
                ]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[8], 'list', [[7], [3, 'hotSearchHelpSellWordList']]], [[8], 'SEARCH_SCENE', [[7], [3, 'SEARCH_SCENE']]]],
                        [[8], 'hotWordUtil', [[7], [3, 'hotWordUtil']]]
                    ],
                    [[8], 'scene', [[6], [[7], [3, 'SEARCH_SCENE']], [3, 'homepageB']]]
                ]);
                Z([3, 'hotSearch']);
                Z([[6], [[7], [3, 'hotSearchWordList']], [3, 'length']]);
                Z(z[115]);
                Z(z[116]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[8], 'list', [[7], [3, 'hotSearchWordList']]], [[8], 'SEARCH_SCENE', [[7], [3, 'SEARCH_SCENE']]]],
                        [[8], 'hotWordUtil', [[7], [3, 'hotWordUtil']]]
                    ],
                    [[8], 'scene', [[6], [[7], [3, 'SEARCH_SCENE']], [3, 'homepageC']]]
                ]);
                Z(z[118]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'searchType']],
                        [[6], [[7], [3, 'SEARCH_TYPE']], [3, 'associate']]
                    ],
                    [[7], [3, 'showFollowList']]
                ]);
                Z([3, 'g3n']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'searchHistoryList']], [3, 'length']],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'groupList']], [3, 'length']],
                            [1, 0]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'searchValue']]
                    ]
                ]);
                Z(z[58]);
                Z(z[59]);
                Z(z[60]);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'groupList']], [3, 'length']],
                        [1, 0]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'searchValue']]
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'groupList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'Zv']);
                Z([3, 'f1a']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'groupList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 300]);
                Z([[7], [3, 'groupList']]);
                Z([3, 'index']);
                Z([3, 'handleItemClick']);
                Z([
                    a,
                    [3, 'g3g '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isTop']],
                        [1, 'c51'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([
                    a,
                    [3, 'a48 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isLiveShowNow']],
                        [1, 'g3h'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'isLiveShowNow']]);
                Z([3, 'position: absolute;']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'a49']);
                Z([3, 'g3i']);
                Z([3, 'g3j']);
                Z([[6], [[7], [3, 'item']], [3, 'isEnterpriseTagUser']]);
                Z([3, 'wx/297a']);
                Z([3, 'adj']);
                Z([[6], [[7], [3, 'item']], [3, 'vipTagBg']]);
                Z(z[6]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [[6], [[7], [3, 'item']], [3, 'vipTagBg']]]]);
                Z([3, 'ado']);
                Z([3, 'g5u']);
                Z(z[143]);
                Z([
                    [2, '>='],
                    [[6], [[7], [3, 'item']], [3, 'followerCount']],
                    [1, 0]
                ]);
                Z([3, 'wx/376c']);
                Z([3, 'g3m']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'searchValue']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'groupList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'wx/9ab5']);
                Z([3, 'bl4']);
                Z([3, '_wxModal']);
                Z(z[118]);
                Z([[7], [3, 'list']]);
                Z(z[140]);
                Z(z[40]);
                Z([3, 'g23']);
                Z(z[143]);
                Z([[7], [3, 'scene']]);
                Z(z[103]);
                Z([3, 'hotWord']);
                Z(z[102]);
                Z([3, '7198598']);
                Z([[6], [[7], [3, 'item']], [3, 'index']]);
                Z(z[103]);
                Z(z[39]);
                Z([3, 't7']);
                Z([3, 'b9j']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_33_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_33_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_33 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_33 = true;
        var x = ['./packageToC/pages/indexSearch/indexSearch.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['hotSearch'] = function (e, s, r, gg) {
            var z = gz$gwx14_XC_33_1();
            var b = x[0] + ':hotSearch';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToC/pages/indexSearch/indexSearch.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _v();
                _(r, oB);
                var xC = function (fE, oD, cF, gg) {
                    var oH = _mz(
                        z,
                        'v',
                        [
                            'bindtap',
                            170,
                            'class',
                            1,
                            'data-ext',
                            2,
                            'data-referral',
                            3,
                            'data-request-id',
                            4,
                            'data-type',
                            5,
                            'data-value',
                            6,
                            'mark:log',
                            7,
                            'mark:logIndex',
                            8,
                            'mark:logRequest_id',
                            9
                        ],
                        [],
                        fE,
                        oD,
                        gg
                    );
                    var cI = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 180, 'class', 1, 'observerClass', 2], [], fE, oD, gg);
                    _(oH, cI);
                    _(cF, oH);
                    return cF;
                };
                oB.wxXCkey = 4;
                _2z(z, 168, xC, e, s, gg, oB, 'item', 'index', 'index');
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_33_1();
            var tUTB = _n('r');
            _rz(z, tUTB, 'style', 0, e, s, gg);
            var eVTB = _mz(z, 'v', ['bind:touchend', 1, 'class', 1], [], e, s, gg);
            var xYTB = _mz(z, 'el', ['hideHeader', -1, 'usePlace', -1, 'v2', -1, 'showHeader', 3, 'useTitleLogo', 1], [], e, s, gg);
            var oZTB = _v();
            _(xYTB, oZTB);
            if (_oz(z, 5, e, s, gg)) {
                oZTB.wxVkey = 1;
                var f1TB = _mz(z, 'a', ['mode', 6, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(oZTB, f1TB);
            }
            oZTB.wxXCkey = 1;
            oZTB.wxXCkey = 3;
            _(eVTB, xYTB);
            var c2TB = _n('v');
            _rz(z, c2TB, 'class', 9, e, s, gg);
            var h3TB = _mz(z, 'v', ['bindtap', 10, 'class', 1], [], e, s, gg);
            var c5TB = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
            _(h3TB, c5TB);
            var o4TB = _v();
            _(h3TB, o4TB);
            if (_oz(z, 14, e, s, gg)) {
                o4TB.wxVkey = 1;
                var o6TB = _mz(z, 'bq', ['arrowClass', 15, 'bind:close', 1, 'popoverClass', 2], [], e, s, gg);
                var l7TB = _mz(z, 'v', ['catch:tap', 18, 'class', 1], [], e, s, gg);
                var a8TB = _v();
                _(l7TB, a8TB);
                if (_oz(z, 20, e, s, gg)) {
                    a8TB.wxVkey = 1;
                }
                a8TB.wxXCkey = 1;
                _(o6TB, l7TB);
                _(o4TB, o6TB);
            }
            var t9TB = _mz(z, 'a', ['src', 21, 'vClass', 1], [], e, s, gg);
            _(h3TB, t9TB);
            o4TB.wxXCkey = 1;
            o4TB.wxXCkey = 3;
            _(c2TB, h3TB);
            var e0TB = _mz(
                z,
                'eg',
                [
                    'isPlaceHolderAlignLeft',
                    -1,
                    'showScrollPlaceholder',
                    -1,
                    'bind:input',
                    23,
                    'bind:onSearch',
                    1,
                    'exClsSearchClass',
                    2,
                    'focus',
                    3,
                    'id',
                    4,
                    'onBlurSearch',
                    5,
                    'placeholder',
                    6,
                    'placeholderStyle',
                    7,
                    'searchValue',
                    8,
                    'wordList',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(c2TB, e0TB);
            _(eVTB, c2TB);
            var bWTB = _v();
            _(eVTB, bWTB);
            if (_oz(z, 33, e, s, gg)) {
                bWTB.wxVkey = 1;
                var bAUB = _v();
                _(bWTB, bAUB);
                if (_oz(z, 34, e, s, gg)) {
                    bAUB.wxVkey = 1;
                    var xCUB = _mz(z, 'v', ['class', 35, 'style', 1], [], e, s, gg);
                    var oDUB = _v();
                    _(xCUB, oDUB);
                    var fEUB = function (hGUB, cFUB, oHUB, gg) {
                        var oJUB = _mz(
                            z,
                            'e',
                            [
                                'useNew',
                                -1,
                                'bind:onImpr',
                                39,
                                'bindtap',
                                1,
                                'data-log',
                                2,
                                'data-original-keyword',
                                3,
                                'data-request-id',
                                4,
                                'data-type',
                                5,
                                'data-value',
                                6,
                                'observerClass',
                                7
                            ],
                            [],
                            hGUB,
                            cFUB,
                            gg
                        );
                        var aLUB = _v();
                        _(oJUB, aLUB);
                        var tMUB = function (bOUB, eNUB, oPUB, gg) {
                            var oRUB = _v();
                            _(oPUB, oRUB);
                            if (_oz(z, 49, bOUB, eNUB, gg)) {
                                oRUB.wxVkey = 1;
                            }
                            oRUB.wxXCkey = 1;
                            return oPUB;
                        };
                        aLUB.wxXCkey = 2;
                        _2z(z, 48, tMUB, hGUB, cFUB, gg, aLUB, 'item', 'pointIndex', '');
                        var lKUB = _v();
                        _(oJUB, lKUB);
                        if (_oz(z, 50, hGUB, cFUB, gg)) {
                            lKUB.wxVkey = 1;
                        }
                        lKUB.wxXCkey = 1;
                        _(oHUB, oJUB);
                        return oHUB;
                    };
                    oDUB.wxXCkey = 4;
                    _2z(z, 38, fEUB, e, s, gg, oDUB, 'associatedWord', 'index', '');
                    var fSUB = _n('t');
                    _(xCUB, fSUB);
                    _(bAUB, xCUB);
                }
                var oBUB = _v();
                _(bWTB, oBUB);
                if (_oz(z, 51, e, s, gg)) {
                    oBUB.wxVkey = 1;
                    var cTUB = _mz(z, 'v', ['class', 52, 'style', 1], [], e, s, gg);
                    var hUUB = _v();
                    _(cTUB, hUUB);
                    if (_oz(z, 54, e, s, gg)) {
                        hUUB.wxVkey = 1;
                        var lYUB = _n('v');
                        _rz(z, lYUB, 'class', 55, e, s, gg);
                        var aZUB = _v();
                        _(lYUB, aZUB);
                        if (_oz(z, 56, e, s, gg)) {
                            aZUB.wxVkey = 1;
                            var t1UB = _n('e');
                            _rz(z, t1UB, 'log', 57, e, s, gg);
                            _(aZUB, t1UB);
                        }
                        var e2UB = _mz(z, 'a', ['bindtap', 58, 'src', 1, 'vClass', 2], [], e, s, gg);
                        _(lYUB, e2UB);
                        aZUB.wxXCkey = 1;
                        aZUB.wxXCkey = 3;
                        _(hUUB, lYUB);
                    }
                    var oVUB = _v();
                    _(cTUB, oVUB);
                    if (_oz(z, 61, e, s, gg)) {
                        oVUB.wxVkey = 1;
                        var b3UB = _v();
                        _(oVUB, b3UB);
                        if (_oz(z, 62, e, s, gg)) {
                            b3UB.wxVkey = 1;
                            var o4UB = _mz(z, 'e', ['useNew', -1, 'log', 63], [], e, s, gg);
                            var x5UB = _mz(z, 'a', ['mode', 64, 'src', 1, 'vClass', 2], [], e, s, gg);
                            _(o4UB, x5UB);
                            var o6UB = _v();
                            _(o4UB, o6UB);
                            var f7UB = function (h9UB, c8UB, o0UB, gg) {
                                var oBVB = _mz(z, 'v', ['bind:tap', 68, 'class', 1, 'data-activityno', 2], [], h9UB, c8UB, gg);
                                var lCVB = _v();
                                _(oBVB, lCVB);
                                if (_oz(z, 71, h9UB, c8UB, gg)) {
                                    lCVB.wxVkey = 1;
                                }
                                lCVB.wxXCkey = 1;
                                _(o0UB, oBVB);
                                return o0UB;
                            };
                            o6UB.wxXCkey = 2;
                            _2z(z, 67, f7UB, e, s, gg, o6UB, 'item', 'index', '');
                            _(b3UB, o4UB);
                        }
                        b3UB.wxXCkey = 1;
                        b3UB.wxXCkey = 3;
                    }
                    var cWUB = _v();
                    _(cTUB, cWUB);
                    if (_oz(z, 72, e, s, gg)) {
                        cWUB.wxVkey = 1;
                        var aDVB = _n('v');
                        _rz(z, aDVB, 'class', 73, e, s, gg);
                        var eFVB = _n('v');
                        _rz(z, eFVB, 'class', 74, e, s, gg);
                        var bGVB = _v();
                        _(eFVB, bGVB);
                        if (_oz(z, 75, e, s, gg)) {
                            bGVB.wxVkey = 1;
                            var oHVB = _v();
                            _(bGVB, oHVB);
                            if (_oz(z, 76, e, s, gg)) {
                                oHVB.wxVkey = 1;
                                var xIVB = _mz(z, 'a', ['bindtap', 77, 'src', 1, 'vClass', 2], [], e, s, gg);
                                _(oHVB, xIVB);
                            }
                            var oJVB = _mz(z, 'a', ['bindtap', 80, 'data-path', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                            _(bGVB, oJVB);
                            oHVB.wxXCkey = 1;
                            oHVB.wxXCkey = 3;
                        } else {
                            bGVB.wxVkey = 2;
                            var fKVB = _mz(z, 'a', ['bindtap', 84, 'data-path', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                            _(bGVB, fKVB);
                        }
                        bGVB.wxXCkey = 1;
                        bGVB.wxXCkey = 3;
                        bGVB.wxXCkey = 3;
                        _(aDVB, eFVB);
                        var tEVB = _v();
                        _(aDVB, tEVB);
                        if (_oz(z, 88, e, s, gg)) {
                            tEVB.wxVkey = 1;
                            var cLVB = _n('v');
                            _rz(z, cLVB, 'class', 89, e, s, gg);
                            var hMVB = _v();
                            _(cLVB, hMVB);
                            if (_oz(z, 90, e, s, gg)) {
                                hMVB.wxVkey = 1;
                                var oNVB = _v();
                                _(hMVB, oNVB);
                                var cOVB = function (lQVB, oPVB, aRVB, gg) {
                                    var eTVB = _mz(z, 'a', ['bindtap', 92, 'data-link', 1, 'mode', 2, 'src', 3, 'vClass', 4], [], lQVB, oPVB, gg);
                                    _(aRVB, eTVB);
                                    return aRVB;
                                };
                                oNVB.wxXCkey = 4;
                                _2z(z, 91, cOVB, e, s, gg, oNVB, 'item', 'index', '');
                            }
                            var bUVB = _v();
                            _(cLVB, bUVB);
                            var oVVB = function (oXVB, xWVB, fYVB, gg) {
                                var h1VB = _mz(
                                    z,
                                    'e',
                                    [
                                        'useNew',
                                        -1,
                                        'bindtap',
                                        99,
                                        'class',
                                        1,
                                        'data-log',
                                        2,
                                        'data-log-word',
                                        3,
                                        'data-request-id',
                                        4,
                                        'data-type',
                                        5,
                                        'data-value',
                                        6,
                                        'log',
                                        7,
                                        'mark:logRequest_id',
                                        8,
                                        'observerClass',
                                        9
                                    ],
                                    [],
                                    oXVB,
                                    xWVB,
                                    gg
                                );
                                _(fYVB, h1VB);
                                return fYVB;
                            };
                            bUVB.wxXCkey = 4;
                            _2z(z, 97, oVVB, e, s, gg, bUVB, 'item', 'index', 'word');
                            hMVB.wxXCkey = 1;
                            hMVB.wxXCkey = 3;
                            _(tEVB, cLVB);
                        } else {
                            tEVB.wxVkey = 2;
                        }
                        tEVB.wxXCkey = 1;
                        tEVB.wxXCkey = 3;
                        _(cWUB, aDVB);
                    }
                    var oXUB = _v();
                    _(cTUB, oXUB);
                    if (_oz(z, 109, e, s, gg)) {
                        oXUB.wxVkey = 1;
                        var o2VB = _mz(z, 'pd', ['externalClass', 110, 'pageElSn', 1, 'pageSectionSn', 2], [], e, s, gg);
                        _(oXUB, o2VB);
                    }
                    var c3VB = _n('v');
                    _rz(z, c3VB, 'class', 113, e, s, gg);
                    var o4VB = _v();
                    _(c3VB, o4VB);
                    if (_oz(z, 114, e, s, gg)) {
                        o4VB.wxVkey = 1;
                        var a6VB = _n('v');
                        _rz(z, a6VB, 'class', 115, e, s, gg);
                        var t7VB = _v();
                        _(a6VB, t7VB);
                        if (_oz(z, 116, e, s, gg)) {
                            t7VB.wxVkey = 1;
                        }
                        var e8VB = _v();
                        _(a6VB, e8VB);
                        var b9VB = _oz(z, 118, e, s, gg);
                        var o0VB = _gd(x[0], b9VB, e_, d_);
                        if (o0VB) {
                            var xAWB = _1z(z, 117, e, s, gg) || {};
                            var cur_globalf = gg.f;
                            e8VB.wxXCkey = 3;
                            o0VB(xAWB, xAWB, e8VB, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(b9VB, x[0], 10, 5581);
                        }
                        t7VB.wxXCkey = 1;
                        _(o4VB, a6VB);
                    }
                    var l5VB = _v();
                    _(c3VB, l5VB);
                    if (_oz(z, 119, e, s, gg)) {
                        l5VB.wxVkey = 1;
                        var oBWB = _n('v');
                        _rz(z, oBWB, 'class', 120, e, s, gg);
                        var fCWB = _v();
                        _(oBWB, fCWB);
                        if (_oz(z, 121, e, s, gg)) {
                            fCWB.wxVkey = 1;
                        }
                        var cDWB = _v();
                        _(oBWB, cDWB);
                        var hEWB = _oz(z, 123, e, s, gg);
                        var oFWB = _gd(x[0], hEWB, e_, d_);
                        if (oFWB) {
                            var cGWB = _1z(z, 122, e, s, gg) || {};
                            var cur_globalf = gg.f;
                            cDWB.wxXCkey = 3;
                            oFWB(cGWB, cGWB, cDWB, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(hEWB, x[0], 10, 5936);
                        }
                        fCWB.wxXCkey = 1;
                        _(l5VB, oBWB);
                    }
                    o4VB.wxXCkey = 1;
                    l5VB.wxXCkey = 1;
                    _(cTUB, c3VB);
                    hUUB.wxXCkey = 1;
                    hUUB.wxXCkey = 3;
                    oVUB.wxXCkey = 1;
                    oVUB.wxXCkey = 3;
                    cWUB.wxXCkey = 1;
                    cWUB.wxXCkey = 3;
                    oXUB.wxXCkey = 1;
                    oXUB.wxXCkey = 3;
                    _(oBUB, cTUB);
                }
                bAUB.wxXCkey = 1;
                bAUB.wxXCkey = 3;
                oBUB.wxXCkey = 1;
                oBUB.wxXCkey = 3;
            }
            var oXTB = _v();
            _(eVTB, oXTB);
            if (_oz(z, 124, e, s, gg)) {
                oXTB.wxVkey = 1;
                var oHWB = _n('v');
                _rz(z, oHWB, 'class', 125, e, s, gg);
                var lIWB = _v();
                _(oHWB, lIWB);
                if (_oz(z, 126, e, s, gg)) {
                    lIWB.wxVkey = 1;
                    var bMWB = _mz(z, 'a', ['bindtap', 127, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(lIWB, bMWB);
                }
                var aJWB = _v();
                _(oHWB, aJWB);
                if (_oz(z, 130, e, s, gg)) {
                    aJWB.wxVkey = 1;
                }
                var tKWB = _v();
                _(oHWB, tKWB);
                if (_oz(z, 131, e, s, gg)) {
                    tKWB.wxVkey = 1;
                    var oNWB = _mz(
                        z,
                        's',
                        ['bind:loadMore', 132, 'exClsNoMoreClass', 1, 'hasMore', 2, 'loading', 3, 'noMoreBgColor', 4, 'noMoreText', 5, 'rootMargin', 6],
                        [],
                        e,
                        s,
                        gg
                    );
                    var xOWB = _v();
                    _(oNWB, xOWB);
                    var oPWB = function (cRWB, fQWB, hSWB, gg) {
                        var cUWB = _mz(z, 'v', ['bindtap', 141, 'class', 1, 'data-item', 2], [], cRWB, fQWB, gg);
                        var oVWB = _n('v');
                        _rz(z, oVWB, 'class', 144, cRWB, fQWB, gg);
                        var lWWB = _v();
                        _(oVWB, lWWB);
                        if (_oz(z, 145, cRWB, fQWB, gg)) {
                            lWWB.wxVkey = 1;
                            var aXWB = _n('bs');
                            _rz(z, aXWB, 'style', 146, cRWB, fQWB, gg);
                            _(lWWB, aXWB);
                        }
                        var tYWB = _mz(z, 'a', ['src', 147, 'vClass', 1], [], cRWB, fQWB, gg);
                        _(oVWB, tYWB);
                        lWWB.wxXCkey = 1;
                        lWWB.wxXCkey = 3;
                        _(cUWB, oVWB);
                        var eZWB = _n('v');
                        _rz(z, eZWB, 'class', 149, cRWB, fQWB, gg);
                        var o2WB = _n('v');
                        _rz(z, o2WB, 'class', 150, cRWB, fQWB, gg);
                        var x3WB = _v();
                        _(o2WB, x3WB);
                        if (_oz(z, 151, cRWB, fQWB, gg)) {
                            x3WB.wxVkey = 1;
                            var f5WB = _mz(z, 'a', ['src', 152, 'vClass', 1], [], cRWB, fQWB, gg);
                            _(x3WB, f5WB);
                        }
                        var o4WB = _v();
                        _(o2WB, o4WB);
                        if (_oz(z, 154, cRWB, fQWB, gg)) {
                            o4WB.wxVkey = 1;
                            var c6WB = _mz(z, 'a', ['mode', 155, 'src', 1, 'vClass', 2], [], cRWB, fQWB, gg);
                            _(o4WB, c6WB);
                        }
                        var h7WB = _mz(z, 'cp', ['externalClass', 158, 'organizer', 1], [], cRWB, fQWB, gg);
                        _(o2WB, h7WB);
                        x3WB.wxXCkey = 1;
                        x3WB.wxXCkey = 3;
                        o4WB.wxXCkey = 1;
                        o4WB.wxXCkey = 3;
                        _(eZWB, o2WB);
                        var b1WB = _v();
                        _(eZWB, b1WB);
                        if (_oz(z, 160, cRWB, fQWB, gg)) {
                            b1WB.wxVkey = 1;
                        }
                        b1WB.wxXCkey = 1;
                        _(cUWB, eZWB);
                        var o8WB = _mz(z, 'a', ['src', 161, 'vClass', 1], [], cRWB, fQWB, gg);
                        _(cUWB, o8WB);
                        _(hSWB, cUWB);
                        return hSWB;
                    };
                    xOWB.wxXCkey = 4;
                    _2z(z, 139, oPWB, e, s, gg, xOWB, 'item', 'index', 'index');
                    _(tKWB, oNWB);
                }
                var eLWB = _v();
                _(oHWB, eLWB);
                if (_oz(z, 163, e, s, gg)) {
                    eLWB.wxVkey = 1;
                    var c9WB = _mz(z, 'a', ['src', 164, 'vClass', 1], [], e, s, gg);
                    _(eLWB, c9WB);
                }
                lIWB.wxXCkey = 1;
                lIWB.wxXCkey = 3;
                aJWB.wxXCkey = 1;
                tKWB.wxXCkey = 1;
                tKWB.wxXCkey = 3;
                eLWB.wxXCkey = 1;
                eLWB.wxXCkey = 3;
                _(oXTB, oHWB);
            }
            bWTB.wxXCkey = 1;
            bWTB.wxXCkey = 3;
            oXTB.wxXCkey = 1;
            oXTB.wxXCkey = 3;
            _(tUTB, eVTB);
            var o0WB = _n('an');
            _rz(z, o0WB, 'id', 166, e, s, gg);
            _(tUTB, o0WB);
            _(r, tUTB);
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
                g = '$gwx14_XC_33';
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
    $gwx14_XC_33();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/indexSearch/indexSearch.wxml'] = [$gwx14_XC_33, './packageToC/pages/indexSearch/indexSearch.wxml'];
} else {
    __wxAppCode__['packageToC/pages/indexSearch/indexSearch.wxml'] = $gwx14_XC_33('./packageToC/pages/indexSearch/indexSearch.wxml');
}
__wxRoute = 'packageToC/pages/indexSearch/indexSearch';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/indexSearch/indexSearch.js';
define(
    'packageToC/pages/indexSearch/indexSearch.js',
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
        var s = require('../../../@babel/runtime/w');
        var r = require('../../../c');
        var t = require('../../c');
        var i = (e) => {
            var { vipLevel: t, followerCount: i } = e;
            return s(
                s({}, e),
                {},
                {
                    self: (0, r.cf)(e.userNo),
                    isSub: !!e.subscribed,
                    vipTagBg: (0, r.h4)(t),
                    followerCountStr: i >= 1000000 ? '10万+' : (0, r.fJ)(i)
                }
            );
        };
        (0, r.f_)({
            pageProperties: t.B,
            initProperties: {
                userNo: '',
                searchInputComponent: null,
                preSearchValue: '',
                originGuessWordsList: [],
                pageNumber: 1,
                listHelper: null
            },
            behaviors: [
                (0, r.bI)({
                    mapState: {
                        userInfo: r.bL
                    }
                }),
                r.cd,
                t.D,
                r.Z,
                r.gO,
                t.E,
                r.a
            ],
            data: {
                trackingInfo: {
                    feedsItemEle: 5037113,
                    feedsShareEle: 5037114,
                    captainSearch: 5977141,
                    captainHisSearch: 5977142,
                    captainRank: 5977143,
                    editHelpSell: 5041851,
                    directHelpSell: 5041852,
                    feedsSubscribeEle: 6308480
                },
                recommendSearchWordList: [],
                associatedWordList: [],
                focus: true,
                hotWords: [],
                hotSearchWordList: [],
                hotSearchHelpSellWordList: [],
                originHotSearchWordList: [],
                originHotSearchHelpSellWordList: [],
                SEARCH_SCENE: r.g9,
                searchPageFromEnum: r.e0,
                showHomepageHelpSellTab: false,
                from: '',
                searchValue: '',
                titleImage: '',
                jumpUrl: '',
                guessWordPage: 0,
                guessWordVisible: true,
                searchScrollWord: [],
                showPopover: false,
                SEARCH_TYPE: t.S,
                searchType: t.S.group,
                groupList: [],
                hasMore: false,
                showFollowList: true,
                showOftenBuyTopingList: false
            },
            methods: {
                onSign() {
                    this.handleSearchInput = (0, r.bV)(this.handleSearchInput);
                    this.initQuery();
                    this.Cg();
                    this.Zj();
                    this.Zg();
                    this.b7('activity');
                },
                onUnload() {
                    this.listHelper = null;
                    this.Zi(320);
                },
                Zg: (0, r._)(function () {
                    var that = this;
                    return (0, r.D)(function () {
                        if (that.from === r.e0.index) {
                            var s = that.s;
                            return (0, r.A)(t.F, function (r) {
                                s.call(that, {
                                    showHomepageHelpSellTab: r
                                });
                            });
                        }
                    });
                }),
                handleSearchInput(e) {
                    var { value: s } = (0, r.g)(e);
                    var { searchType: i } = this;
                    i === t.S.group
                        ? (this.s({
                              searchValue: s
                          }),
                          this.Zh(s))
                        : i === t.S.associate
                        ? this.s({
                              searchValue: s,
                              showFollowList: !s
                          })
                        : this.s({
                              searchValue: s
                          });
                },
                Zh(e) {
                    var { from: s } = this;
                    if (e && [r.e0.index, r.e0.helpSellActivity].indexOf(s) > -1) {
                        this.$baseRequest({
                            url: '/api/ktt_search_rec/associated_words/associated_words_list',
                            $c: true,
                            data: {
                                scene: s === r.e0.index ? 1 : 2,
                                search_keyword: e
                            }
                        }).then((s) => {
                            var {
                                result: { associatedWordList: r, requestId: t }
                            } = s;
                            this.s({
                                associatedWordList: r.map((s) => {
                                    var { word: r, hot: i } = s;
                                    return {
                                        requestId: t,
                                        hot: i,
                                        word: r,
                                        value: e,
                                        list: r.split(e)
                                    };
                                })
                            });
                        });
                    }
                },
                Zi(e) {
                    this.searchInputComponent = this.zpSelectComponent('#search-index');
                    var { from: s } = this;
                    if ([r.e0.index, r.e0.captain].includes(s) && this.searchInputComponent) {
                        var { wordList: t, current: i } = this.searchInputComponent.data;
                        this.$eventChannel.emitPromise(e, this.bk(t, i));
                    }
                },
                Zj() {
                    var { from: e } = this;
                    e === r.e0.captain
                        ? this.Zt()
                        : e === r.e0.index
                        ? (Promise.all([
                              this.Zr(
                                  {
                                      scene: 1,
                                      size: 40
                                  },
                                  'originHotSearchWordList'
                              ),
                              this.Zr(
                                  {
                                      scene: 4,
                                      size: 40
                                  },
                                  'originHotSearchHelpSellWordList'
                              )
                          ]).then(() => {
                              this.s({
                                  hotSearchWordList: this.Zp(true),
                                  hotSearchHelpSellWordList: this.Zq(true)
                              });
                          }),
                          this.Zk())
                        : e === r.e0.helpSellActivity &&
                          this.Zr(
                              {
                                  scene: 2,
                                  size: 20
                              },
                              'hotSearchWordList'
                          );
                },
                Zk() {
                    this.$baseRequest({
                        url: '/api/ktt_search_rec/guess_words/guess_words_list',
                        $c: true,
                        $e: true
                    }).then((e) => {
                        var {
                            result: { guessWordsList: r, recommendSearchWordList: t, requestId: i }
                        } = e;
                        this.originGuessWordsList = r.map((e) =>
                            s(
                                s({}, e),
                                {},
                                {
                                    requestId: i
                                }
                            )
                        );
                        this.s(
                            s(
                                s({}, this.Zl()),
                                {},
                                {
                                    recommendSearchWordList: t
                                }
                            )
                        );
                    });
                },
                Zl() {
                    if (!this.originGuessWordsList.length) {
                        return {};
                    }
                    var { guessWordPage: e } = this;
                    var s = (e % Math.ceil(this.originGuessWordsList.length / 8)) + 1;
                    return {
                        guessWordPage: s,
                        guessWordsList: this.originGuessWordsList.slice(8 * (s - 1), 8 * s)
                    };
                },
                Zm() {
                    this.s(this.Zl());
                },
                Zn(e) {
                    var { link: s } = (0, r.g)(e);
                    (0, r.O)({
                        url: s
                    });
                },
                Zo(e, s) {
                    if (void 0 === s) {
                        s = false;
                    }
                    var { remainList: t, randomList: i } = e.reduce((e, r) => (s && (r.hotNew || r.specialHotWordsType) ? e.remainList.push(r) : e.randomList.push(r), e), {
                        remainList: [],
                        randomList: []
                    });
                    return t.concat((0, r.jM)(i).slice(0, Math.max(10 - t.length, 0))).sort((e, s) => s.score - e.score);
                },
                Zp(e) {
                    if (void 0 === e) {
                        e = false;
                    }
                    return this.Zo(this.originHotSearchWordList, e);
                },
                Zq(e) {
                    if (void 0 === e) {
                        e = false;
                    }
                    return this.Zo(this.originHotSearchHelpSellWordList, e);
                },
                handleChange(e) {
                    var { key: s } = (0, r.g)(e);
                    'hotSearchWordList' === s
                        ? this.s({
                              hotSearchWordList: this.Zp()
                          })
                        : 'hotSearchHelpSellWordList' === s &&
                          this.s({
                              hotSearchHelpSellWordList: this.Zq()
                          });
                },
                Zr(r, t) {
                    return this.$baseRequest({
                        url: '/api/ktt_search_rec/hot_words/hot_words_list',
                        data: r,
                        $c: true
                    }).then((r) => {
                        var {
                            result: { hotWordsList: i, requestId: a }
                        } = r;
                        this.s(
                            e(
                                {},
                                t,
                                i.map((e, r) =>
                                    s(
                                        s({}, e),
                                        {},
                                        {
                                            requestId: a,
                                            index: r
                                        }
                                    )
                                )
                            )
                        );
                    });
                },
                initQuery() {
                    var { search_page_from: e = r.e0.index, user_no: s = '', search_value: t = '', jump_url: i, title_image: a } = this.$query;
                    this.userNo = decodeURIComponent(s);
                    if (e === r.e0.captain) {
                        var { trackingInfo: o } = this;
                        this.$impr({
                            page_el_sn: o.captainSearch
                        });
                    }
                    e === r.e0.index
                        ? this.i({
                              _x_rec_universal_src: '13'
                          })
                        : e === r.e0.captain &&
                          this.i({
                              _x_rec_universal_src: '63'
                          });
                    this.s({
                        from: e,
                        searchValue: t,
                        jumpUrl: i,
                        titleImage: a,
                        showOftenBuyTopingList: e === r.e0.index
                    });
                },
                Cg() {
                    if ([r.e0.index, r.e0.captain].includes(this.from)) {
                        this.$eventChannel.once(319, (e) => {
                            this.s({
                                searchScrollWord: e
                            });
                        });
                    }
                },
                handleSearch(e) {
                    var { ext: s } = (0, r.g)(e);
                    var { searchType: i } = this;
                    if (i === t.S.associate) {
                        var { value: a } = (0, r.g)(e);
                        this.s({
                            searchValue: a
                        });
                        this.Zu();
                        return void this.b6(a);
                    }
                    var o = (0, r.k)(s, 'requestId');
                    this._Zs(e, '', o);
                },
                handleWordSearch(e) {
                    var { requestId: s, type: i, value: a } = (0, r.g)(e);
                    var { searchType: o } = this;
                    if (o === t.S.associate) {
                        this.s({
                            searchValue: a
                        });
                        return void this.Zu();
                    }
                    this.standardLogClick(e);
                    this._Zs(e, i, s);
                },
                _Zs(e, t, i) {
                    var { value: a, referral: o = r.g9.homepage, ext: h } = (0, r.g)(e);
                    var { from: n, searchValue: c, jumpUrl: l, showHomepageHelpSellTab: u, searchType: d } = this;
                    this.preSearchValue = c;
                    if (a) {
                        var p = o;
                        var _ = {};
                        var g = n === r.e0.index;
                        if (h && h.scene) {
                            p = h.scene;
                        }
                        if (g) {
                            _ = {
                                _x_rec_universal_src: '13',
                                _x_rec_chain_src: '13'
                            };
                            p === r.g9.homepageRolling
                                ? Object.assign(_, {
                                      _x_sub_chain_src: 1
                                  })
                                : p === r.g9.homepageIndexHistory
                                ? Object.assign(_, {
                                      _x_sub_chain_src: 2
                                  })
                                : 'guessWord' === t
                                ? Object.assign(_, {
                                      _x_sub_chain_src: 4
                                  })
                                : p === r.g9.homepage &&
                                  Object.assign(_, {
                                      _x_sub_chain_src: 3
                                  });
                        }
                        if (i && 'hotWord' === t) {
                            var { from: m } = this;
                            g
                                ? p === r.g9.homepageB
                                    ? (_ = {
                                          _x_rec_universal_src: '78',
                                          _x_rec_chain_src: '78',
                                          _x_sub_chain_src: 1
                                      })
                                    : p === r.g9.homepageC &&
                                      (_ = {
                                          _x_rec_universal_src: '78',
                                          _x_rec_chain_src: '78',
                                          _x_sub_chain_src: 2
                                      })
                                : m !== r.e0.captain &&
                                  (_ = {
                                      _x_rec_universal_src: '79'
                                  });
                        }
                        this.b6(a);
                        l
                            ? n === r.e0.newPersonal
                                ? (0, r.bk)({
                                      url: l,
                                      params: (0, r.r)(
                                          s(
                                              s(
                                                  {
                                                      keyword: a
                                                  },
                                                  _
                                              ),
                                              {},
                                              {
                                                  original_keyword: 'associatedWord' === t ? this.preSearchValue : '',
                                                  _x_request_id: i
                                              }
                                          )
                                      )
                                  })
                                : (0, r.O)({
                                      url: l,
                                      params: (0, r.r)(
                                          s(
                                              s(
                                                  {
                                                      keyword: a,
                                                      user_no: this.userNo,
                                                      original_keyword: 'associatedWord' === t ? this.preSearchValue : ''
                                                  },
                                                  _
                                              ),
                                              {},
                                              {
                                                  _x_request_id: i
                                              }
                                          )
                                      )
                                  })
                            : (0, r.O)({
                                  url: r.L.indexSearchResult,
                                  params: (0, r.r)(
                                      s(
                                          s(
                                              {
                                                  search_page_from: n,
                                                  search_type: d,
                                                  user_no: this.userNo,
                                                  search_value: a,
                                                  is_b: u ? '1' : '',
                                                  original_keyword: 'associatedWord' === t ? this.preSearchValue : '',
                                                  referral: p
                                              },
                                              _
                                          ),
                                          {},
                                          {
                                              _x_request_id: i
                                          }
                                      )
                                  ),
                                  success: () => {
                                      if ([r.e0.index, r.e0.captain].includes(n)) {
                                          this.Zi(322);
                                      }
                                  }
                              });
                        return this.$eventChannel.once(30, (e) => {
                            var { value: s } = e;
                            this.s({
                                searchValue: s,
                                focus: true
                            });
                            this.Zh(s);
                        });
                    }
                    this.s({
                        searchValue: a
                    });
                },
                Zt() {
                    var { from: e } = this;
                    var { user_no: t } = this.$query;
                    this.$baseRequest({
                        url: '/api/ktt_gateway/user/search_rec',
                        $e: true,
                        $c: true,
                        data: {
                            scene: 1,
                            user_no: decodeURIComponent(t)
                        }
                    })
                        .then((t) => {
                            var i = (0, r.k)(t || {}, 'result.hotWords') || [];
                            i =
                                e !== r.e0.captain
                                    ? i.map((e) => e.content)
                                    : i.map((e) => {
                                          var { content: r = '' } = e;
                                          if (r.length > 18) {
                                              r = r.substring(0, 18);
                                          }
                                          return s(
                                              s({}, e),
                                              {},
                                              {
                                                  content: r
                                              }
                                          );
                                      });
                            this.s({
                                hotWords: [i]
                            });
                        })
                        .catch(r.e);
                },
                Nz(e) {
                    var { type: s } = (0, r.g)(e);
                    this.s({
                        searchType: s,
                        showPopover: false,
                        focus: true
                    });
                    this.b7(s === t.S.associate ? 'follow' : 'activity');
                    if (s === t.S.associate) {
                        this.Zu();
                    }
                },
                Zu: (0, r._)(function () {
                    var that = this;
                    that.pageNumber = 1;
                    that.listHelper
                        ? that.listHelper.reset()
                        : (that.listHelper = new r.ap({
                              uniqueKey: 'userNo'
                          }));
                    that.$showLoading();
                    return (0, r.f)(that.Zv(), function () {
                        that.$hideLoading();
                    });
                }),
                Zv() {
                    this.s({
                        isLoading: true
                    });
                    var { searchValue: e, groupList: s } = this;
                    return this.$baseRequest({
                        url: '/api/ktt_gateway/business/follow/list_following',
                        $c: true,
                        $s: true,
                        data: {
                            pageNumber: this.pageNumber,
                            pageSize: 15,
                            keyword: e,
                            fromHp: 1
                        }
                    })
                        .then((e) => {
                            var r = (e.result || [] || []).map(i);
                            var t = this.listHelper.formatListData(r);
                            this.s({
                                isLoading: false,
                                hasMore: r.length > 0,
                                groupList: 1 === this.pageNumber ? t : s.concat(t),
                                showFollowList: true
                            });
                            this.pageNumber++;
                        })
                        .catch(() => {
                            this.s({
                                isLoading: false
                            });
                        });
                },
                handleItemClick(e) {
                    var { item: s } = (0, r.g)(e);
                    if (s && s.userNo) {
                        (0, r.O)({
                            url: r.L.captain,
                            params: {
                                user_no: s.userNo
                            }
                        });
                    }
                },
                Nx() {
                    this.s({
                        showPopover: false
                    });
                },
                Ny() {
                    this.s({
                        showPopover: true
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/indexSearch/indexSearch.js'
    }
);
require('./packageToC/pages/indexSearch/indexSearch.js');
