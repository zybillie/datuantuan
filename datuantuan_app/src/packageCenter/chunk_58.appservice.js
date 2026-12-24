$gwx8_XC_64 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_64 || [];
        function gz$gwx8_XC_64_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_64_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_64_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_64_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '专属红包历史记录']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'packetList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([
                    [2, '||'],
                    [[7], [3, 'hasMore']],
                    [[6], [[7], [3, 'packetList']], [3, 'length']]
                ]);
                Z([3, 'c28']);
                Z([3, 'queryExclusiveList']);
                Z([3, 'b52']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '没有更多了']);
                Z([3, '暂无数据']);
                Z([3, 'cancelModal']);
                Z([[7], [3, 'showRecordDetail']]);
                Z([3, '红包详情']);
                Z([3, 'bk_']);
                Z([[6], [[7], [3, 'selectedItem']], [3, 'totalNum']]);
                Z([3, 'c3a']);
                Z([3, 'body']);
                Z([3, 'queryDetailRecord']);
                Z([[7], [3, 'hasMoreDetail']]);
                Z([[7], [3, 'detailLoading']]);
                Z([3, '']);
                Z([[7], [3, 'recordList']]);
                Z([3, 'index']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[7], [3, 'showShareModal']]);
                Z(z[11]);
                Z([1, false]);
                Z([[7], [3, 'activityInfo']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'showActivityDetail']);
                Z([[7], [3, 'showActivityDetail']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_64_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_64_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_64 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_64 = true;
        var x = ['./packageCenter/pages/exclusiveHistoryRecord/exclusiveHistoryRecord.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_64_1();
            var bK6B = _n('r');
            _rz(z, bK6B, 'style', 0, e, s, gg);
            var oN6B = _mz(z, 'el', ['title', 1, 'usePlace', 1], [], e, s, gg);
            _(bK6B, oN6B);
            var oL6B = _v();
            _(bK6B, oL6B);
            if (_oz(z, 3, e, s, gg)) {
                oL6B.wxVkey = 1;
                var fO6B = _n('v');
                _rz(z, fO6B, 'class', 4, e, s, gg);
                var cP6B = _mz(z, 's', ['bind:loadMore', 5, 'exClsNoMoreClass', 1, 'hasMore', 2, 'loading', 3, 'noMoreText', 4], [], e, s, gg);
                _(fO6B, cP6B);
                var hQ6B = _n('t');
                _(fO6B, hQ6B);
                _(oL6B, fO6B);
            } else {
                oL6B.wxVkey = 2;
                var oR6B = _n('bw');
                _rz(z, oR6B, 'hintText', 10, e, s, gg);
                _(oL6B, oR6B);
            }
            var cS6B = _mz(z, 'p', ['slow', -1, 'bind:close', 11, 'show', 1, 'title', 2, 'titleClass', 3], [], e, s, gg);
            var oT6B = _v();
            _(cS6B, oT6B);
            if (_oz(z, 15, e, s, gg)) {
                oT6B.wxVkey = 1;
            }
            var lU6B = _mz(z, 'v', ['class', 16, 'slot', 1], [], e, s, gg);
            var aV6B = _mz(z, 's', ['bind:loadMore', 18, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
            var tW6B = _v();
            _(aV6B, tW6B);
            var eX6B = function (oZ6B, bY6B, x16B, gg) {
                var f36B = _mz(z, 'j', ['externalClass', 24, 'src', 1], [], oZ6B, bY6B, gg);
                _(x16B, f36B);
                return x16B;
            };
            tW6B.wxXCkey = 4;
            _2z(z, 22, eX6B, e, s, gg, tW6B, 'item', 'index', 'index');
            _(lU6B, aV6B);
            var c46B = _n('t');
            _(lU6B, c46B);
            _(cS6B, lU6B);
            oT6B.wxXCkey = 1;
            _(bK6B, cS6B);
            var xM6B = _v();
            _(bK6B, xM6B);
            if (_oz(z, 26, e, s, gg)) {
                xM6B.wxVkey = 1;
                var h56B = _mz(z, 'c', ['bind:close', 27, 'showClose', 1], [], e, s, gg);
                _(xM6B, h56B);
            }
            var o66B = _mz(z, 'j6', ['activityInfo', 29, 'bind:close', 1, 'data-path', 2, 'show', 3], [], e, s, gg);
            _(bK6B, o66B);
            oL6B.wxXCkey = 1;
            oL6B.wxXCkey = 3;
            oL6B.wxXCkey = 3;
            xM6B.wxXCkey = 1;
            xM6B.wxXCkey = 3;
            _(r, bK6B);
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
                g = '$gwx8_XC_64';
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
    $gwx8_XC_64();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/exclusiveHistoryRecord/exclusiveHistoryRecord.wxml'] = [
        $gwx8_XC_64,
        './packageCenter/pages/exclusiveHistoryRecord/exclusiveHistoryRecord.wxml'
    ];
} else {
    __wxAppCode__['packageCenter/pages/exclusiveHistoryRecord/exclusiveHistoryRecord.wxml'] = $gwx8_XC_64(
        './packageCenter/pages/exclusiveHistoryRecord/exclusiveHistoryRecord.wxml'
    );
}
__wxRoute = 'packageCenter/pages/exclusiveHistoryRecord/exclusiveHistoryRecord';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/exclusiveHistoryRecord/exclusiveHistoryRecord.js';
define(
    'packageCenter/pages/exclusiveHistoryRecord/exclusiveHistoryRecord.js',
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
        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var i = require('../../$/a5');
        var r = require('../../c');
        var o = require('../../$/gb');
        var { navBarHeight: s } = (0, a.H)();
        (0, i.p)({
            mixins: [r.at],
            pageProperties: r.au,
            pageNumber: 1,
            detialPage: 1,
            data: {
                packetList: [],
                hasMore: true,
                EXCLUSIVE_STATUS: r.av,
                EXCLUSIVE_COUPON_TYPE: o.E,
                RECORD_STATUS: r.aw,
                exRedEventNo: '',
                showShareModal: false,
                showRecordDetail: false,
                recordList: [],
                hasMoreDetail: false,
                navBarHeight: s,
                selectedItem: {}
            },
            onLoad() {
                var { red_event_no: e, collection_activity_no: t } = this.$query;
                this.setData({
                    exRedEventNo: e
                });
                this.queryExclusiveList();
                this.handleShare({
                    eventNo: e,
                    collectionActivityNo: t
                })
                    .then(() => {
                        this.setData({
                            showShareModal: !!e
                        });
                    })
                    .catch((e) => {
                        this.$error({
                            e: e,
                            msg: 'exclusiveHistoryRecord handleShare fail'
                        });
                    });
                (0, a.g2)();
            },
            queryExclusiveList: (0, a._)(function () {
                var that = this;
                var i = that.pageNumber;
                that.setData({
                    loading: true
                });
                return (0, a.f)(
                    (0, a.b)(
                        t(
                            t({}, r.ax),
                            {},
                            {
                                data: {
                                    page_number: i,
                                    page_size: 10
                                }
                            }
                        )
                    ).catch(a.e),
                    function (t) {
                        that.setData({
                            loading: false
                        });
                        if (t && t.result) {
                            that.pageNumber++;
                            var { redPacketInfoList: r } = t.result || {};
                            var s = (r || []).map((e) => {
                                var { totalNum: t, userLimit: i } = e;
                                e.couponAmountYuan = e.couponAmount;
                                e.createdTime = a.N.formatTime(e.createdTime / 1000, 'YYYY/MM/dd hh:mm');
                                if (e.eventType === o.E.reduce) {
                                    e.couponThresholdYuan = e.couponThreshold;
                                }
                                e.totalRedNum = t;
                                e.totalNum = t / i;
                                e.totalAmountYuan = Math.round(e.couponAmount * e.totalRedNum * 100) / 100;
                                return e;
                            });
                            that.setData({
                                packetList: 1 === i ? s : that.packetList.concat(s),
                                hasMore: s.length > 0
                            });
                        }
                    }
                );
            }),
            cancelModal() {
                this.setData({
                    showShareModal: false,
                    showRecordDetail: false
                });
            },
            handleShare(e) {
                var { eventNo: t = '', collectionActivityNo: i } = e;
                return (0, a.h0)(this, t, i);
            },
            onShareAppMessage() {
                return this.$share({
                    type: a.gn.exclusiveShare
                });
            },
            queryDetailRecord: (0, a._)(function () {
                var that = this;
                var i = that.detialPage;
                that.setData({
                    detailLoading: true
                });
                return (0, a.f)(
                    (0, a.b)(
                        t(
                            t({}, r.ay),
                            {},
                            {
                                data: {
                                    page_number: i,
                                    page_size: 10,
                                    event_no: that.curEventNo
                                }
                            }
                        )
                    ).catch(a.e),
                    function (r) {
                        that.setData({
                            detailLoading: false
                        });
                        if (r && r.result) {
                            that.detialPage++;
                            var { userInfoList: o } = r.result;
                            var s = (o || []).map((e) =>
                                t(
                                    t({}, e),
                                    {},
                                    {
                                        expireTimeDesc: a.N.formatTime(e.expireTime / 1000, 'YYYY/M/d')
                                    }
                                )
                            );
                            that.setData({
                                recordList: 1 === i ? s : that.recordList.concat(s),
                                hasMoreDetail: o.length > 0
                            });
                        }
                    }
                );
            }),
            handleDetail(e) {
                this.$click({
                    page_el_sn: r.az.receiveDetailBtnEle
                });
                var { index: t } = (0, a.g)(e);
                var i = this.packetList[t] || {};
                var { eventNo: o, activityNo: s } = i;
                this.curEventNo = o;
                this.detialPage = 1;
                this.handleShare({
                    eventNo: o,
                    collectionActivityNo: s
                });
                this.setData({
                    recordList: [],
                    hasMoreDetail: true,
                    showRecordDetail: true,
                    selectedItem: i
                });
                this.queryDetailRecord();
            },
            addMembers(t) {
                var { index: i } = (0, a.g)(t);
                var o = this.packetList[i] || {};
                var { eventNo: s } = o;
                o.status !== r.av.end
                    ? (this.$click({
                          page_el_sn: r.az.addMemberBtnEle
                      }),
                      this.cancelAddExclusive && this.cancelAddExclusive(),
                      (this.cancelAddExclusive = a.J.listenOnce(205, (t) => {
                          var { userList: a } = t;
                          var { totalNum: r } = o;
                          o.totalNum = r + a.length;
                          o.totalRedNum = o.totalNum * (o.userLimit || 1);
                          o.totalAmountYuan = Math.round(o.couponAmount * o.totalRedNum * 100) / 100;
                          this.setData(e({}, 'packetList[' + i + ']', o));
                      })),
                      (0, a.O)({
                          url: a.L.exclusiveSelectMember,
                          params: {
                              red_event_no: s
                          }
                      }))
                    : (0, a.h)({
                          title: '已结束红包不可添加团员'
                      });
            },
            clickShare() {
                this.$click({
                    page_el_sn: r.az.remindMemberBtnEle
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/exclusiveHistoryRecord/exclusiveHistoryRecord.js'
    }
);
require('./packageCenter/pages/exclusiveHistoryRecord/exclusiveHistoryRecord.js');
