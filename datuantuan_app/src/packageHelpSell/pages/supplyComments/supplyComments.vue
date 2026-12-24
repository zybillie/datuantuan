<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleCustomBack" title="该团服务评价"></el>
            <v class="ciu vz">
                <v class="e1_">
                    <j externalClass="left" :src="supplyAvatar"></j>
                    <v class="right">
                        <v class="g4">{{ supplyUserName }}</v>
                        <v class="gr">已有{{ scoreNum }}人评价过该团长</v>
                    </v>
                </v>
                <v class="e1-">
                    <v class="emw">
                        <v class="emx">服务评价</v>
                        <ef @onValueChange="handleTapTotalStar($event, { key: 'total' })" data-key="total" :value="levelMap.total"></ef>
                    </v>
                    <v class="e2a">
                        供货团长获得的好评越多，越有机会解锁标签
                        <a src="/static/packageHelpSell/pages/supplyComments/wx/87bb.png" vClass="abm" :webp="false"></a>
                    </v>
                </v>
            </v>
            <v class="ciu ah-">
                <v class="t">更多具体评价</v>
                <v class="br1">
                    <ns
                        @onAddImage="handleAddImage"
                        @onDeleteImage="handleDeleteImage"
                        @onImageChange="handleImageChange"
                        @onLevelChange="handleDetailLevelChange"
                        @onTextChange="handleTextChange"
                        :imageList="imageList"
                        :inputText="inputText"
                        :levelMap="levelMap"
                        :trackingData="trackingData"
                    ></ns>
                </v>
                <v class="e2b">
                    <v @tap.native="setDataBooleanChange($event, { path: 'isAnonymous' })" class="dx" data-path="isAnonymous">
                        <m :select="isAnonymous"></m>
                        <v class="lj">
                            匿名评价
                            <text class="lq">团长仅看到你评价的内容</text>
                        </v>
                    </v>
                </v>
            </v>
            <t deltaHeight="162"></t>
            <v class="ha">
                <v @tap.native="handleSubmit" class="lf">提交</v>
                <t></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var i = require('../../$/a5');
