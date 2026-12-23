<template>
    <view>
        <p show @close="close" title="卡券使用时间">
            <v class="how" slot="body">
                <v class="hox">
                    <v class="hoy"></v>
                    开团后不支持修改
                </v>
                <v class="bnf" v-for="(item, index) in LOCAL_CHAIN_TIME_OPTIONS" :key="index">
                    <v @tap.native="GJ($event, { type: item.type })" class="bng" :data-type="item.type">
                        <m :select="validityType === item.type"></m>
                        <v class="hoz">
                            <v class="options-name">{{ item.name }}</v>
                            <v class="ho0">{{ item.desc }}</v>
                        </v>
                    </v>

                    <v class="ho1" v-if="item.type === LOCAL_CHAIN_TIME_TYPE.SHOR">
                        <v @tap.native="GK($event, { type: LOCAL_CHAIN_SHORT_TYPE.FIXED })" class="ho2" :data-type="LOCAL_CHAIN_SHORT_TYPE.FIXED">
                            <m :select="usageTimeType === LOCAL_CHAIN_SHORT_TYPE.FIXED"></m>
                            <v class="ho3">
                                <v>固定使用时间</v>
                                <v class="ho4">所有订单采用统一的使用时间</v>
                            </v>
                            <v class="ho5">
                                <cb @change="changeEndDate" :customStartTime="customStartTime" :value="endDateStr || customStartTime">
                                    <v class="ho6" :style="'color: ' + (endDateStr ? '#07C160' : '#9c9c9c')">
                                        {{ endDateStr || '未选择' }}
                                        <v class="ho7"></v>
                                    </v>
                                </cb>
                            </v>
                        </v>
                        <v @tap.native="GK($event, { type: LOCAL_CHAIN_SHORT_TYPE.FREE })" class="ho2" :data-type="LOCAL_CHAIN_SHORT_TYPE.FREE">
                            <m :select="usageTimeType === LOCAL_CHAIN_SHORT_TYPE.FREE"></m>
                            <v class="ho3">
                                <v>团员自由选择时间</v>
                                <v class="ho4">团员需向团长申请，审核通过后生效</v>
                            </v>
                        </v>
                    </v>
                </v>
                <v @tap.native="handleConfirm" class="jr">
                    <v class="btn">确定</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import cb from '../../../$/cp';
import p from '../../../../e/b7/c';
import m from '../../../../e/b4/c/a';
import __wtu_imp_t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var t = require('../../../c');
(0, e.p)({
    p: {
        voucherTimeConfig: [
            3,
            {},
            function (t) {
                var { validityType: a, usageTimeType: i, endDate: d, endDateStr: s } = t || {};
                var T = (0, e.am)() + 86400000;
                var n = d ? Math.min(d, T) : T;
                this.s({
                    validityType: a,
                    usageTimeType: i,
                    endDate: d,
                    endDateStr: s,
                    customStartTime: e.N.time(n / 1000, 'YYYY-MM-dd')
                });
            }
        ]
    },
    d: {
        validityType: 0,
        usageTimeType: 0,
        endDate: 0,
        endDateStr: '',
        LOCAL_CHAIN_TIME_OPTIONS: [
            {
                name: '短期卡券',
                desc: '购买之日起180天内有效，且实际享受服务时长不超过30天，如门票、机酒、短期课程、单次服务等',
                type: t.bt.SHOR
            },
            {
                name: '长期卡券',
                desc: '连续享受服务时长超过30天，如会员、年卡、长期课程、多次服务等',
                type: t.bt.LONG
            }
        ],
        LOCAL_CHAIN_TIME_TYPE: t.bt,
        LOCAL_CHAIN_SHORT_TYPE: t.bu,
        customStartTime: ''
    },
    m: {
        close() {
            this.t('close');
        },
        changeEndDate(a) {
            var { value: i } = (0, e.g)(a);
            var d = (0, e.gD)((0, e.bW)(i));
            this.s({
                endDate: d,
                endDateStr: e.N.time(d / 1000, 'YYYY-MM-dd'),
                usageTimeType: t.bu.FIXED,
                validityType: t.bt.SHOR
            });
        },
        GJ(a) {
            var { type: i } = (0, e.g)(a);
            var { validityType: d } = this;
            if (d !== i) {
                var s = {
                    validityType: i
                };
                if (i === t.bt.LONG) {
                    Object.assign(s, {
                        usageTimeType: null,
                        endDate: 0,
                        endDateStr: ''
                    });
                }
                this.s(s);
            }
        },
        GK(a) {
            var { type: i } = (0, e.g)(a);
            this.s({
                usageTimeType: i,
                validityType: t.bt.SHOR
            });
        },
        handleConfirm() {
            var { usageTimeType: a, endDate: i, validityType: d, endDateStr: s } = this;
            var T = new e.bN();
            var n = {
                validityType: d
            };
            T.add('required', d, '请选择卡券类型');
            if (d === t.bt.SHOR) {
                T.add('required', a, '请选择卡券使用时间');
                Object.assign(n, {
                    usageTimeType: a
                });
                if (a === t.bu.FIXED) {
                    T.add('required', i, '请设置固定使用时间'),
                        Object.assign(n, {
                            endDate: i,
                            endDateStr: s
                        });
                }
            }
            var r = T.validate();
            r
                ? this.$showToast({
                      title: r
                  })
                : this.t('confirm', {
                      timeConfig: n
                  });
        }
    }
});
</script>
<style>
.how {
    background: #fff;
}
.how .hox {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 1;
    padding: 0 32rpx;
}
.how .hox .hoy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9877.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    margin-right: 4rpx;
    width: 34rpx;
}
.how .bnf {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.how .bnf .bng {
    align-items: center;
    display: flex;
}
.how .bnf .bng .hoz {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.how .bnf .bng .ho0 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 12rpx;
}
.how .ho1 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 32rpx;
    width: 100%;
}
.how .ho2 {
    align-items: center;
    display: flex;
    padding: 32rpx 24rpx;
}
.how .ho2:first-child {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.how .ho2 .ho3 {
    color: #151516;
    flex-grow: 1;
    font-size: 30rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.how .ho2 .ho3 .ho4 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.how .ho2 .ho5 {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 1;
}
.how .ho2 .ho5,
.how .ho2 .ho5 .ho6 {
    align-items: center;
    display: flex;
}
.how .ho2 .ho5 .ho7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/44ef.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.jr {
    background: #fff;
    padding: 24rpx;
    width: 100%;
}
.jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
</style>
