<template>
    <view>
        <r style="display: contents">
            <el usePlace title="会话转移"></el>
            <v class="fku">
                <v class="fkv">以下为全局设置，将对团长的所有会话生效</v>
                <v @tap.native="handleChange($event, { idx: index })" class="des" :data-idx="index" v-for="(item, index) in constant.getChatList()" :key="index">
                    <v class="ale">
                        <v class="left">
                            <v class="t">
                                {{ item.title }}
                                <text class="abm" v-if="item.tag">推荐</text>
                            </v>
                            <v class="dl">{{ item.desc }}</v>
                        </v>
                        <v class="gu" v-if="transferMode === index + 1"></v>
                    </v>

                    <v class="fkw" v-if="transferMode === 2 && index === 1">
                        <v
                            @tap.native="autoTransferSetting($event, { select: item.select })"
                            class="fkx"
                            :data-select="item.select"
                            v-for="(item, index1) in constant.getAutoTransferList()"
                            :key="index1"
                        >
                            <v class="left">
                                <v class="t">{{ item.title }}</v>
                                <v class="dl">{{ item.desc }}</v>
                            </v>

                            <v class="right">
                                <text class="t">{{ constant[item.func]('show')[pageData[item.select]] }}</text>
                                <v class="d7"></v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="hk">
                    <v @tap.native="handleSubmit" class="lf">确认</v>
                    <t :default="32"></t>
                </v>
                <qj @changeData="onChangeData" :priorityType="pageData.priorityType" :show="priorityTypePanel"></qj>
                <qk @changeData="onChangeData" :show="transferSizePanel" :transferSize="pageData.transferSize"></qk>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var a = require('../../../c');
var r = require('../../$/a5');
var t = require('../../c');
(0, r.p)({
    pageProperties: t.ad,
    data: {
        transferMode: 1,
        pageData: {
            transferSize: 20,
            priorityType: 1
        },
        priorityTypePanel: false,
        transferSizePanel: false
    },
    onLoad() {
        this.init();
    },
    init() {
        this.initTransferPreference();
    },
    initTransferPreference: function () {
        var that = this;
        return (0, a.A)(t.W, function (a) {
            var { transferMode: r, transferSize: t, priorityType: i } = a;
            that.setData({
                transferMode: r,
                pageData: {
                    transferSize: 0 === t ? 20 : t,
                    priorityType: 0 === i ? 1 : i
                }
            });
        });
    },
    handleChange(e) {
        var { idx: r } = (0, a.g)(e);
        this.setData({
            transferMode: r + 1
        });
    },
    handleSubmit: (0, a._)(function (e) {
        var {
            transferMode: r,
            pageData: { transferSize: i, priorityType: n }
        } = this;
        return (0, a.f)(
            (0, t.ae)({
                data: {
                    transfer_mode: r,
                    transfer_size: i,
                    priority_type: n
                }
            }).catch((e) => {}),
            function (e) {
                if (e) {
                    a.J.cancel(269);
                    a.J.listen(269, (e) => {
                        if (e) {
                            e();
                        }
                        a.J.cancel(269);
                    });
                    (0, a.dy)();
                }
            }
        );
    }),
    autoTransferSetting(r) {
        var { select: t } = (0, a.g)(r);
        var i = t + 'Panel';
        this.setData(e({}, i, true));
    },
    onChangeData(a) {
        var { dataPath: r, val: t } = a.detail;
        this.setData(e({}, r, t));
    }
});
</script>
<style>
.fku {
    background: #fff;
}
.fku .fkv {
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 13px;
    justify-content: space-between;
    line-height: 17px;
    padding: 9px 16px;
}
.fku .fkv text {
    color: #9c9c9c;
}
.fku .des {
    overflow: hidden;
}
.fku .des:not(:first-of-type) {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
}
.fku .des .ale {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 40rpx 32rpx;
}
.fku .des .ale .left .t {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
    position: relative;
}
.fku .des .ale .left .t .abm {
    background-color: rgba(7, 193, 96, 0.12);
    color: #07c160;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-left: 8rpx;
    position: absolute;
    text-align: center;
    top: 0;
    width: 64rpx;
}
.fku .des .ale .left .dl {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 24rpx;
    max-width: 588rpx;
}
.fku .des .ale .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/869a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 46rpx;
    width: 44rpx;
}
.fku .des .fkw {
    background: rgba(0, 0, 0, 0.03);
    margin: 0 32rpx 40rpx;
}
.fku .des .fkw .fkx {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 32rpx 24rpx;
}
.fku .des .fkw .fkx .left .t {
    color: #151516;
    font-size: 30rpx;
}
.fku .des .fkw .fkx .left .dl {
    color: #9c9c9c;
    font-size: 28rpx;
}
.fku .des .fkw .fkx .right {
    align-items: center;
    display: flex;
}
.fku .des .fkw .fkx .right .t {
    color: #9c9c9c;
    font-size: 28rpx;
}
.fku .des .fkw .fkx .right .d7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3efb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.fku .hk {
    background: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
}
.fku .hk .lf {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    width: 702rpx;
}
</style>