var n = require('../../c');
require('../../../n/bh/a');
var a = {
    submitBtnEle: 5070174,
    detailStarEle: 5070169,
    totalStarEle: 5070168,
    uploadMediaEle: 5070172,
    inputEle: 5070171
};
(0, i.p)({
    pageProperties: n.bT,
    mixins: [n.bU, e.hV],
    data: {
        supplyAvatar: '',
        supplyUserName: '',
        scoreNum: 0,
        trackingData: a,
        isAnonymous: true
    },
    onSignIn() {
        this.initBaseInfo();
        this.getSupplyInfo();
        var { total_lvevl: t } = this.$query;
        if ((t = parseInt(t))) {
            this.setTotalLevel(t);
        }
        this.getCommentsDetail();
    },
    initBaseInfo() {
        var { user_no: t, collection_activity_no: e, supply_activity_id: i } = this.$query;
        Object.assign(this, {
            supplyUserNo: t,
            collectionActivityNo: e,
            supplyActivityId: i
        });
    },
    getSupplyInfo() {
        this.getBaseInfo();
        this.getCount();
    },
    getBaseInfo: (0, e._)(function () {
        var that = this;
        return (0, e.G)(
            (0, e.o)(function () {
                return (0, e.f)(
                    (0, n.bV)({
                        data: {
                            userNo: that.supplyUserNo
                        }
                    }),
                    function (e) {
                        var { avatar: i, nickname: n } = e;
                        that.setData({
                            supplyAvatar: i,
                            supplyUserName: n
                        });
                    }
                );
            }, e.q)
        );
    }),
    getCount: (0, e._)(function () {
        var that = this;
        return (0, e.G)(
            (0, e.o)(function () {
                return (0, e.f)(
                    that.$baseRequest(
                        t(
                            t({}, n.bR),
                            {},
                            {
                                data: {
                                    activity_no: that.collectionActivityNo,
                                    supplier_activity_no: that.supplyActivityId,
                                    supplier_uin: that.supplyUserNo
                                }
                            }
                        )
                    ),
                    function (t) {
                        var { scoreNum: n } = (0, e.k)(t, 'result');
                        that.setData({
                            scoreNum: n
                        });
                    }
                );
            }, e.q)
        );
    }),
    getCommentsDetail: (0, e._)(function () {
        var that = this;
        return (0, e.G)(
            (0, e.o)(
                function () {
                    (0, e.i)();
                    return (0, e.f)(
                        that.$baseRequest(
                            t(
                                t({}, n.bS),
                                {},
                                {
                                    data: {
                                        activity_no: that.collectionActivityNo,
                                        supplier_activity_no: that.supplyActivityId
                                    }
                                }
                            )
                        ),
                        function (n) {
                            (0, e.j)();
                            var { result: a } = n;
                            if (a && a.contentNo) {
                                that.$infoByBatch({
                                    msg: 'supplyCommentsRedirect',
                                    data: t(
                                        t({}, that.$query),
                                        {},
                                        {
                                            commentNo: a.contentNo
                                        }
                                    )
                                });
                                (0, e.dz)({
                                    url: e.L.supplyCommentFeeds,
                                    params: {
                                        user_no: that.supplyUserNo,
                                        collection_activity_no: that.collectionActivityNo,
                                        supply_activity_id: that.supplyActivityId
                                    }
                                });
                            } else {
                                that.cJ().then((t) =>
                                    that.setData({
                                        isAnonymous: t
                                    })
                                );
                            }
                        }
                    );
                },
                function (t) {
                    (0, e.j)();
                    (0, e.h)({
                        title: t.errorMsg
                    });
                }
            )
        );
    }),
    handleTapTotalStar(t) {
        this.$click({
            page_el_sn: a.totalStarEle
        });
        this.handleTotalLevelChange(t);
    },
    handleSubmit: (0, e._)(function () {
        var that = this;
        that.$click({
            page_el_sn: a.submitBtnEle
        });
        if (that.checkCanSubmit()) {
            var { inputText: o, imageList: s, levelMap: r, isAnonymous: l } = that;
            var { total: u, quality: c, speed: p, afterSale: y } = r;
            (0, e.i)();
            return (0, e.G)(
                (0, e.o)(
                    function () {
                        return (0, e.f)(
                            that.$baseRequest(
                                t(
                                    t({}, n.bW),
                                    {},
                                    {
                                        data: {
                                            score_act_no: that.collectionActivityNo,
                                            supplier_act_no: that.supplyActivityId,
                                            supplier_act_uin: that.supplyUserNo,
                                            score_text: o,
                                            score_url: s.map((t) => t.url),
                                            total_score: u,
                                            after_sale_score: y,
                                            logistics_score: p,
                                            qua_score: c,
                                            is_anonymous: +l || 0
                                        }
                                    }
                                )
                            ),
                            function () {
                                that.cK(l);
                                (0, e.j)();
                                return (0, e.f)(
                                    (0, e.aj)({
                                        title: '评价成功'
                                    }),
                                    function () {
                                        (0, e.dz)({
                                            url: e.L.supplyCommentFeeds,
                                            params: {
                                                user_no: that.supplyUserNo,
                                                collection_activity_no: that.collectionActivityNo,
                                                supply_activity_id: that.supplyActivityId
                                            }
                                        });
                                    }
                                );
                            }
                        );
                    },
                    function (t) {
                        (0, e.j)();
                        (0, e.h)({
                            title: t.errorMsg
                        });
                    }
                )
            );
        }
        (0, e.h)({
            title: '请填入服务评价'
        });
    }),
    onLoadNoLogin() {
        this.handleSubmit = (0, e.bX)(this.handleSubmit, 500);
    },
    checkCanSubmit() {
        var { levelMap: t } = this;
        return Object.values(t).reduce((t, e) => t && e > 0, true);
    },
    handleCustomBack() {
        this.$showModal({
            title: '确认放弃评价吗？',
            content: '你的评价对供货团长很重要哦~',
            cancelText: '确认放弃',
            confirmText: '再想想'
        }).then((t) => t.cancel && (0, e.dy)());
    }
});
</script>
<style>
.ciu {
    background-color: #fff;
}
.vz {
    padding-left: 32rpx;
}
.vz .e1_ {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx 0;
}
.vz .e1_ .left {
    border-radius: 8rpx;
    height: 80rpx;
    width: 80rpx;
}
.vz .e1_ .right {
    margin-left: 18rpx;
}
.vz .e1_ .right .g4 {
    color: #151516;
    font-size: 28rpx;
    line-height: 40rpx;
    max-width: 560rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.vz .e1_ .right .gr {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 10rpx;
}
.vz .e1- {
    padding: 28rpx 0 32rpx;
}
.vz .e1- .emw {
    align-items: center;
    display: flex;
}
.vz .e1- .emw .emx {
    color: #58595b;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-right: 32rpx;
}
.vz .e1- .e2a {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.vz .e1- .e2a .abm {
    height: 36rpx;
    margin-left: 4rpx;
    width: 142rpx;
}
.ah- {
    margin-top: 24rpx;
}
.ah- .t {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 30rpx;
    line-height: 1;
    padding: 32rpx;
}
.ah- .br1 {
    padding: 0 32rpx 32rpx;
}
.ah- .e2b {
    padding: 8rpx 32rpx 40rpx;
}
.ah- .e2b .dx {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
}
.ah- .e2b .dx .lj {
    margin-left: 12rpx;
}
.ah- .e2b .dx .lq {
    color: #58595b;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 10;
}
.ha .lf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 100%;
}
</style>
