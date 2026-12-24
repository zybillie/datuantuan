<template>
    <view>
        <r style="display: contents">
            <v class="a4c"></v>
            <eu
                @close="hideShare"
                :canShowShortLink="canShowShortLink"
                :newVersion="newVersion"
                :noTimeline="noTimeline"
                :relateInfo="shareRelateInfo"
                :shareInfo="shareInfo"
                :shareParams="shareParams"
                :shareTrackingInfo="shareTrackingInfo"
                :show="showShare"
                :supportPreview="supportPreview"
            ></eu>
        </r>
    </view>
</template>

<script>
var e = require('../../@babel/runtime/w');
var r = require('../../c');
var a = require('../$/a5');
var n = (0, r.u)('wx/815d');
var t = {
    share: 5217939,
    poster: 5217940
};
(0, a.p)({
    pageProperties: {
        page_sn: 99356,
        page_name: 'ktt_mid_share'
    },
    data: {
        showShare: false,
        shareInfo: null,
        shareParams: null,
        noTimeline: false,
        newVersion: false,
        supportPreview: false,
        canShowShortLink: false
    },
    onLoad: (0, r._)(function () {
        var that = this;
        var { share_scene: s, fe_share_scene: o, collection_activity_no: i, user_no: c, prize_no: p, prize_type: h } = that.$query;
        that.scene = parseInt(s, 10);
        that.feShareScene = parseInt(o, 10);
        var u = null;
        var l = null;
        var f = {
            showEntry: false
        };
        var m = null;
        var S = false;
        var _ = false;
        var g = false;
        var d = false;
        return (0, r.d)(
            function () {
                if (!that.feShareScene) {
                    return (0, r.G)(
                        (0, r.c3)(that.scene, [
                            [
                                function () {
                                    return 48;
                                },
                                function () {
                                    u = {
                                        params: {
                                            userNo: (0, r.ae)()
                                        }
                                    };
                                    l = {
                                        isSelf: true,
                                        path: r.L.captain,
                                        shareScene: that.scene
                                    };
                                    m = t;
                                }
                            ],
                            [
                                function () {
                                    return 2;
                                },
                                function () {
                                    u = {
                                        params: {
                                            userNo: (0, r.ae)()
                                        }
                                    };
                                    l = {
                                        isSelf: true,
                                        path: r.L.captain,
                                        shareScene: that.scene
                                    };
                                }
                            ],
                            [
                                function () {
                                    return 54;
                                },
                                function () {
                                    u = {
                                        params: {
                                            user_no: that.$getCurrentProxyUserNo() || (0, r.ae)()
                                        }
                                    };
                                    l = {
                                        path: r.L.evaluateSingleSupply,
                                        shareScene: that.scene
                                    };
                                }
                            ],
                            [
                                function () {
                                    return 85;
                                }
                            ],
                            [
                                function () {
                                    return 86;
                                },
                                function () {
                                    S = 86 === that.scene;
                                    _ = true;
                                    g = true;
                                    l = {};
                                    return (0, r.f)(
                                        that.$prepareShare({
                                            card: {
                                                title: '团长喊你兑换超值奖品，积分兑好物好券享不停',
                                                imageUrl: n
                                            },
                                            cardMsgFromServer: {
                                                shareScene: that.scene,
                                                path: r.L.web,
                                                prize_no: p || '',
                                                params: {
                                                    src: 'wdrpplbr.html',
                                                    ktt_alias: 'ktt_point_mall',
                                                    owner_user_no: that.$getCurrentProxyUserNo() || (0, r.ae)(),
                                                    prize_no: p || '',
                                                    prize_type: h || ''
                                                }
                                            }
                                        }),
                                        function () {
                                            l = e(
                                                e({}, that.$shareInfoMessageMap.default),
                                                {},
                                                {
                                                    shareScene: that.scene
                                                }
                                            );
                                        }
                                    );
                                }
                            ],
                            [
                                function () {
                                    return 10004;
                                },
                                function () {
                                    S = true;
                                    _ = true;
                                    g = true;
                                    d = true;
                                    l = {};
                                    return (0, r.f)(
                                        that.$prepareShare({
                                            card: {
                                                title: '邀请你打卡团长主页获得积分',
                                                imageUrl: n
                                            },
                                            cardMsgFromServer: {
                                                shareScene: that.scene,
                                                path: r.L.captain,
                                                ownerUserNo: that.$getCurrentUserNo(),
                                                params: {
                                                    user_no: that.$getCurrentUserNo(),
                                                    share_scene: 10004,
                                                    scene: 1
                                                }
                                            }
                                        }),
                                        function () {
                                            l = e(
                                                e({}, that.$shareInfoMessageMap.default),
                                                {},
                                                {
                                                    shareScene: that.scene
                                                }
                                            );
                                        }
                                    );
                                }
                            ],
                            [
                                void 0,
                                function () {
                                    if (i) {
                                        that.scene = 1;
                                        u = {
                                            params: {
                                                collection_activity_no: i
                                            }
                                        };
                                        l = {
                                            path: r.L.activity,
                                            shareScene: 1,
                                            collectionActivityNo: i,
                                            params: u.params || {}
                                        };
                                    } else {
                                        if (c) {
                                            that.scene = 3;
                                            u = {
                                                params: {
                                                    user_no: c
                                                }
                                            };
                                            l = {
                                                path: r.L.captain,
                                                shareScene: 3,
                                                ownerUserNo: c,
                                                params: u.params || {}
                                            };
                                        }
                                    }
                                }
                            ]
                        ])
                    );
                }
                if (1 === that.feShareScene) {
                    S = true;
                    _ = true;
                    l = {};
                    that.$prepareShare({
                        card: {
                            title: '我正在参加快团团中秋卖货节，赢百万红包大奖，快来一起参加吧！',
                            imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/b347.png.slim.png',
                            path: r.L.web,
                            params: {
                                user_no: that.$getCurrentProxyUserNo() || (0, r.ae)(),
                                src: (0, r.g$)('ktt_oct_autumn')
                            }
                        }
                    });
                }
            },
            function () {
                if (l) {
                    that.setData({
                        showShare: true,
                        shareInfo: u,
                        shareParams: l,
                        shareTrackingInfo: m,
                        shareRelateInfo: f,
                        noTimeline: S,
                        newVersion: _,
                        supportPreview: g,
                        canShowShortLink: d
                    });
                } else {
                    (0, r.dy)();
                }
            }
        );
    }),
    onShareAppMessage(a) {
        if (this.newVersion) {
            return this.$share();
        }
        var n = (0, r.g)(a, 'info') || r.gx;
        return r.gk.call(
            this,
            {},
            {
                shareinfo: e(
                    e({}, n),
                    {},
                    {
                        params: e(e({}, this.k()), n.params)
                    }
                ),
                scene: this.scene
            }
        );
    },
    hideShare(e) {
        var a = (0, r.g)(e, 'closeType');
        ('btn' !== a && 'bg' !== a) ||
            (this.setData({
                showShare: false,
                shareParams: null,
                shareRelateInfo: {}
            }),
            (0, r.dy)());
    }
});
</script>
<style>
.a4c {
    background-color: #fff;
    height: 100vh;
    width: 100%;
}
</style>
