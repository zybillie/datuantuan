$gwx8_XC_67 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_67 || [];
        function gz$gwx8_XC_67_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_67_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_67_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_67_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团员专属红包']);
                Z([3, 'c3s']);
                Z([3, 'handleSearch']);
                Z([3, 'bys']);
                Z([3, '搜索微信昵称或备注']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchKeyWord']]);
                Z([[6], [[7], [3, 'selectUserList']], [3, 'length']]);
                Z([3, 'selectedMemberImpr']);
                Z([[7], [3, 'selectUserList']]);
                Z([3, 'index']);
                Z([3, 'deleteUser']);
                Z([3, 'c3v']);
                Z([[7], [3, 'index']]);
                Z([3, 'c3x']);
                Z([[6], [[6], [[7], [3, 'memberMap']], [[7], [3, 'item']]], [3, 'avatar']]);
                Z([3, 'getMemberList']);
                Z([3, 'b52']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([[7], [3, 'memberList']]);
                Z(z[11]);
                Z([3, 'changeSelectStatus']);
                Z([3, 'c30']);
                Z(z[14]);
                Z(z[15]);
                Z(z[16]);
                Z([[7], [3, 'showConfirmRedPacketModal']]);
                Z([3, 'cancelPacketModal']);
                Z([3, 'addUsers']);
                Z([[7], [3, 'userLimit']]);
                Z([[7], [3, 'couponAmount']]);
                Z(z[8]);
                Z([[7], [3, 'payAmount']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_67_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_67_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_67 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_67 = true;
        var x = ['./packageCenter/pages/exclusiveSelectMember/exclusiveSelectMember.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_67_1();
            var oL7B = _n('r');
            _rz(z, oL7B, 'style', 0, e, s, gg);
            var aN7B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oL7B, aN7B);
            var tO7B = _n('v');
            _rz(z, tO7B, 'class', 2, e, s, gg);
            var bQ7B = _mz(z, 'eg', ['bind:onSearch', 3, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(tO7B, bQ7B);
            var eP7B = _v();
            _(tO7B, eP7B);
            if (_oz(z, 8, e, s, gg)) {
                eP7B.wxVkey = 1;
                var oR7B = _n('e');
                _rz(z, oR7B, 'bind:onImpr', 9, e, s, gg);
                var xS7B = _v();
                _(oR7B, xS7B);
                var oT7B = function (cV7B, fU7B, hW7B, gg) {
                    var cY7B = _mz(z, 'v', ['catchtap', 12, 'class', 1, 'data-index', 2], [], cV7B, fU7B, gg);
                    var oZ7B = _mz(z, 'j', ['externalClass', 15, 'src', 1], [], cV7B, fU7B, gg);
                    _(cY7B, oZ7B);
                    _(hW7B, cY7B);
                    return hW7B;
                };
                xS7B.wxXCkey = 4;
                _2z(z, 10, oT7B, e, s, gg, xS7B, 'item', 'index', 'index');
                _(eP7B, oR7B);
            }
            var l17B = _mz(z, 's', ['bind:loadMore', 17, 'exClsNoMoreClass', 1, 'hasMore', 2, 'loading', 3], [], e, s, gg);
            var a27B = _v();
            _(l17B, a27B);
            var t37B = function (b57B, e47B, o67B, gg) {
                var o87B = _mz(z, 'v', ['catchtap', 23, 'class', 1, 'data-index', 2], [], b57B, e47B, gg);
                var f97B = _mz(z, 'j', ['externalClass', 26, 'src', 1], [], b57B, e47B, gg);
                _(o87B, f97B);
                _(o67B, o87B);
                return o67B;
            };
            a27B.wxXCkey = 4;
            _2z(z, 21, t37B, e, s, gg, a27B, 'item', 'index', 'index');
            _(tO7B, l17B);
            var c07B = _n('t');
            _(tO7B, c07B);
            var hA8B = _n('t');
            _(tO7B, hA8B);
            eP7B.wxXCkey = 1;
            eP7B.wxXCkey = 3;
            _(oL7B, tO7B);
            var lM7B = _v();
            _(oL7B, lM7B);
            if (_oz(z, 28, e, s, gg)) {
                lM7B.wxVkey = 1;
                var oB8B = _mz(
                    z,
                    'j7',
                    ['isExclusivePacket', -1, 'bind:cancel', 29, 'bind:submit', 1, 'everyNumber', 2, 'oneAmount', 3, 'packetNum', 4, 'totalAmount', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(lM7B, oB8B);
            }
            lM7B.wxXCkey = 1;
            lM7B.wxXCkey = 3;
            _(r, oL7B);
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
                g = '$gwx8_XC_67';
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
    $gwx8_XC_67();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/exclusiveSelectMember/exclusiveSelectMember.wxml'] = [$gwx8_XC_67, './packageCenter/pages/exclusiveSelectMember/exclusiveSelectMember.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/exclusiveSelectMember/exclusiveSelectMember.wxml'] = $gwx8_XC_67('./packageCenter/pages/exclusiveSelectMember/exclusiveSelectMember.wxml');
}
__wxRoute = 'packageCenter/pages/exclusiveSelectMember/exclusiveSelectMember';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/exclusiveSelectMember/exclusiveSelectMember.js';
define(
    'packageCenter/pages/exclusiveSelectMember/exclusiveSelectMember.js',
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

        var e = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var s = require('../../$/a5');
        var r = require('../../c');
        var a = require('../../$/cj');
        var i = {
            followUp: 3,
            spending: 4
        };
        (0, s.p)({
            pageProperties: r.aC,
            mixins: [a.c, t.gf],
            pageNumber: 1,
            data: {
                selectUserList: [],
                selectUserMap: {},
                addUserMap: {},
                sortAsc: false,
                sortType: i.spending,
                TABS_TYPE: i,
                searchKeyWord: '',
                memberList: [],
                memberMap: {},
                hasMore: true,
                allSelect: false,
                scrollLeft: 0
            },
            onLoad() {
                var { red_event_no: e } = this.$query;
                if (e) {
                    this.exRedEventNo = e;
                    this.queryRedPacket();
                } else {
                    t.J.listenOnce(204, (e) => {
                        var { packetUserList: s = [] } = e;
                        var r = s.reduce((e, t) => ((e[t] = true), e), {});
                        this.setData({
                            selectUserList: (0, t.dB)(s),
                            selectUserMap: r
                        });
                    });
                }
            },
            queryRedPacket: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    (0, t.b)(
                        e(
                            e({}, r.aD),
                            {},
                            {
                                data: {
                                    event_no: that.exRedEventNo
                                }
                            }
                        )
                    ).catch(() => {
                        (0, t.dy)();
                    }),
                    function (e) {
                        if (e && e.result) {
                            var { userNoList: t, exclusiveRedPacketInfo: r } = e.result;
                            var a = (t || []).reduce((e, t) => ((e[t] = true), e), {});
                            var { couponAmount: i, userLimit: l } = r;
                            that.setData({
                                addUserMap: a,
                                couponAmount: i,
                                userLimit: l
                            });
                        }
                    }
                );
            }),
            getMemberList: (0, t._)(function () {
                var that = this;
                var a = that.pageNumber;
                var { searchKeyWord: i, sortAsc: l, sortType: c, memberList: n, memberMap: o, selectUserList: h, selectUserMap: d, allSelect: u, addUserMap: p } = that;
                if (1 === a) {
                    (0, t.i)();
                }
                that.setData({
                    loading: true
                });
                return (0, t.f)(
                    (0, t.b)(
                        e(
                            e({}, r.aE),
                            {},
                            {
                                data: {
                                    page_number: a,
                                    page_size: 10,
                                    search_key_word: i,
                                    sort_type: c,
                                    sort_asc: l
                                }
                            }
                        )
                    ).catch(t.e),
                    function (e) {
                        if (1 === a) {
                            (0, t.j)();
                        }
                        that.setData({
                            loading: false
                        });
                        var r = h.length;
                        if (e && e.result) {
                            that.pageNumber++;
                            var { followerList: i } = e.result;
                            var l = (i || [])
                                .filter((e) => !(0, t.cf)(e.userNo))
                                .map((e) => {
                                    var { userNo: s } = e;
                                    e.orderAmtYuan = t.N.price(e.orderAmt, 100);
                                    o[s] = e;
                                    if (u && r < 50 && !p[s] && !d[s]) {
                                        h.push(s);
                                        d[s] = true;
                                        r++;
                                    }
                                    return s;
                                });
                            if (u && r >= 50) {
                                (0, t.h)({
                                    title: '一次最多可添加50团员'
                                });
                            }
                            that.setData({
                                memberList: 1 === a ? l : n.concat(l),
                                hasMore: i.length > 0,
                                memberMap: o,
                                selectUserList: h,
                                selectUserMap: d
                            });
                        }
                    }
                );
            }),
            changeTab(e) {
                var { type: s } = (0, t.g)(e);
                var { sortType: a, sortAsc: l } = this;
                this.pageNumber = 1;
                this.$click({
                    page_el_sn: s === i.spending ? r.az.memberSortAmountEle : r.az.memberSortFollowEle
                });
                s === a
                    ? this.setData({
                          sortAsc: !l
                      })
                    : this.setData({
                          sortAsc: false,
                          sortType: s
                      });
                this.getMemberList();
            },
            handleSearch(e) {
                this.$click({
                    page_el_sn: r.az.memberSearchBtnEle
                });
                var { value: s } = (0, t.g)(e);
                this.setData({
                    searchKeyWord: s
                });
                this.pageNumber = 1;
                this.getMemberList();
            },
            deleteUser(e) {
                var { index: s } = (0, t.g)(e);
                var { selectUserList: r, selectUserMap: a } = this;
                var i = r[s];
                r.splice(s, 1);
                delete a[i];
                this.setData({
                    selectUserList: r,
                    selectUserMap: a
                });
            },
            changeSelectStatus(e) {
                var { index: s } = (0, t.g)(e);
                var { memberList: r } = this;
                var { selectUserList: a, selectUserMap: i, addUserMap: l } = this;
                var c = r[s];
                if (!l[c]) {
                    if (i[c]) {
                        var n = a.findIndex((e) => e === c);
                        a.splice(n, 1);
                        delete i[c];
                    } else {
                        if (a.length >= 50) {
                            return void (0, t.h)({
                                title: '一次最多可添加50团员'
                            });
                        }
                        a.push(c);
                        i[c] = true;
                    }
                    this.setData({
                        scrollLeft: 100 * a.length,
                        selectUserList: a,
                        selectUserMap: i
                    });
                }
            },
            handleSelectAll() {
                this.$click({
                    page_el_sn: r.az.memberAllSelectBtnEle
                });
                var { selectUserList: e, selectUserMap: s, addUserMap: a, memberList: i, allSelect: l } = this;
                if (l) {
                    this.setData({
                        selectUserList: [],
                        selectUserMap: {},
                        allSelect: false,
                        scrollLeft: 0
                    });
                } else {
                    for (var c = e.length, n = 0; n < i.length; n++) {
                        var o = i[n];
                        if (c >= 50) {
                            (0, t.h)({
                                title: '一次最多可添加50团员'
                            });
                            break;
                        }
                        a[o] || s[o] || ((s[o] = true), e.push(o), c++);
                    }
                    this.setData({
                        selectUserList: e,
                        selectUserMap: s,
                        allSelect: true,
                        scrollLeft: 100 * e.length
                    });
                }
            },
            submit() {
                var { selectUserList: e, couponAmount: s, userLimit: a } = this;
                if (e.length) {
                    if (e.length > 50) {
                        (0, t.h)({
                            title: '一次最多可添加50团员'
                        });
                    } else {
                        this.$click({
                            page_el_sn: r.az.memberSubmitBtnEle
                        });
                        if (this.exRedEventNo) {
                            var i = Math.round(parseFloat(s) * a * e.length * 100) / 100;
                            this.setData({
                                payAmount: i
                            });
                            this.openPacketModal();
                        } else {
                            t.J.triggerOnce(205, {
                                userList: this.selectUserList
                            });
                            (0, t.dy)();
                        }
                    }
                } else {
                    (0, t.h)({
                        title: '请选择需要添加的团员'
                    });
                }
            },
            addUsers: (0, t._)(function () {
                var { selectUserList: s } = this;
                return (0, t.f)(
                    (0, t.b)(
                        e(
                            e({}, r.aF),
                            {},
                            {
                                data: {
                                    user_no_list: s,
                                    event_no: this.exRedEventNo
                                }
                            }
                        )
                    ).catch(t.e),
                    function (e) {
                        return (0, t.D)(function () {
                            if (e && e.result) {
                                return (0, t.f)(
                                    (0, t.aj)({
                                        title: '添加成功'
                                    }),
                                    function () {
                                        t.J.triggerOnce(205, {
                                            userList: s
                                        });
                                        (0, t.dy)();
                                    }
                                );
                            }
                        });
                    }
                );
            }),
            selectedMemberImpr() {
                this.$impr({
                    page_el_sn: r.az.selectedMembersImpr
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/exclusiveSelectMember/exclusiveSelectMember.js'
    }
);
require('./packageCenter/pages/exclusiveSelectMember/exclusiveSelectMember.js');
