<template>
    <view>
        <r style="display: contents">
            <el usePlace title="线下收款"></el>
            <v class="fqw">
                <v class="fqx" v-if="isCreated">
                    <v class="fqy">
                        <v class="apm">
                            <icon class="icon-box-img" size="48" type="success"></icon>
                        </v>
                        <v class="cvo">开启成功，请领取您的收款码</v>
                        <v class="fqz">
                            <image class="fq0" mode="widthFix" :src="codeUrl"></image>
                        </v>
                    </v>
                    <v class="fe">
                        <v class="d_w">
                            <v @tap.native="forwardManage" class="btn">
                                <e @onImpr="handleForwardManageImpr">
                                    <text>进入收款管理页</text>
                                </e>
                            </v>
                            <v @tap.native="saveCode" class="btn lz">
                                <e @onImpr="handleSaveCodeImpr">
                                    <text>保存收款码</text>
                                </e>
                            </v>
                        </v>
                        <t></t>
                    </v>
                    <v class="zu">
                        <t></t>
                    </v>
                </v>
                <v class="fq1" v-else>
                    <v class="fq2">
                        <v class="fq3"></v>
                        <v class="l4">线下收款码</v>
                        <v class="e57">免费开启打印线下收款码，客户扫码直接支付</v>
                    </v>
                    <v class="fq4">
                        <v class="fq5" v-for="(item, index) in advantageList" :key="index">
                            <v class="fq6">
                                <image class="fq7" :src="item.icon"></image>
                            </v>

                            <v class="fq8">
                                <v class="fq9">{{ item.desc }}</v>
                                <v class="fq_">{{ item.tips }}</v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="firstOpen" class="fq-">一键开启</v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var r = require('../../c');
var i = 5290764;
var s = 5290796;
var n = 5290797;
(0, a.p)({
    pageProperties: r.u,
    data: {
        codeUrl: '',
        isCreated: false,
        advantageList: r.A
    },
    onSignIn() {
        this.checkInitStatus();
        this.$impr({
            page_el_sn: i
        });
    },
    checkInitStatus() {
        this.$baseRequest(
            e(
                e({}, r.c),
                {},
                {
                    data: {
                        pageSize: 1,
                        pageNo: 1
                    }
                }
            )
        )
            .then((e) => {
                var a = (0, t.k)(e, 'result.list') || [];
                if (a && a.length) {
                    this.forwardManage();
                }
            })
            .catch(() => {
                this.forwardManage();
            });
    },
    firstOpen: (0, t._)(function () {
        var that = this;
        that.$showLoading();
        that.$click({
            page_el_sn: i
        });
        return (0, t.f)(that.addFirstCode(), function (a) {
            return (0, t.d)(
                function () {
                    if (a) {
                        return (0, t.f)(that.queryFirstCode(a), function (t) {
                            that.setData({
                                isCreated: true,
                                codeUrl: t.codeUrl,
                                codeDetail: t
                            });
                            that.$impr({
                                page_el_sn: 5290795
                            });
                        });
                    }
                },
                function () {
                    that.$hideLoading();
                }
            );
        });
    }),
    addFirstCode() {
        return this.$baseRequest(
            e(
                e({}, r.e),
                {},
                {
                    data: {}
                }
            )
        ).then((e) => (0, t.k)(e, 'result.codeNo') || []);
    },
    queryFirstCode(a) {
        return this.$baseRequest(
            e(
                e({}, r.h),
                {},
                {
                    data: {
                        codeNo: a
                    }
                }
            )
        ).then((e) => (0, t.k)(e, 'result') || []);
    },
    handleForwardManageImpr() {
        this.$impr({
            page_el_sn: n
        });
    },
    handleSaveCodeImpr() {
        this.$impr({
            page_el_sn: s
        });
    },
    forwardManage() {
        this.$click({
            page_el_sn: n
        });
        (0, t.dz)({
            url: t.L.collectionManage
        });
    },
    saveCode() {
        this.$click({
            page_el_sn: s
        });
        var { codeUrl: e } = this;
        var a = (0, t.dJ)(e);
        (0, t.Q)(a).catch(t.e);
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.fqw {
    line-height: 1;
}
.fqw .fqx .fqy {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding-bottom: 68rpx;
    padding-top: 48rpx;
}
.fqw .fqx .fqy .apm {
    height: 96rpx;
    width: 96rpx;
}
.fqw .fqx .fqy .cvo {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    margin-top: 40rpx;
}
.fqw .fqx .fqy .fqz {
    margin-top: 68rpx;
    width: 562rpx;
}
.fqw .fqx .fqy .fqz .fq0 {
    display: block;
    width: 562rpx;
}
.fqw .fq1 {
    padding: 0 48rpx;
}
.fqw .fq1 .fq2 {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 80rpx 0 96rpx;
}
.fqw .fq1 .fq2 .fq3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/83a9.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 90rpx;
    margin-bottom: 46rpx;
    width: 90rpx;
}
.fqw .fq1 .fq2 .l4 {
    color: #151516;
    font-size: 48rpx;
    font-weight: 700;
    margin-bottom: 24rpx;
}
.fqw .fq1 .fq2 .e57 {
    color: #9c9c9c;
    font-size: 32rpx;
}
.fqw .fq1 .fq4 .fq5 {
    align-items: center;
    display: flex;
    height: 160rpx;
    margin-bottom: 24rpx;
}
.fqw .fq1 .fq4 .fq5 .fq6 {
    margin-left: 4rpx;
    margin-right: 38rpx;
}
.fqw .fq1 .fq4 .fq5 .fq6,
.fqw .fq1 .fq4 .fq5 .fq6 .fq7 {
    height: 120rpx;
    width: 120rpx;
}
.fqw .fq1 .fq4 .fq5 .fq8 .fq9 {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    margin-bottom: 10rpx;
}
.fqw .fq1 .fq4 .fq5 .fq8 .fq_ {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
}
.fqw .fq1 .fq- {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 42rpx;
    width: 100%;
}
.fqw .fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
}
.fqw .fe .d_w {
    display: flex;
    justify-content: space-between;
    padding: 24rpx 32rpx;
}
.fqw .fe .d_w .btn {
    align-items: center;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 332rpx;
}
.fqw .fe .d_w .btn.lz {
    background-color: var(--theme-color-green, #07c160);
    border: none;
    color: #fff;
}
.fqw .zu {
    padding-top: 150rpx;
}
</style>
