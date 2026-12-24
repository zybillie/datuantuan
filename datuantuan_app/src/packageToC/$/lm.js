Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.t = void 0;
var a = require('../../@babel/runtime/w');
var t = require('../../c');
exports.t = (0, t.b$)({
    b: [t.jb],
    initProperties: {
        topicAcitivtyShareMap: {},
        activityTopicNo: ''
    },
    d: {
        showShare: false,
        shareParams: {},
        isServerRender: false,
        shareRelateInfo: {},
        preLoad: false,
        newSharePanel: false,
        showExternalLink: false,
        shareInfo: null,
        type: 'default'
    },
    m: {
        getRefShareSrc(a) {
            if (void 0 === a) {
                a = {};
            }
            var { sharePosition: i = '', shareWay: e = '' } = (0, t.g)(a);
            var r = e || 'card';
            var o = i || 'sharepanel';
            if ('menu' === a.from) {
                o = 'menu';
            }
            return (0, t.k)(this, '$currentPage.pageProperties.page_sn') + '_' + o + '_' + r;
        },
        cM(i) {
            var e;
            var r;
            var o = this.getRefShareSrc(i);
            var s = (0, t.kj)(this.activityTopicNo);
            var c = {
                title: (null === (e = this.topicAcitivtyShareMap[s]) || void 0 === e ? void 0 : e.share_text) || '今日好物火爆来袭',
                imageUrl: null === (r = this.topicAcitivtyShareMap[s]) || void 0 === r ? void 0 : r.image_url,
                path: t.L.topicActivity,
                activityTopicNo: this.activityTopicNo || '',
                trackShareRouterPosition: 'topicFeedsButton',
                params: a(
                    a({}, this.k()),
                    {},
                    {
                        activityTopicNo: this.activityTopicNo || '',
                        _x_ref_share_src: o
                    }
                )
            };
            return t.gk.call(
                this,
                {},
                {
                    shareinfo: c
                }
            );
        },
        sharePosterbtnAction: (0, t._)(function () {
            var that = this;
            var i = that.$shareInfoPosterMap[that.activityTopicNo] || {};
            return (0, t.d)(
                function () {
                    if (!i.imageUrl) {
                        that.$showLoading({
                            title: '图片生成中...'
                        });
                        return (0, t.f)(
                            that.$prepareShare(
                                {
                                    posterMsgFromServer: {
                                        path: t.L.topicActivity,
                                        shareScene: 73,
                                        params: {
                                            activityTopicNo: that.activityTopicNo
                                        }
                                    }
                                },
                                that.activityTopicNo
                            ),
                            function () {
                                that.$hideLoading();
                            }
                        );
                    }
                },
                function () {
                    var i = (0, t.k)(that, '$shareInfoPosterMap.' + that.activityTopicNo + '.imageUrls');
                    var { $shareInfoPosterMap: e } = that;
                    e[that.activityTopicNo].imageUrls = i;
                    (0, t.k)(that.shareParams, 'multiShareParams.sharePoster') ||
                        that.s({
                            'shareParams.multiShareParams.sharePoster': that.$shareInfoPosterMap[that.activityTopicNo]
                        });
                }
            );
        }),
        handleShowTopicActivityShare(a) {
            var { info: i } = (0, t.g)(a);
            var { activityTopicNo: e, ownerUserNo: r } = i;
            this.activityTopicNo = i.activityTopicNo;
            var o = (0, t.kj)(e);
            this.s({
                showShare: true,
                isServerRender: true,
                preLoad: false,
                type: 'topicActivity',
                newSharePanel: true,
                showExternalLink: false,
                shareInfo: {
                    shareScene: 73,
                    params: {
                        activityTopicNo: i.activityTopicNo
                    }
                },
                shareRelateInfo: {
                    showEntry: true,
                    userNo: r,
                    activityNo: i.activityTopicNo,
                    isTopicActivity: 1
                },
                shareParams: {
                    multiShareParams: {
                        shareCard: (0, t.gA)(this.topicAcitivtyShareMap[o]),
                        sharePoster: null
                    }
                }
            });
        },
        cN: (0, t._)(function (i, e) {
            if (void 0 === i) {
                i = [];
            }
            var that = this;
            if (i.length) {
                var o = {
                    shareType: t.ef.SESSION,
                    shareScene: 73
                };
                var s = {};
                i.forEach((t) => {
                    if (t) {
                        var i = {
                            activityTopicNo: t,
                            ownerUserNo: e
                        };
                        s[t] = a(
                            a(a({}, o), i),
                            {},
                            {
                                transparentParams: i
                            }
                        );
                    }
                });
                return (0, t.f)(
                    that.$baseRequest({
                        url: '/api/ktt_gateway/kttshare/get/share/image/batch',
                        $e: true,
                        $c: false,
                        $s: true,
                        data: {
                            requestMap: s
                        }
                    }),
                    function (i) {
                        var e = (0, t.k)(i || {}, 'result.result_map') || {};
                        that.topicAcitivtyShareMap = a(a({}, that.topicAcitivtyShareMap || {}), e);
                        var { showShare: o, shareParams: s } = that;
                        if (o && !(0, t.k)(s, 'multiShareParams.shareCard') && that.topicAcitivtyShareMap) {
                            var c = (0, t.kj)(that.activityTopicNo);
                            that.s({
                                shareParams: {
                                    multiShareParams: {
                                        shareCard: (0, t.gA)(that.topicAcitivtyShareMap[c])
                                    }
                                }
                            });
                        }
                    }
                );
            }
        })
    }
});
