<template>
    <view>
        <r style="display: contents">
            <el usePlace title="短信明细"></el>
            <block v-if="inited">
                <v class="r6">
                    <v class="grn">
                        <v class="gxf" :style="'background-image: url(' + item.iconSrc + ')'"></v>
                        <v class="gxi">{{ item.operateDesc }}</v>
                    </v>
                    <v class="gxh">
                        {{ item.cntIncrease ? '+' : '-' }}
                        <text class="c7t">{{ item.cnt }}</text>
                        条
                    </v>
                    <v class="gxj">（{{ item.unitPriceStr }}元/条）</v>
                </v>
                <v class="fl"></v>
                <v class="fp2">
                    <v class="b25">
                        <v class="lj">流水号</v>
                        <v class="q4 gxk">
                            {{ item.transactionId }}
                            <v class="gxl" v-if="item.transactionId">
                                <v @tap.native="handleCopy($event, { text: item.transactionId })" class="ga" :data-text="item.transactionId">复制</v>
                            </v>
                        </v>
                    </v>
                    <v class="b25">
                        <v class="lj">时间</v>
                        <v class="q4">{{ item.timeStr }}</v>
                    </v>
                    <v class="b25">
                        <v class="lj">操作人</v>
                        <v class="q4">{{ item.admin ? '管理员' : '' }}{{ item.userName || '-' }}</v>
                    </v>
                    <v class="b25">
                        <v class="lj">备注</v>
                        <v class="q4">{{ item.remark }}</v>
                    </v>
                </v>
            </block>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var e = require('../../c');
(0, a.f_)({
    pageProperties: e.eh,
    data: {
        inited: false,
        item: {},
        SMS_OPERATE_TYPE: e.ee
    },
    initProperties: {
        transactionId: null,
        transactionType: null
    },
    methods: {
        onSignIn() {
            var { transaction_id: t, transaction_type: a } = this.$query;
            this.transactionId = t || null;
            this.transactionType = Number(a) || null;
            this.loadDetail();
        },
        loadDetail: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, e.ei),
                            {},
                            {
                                data: {
                                    transactionId: that.transactionId,
                                    transactionType: that.transactionType
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (a) {
                    var { detailVo: n, userVo: r } = (null == a ? void 0 : a.result) || {};
                    if (null == n ? void 0 : n.transactionId) {
                        that.s({
                            inited: true,
                            item: t(t({}, (0, e.ef)(n)), r)
                        });
                    }
                }
            );
        }),
        handleCopy(t) {
            var { text: e } = (0, a.g)(t);
            if (e) {
                (0, a.P)({
                    data: e
                });
            }
        }
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.r6 {
    flex-direction: column;
    padding-top: 84rpx;
}
.r6,
.r6 .grn {
    align-items: center;
    display: flex;
}
.r6 .grn .gxf {
    background-size: 100% 100%;
    height: 44rpx;
    width: 44rpx;
}
.r6 .grn .gxi {
    color: #151516;
    font-size: 34rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.r6 .gxh {
    color: #151516;
    font-size: 56rpx;
    font-weight: 700;
    margin-top: 48rpx;
}
.r6 .gxh .c7t {
    font-family: ktt-number;
    font-weight: 400;
    margin-left: 6rpx;
}
.r6 .gxj {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 24rpx;
}
.fl {
    background-color: rgba(0, 0, 0, 0.03);
    height: 1px;
    margin: 72rpx 40rpx;
}
.fp2 .b25 {
    display: flex;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-bottom: 16rpx;
    padding-right: 32rpx;
}
.fp2 .b25 .lj {
    color: #58595b;
    flex-shrink: 0;
    text-align: right;
    width: 122rpx;
}
.fp2 .b25 .q4 {
    color: #151516;
    flex-grow: 1;
    margin-left: 32rpx;
    overflow: hidden;
    word-break: break-all;
}
.fp2 .b25 .q4.gxk .gxl {
    display: inline-block;
    margin-left: 12rpx;
    position: relative;
    width: 64rpx;
}
.fp2 .b25 .q4.gxk .ga {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    left: 0;
    line-height: 1;
    position: absolute;
    top: -28rpx;
    width: 64rpx;
}
</style>
