<template>
    <view>
        <r style="display: contents">
            <el usePlace title="记录详情"></el>
            <v class="bs7">
                <v class="t">{{ type }}</v>
                <v class="d1">{{ timeStr }}</v>
            </v>
            <v class="dd">
                <v class="aq6">
                    <text class="fmf" v-if="subType">{{ subType }}</text>
                    <text>{{ describe }}</text>
                </v>
                <v class="si" v-if="imageList.length">
                    <v class="uz" v-for="(item, index) in imageList" :key="index">
                        <g @tap.native="handlePreviewImg($event, { idx: index })" :data-idx="index" externalClass="e_" mode="aspectFill" :src="item"></g>
                    </v>
                </v>
            </v>
            <block v-if="orderInfo.parentOrderSn">
                <v class="bs7">
                    <v class="t">投诉订单</v>
                </v>
                <qm externalClass="a6h" :orderInfo="orderInfo"></qm>
            </block>
            <v class="bs7">
                <v class="t">联系方式</v>
            </v>
            <v class="fl2">
                <v class="fl3">
                    <v class="fl4">联系人</v>
                    <v class="fl5">{{ contact || '暂无' }}</v>
                </v>
                <v class="fl3">
                    <v class="fl4">联系电话</v>
                    <v class="fl5">{{ mobile || '暂无' }}</v>
                </v>
            </v>
            <v class="fmg">
                <t></t>
            </v>
            <v class="fe">
                <v @tap.native="handleCancel" class="u6">取消投诉</v>
                <t></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = require('../../$/a5');
var i = require('../../c');
(0, t.p)({
    pageProperties: i.aN,
    data: {
        type: '',
        subType: '',
        timeStr: '',
        describe: '',
        imageList: [],
        contact: '',
        mobile: '',
        orderInfo: {}
    },
    onLoad() {
        this.feedBackId = this.$query.feed_back_id;
        this.loadDetail();
    },
    onUnload() {},
    loadDetail: (0, a._)(function () {
        var that = this;
        if (that.feedBackId) {
            that.$showLoading({
                title: '加载中'
            });
            return (0, a.f)(
                (0, i.aQ)({
                    data: {
                        complaintId: that.feedBackId
                    }
                }).catch(a.e),
                function (t) {
                    that.$hideLoading();
                    var { detailVO: d } = t || {};
                    if (d) {
                        that.setData({
                            type: i.aO[d.type] || '',
                            subType: i.aP[d.secondaryType] || '',
                            timeStr: a.N.formatTime(d.createdAt, 'YYYY/MM/dd hh:mm:ss'),
                            describe: d.content || '',
                            imageList: d.images || [],
                            contact: d.name || '',
                            mobile: d.mobile || '',
                            orderInfo: d.orderInfo ? (0, a.ec)(d.orderInfo) : {}
                        });
                    }
                }
            );
        }
    }),
    handlePreviewImg(e) {
        var { idx: t } = (0, a.g)(e);
        var { imageList: i } = this;
        a.w.previewImage({
            current: (0, a.$)(i[t]),
            urls: i.map((e) => (0, a.$)(e))
        });
    },
    handleCancel: (0, a._)(function () {
        var that = this;
        if (that.feedBackId) {
            return (0, a.f)(
                that.$showModal({
                    isInPage: true,
                    title: '确定取消这条投诉吗？',
                    content: '取消操作不可恢复，将不再展示此记录',
                    cancelText: '再想想',
                    confirmText: '确定'
                }),
                function (d) {
                    if (d.confirm) {
                        that.$showLoading();
                        return (0, a.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, i.aR),
                                        {},
                                        {
                                            data: {
                                                complaintId: that.feedBackId
                                            }
                                        }
                                    )
                                )
                                .catch(a.e),
                            function (e) {
                                that.$hideLoading();
                                if (e) {
                                    a.J.trigger(316, {
                                        feedBackId: that.feedBackId
                                    });
                                    (0, a.dy)();
                                }
                            }
                        );
                    }
                }
            );
        }
    })
});
</script>
<style>
.bs7 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.bs7 .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.bs7 .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
}
.dd {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-bottom: 24rpx;
    padding: 32rpx;
    width: 100%;
}
.dd .aq6 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    width: 100%;
}
.dd .aq6 text {
    word-break: break-all;
}
.dd .aq6 .fmf {
    background-color: rgba(7, 193, 96, 0.12);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    line-height: 42rpx;
    margin-right: 12rpx;
    padding: 0 8rpx;
}
.dd .si {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    width: 100%;
}
.dd .si .uz {
    border-radius: 8rpx;
    height: 212rpx;
    margin-right: 24rpx;
    margin-top: 24rpx;
    overflow: hidden;
    width: 212rpx;
}
.dd .si .uz:nth-child(3n) {
    margin-right: 0;
}
.dd .si .uz .e_ {
    display: block;
    height: 100%;
    width: 100%;
}
.a6h {
    margin-bottom: 24rpx;
}
.a6h,
.fl2 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.fl2 {
    background-color: #fff;
    margin-bottom: 40rpx;
    padding: 20rpx 0;
    width: 100%;
}
.fl2 .fl3 {
    display: flex;
    padding: 0 32rpx;
    width: 100%;
}
.fl2 .fl3 .fl4 {
    color: #151516;
    flex-shrink: 0;
    width: 160rpx;
}
.fl2 .fl3 .fl4,
.fl2 .fl3 .fl5 {
    font-size: 30rpx;
    line-height: 54rpx;
}
.fl2 .fl3 .fl5 {
    color: #58595b;
}
.fmg {
    padding-top: 138rpx;
}
.fe,
.fmg {
    width: 100%;
}
.fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 99;
}
.fe .u6 {
    align-items: center;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
</style>
