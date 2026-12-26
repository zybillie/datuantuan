var e = require('../../../@babel/runtime/a'),
    t = require('../../../@babel/runtime/w'),
    s = require('../../../c'),
    i = require('../../$/fb'),
    o = require('../../$/r'),
    a = require('../../c');
function extractFollowingList(result) {
    if (Array.isArray(result)) {
        return result;
    }
    if (result && Array.isArray(result.list)) {
        return result.list;
    }
    return [];
}
var { navBarHeight: n } = (0, s.H)(),
    u = (e) => {
        var { vipLevel: i, followerCount: o } = e;
        return t(t({}, e), {}, { self: (0, s.cf)(e.userNo), isSub: !!e.subscribed, vipTagBg: (0, s.h4)(i), followerCountStr: o >= 1e6 ? '10万+' : (0, s.fJ)(o) });
    };
(0, s.f_)({
    behaviors: [(0, s.bI)({ mapState: { lockSubStatusVal: s.gX } }), o.m, s.dF, s.jP],
    noNeedProxy: !0,
    pageProperties: a.a2,
    data: {
        SUBSCRIBE_STATUS: s.cl,
        navBarHeight: n,
        chooseMaskVisible: !1,
        selectGroup: null,
        selectIndex: 0,
        groupList: [],
        isLoading: !1,
        hasMore: !0,
        searchValue: '',
        followingCount: 0,
        followingCountReady: !1,
        operateList: [],
        $gray: { locationSubscribeMessage: !1 }
    },
    initProperties: { noNeedProxy: !0, pageNumber: 1, isFetching: !1, listHelper: null, followComponent: null },
    methods: {
        onSignIn() {
            this.s({ followingCount: 0, followingCountReady: !1 }), this.getSubscribeInfo(), this.initData();
        },
        onShow() {
            this.hasShow && this.ax();
        },
        onUnload() {
            this.listHelper = null;
        },
        initData() {
            this.pageNumber = 1, this.listHelper ? this.listHelper.reset() : (this.listHelper = new s.ap({ uniqueKey: 'userNo' })), this.loadMoreGroup();
        },
        syncFollowingCountFromList(list) {
            var rows = Array.isArray(list) ? list : [];
            this.s({ followingCount: rows.length, followingCountReady: !0 });
        },
        updateUserInfo() {
            if (!this.data.searchValue && this.data.followingCountReady) {
                this.syncFollowingCountFromList(this.data.groupList);
            }
        },
        Jo(e) {
            var { groupList: t } = this.data,
                s = e.currentTarget.dataset.index,
                i = t[s] || {},
                o = ['退出社群'];
            i.isTop ? o.unshift('取消置顶') : o.unshift('置顶该团长'), i.banActivity ? o.push('看TA的团') : o.push('不看TA的团'), this.s({ chooseMaskVisible: !0, selectGroup: i, selectIndex: s, operateList: o });
        },
        onChooseChange(e) {
            var { type: t } = e.detail,
                { selectGroup: s, selectIndex: i } = this.data;
            switch ((this.Z3(), t)) {
                case '退出社群':
                    this.Z4();
                    break;
                case '置顶该团长':
                    this.handleSetTop(!0);
                    break;
                case '取消置顶':
                    this.handleSetTop(!1);
                    break;
                case '看TA的团':
                    this._ao(null == s ? void 0 : s.userNo, 0, i);
                    break;
                case '不看TA的团':
                    this._ao(null == s ? void 0 : s.userNo, 1, i);
            }
        },
        _overWriteHandleAfterBlackGroup: function () {
            var { selectIndex: t, selectGroup: i } = this.data;
            this.s(e(e({}, 'groupList[' + t + '].banActivity', !(null == i ? void 0 : i.banActivity)), 'chooseMaskVisible', !1)), s.J.trigger(305);
        },
        Z3() {
            this.s({ chooseMaskVisible: !1 });
        },
        Z4: (0, s._)(function () {
            var e = this;
            return (0, s.f)(e.$showModal({ title: '确认退出该社群吗？', content: '退出后该团长将不在列表中显示，您将无法继续享受团长的优质好货', cancelText: '再想想', confirmText: '确认' }), function (t) {
                if (t.confirm) {
                    var { selectGroup: i } = e.data,
                        { groupList: o } = e.data;
                    return (0, s.d)(
                        function () {
                            if (i && i.userNo)
                                return (0, s.f)((0, a.a3)({ data: { toUserNo: i.userNo } }), function (t) {
                                    t && t.success && (o = o.filter((e) => e.userNo !== i.userNo));
                                });
                        },
                        function () {
                            var nextState = { chooseMaskVisible: !1, groupList: o, selectGroup: null };
                            if (!e.data.searchValue) {
                                nextState.followingCount = o.length;
                                nextState.followingCountReady = !0;
                            } else if (e.data.followingCountReady) {
                                nextState.followingCount = Math.max(0, Number(e.data.followingCount || 0) - 1);
                            }
                            e.s(nextState);
                        }
                    );
                }
            });
        }),
        Z5(e) {
            var { index: t } = (0, s.g)(e),
                { groupList: i } = this.data,
                { userNo: o, isSub: a } = i[t];
            if ((this.followComponent || (this.followComponent = this.selectComponent('#follow')), this.followComponent)) {
                this.followComponent.s({ userNo: o, isFollow: a, hasFollow: a });
                var r = this.followComponent.getSubscribeMsgComp();
                r && r.s({ bizData: { groupUserNo: o } }), this.s({ selectIndex: t }), this.followComponent.handleFollow();
            }
        },
        handleItemClick(e) {
            var t = e.currentTarget.dataset.item;
            t && t.userNo && (0, s.O)({ url: s.L.captain, params: { user_no: t.userNo } });
        },
        onSubscribeChange(t) {
            var { isFollow: i } = (0, s.g)(t),
                { selectIndex: o } = this.data;
            this.s(e({}, 'groupList[' + o + '].isSub', i));
        },
        loadMoreGroup() {
            if (!this.isFetching) {
                this.isFetching = !0, this.s({ isLoading: !0 });
                var e = this.pageNumber,
                    { searchValue: i, groupList: o } = this.data;
                this.$baseRequest(t(t({}, s.i1), {}, { data: { pageNumber: e, pageSize: 10, keyword: i } }))
                    .then((t) => {
                        if (!t || !1 === t.success) {
                            return Promise.reject(t || {});
                        }
                        var s = extractFollowingList(t.result).map(u),
                            i = this.listHelper.formatListData(s);
                        this.pageNumber++, (this.isFetching = !1);
                        var nextList = 1 === e ? i : o.concat(i),
                            nextState = { isLoading: !1, hasMore: s.length > 0, groupList: nextList };
                        if (!this.data.searchValue) {
                            nextState.followingCount = nextList.length;
                            nextState.followingCountReady = !0;
                        }
                        this.s(nextState);
                    })
                    .catch(() => {
                        this.isFetching = !1;
                        var failState = { isLoading: !1 };
                        if (1 === e) {
                            failState.groupList = [];
                            failState.hasMore = !1;
                            failState.followingCountReady = !1;
                        }
                        this.s(failState);
                    });
            }
        },
        handleAddSubscribe(i) {
            var { groupList: o, showSubscribeGuide: a } = this.data,
                { index: r } = (0, s.g)(i),
                { userNo: n } = o[r];
            if ((this.$click({ page_el_sn: 4460310 }), !this.data.isSubscribeGuideInit)) return this.getSubscribeInfo(), void (0, s.aJ)({ msg: 'getSubscribeInfo fail myJoinGroup' });
            a && this._bK && this._bK(),
                this.$baseRequest(t(t({}, s.z), {}, { data: { user_no: n, type: 1 } }))
                    .then(() => {
                        this.s(e({}, 'groupList[' + r + '].isSub', !0)), !a && this.showToast('订阅成功');
                    })
                    .catch(s.e);
        },
        o1(i) {
            var { index: o } = (0, s.g)(i),
                { groupList: a } = this.data,
                { userNo: r } = a[o];
            this.$baseRequest(t(t({}, s.z), {}, { data: { user_no: r, type: 2 } }))
                .then(() => {
                    this.s(e({}, 'groupList[' + o + '].isSub', !1)), this.showToast('已退订');
                })
                .catch(s.e);
        },
        showToast(e) {
            (0, s.h)({ title: e, icon: 'none' });
        },
        getSubscribeInfo() {
            this._bI && this._bI(i.M.FOLLOW_LEADER_GUIDE);
        },
        handleSearch: (0, s.t)(function (e) {
            var { value: t } = (0, s.g)(e);
            this.s({ searchValue: t }), this.initData();
        }),
        handleSetTop: (0, s._)(function (e) {
            var i = this,
                { selectIndex: o, groupList: r } = i.data,
                n = r[o],
                { userNo: u } = n;
            return (0, s.f)(i.$baseRequest(t(t({}, a.a4), {}, { data: { owner_user_no: u, op: e ? 1 : 0 } })).catch(s.e), function (t) {
                (t = t || {}).success && ((0, s.h)({ title: e ? '置顶成功' : '取消置顶成功' }), r.splice(o, 1), e ? ((n.isTop = !0), r.unshift(n)) : ((n.isTop = !1), r.push(n)), i.s({ groupList: r }));
            });
        })
    }
});
