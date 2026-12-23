<template>
    <view>
        <block v-if="collocationList.length > 0">
            <v class="fl" :style="'background-color: ' + (splitLineColor || '#f0f0f0')" v-if="splitLinePosition !== 'bottom'"></v>
            <v class="adc aiy">
                <v class="t">团购详情</v>
                <v class="ah-">
                    <v class="group-item" v-for="(groupItem, index) in collocationList" :key="index">
                        <v class="aiz">{{ groupItem.groupName }}</v>

                        <v class="abd" v-if="groupItem.goodsList && groupItem.goodsList.length">
                            <v class="abe" v-for="(goodsItem, index1) in groupItem.goodsList" :key="index1">
                                <v class="ll"></v>

                                <v class="ai0">{{ goodsItem.goodsName }}</v>

                                <v class="y5">({{ goodsItem.num }}份)</v>

                                <v class="qb">¥{{ goodsItem.priceYuan }}</v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="fl" :style="'background-color: ' + (splitLineColor || '#f0f0f0')" v-if="splitLinePosition === 'bottom'"></v>
        </block>
        <block v-if="rules.length > 0">
            <v class="fl" :style="'background-color: ' + (splitLineColor || '#f0f0f0')" v-if="splitLinePosition !== 'bottom'"></v>
            <v class="ai1 aiy">
                <v class="t">使用规则</v>
                <v class="ah-">
                    <v class="ai2" v-for="(item, index) in rules" :key="index">
                        <v class="ai3">{{ item.name }}</v>

                        <v class="ai4">
                            <v class="ai5" v-for="(item, index1) in item.details" :key="index1">
                                <v class="ll"></v>

                                <v class="dl">{{ item }}</v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="fl" :style="'background-color: ' + (splitLineColor || '#f0f0f0')" v-if="splitLinePosition === 'bottom'"></v>
        </block>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var i = require('../../@babel/runtime/w');
var e = require('../../c');
(0, e.p)({
    p: {
        localServiceInfo: [3, {}],
        splitLineColor: [0, ''],
        splitLinePosition: [0, '']
    },
    d: {
        collocationList: [],
        rules: []
    },
    attached() {
        this.init();
    },
    m: {
        init() {
            var { localServiceInfo: l } = this;
            if (l && l.rule) {
                var { collocationList: a = [], rule: t } = this.localServiceInfo;
                var o = [
                    {
                        name: '有效期',
                        details: [
                            1 === (null == t ? void 0 : t.validityType)
                                ? e.N.timeSpan(0, t.validityTime) + '内有效'
                                : e.N.formatTime(null == t ? void 0 : t.validityDateStart, 'YYYY.MM.dd') +
                                  '～' +
                                  e.N.formatTime(null == t ? void 0 : t.validityDateEnd, 'YYYY.MM.dd') +
                                  '内有效'
                        ]
                    },
                    {
                        name: '可用时间',
                        details: [
                            1 === (null == t ? void 0 : t.usableTimeType)
                                ? '全天可用'
                                : (null == t ? void 0 : t.usableTimeStart) + '～' + (null == t ? void 0 : t.usableTimeEnd) + '可用'
                        ]
                    },
                    {
                        name: '预约规则',
                        details: [(null == t ? void 0 : t.advanceReservationTime) ? '需提前' + e.N.timeSpan(0, t.advanceReservationTime) + '预约' : '无需预约']
                    }
                ];
                if (null == t ? void 0 : t.otherRule) {
                    o.push({
                        name: '其他规则',
                        details: t.otherRule.split('\n')
                    });
                }
                this.s({
                    collocationList: a.map((l) =>
                        i(
                            i({}, l),
                            {},
                            {
                                goodsList: (l.goodsList || []).map((l) =>
                                    i(
                                        i({}, l),
                                        {},
                                        {
                                            priceYuan: e.N.price(l.price, 100)
                                        }
                                    )
                                )
                            }
                        )
                    ),
                    rules: o
                });
            }
        }
    }
});
</script>
<style>
.fl {
    background-color: #f0f0f0;
    height: 24rpx;
}
.aiy {
    background-color: #fff;
}
.adc .t {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 94rpx;
    line-height: 94rpx;
    padding-left: 32rpx;
}
.adc .ah- {
    padding: 32rpx;
}
.adc .ah- .group-item:not(:last-child) {
    margin-bottom: 20rpx;
}
.adc .ah- .group-item .aiz {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.adc .ah- .group-item .abd {
    margin-top: 12rpx;
}
.adc .ah- .group-item .abd .abe {
    display: flex;
    line-height: 40rpx;
}
.adc .ah- .group-item .abd .abe:not(:last-child) {
    margin-bottom: 16rpx;
}
.adc .ah- .group-item .abd .abe .ll {
    background-color: #979797;
    border-radius: 50%;
    flex-shrink: 0;
    height: 4rpx;
    margin-right: 12rpx;
    margin-top: 18rpx;
    width: 4rpx;
}
.adc .ah- .group-item .abd .abe .ai0 {
    color: #58595b;
    flex-grow: 1;
    font-size: 28rpx;
}
.adc .ah- .group-item .abd .abe .y5 {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 28rpx;
}
.adc .ah- .group-item .abd .abe .qb {
    color: #151516;
    flex-shrink: 0;
    font-size: 28rpx;
    text-align: right;
    width: 134rpx;
}
.ai1 .t {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 94rpx;
    line-height: 94rpx;
    padding-left: 32rpx;
}
.ai1 .ah- {
    padding: 32rpx;
}
.ai1 .ah- .ai2:not(:last-child) {
    margin-bottom: 32rpx;
}
.ai1 .ah- .ai2 .ai3 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.ai1 .ah- .ai2 .ai4 {
    margin-top: 12rpx;
}
.ai1 .ah- .ai2 .ai4 .ai5 {
    display: flex;
    line-height: 40rpx;
}
.ai1 .ah- .ai2 .ai4 .ai5:not(:last-child) {
    margin-bottom: 16rpx;
}
.ai1 .ah- .ai2 .ai4 .ai5 .ll {
    background-color: #979797;
    border-radius: 50%;
    flex-shrink: 0;
    height: 4rpx;
    margin-right: 12rpx;
    margin-top: 18rpx;
    width: 4rpx;
}
.ai1 .ah- .ai2 .ai4 .ai5 .dl {
    color: #58595b;
    flex-grow: 1;
    font-size: 28rpx;
}
</style>
