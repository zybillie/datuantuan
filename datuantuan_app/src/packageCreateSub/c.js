Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.e = exports.d = exports.c = exports.b = exports.a = exports.X = exports.A = void 0;
exports.f = n;
exports.t = exports.r = exports.q = exports.p = exports.o = exports.n = exports.m = exports.l = exports.k = exports.j = exports.i = exports.h = exports.g = void 0;
exports.u = function (t, r) {
    if (void 0 === r) {
        r = {};
    }
    var i;
    var o;
    var n = ((null === (i = null == r ? void 0 : r.data) || void 0 === i ? void 0 : i.momentsIdList) || []).reduce((s, r, i) => a(a({}, s), {}, e({}, r, t[i])), {});
    return (0, s.b)(
        a(
            a(
                {
                    url: '/api/ktt_gateway/moments/create_moments_tag',
                    $e: true,
                    $s: true
                },
                r
            ),
            {},
            {
                data: {
                    activityNo: null === (o = null == r ? void 0 : r.data) || void 0 === o ? void 0 : o.activityNo,
                    momentsIdTagMap: n
                }
            }
        )
    ).catch((t) => ({
        errMsg: (null == t ? void 0 : t.errMsg) || '素材设置场景标签失败'
    }));
};
exports.x = void 0;
var t = require('../@babel/runtime/y');
var e = require('../@babel/runtime/a');
var a = require('../@babel/runtime/w');
var s = require('../c');
require('../n/bh/a');
var r = ['momentsDesc', 'momentsResourceList'];
var i = {
    startTimeStr: '',
    endTimeStr: '',
    startTimeStamp: '',
    endTimeStamp: ''
};
exports.x = {
    data() {
        return a({}, i);
    },
    methods: {
        _xcFilterReset() {
            this.setData(a({}, i));
        },
        _getFilterParams() {
            var { startTimeStamp: t, endTimeStamp: e } = this;
            return (0, s.r)({
                startTime: t,
                endTime: e
            });
        },
        formatStartDate(t) {
            var e = {};
            var { endTimeStamp: a } = this;
            var r = (0, s.fE)((0, s.bW)(t));
            if (a && r > a) {
                e.endTimeStamp = (0, s.gD)((0, s.bW)(t));
                e.endTimeStr = s.N.formatTime(parseInt(e.endTimeStamp / 1000, 10), 'YYYY-MM-dd');
            }
            e.startTimeStamp = r;
            e.startTimeStr = s.N.formatTime(parseInt(r / 1000, 10), 'YYYY-MM-dd');
            return e;
        },
        changeStartTime(t) {
            var { value: e } = (0, s.g)(t);
            this.setData(this.formatStartDate(e));
        },
        changeEndTime(t) {
            var { value: e } = (0, s.g)(t);
            this.setData(this.formatEndDate(e));
        },
        formatEndDate(t) {
            var e = {};
            var a = (0, s.gD)((0, s.bW)(t));
            if (a < this.startTimeStamp) {
                e.startTimeStamp = (0, s.fE)((0, s.bW)(t));
                e.startTimeStr = s.N.formatTime(parseInt(e.startTimeStamp / 1000, 10), 'YYYY-MM-dd');
            }
            e.endTimeStr = s.N.formatTime(parseInt(a / 1000, 10), 'YYYY-MM-dd');
            e.endTimeStamp = a;
            return e;
        }
    }
};
class o extends s.B {
    constructor(t) {
        super({
            requestConfig: a(
                {
                    url: '/api/ktt_gateway/moments/list_category',
                    $c: true,
                    $s: true
                },
                t
            ),
            key: 'categoryId',
            name: 'XcListCategory',
            pageNumberKey: 'pageNo'
        });
    }
    formatData(t) {
        var {
            result: { categoryVolist: e }
        } = t;
        return e;
    }
}
function n(t) {
    var {
        momentsId: e = '',
        momentsDesc: { content: a = '' } = {},
        momentsResourceList: r,
        publishAt: i = 0,
        hasTrans: o = false,
        isOwner: n = false,
        tag: m,
        momentsGoodsInfo: { goodsId: d, goodsName: l = '', skuList: c = [], minPrice: h, maxPrice: u }
    } = t;
    var p = r.filter((t) => 0 === t.type).map((t) => t.url);
    var g = r.filter((t) => 1 === t.type);
    var _ = p.length ? [p[0]] : [];
    return {
        id: e,
        tag: m,
        momentsResourceList: r,
        publishAtShowTime: (0, s.hc)(i),
        hasTrans: o,
        isOwner: n,
        content: a,
        goodsCover: _[0] || (0, s.k)(g, '0.coverUrl'),
        goodsInfo: {
            goodsId: d,
            minPriceYuan: h ? s.N.price(h, 100) : '',
            maxPriceYuan: u ? s.N.price(u, 100) : '',
            imageUrls: _,
            goodsName: l,
            description: a,
            skuList: c.map((t) => {
                var { priceList: e = [], costPrice: a = -1, skuId: r, specList: i, quantityType: o, thumbUrl: n, quantity: m } = t;
                return {
                    quantity: m,
                    thumbUrl: n,
                    quantityType: o,
                    skuId: r,
                    specList: i,
                    price: (0, s.k)(e.filter((t) => 0 === t.priceType)[0], 'priceAmount'),
                    costPrice: a
                };
            })
        }
    };
}
exports.a = (0, s.b$)({
    p: {
        initSelectMap: [
            3,
            {},
            function (t) {
                if (!this.init && t && Object.keys(t).length) {
                    this.s({
                        selectMap: a({}, t),
                        selectCount: Object.values(t).filter((t) => t).length
                    });
                }
            }
        ],
        userNo: [0, '']
    },
    d: {
        loading: false,
        hasMore: false,
        list: [],
        selectMap: {},
        selectCount: 0
    },
    lifetimes: {
        attached() {
            this.init = true;
            this.ku();
        }
    },
    m: {
        getModel() {
            this.model ||
                (this.model = new o({
                    data: {
                        targetUserNo: this.userNo
                    }
                }));
            return this.model;
        },
        ku() {
            this.s({
                loading: true
            });
            this.getModel()
                .getNextPage()
                .then((t) => {
                    var { abort: e, list: a, originList: s, pageNumber: r } = t;
                    if (!e) {
                        var i = !!s.length;
                        var o = a.filter((t) => !!t.labelVolist && ((t.height = this.kv(t.labelVolist)), t.labelVolist.length));
                        this.s({
                            loading: false,
                            hasMore: i,
                            list: 1 === r ? o : this.list.concat(o)
                        });
                        i || this.kw();
                    }
                })
                .catch((t) => {
                    this.s({
                        loading: false,
                        hasMore: false
                    });
                    this.kw();
                });
        },
        handleSelect(t) {
            var { id: a } = (0, s.g)(t);
            var { selectMap: r, selectCount: i } = this;
            var o = r[a];
            this.s(e(e({}, 'selectMap.' + a, !o), 'selectCount', i + (o ? -1 : 1)));
            this.t('onSelectChange', {
                selectCount: this.selectCount
            });
        },
        getSelectList() {
            var { list: t, selectMap: e } = this;
            var s = a({}, e);
            return t
                .reduce(
                    (t, e) => (
                        e.labelVolist.forEach((e) => {
                            if (s[e.labelId]) {
                                t.push(e);
                                delete s[e.labelId];
                            }
                        }),
                        t
                    ),
                    []
                )
                .concat(
                    Object.keys(s)
                        .filter((t) => s[t])
                        .map((t) => ({
                            labelId: t
                        }))
                );
        },
        kv: function (t) {
            if (void 0 === t) {
                t = [];
            }
            return 92 * Math.ceil(t.length / 3);
        },
        reset() {
            this.s({
                selectMap: {},
                selectCount: 0
            });
        },
        kw() {
            this.s({
                loading: true
            });
            this.$baseRequest({
                url: '/api/ktt_gateway/moments/list_unclassified_labels',
                $c: true,
                $s: true,
                data: {
                    targetUserNo: this.userNo
                }
            })
                .then((t) => {
                    var {
                        result: { labelVolist: e }
                    } = t;
                    if (e.length) {
                        this.s({
                            list: this.list.concat({
                                categoryId: -1,
                                categoryName: '未分类',
                                height: this.kv(e),
                                labelVolist: e
                            })
                        });
                    }
                    this.s({
                        loading: false
                    });
                })
                .catch((t) => {
                    this.s({
                        loading: false
                    });
                });
        }
    }
});
exports.q = {
    url: '/api/ktt_gateway/moments/query',
    $c: true
};
exports.m = {
    url: '/api/ktt_gateway/moments/map_moments_with_ktt',
    $c: true,
    $s: true
};
exports.t = {
    url: '/api/ktt_gateway/moments/transfer_moments',
    $c: true,
    $s: true
};
class m extends s.B {
    constructor(t) {
        super({
            requestConfig: a(
                {
                    url: '/api/ktt_gateway/moments/query_list',
                    $c: true,
                    $s: true
                },
                t
            ),
            key: 'id',
            allowEmptyKey: true,
            name: 'MomentsQueryList',
            pageNumberKey: 'pageNo'
        });
    }
    formatData(t) {
        var {
            result: { momentsInfoList: e = [], hasMore: a }
        } = t;
        this.hasMore = a;
        return e.map((t) => this.formatItem(t));
    }
    formatItem(t) {
        return n(t);
    }
}
var d = {
    updateList() {
        this.updateSearchModel();
        this.loadMoreData();
    },
    getGoodsListChooseIndex(t, e, a) {
        if (void 0 === e) {
            e = this.chooseList;
        }
        if (void 0 === a) {
            a = 'goodsList';
        }
        return t.reduce(
            (t, s, r) => {
                var i = e.indexOf(s.id);
                t.result[a + '[' + r + '].choose'] = i > -1 && i + 1;
                return t;
            },
            {
                index: 1,
                result: {
                    chooseList: e
                }
            }
        ).result;
    },
    triggerListChangeEvent(t) {
        var { needScrollTop: e = false } = void 0 === t ? {} : t;
        var { chooseList: a, goodsList: s } = this;
        this.$emit('onListChange', {
            detail: {
                goodsListLength: s.length,
                isSelectAll: 0 === s.filter((t) => !t.choose).length && s.length,
                chooseListLength: a.length,
                needScrollTop: e
            }
        });
    },
    loadMoreData() {
        var t = this.getSearchModel();
        this.setData({
            loading: true
        });
        t.getNextPage()
            .then((e) => {
                var { abort: s, list: r, pageNumber: i } = e;
                if (!s) {
                    var { goodsList: o } = this;
                    var n = 1 === i ? r : o.concat(r);
                    this.setData(
                        a(
                            {
                                loading: false,
                                hasMore: t.hasMore,
                                goodsList: n
                            },
                            this.getGoodsListChooseIndex(n)
                        )
                    );
                    r.forEach((t) => {
                        this.staticData.goodsMap[t.id] = t;
                    });
                    this.triggerListChangeEvent({
                        needScrollTop: true
                    });
                }
            })
            .catch((t) => {
                this.setData({
                    loading: false,
                    hasMore: false
                });
            });
    },
    updateGoodsMap(t, e) {
        t.forEach((t) => {
            this.staticData.goodsMap[t.id] = t;
        });
        this.triggerListChangeEvent(e);
    },
    _overwriteGetExtModelData: () => ({}),
    updateSearchModel() {
        var { keyWords: t, filterParams: e, chooseList: r } = this;
        if (this.searchModel) {
            this.searchModel.abort();
        }
        this.searchModel = new m({
            data: (0, s.r)(
                a(
                    a(
                        {
                            currentBatchTime: (0, s.am)(),
                            keyWords: t,
                            putTopMomentsIdList: r
                        },
                        e
                    ),
                    this._overwriteGetExtModelData()
                ),
                {
                    clearEmptyString: true
                }
            )
        });
    },
    getSearchModel() {
        this.searchModel || this.updateSearchModel();
        return this.searchModel;
    },
    handleSearch(t) {
        var { keyWords: e } = (0, s.g)(t);
        var a = this.getSearchModel();
        this.standardLogClick(t);
        this.setData({
            keyWords: e
        });
        a.updateRequestParams({
            data: {
                keyWords: e
            }
        });
        a.reset();
        this.loadMoreData();
    },
    handleFilter(t) {
        var { filterParams: e } = (0, s.g)(t);
        this.setData({
            filterParams: e
        });
        this.updateList();
    }
};
var l =
    ((exports.b = {
        data() {
            return {
                keyWords: '',
                hasMore: true,
                loading: false,
                filterParams: {},
                chooseList: [],
                goodsList: []
            };
        },
        mixins: [s.cd],
        lifetimes: {
            attached() {
                (0, s.c5)(this, 'staticData.goodsMap', {});
                this.updateList();
            }
        },
        methods: a({}, d)
    }),
    (exports.r = {
        page_sn: '104027',
        page_name: 'ktt_xc_timeline_material'
    }),
    (exports.j = {
        page_sn: '102453',
        page_name: 'ktt_xc_material_library'
    }),
    (exports.X = {
        page_sn: '104028',
        page_name: 'ktt_xc_add_material'
    }),
    (exports.g = {
        page_sn: '102608',
        page_name: 'ktt_xc_choose_label'
    }),
    (exports.i = {
        page_sn: '104435',
        page_name: 'ktt_xc_material_detail'
    }),
    (exports.l = {
        page_sn: '105356',
        page_name: 'ktt_xc_personal_center'
    }),
    (exports.n = {
        page_sn: '114103',
        page_name: 'ktt_material_lable_intro'
    }),
    (exports.o = {
        page_sn: '114105',
        page_name: 'ktt_activity_material_lable'
    }),
    (exports.A = {
        page_sn: '117351',
        page_name: 'ktt_activity_material_add'
    }),
    (exports.d = {
        page_sn: '117350',
        page_name: 'ktt_activity_material_guide'
    }),
    {
        onLoadNoLogin() {
            this.createMoments = (0, s.bM)(this.createMoments, true);
        },
        getCommitId() {
            this.commitId || (this.commitId = (0, s.hH)());
            return this.commitId;
        },
        getCreateParams: (e) => {
            var { momentsDesc: s, momentsResourceList: i } = e;
            var o = t(e, r);
            return a(
                a({}, o),
                {},
                {
                    desc: s,
                    fileResourceList: i
                        .filter((t) => {
                            var { url: e } = t;
                            return !!e;
                        })
                        .map((t) => {
                            var { url: e, type: a } = t;
                            return {
                                url: e,
                                type: a
                            };
                        })
                }
            );
        },
        getMomentsId: (0, s._)(function () {
            var that = this;
            return that.momentsId
                ? that.momentsId
                : that
                      .$baseRequest({
                          url: '/api/ktt_gateway/moments/get_moments_id',
                          $c: true
                      })
                      .then((e) => {
                          var {
                              result: { momentsId: a }
                          } = e;
                          if (a) {
                              that.momentsId = a;
                              return a;
                          }
                      });
        }),
        createMoments: (0, s._)(function (t) {
            var that = this;
            var { fileResourceList: r = [] } = t;
            return r.length < 1
                ? that.$showToast({
                      icon: 'none',
                      title: '请至少上传1张图片或1个视频'
                  })
                : (that.$showLoading(),
                  (0, s.f)(that.getMomentsId(), function (s) {
                      return that
                          .$baseRequest({
                              url: '/api/ktt_gateway/moments/create',
                              $s: true,
                              data: a(
                                  a({}, t),
                                  {},
                                  {
                                      momentsId: s,
                                      commitId: that.getCommitId()
                                  }
                              )
                          })
                          .then((t) => ((that.commitId = null), that.$hideLoading(), t))
                          .catch((t) => {
                              throw (that.$hideLoading(), t);
                          });
                  }));
        })
    });
