$gwx6_XC_9 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_9 || [];
        function gz$gwx6_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'e-']);
                Z([[6], [[6], [[7], [3, 'baseInfo']], [3, 'replayInfoVo']], [3, 'videoUrl']]);
                Z([[6], [[7], [3, 'baseInfo']], [3, 'userInfoVo']]);
                Z([
                    [2, '+'],
                    [[6], [[7], [3, 'baseInfo']], [3, 'audienceCnt']],
                    [1, '人观看']
                ]);
                Z([3, 'triggerSubscribe']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'baseInfo']], [3, 'isSubscribed']],
                    [[7], [3, 'isSelf']]
                ]);
                Z(z[3]);
                Z([3, 'nav-item']);
                Z([[7], [3, 'tracking']]);
                Z([3, 'b31']);
                Z([3, 'll']);
                Z([3, 'b32']);
                Z([3, ' 回放中 ']);
                Z([3, 'b33']);
                Z([3, 'sharePanelTap']);
                Z([3, 'b-']);
                Z([3, 'share-video']);
                Z([3, 'share']);
                Z([[7], [3, 'isSelf']]);
                Z([3, 'deleteVideo']);
                Z([3, 'b34']);
                Z([3, 'hideSharePanel']);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'showSharePanel']]);
                Z([[7], [3, 'shareType']]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showEndUp']]);
                Z([3, 'b35']);
                Z([3, 'b36']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'baseInfo']], [3, 'userInfoVo']], [3, 'avatar']],
                    [[7], [3, 'avatar']]
                ]);
                Z([3, 'b37']);
                Z([3, 'b38']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'baseInfo']], [3, 'userInfoVo']], [3, 'nickName']],
                        [[7], [3, 'nickName']]
                    ]
                ]);
                Z([3, 'b39']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[7], [3, 'errorMsg']],
                        [1, '直播回放已过期']
                    ]
                ]);
                Z([3, 'back']);
                Z([3, 'b3_']);
                Z([
                    a,
                    [3, ' 返回团长主页 '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[7], [3, 'exitTime']],
                            [1, 0]
                        ],
                        [
                            [2, '+'],
                            [[7], [3, 'exitTime']],
                            [1, '(秒)']
                        ],
                        [1, '']
                    ],
                    [3, ' ']
                ]);
                Z([3, 'onSubscribeChange']);
                Z([3, 'follow']);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([3, '0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_9 = true;
        var x = ['./packageA/pages/videoBackPlay/videoBackPlay.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_9_1();
            var f7NB = _n('r');
            _rz(z, f7NB, 'style', 0, e, s, gg);
            var h9NB = _mz(z, 'video', ['autoplay', -1, 'class', 1, 'src', 1], [], e, s, gg);
            _(f7NB, h9NB);
            var o0NB = _n('hl');
            var cAOB = _v();
            _(o0NB, cAOB);
            if (_oz(z, 3, e, s, gg)) {
                cAOB.wxVkey = 1;
                var oBOB = _mz(z, 'hn', ['audienceCountTip', 4, 'bind:subscribeLive', 1, 'isSubscribed', 2, 'organizer', 3, 'slot', 4, 'track', 5], [], e, s, gg);
                _(cAOB, oBOB);
            }
            cAOB.wxXCkey = 1;
            cAOB.wxXCkey = 3;
            _(f7NB, o0NB);
            var lCOB = _n('v');
            _rz(z, lCOB, 'class', 10, e, s, gg);
            var aDOB = _n('v');
            _rz(z, aDOB, 'class', 11, e, s, gg);
            _(lCOB, aDOB);
            var tEOB = _n('v');
            _rz(z, tEOB, 'class', 12, e, s, gg);
            var eFOB = _oz(z, 13, e, s, gg);
            _(tEOB, eFOB);
            _(lCOB, tEOB);
            _(f7NB, lCOB);
            var bGOB = _n('v');
            _rz(z, bGOB, 'class', 14, e, s, gg);
            var xIOB = _mz(z, 'v', ['bind:tap', 15, 'class', 1, 'data-type', 2, 'openType', 3], [], e, s, gg);
            _(bGOB, xIOB);
            var oHOB = _v();
            _(bGOB, oHOB);
            if (_oz(z, 19, e, s, gg)) {
                oHOB.wxVkey = 1;
                var oJOB = _mz(z, 'v', ['bind:tap', 20, 'class', 1], [], e, s, gg);
                _(oHOB, oJOB);
            }
            oHOB.wxXCkey = 1;
            _(f7NB, bGOB);
            var fKOB = _mz(z, 'eu', ['newVersion', -1, 'bind:close', 22, 'shareParams', 1, 'show', 2, 'type', 3], [], e, s, gg);
            _(f7NB, fKOB);
            var cLOB = _n('an');
            _rz(z, cLOB, 'id', 26, e, s, gg);
            _(f7NB, cLOB);
            var c8NB = _v();
            _(f7NB, c8NB);
            if (_oz(z, 27, e, s, gg)) {
                c8NB.wxVkey = 1;
                var hMOB = _n('v');
                _rz(z, hMOB, 'class', 28, e, s, gg);
                var oNOB = _n('v');
                _rz(z, oNOB, 'class', 29, e, s, gg);
                var cOOB = _n('g');
                _rz(z, cOOB, 'src', 30, e, s, gg);
                _(oNOB, cOOB);
                _(hMOB, oNOB);
                var oPOB = _n('v');
                _rz(z, oPOB, 'class', 31, e, s, gg);
                var lQOB = _n('v');
                _rz(z, lQOB, 'class', 32, e, s, gg);
                var aROB = _oz(z, 33, e, s, gg);
                _(lQOB, aROB);
                _(oPOB, lQOB);
                var tSOB = _n('v');
                _rz(z, tSOB, 'class', 34, e, s, gg);
                var eTOB = _oz(z, 35, e, s, gg);
                _(tSOB, eTOB);
                _(oPOB, tSOB);
                var bUOB = _mz(z, 'v', ['bindtap', 36, 'class', 1], [], e, s, gg);
                var oVOB = _oz(z, 38, e, s, gg);
                _(bUOB, oVOB);
                _(oPOB, bUOB);
                _(hMOB, oPOB);
                _(c8NB, hMOB);
            }
            var xWOB = _mz(z, 'bp', ['bind:onSubscribeChange', 39, 'id', 1, 'locationSubscribeMessage', 2, 'useExternal', 3], [], e, s, gg);
            _(f7NB, xWOB);
            c8NB.wxXCkey = 1;
            c8NB.wxXCkey = 3;
            _(r, f7NB);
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
                g = '$gwx6_XC_9';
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
    $gwx6_XC_9();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/videoBackPlay/videoBackPlay.wxml'] = [$gwx6_XC_9, './packageA/pages/videoBackPlay/videoBackPlay.wxml'];
} else {
    __wxAppCode__['packageA/pages/videoBackPlay/videoBackPlay.wxml'] = $gwx6_XC_9('./packageA/pages/videoBackPlay/videoBackPlay.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageA/pages/videoBackPlay/videoBackPlay.wxss'] = setCssToHead(
        [
            'body{background-color:#000}\n.',
            [1],
            'e-{height:calc(100vh - ',
            [0, 68],
            ');position:absolute;width:100vw}\n.',
            [1],
            'b31{align-items:center;background:rgba(0,0,0,.24);border-radius:',
            [0, 24],
            ';display:flex;flex-direction:row;height:',
            [0, 48],
            ';justify-content:center;left:',
            [0, 24],
            ';position:relative;top:',
            [0, 28],
            ';width:',
            [0, 132],
            '}\n.',
            [1],
            'b31 .',
            [1],
            'll{background-color:#fff;border-radius:',
            [0, 5],
            ';height:',
            [0, 10],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 10],
            '}\n.',
            [1],
            'b31 .',
            [1],
            'b32{color:#fff;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'b33{align-items:center;bottom:',
            [0, 228],
            ';display:flex;flex-direction:column;height:',
            [0, 202],
            ';justify-content:flex-start;position:absolute;right:',
            [0, 24],
            ';width:',
            [0, 104],
            '}\n.',
            [1],
            'b33 .',
            [1],
            'b-{background:transparent;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/291d.png.slim.png")}\n.',
            [1],
            'b33 .',
            [1],
            'b-,.',
            [1],
            'b33 .',
            [1],
            'b34{background-repeat:no-repeat;background-size:contain;height:',
            [0, 80],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'b33 .',
            [1],
            'b34{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/19bb.png.slim.png");margin-top:',
            [0, 42],
            '}\n.',
            [1],
            'b35{height:calc(100vh - ',
            [0, 596],
            ');margin-top:',
            [0, 296],
            ';position:relative;width:100vw;z-index:100}\n.',
            [1],
            'b35 .',
            [1],
            'b36{text-align:center}\n.',
            [1],
            'b35 .',
            [1],
            'b36 wx-image{border-radius:50%;height:',
            [0, 128],
            ';width:',
            [0, 128],
            '}\n.',
            [1],
            'b35 .',
            [1],
            'b37{color:#fff;margin-top:',
            [0, 16],
            ';text-align:center}\n.',
            [1],
            'b35 .',
            [1],
            'b37 .',
            [1],
            'b38{font-size:',
            [0, 30],
            '}\n.',
            [1],
            'b35 .',
            [1],
            'b37 .',
            [1],
            'b39{font-size:',
            [0, 46],
            ';font-weight:600;margin-top:',
            [0, 60],
            '}\n.',
            [1],
            'b35 .',
            [1],
            'b37 .',
            [1],
            'b3_{border:',
            [0, 1],
            ' solid hsla(0,0%,100%,.5);border-radius:',
            [0, 45],
            ';display:inline-block;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 88],
            ';margin-top:',
            [0, 100],
            ';padding:0 ',
            [0, 56],
            ';text-align:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/pages/videoBackPlay/videoBackPlay.wxss:1:1039)',
        {
            path: './packageA/pages/videoBackPlay/videoBackPlay.wxss'
        }
    );
}
