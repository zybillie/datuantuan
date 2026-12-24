$gwx10_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_30 || [];
        function gz$gwx10_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择小区']);
                Z([3, 'showDistrictSelector']);
                Z([3, 'dwy']);
                Z([[6], [[7], [3, 'currentDistrict']], [3, 'region_name']]);
                Z([3, 'handleCloseAdd']);
                Z([3, 'handleShowAdd']);
                Z([3, 'showAdd']);
                Z([3, '0.1']);
                Z([3, 'handKeyWordSearch']);
                Z([3, 'dw0']);
                Z([3, '搜索小区名称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'keyWord']]);
                Z([[7], [3, 'showAdd']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'loading']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_30 = true;
        var x = ['./packageCreate/pages/communityList/communityList.wxml', '../../$/s.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_30_1();
            var t3SB = _n('r');
            _rz(z, t3SB, 'style', 0, e, s, gg);
            var e4SB = e_[x[0]].j;
            var x7SB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(t3SB, x7SB);
            var o8SB = _mz(z, 'v', ['bindtap', 2, 'class', 1], [], e, s, gg);
            var f9SB = _v();
            _(o8SB, f9SB);
            if (_oz(z, 4, e, s, gg)) {
                f9SB.wxVkey = 1;
            }
            f9SB.wxXCkey = 1;
            _(t3SB, o8SB);
            var c0SB = _mz(z, 'e', ['longObserver', -1, 'useNew', -1, 'bind:onEnter', 5, 'bind:onLeave', 1, 'data-path', 2, 'intersectionRatio', 3], [], e, s, gg);
            var hATB = _mz(z, 'eg', ['bind:onSearch', 9, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(c0SB, hATB);
            _(t3SB, c0SB);
            var b5SB = _v();
            _(t3SB, b5SB);
            if (_oz(z, 14, e, s, gg)) {
                b5SB.wxVkey = 1;
            }
            var oBTB = _mz(z, 's', ['bind:loadMore', 15, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
            _(t3SB, oBTB);
            var o6SB = _v();
            _(t3SB, o6SB);
            if (_oz(z, 20, e, s, gg)) {
                o6SB.wxVkey = 1;
            }
            _ic(x[1], e_, x[0], e, s, t3SB, gg);
            var cCTB = _n('an');
            _rz(z, cCTB, 'id', 21, e, s, gg);
            _(t3SB, cCTB);
            b5SB.wxXCkey = 1;
            o6SB.wxXCkey = 1;
            e4SB.pop();
            _(r, t3SB);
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
                g = '$gwx10_XC_30';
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
    $gwx10_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/communityList/communityList.wxml'] = [$gwx10_XC_30, './packageCreate/pages/communityList/communityList.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/communityList/communityList.wxml'] = $gwx10_XC_30('./packageCreate/pages/communityList/communityList.wxml');
}
__wxRoute = 'packageCreate/pages/communityList/communityList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/communityList/communityList.js';
define(
    'packageCreate/pages/communityList/communityList.js',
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
        var i = require('../../$/a5');
        var a = require('../../$/f');
        var r = require('../../c');
        class s extends e.B {
            constructor(e) {
                if (void 0 === e) {
                    e = {};
                }
                super({
                    requestConfig: t(
                        {
                            url: '/api/ktt_gateway/activity/site/ext/biz/comm_list/get',
                            $s: true,
                            $c: true,
                            data: {
                                device_type: 1
                            }
                        },
                        e
                    ),
                    pageSizeKey: 'size',
                    pageSize: 100,
                    key: 'communityName',
                    name: 'SiteExtBizCommModel'
                });
            }
            formatData(t) {
                var e;
                this.hasMore = false;
                return (null === (e = t.result) || void 0 === e ? void 0 : e.communityInfoVolist) || [];
            }
        }
        var o = '上海市';
        (0, i.p)({
            pageProperties: r.aV,
            mixins: [a.a, e.gf],
            locationModel: null,
            data: {
                keyWord: '',
                locationId: '',
                locationDistrictName: '',
                showSelectCity: false,
                list: [],
                loading: false,
                cityVolist: [
                    {
                        cityName: o
                    }
                ],
                districtList: [],
                cityName: o,
                currentDistrict: {
                    district_id: 0,
                    region_name: ''
                },
                hasMore: false,
                showAdd: false
            },
            onLoad: (0, e._)(function () {
                var that = this;
                return (0, e.f)(Promise.all([that.getLocation().catch(e.e), e.dH.getRegionsData().catch(e.e)]), function () {
                    var { locationId: e } = that;
                    that.getCityList(e).catch(() => {
                        that.chooseDistrict();
                    });
                });
            }),
            getCityList(t) {
                return this.$baseRequest({
                    url: '/api/ktt_gateway/activity/site/city_list/get',
                    $c: true,
                    $s: true,
                    data: {
                        locationId: t
                    }
                }).then((t) => {
                    var {
                        result: { cityVolist: e, currentCityName: i, currentDistrictName: a = '' }
                    } = t;
                    this.setData({
                        cityVolist: e,
                        showSelectCity: e.length > 1,
                        locationDistrictName: a
                    });
                    i ? this.chooseDistrict(i, a) : this.chooseDistrict();
                });
            },
            getLocation: (0, e._)(function () {
                var that = this;
                return (0, e.f)((0, e.eU)('scope.userLocation'), function (i) {
                    return (0, e.d)(
                        function () {
                            if (void 0 === i) {
                                return (0, e.a8)(
                                    that.$showModal({
                                        content: '快团团申请获得你的位置授权，以便推荐附近的小区',
                                        showCancel: false
                                    })
                                );
                            }
                        },
                        function () {
                            if (false !== i) {
                                return e.w
                                    .getLocation({
                                        type: 'wgs84'
                                    })
                                    .then((i) => {
                                        var { latitude: a, longitude: r } = i;
                                        if (a && r) {
                                            return (0, e.eV)({
                                                lat: a,
                                                lng: r,
                                                coord_type: 1
                                            }).then(
                                                (e) => (
                                                    that.setData({
                                                        locationId: e
                                                    }),
                                                    e
                                                )
                                            );
                                        }
                                    });
                            }
                            throw new Error('no permission');
                        }
                    );
                });
            }),
            chooseDistrict: (0, e._)(function (i, a) {
                var that = this;
                var s = i || (0, e.k)(that, 'cityVolist[0].cityName') || o;
                return (0, e.f)(that.getRegions(s), function (e) {
                    var i = (e = e || []).filter((t) => t.region_name === a)[0] || e[0];
                    if (i) {
                        that.setData({
                            cityName: s,
                            districtList: e,
                            currentDistrict: t(
                                t({}, i),
                                {},
                                {
                                    district_id: i.id
                                }
                            )
                        });
                        that.search();
                    }
                    return false;
                });
            }),
            getRegions: (0, e._)(function (t) {
                return (0, e.f)(e.dH.getRegionsData().catch(e.e), function () {
                    var i = e.dH.getRegions();
                    if (i) {
                        try {
                            return i.reduce((t, e) => t.concat(e.children), []).filter((e) => e.region_name === t)[0].children;
                        } catch (t) {
                            console.log('CatchClause', t);
                            console.log('CatchClause', t);
                        }
                    }
                });
            }),
            search() {
                var t = this.getModel(true);
                if (t) {
                    var { currentDistrict: e, locationDistrictName: i, locationId: a, keyWord: r } = this;
                    t.reset();
                    t.updateRequestParams({
                        data: {
                            key_word: r,
                            device_type: 1,
                            district_id: '',
                            locationId: ''
                        }
                    });
                    if (e.district_id) {
                        t.updateRequestParams({
                            data: {
                                district_id: e.district_id
                            }
                        });
                    }
                    if (a && e.region_name === i) {
                        t.updateRequestParams({
                            data: {
                                locationId: a
                            }
                        });
                    }
                    this.loadMore();
                }
            },
            getModel(t) {
                if (void 0 === t) {
                    t = false;
                }
                (this.locationModel && !t) || (this.locationModel && this.locationModel.abort(), (this.locationModel = new s()));
                return this.locationModel;
            },
            loadMore() {
                this.getModel()
                    .getNextPage()
                    .then((t) => {
                        var { list: e = [], abort: i } = t;
                        i ||
                            this.setData({
                                hasMore: false,
                                list: e
                            });
                    });
            },
            handleSelect(t) {
                var { idx: i } = (0, e.g)(t);
                var { currentDistrict: a } = this;
                var { need_back: r } = this.$query;
                e.J.trigger(38, {
                    communityInfo: this.list[i],
                    currentDistrict: a
                });
                r
                    ? (0, e.dy)()
                    : (0, e.dz)({
                          url: e.L.addMentionAddress,
                          params: {
                              sub_activity_type: e.S.COMMUNITY_PUBLIC
                          }
                      });
            },
            handKeyWordSearch(t) {
                var { value: i } = (0, e.g)(t);
                this.setData({
                    keyWord: i
                });
                this.search();
            },
            handleOperateChange(t) {
                var { type: i, value: a, option: r } = (0, e.g)(t);
                if ('district' === i) {
                    this.setData({
                        currentDistrict: {
                            district_id: r.id,
                            region_name: a
                        }
                    });
                    this.search();
                } else {
                    var s = r.title;
                    this.setData({
                        cityName: s
                    });
                    this.getRegions(s).then((t) => {
                        if (t) {
                            this.setData({
                                districtList: t
                            });
                            this.showDistrictSelector();
                        }
                    });
                }
            },
            showCitySelector() {
                var { cityVolist: e } = this;
                if (e.length > 1) {
                    this.handleShowOperatePanel({
                        title: '选择城市',
                        showCancel: false,
                        showSelectIcon: true,
                        operatePanelDisableScroll: false,
                        itemsClass: 'district-select-container',
                        options: e.map((e) =>
                            t(
                                t({}, e),
                                {},
                                {
                                    color: '#151516',
                                    title: e.cityName,
                                    key: e.cityName,
                                    height: 112,
                                    paddingLeft: 32,
                                    justifyContent: 'space-between'
                                }
                            )
                        )
                    });
                }
            },
            showDistrictSelector() {
                var { districtList: e, currentDistrict: i } = this;
                this.handleShowOperatePanel({
                    title: '选择区',
                    showCancel: false,
                    showSelectIcon: true,
                    operatePanelDisableScroll: false,
                    itemsClass: 'district-select-container',
                    value: i.region_name,
                    type: 'district',
                    options: e.map((e) =>
                        t(
                            t({}, e),
                            {},
                            {
                                color: '#151516',
                                title: e.region_name,
                                key: e.region_name,
                                height: 112,
                                paddingLeft: 32,
                                justifyContent: 'space-between'
                            }
                        )
                    )
                });
            },
            handleShowAdd() {
                this.setData({
                    showAdd: true
                });
            },
            handleCloseAdd() {
                this.setData({
                    showAdd: false
                });
            },
            handleAddCommunity: (0, e._)(function () {
                return (0, e.f)((0, r.ag)().catch(e.e), function (t) {
                    if (t) {
                        e.J.trigger(38, {
                            newCommunityInfo: t
                        });
                        (0, e.dz)({
                            url: e.L.addMentionAddress,
                            params: {
                                sub_activity_type: e.S.COMMUNITY_PUBLIC
                            }
                        });
                    }
                });
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/communityList/communityList.js'
    }
);
require('./packageCreate/pages/communityList/communityList.js');
