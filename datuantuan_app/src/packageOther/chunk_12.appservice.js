$gwx15_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_4 || [];
        function gz$gwx15_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '经营技巧']);
                Z([3, 'colItem']);
                Z([[7], [3, 'cols']]);
                Z([[7], [3, 'courseInfoList']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'col']],
                    [[7], [3, 'colItem']]
                ]);
                Z([3, 'hanldePlayVideo']);
                Z([3, 'ack']);
                Z([[7], [3, 'index']]);
                Z([3, 'id']);
                Z([3, 'bbw']);
                Z([3, 'handleImpr']);
                Z(z[8]);
                Z([3, 'wx/0f45']);
                Z([3, 'ea']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'coverUrl']]);
                Z([3, 'iy']);
                Z([[6], [[7], [3, 'item']], [3, 'duration']]);
                Z([[7], [3, 'showVideoPlayer']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_4 = true;
        var x = ['./packageOther/pages/captainCourseCenter/captainCourseCenter.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_4_1();
            var cEL = _n('r');
            _rz(z, cEL, 'style', 0, e, s, gg);
            var lGL = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cEL, lGL);
            var aHL = _v();
            _(cEL, aHL);
            var tIL = function (bKL, eJL, oLL, gg) {
                var oNL = _v();
                _(oLL, oNL);
                var fOL = function (hQL, cPL, oRL, gg) {
                    var oTL = _v();
                    _(oRL, oTL);
                    if (_oz(z, 5, hQL, cPL, gg)) {
                        oTL.wxVkey = 1;
                        var lUL = _mz(z, 'v', ['bind:tap', 6, 'class', 1, 'data-idx', 2], [], hQL, cPL, gg);
                        var aVL = _n('v');
                        _rz(z, aVL, 'class', 10, hQL, cPL, gg);
                        var eXL = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 11, 'data-idx', 1], [], hQL, cPL, gg);
                        _(aVL, eXL);
                        var bYL = _mz(z, 'a', ['src', 13, 'vClass', 1], [], hQL, cPL, gg);
                        _(aVL, bYL);
                        var oZL = _mz(z, 'a', ['mode', 15, 'src', 1, 'vClass', 2], [], hQL, cPL, gg);
                        _(aVL, oZL);
                        var tWL = _v();
                        _(aVL, tWL);
                        if (_oz(z, 18, hQL, cPL, gg)) {
                            tWL.wxVkey = 1;
                        }
                        tWL.wxXCkey = 1;
                        _(lUL, aVL);
                        _(oTL, lUL);
                    }
                    oTL.wxXCkey = 1;
                    oTL.wxXCkey = 3;
                    return oRL;
                };
                oNL.wxXCkey = 4;
                _2z(z, 4, fOL, bKL, eJL, gg, oNL, 'item', 'index', '');
                return oLL;
            };
            aHL.wxXCkey = 4;
            _2z(z, 3, tIL, e, s, gg, aHL, 'colItem', 'index', '');
            var oFL = _v();
            _(cEL, oFL);
            if (_oz(z, 19, e, s, gg)) {
                oFL.wxVkey = 1;
            }
            oFL.wxXCkey = 1;
            _(r, cEL);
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
                g = '$gwx15_XC_4';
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
    $gwx15_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/captainCourseCenter/captainCourseCenter.wxml'] = [$gwx15_XC_4, './packageOther/pages/captainCourseCenter/captainCourseCenter.wxml'];
} else {
    __wxAppCode__['packageOther/pages/captainCourseCenter/captainCourseCenter.wxml'] = $gwx15_XC_4('./packageOther/pages/captainCourseCenter/captainCourseCenter.wxml');
}
__wxRoute = 'packageOther/pages/captainCourseCenter/captainCourseCenter';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/captainCourseCenter/captainCourseCenter.js';
define(
    'packageOther/pages/captainCourseCenter/captainCourseCenter.js',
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

        var e = require('../../../c');
        var t = require('../../$/a5');
        var a = require('../../c');
        var i = 86400000;
        (0, t.p)({
            pageProperties: a.h,
            data: {
                videoUrl: '',
                showVideoPlayer: false,
                courseInfoList: [],
                cols: ['l', 'r']
            },
            enterGroupTimeStamp: 0,
            onLoad() {
                var { enter_group_time_stamp: e } = this.$query;
                this.enterGroupTimeStamp = +(e || Date.now());
                this.getCourseList();
            },
            getCourseList: (0, e._)(function () {
                var that = this;
                return (0, e.G)(
                    (0, e.o)(
                        function () {
                            that.$showLoading();
                            return (0, e.f)(
                                that.$baseRequest({
                                    url: '/api/ktt_gateway/ams/captain_learn/training_course_list',
                                    $c: true,
                                    data: {
                                        cat_id: 5
                                    }
                                }),
                                function (a) {
                                    if (a.result) {
                                        var { courseInfoList: r } = a.result;
                                        if (r.length) {
                                            var o = (0, e.fE)(new Date(that.enterGroupTimeStamp));
                                            var s = Math.ceil((Date.now() - o) / i);
                                            var n = r.slice(0, s).reverse();
                                            var d = n.length;
                                            null == n ||
                                                n.forEach((a, r) => {
                                                    var { courseDesc: s } = a;
                                                    a.dateStr = e.N.formatTime(o + (d - r) * i - 1, 'MM/dd');
                                                    a.duration = that.getVideoDuration(s || '');
                                                    a.col = (r + 1) % 2 == 0 ? 'r' : 'l';
                                                });
                                            that.setData({
                                                courseInfoList: n
                                            });
                                        }
                                    }
                                    that.$hideLoading();
                                }
                            );
                        },
                        function (e) {
                            console.log('err', e);
                            that.$hideLoading();
                        }
                    )
                );
            }),
            getVideoDuration(t) {
                try {
                    var { duration: a } = JSON.parse(t);
                    return e.N.formatTime(Math.ceil(a || 0), 'mm:ss');
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                    return 0;
                }
            },
            hanldePlayVideo(t) {
                var { idx: a } = (0, e.g)(t);
                var i = this.courseInfoList[a];
                this.$click({
                    page_el_sn: 7908268,
                    extParams: {
                        video_id: i.id
                    }
                });
                this.setData({
                    curVideoInfo: i,
                    showVideoPlayer: true
                });
                this.$showLoading({
                    mask: true,
                    title: '加载中'
                });
            },
            play() {
                var e = uni.createVideoContext('my-video', this);
                e.play();
                e.requestFullScreen({
                    direction: 0
                });
            },
            onLoadedMetaData(t) {
                var { duration: a } = (0, e.g)(t);
                console.log(a);
                this.$hideLoading();
                this.play();
            },
            handleFullScreenChange(t) {
                var { fullScreen: a } = (0, e.g)(t);
                a || this.end();
            },
            end() {
                this.setData({
                    showVideoPlayer: false
                });
            },
            handleImpr(t) {
                var { idx: a } = (0, e.g)(t);
                var { id: i } = this.courseInfoList[a];
                this.$impr({
                    page_el_sn: 7908208,
                    extParams: {
                        video_id: i
                    }
                });
            },
            handleError() {
                this.$showToast({
                    title: '视频播放出错'
                });
                this.$hideLoading();
                this.end();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/captainCourseCenter/captainCourseCenter.js'
    }
);
require('./packageOther/pages/captainCourseCenter/captainCourseCenter.js');
