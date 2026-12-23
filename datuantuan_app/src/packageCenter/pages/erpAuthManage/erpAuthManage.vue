<template>
    <view>
        <r style="display: contents">
            <el usePlace title="ERP授权列表"></el>
            <v class="c22">
                <v>1. ERP会获取您所有订单和客户信息，为了您的数据安全，请只选择一家ERP进行授权</v>
                <v>
                    2. ERP主要用于管理您自营商品的库存、发货等，若您的供货商以发货等名义让您授权，请坚决拒绝，可邀请供货商使用“供货商”功能
                    <text @tap="goToGuide" class="supplier-intro-entry">点击查看供货商功能</text>
                </v>
            </v>
            <v class="c24">
                <v class="j2">名称</v>
                <v class="d1">授权时间</v>
                <v class="m">操作</v>
            </v>
            <block v-if="erpAuthList.length > 0">
                <v class="c23">
                    <v class="c25" v-for="(item, index) in erpAuthList" :key="index">
                        <v class="j2">{{ item.appName }}</v>

                        <v class="d1">{{ item.authorizedAt }}</v>

                        <v @tap.native="handleCancelAuth($event, { idx: index, item })" class="m" :data-idx="index" :data-item="item">取消授权</v>
                    </v>
                </v>
                <t></t>
            </block>
            <v class="tt" v-else>
                <bw hintText="暂无授权ERP" type="default"></bw>
            </v>
            <i wxModal contentClass="c26" id="_authCancel">
                <v class="c27">
                    确定取消
                    <text space="nbsp">{{ curItem.appName }}</text>
                    的授权？
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var r = require('../../$/a5');
var a = require('../../c');
(0, r.p)({
    pageProperties: a.aq,
    data: {
        erpAuthList: [],
        curItem: {}
    },
    onLoad() {
        this.loadErpAuthList();
    },
    loadErpAuthList: (0, e._)(function () {
        var that = this;
        return (0, e.f)(that.$baseRequest(a.ar).catch(e.e), function (a) {
            if (null == a ? void 0 : a.result) {
                var { erpAuthInfoList: i } = a.result;
                that.setData({
                    erpAuthList: (i || []).map((r) =>
                        t(
                            t({}, r),
                            {},
                            {
                                authorizedAt: e.N.formatTime(r.authorizedAt, 'YYYY/MM/dd hh:mm:ss')
                            }
                        )
                    )
                });
            }
        });
    }),
    handleCancelAuth: (0, e._)(function (r) {
        var that = this;
        var { item: u, idx: s } = (0, e.g)(r);
        that.setData({
            curItem: u
        });
        return (0, e.f)(
            that.$showModal({
                id: '_authCancel'
            }),
            function (r) {
                if (r.confirm) {
                    return (0, e.G)(
                        (0, e.o)(function () {
                            return (0, e.f)(
                                that.$baseRequest(
                                    t(
                                        t({}, a.as),
                                        {},
                                        {
                                            data: {
                                                clientId: u.clientId
                                            }
                                        }
                                    )
                                ),
                                function () {
                                    that.$showToast({
                                        title: '取消授权成功'
                                    });
                                    var { erpAuthList: t } = that;
                                    t.splice(s, 1);
                                    that.setData({
                                        erpAuthList: t
                                    });
                                }
                            );
                        }, e.q)
                    );
                }
            }
        );
    }),
    goToGuide() {
        (0, e.O)({
            url: e.L.web,
            params: {
                src: 'https://mp.weixin.qq.com/s/562vO1SKz4fu5mLBSdlhRQ',
                set_share: 1,
                share_title: '供货商系统基础介绍',
                share_img: (0, e.u)('wx/bfaa')
            }
        });
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.c22 {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
    width: 100%;
}
.c22 text {
    color: #9c9c9c;
    margin-left: 24rpx;
}
.c23,
.c24,
.c25 {
    background-color: #fff;
    width: 100%;
}
.c24,
.c25 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    line-height: 38rpx;
    min-height: 96rpx;
    padding: 24rpx 0 24rpx 32rpx;
}
.c24 .j2,
.c25 .j2 {
    width: 192rpx;
}
.c24 .d1,
.c24 .j2,
.c25 .d1,
.c25 .j2 {
    align-items: center;
    display: flex;
    flex-shrink: 0;
}
.c24 .d1,
.c25 .d1 {
    margin-left: 64rpx;
    width: 326rpx;
}
.c24 .m,
.c25 .m {
    align-items: center;
    display: flex;
    flex-grow: 1;
}
.c25 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 26rpx;
}
.c25 .m {
    color: var(--theme-color-green, #07c160);
}
.c26 {
    align-items: center;
    display: flex;
    min-height: 158rpx;
    padding: 48rpx 32rpx !important;
}
.c26 .c27 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 400;
    line-height: 46rpx;
    text-align: center;
}
</style>