var c =
    ((exports.c = a({}, l)),
    {
        showAdminIntroPopup: false
    });
({
    data() {
        return a({}, c);
    },

    mixins: [s.a]
});
exports.e = {
    mixins: [s.gl],
    data: a({}, c)
};
var h = {
    onLoadNoLogin() {
        this.handleMomentTrans = (0, s.bM)(this.handleMomentTrans);
    },
    getCommitId() {
        this.commitId || (this.commitId = (0, s.hH)());
        return this.commitId;
    },
    handleMomentTrans: (0, s._)(function (t) {
        var that = this;
        that.$showLoading();
        return (0, s.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/moments/transfer_moments',
                    $c: true,
                    $s: true,
                    data: {
                        momentsId: t,
                        commitId: that.getCommitId()
                    }
                })
                .catch(s.e),
            function (t) {
                that.$hideLoading();
                that.commitId = null;
                if (t) {
                    var {
                        result: { momentsId: a }
                    } = t;
                    if (a) {
                        that.$showToast({
                            title: '转存成功，可去快团团App快捷发送好友/朋友圈'
                        });
                        return true;
                    }
                }
            }
        );
    }),
    handleMomentDownload: (0, s.bM)(
        (0, s._)(function (t) {
            return (0, s.eH)({
                list: t.map((t) => {
                    var { url: e, type: a } = t;
                    return {
                        url: e,
                        isVideo: 1 === a,
                        needDownload: true
                    };
                }),
                successToast: '保存成功'
            });
        })
    )
};
exports.h = a({}, h);
exports.k = {
    methods: h
};
exports.p = {
    mixins: [
        a(
            {},
            {
                getXcUserInfo() {
                    return this.$baseRequest({
                        url: '/api/ktt_gateway/user/info/user_base/ext/query',
                        data: {
                            type: 7
                        }
                    })
                        .then((t) => {
                            var {
                                result: { nickname: e }
                            } = t;
                            return {
                                xcNickname: e
                            };
                        })
                        .catch(s.e);
                },
                getXcUserInfoByTarget: (0, s._)(function (t) {
                    var e = false;
                    var that = this;
                    var i = that.$getCurrentProxyUserNo();
                    if (i) {
                        var o = (0, s.ko)(i) || {};
                        return (0, s.d)(
                            function () {
                                if (!o[t]) {
                                    return (0, s.f)(that.getXcUserInfo(), function (r) {
                                        var { xcNickname: n } = r || {};
                                        var m = a(
                                            a({}, o),
                                            {},
                                            {
                                                xcNickname: n
                                            }
                                        );
                                        (0, s.kp)(i, m);
                                        var d = m[t];
                                        e = true;
                                        return d;
                                    });
                                }
                            },
                            function (a) {
                                return e ? a : o[t];
                            }
                        );
                    }
                    var n = (0, s.c7)();
                    return (0, s.d)(
                        function () {
                            if (!n[t]) {
                                return (0, s.f)(that.getXcUserInfo(), function (t) {
                                    var { xcNickname: r } = t || {};
                                    var i = a(
                                        a({}, n),
                                        {},
                                        {
                                            xcNickname: r
                                        }
                                    );
                                    (0, s.kq)(i);
                                    e = true;
                                    return r;
                                });
                            }
                        },
                        function (a) {
                            return e ? a : n[t];
                        }
                    );
                }),
                getXcNickname: (0, s._)(function () {
                    return this.getXcUserInfoByTarget('xcNickname');
                })
            }
        )
    ],
    data: {
        xcNickname: ''
    },
    onLoad() {
        if (this.$getCurrentProxyUserNo()) {
            this.getXcNickname().then((t) => {
                if (t) {
                    this.setData({
                        xcNickname: t
                    });
                }
            });
        }
    }
};
