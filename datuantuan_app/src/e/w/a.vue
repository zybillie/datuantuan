<template>
    <view>
        <p slow @close="close" :show="show" title="请选择关闭原因">
            <v class="vo" slot="body">
                <v class="hqv">
                    <v class="vp">
                        <v @tap.native.stop.prevent="n3($event, { item })" class="vq" :data-item="item" v-for="(item, index) in reasonList" :key="index">
                            <v class="reason-desc">{{ item.desc }}</v>

                            <v class="vr" v-if="item.id === selectedReason.id"></v>
                        </v>
                    </v>
                    <v class="vs">
                        订单关闭后
                        <text class="lz">无法恢复</text>
                        ，你可以重新下单购买
                    </v>
                    <v class="vt">
                        <v @tap.native.stop.prevent="handleConfirm" class="lm">确认关闭订单</v>
                    </v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../b7/c';
import t from '../b4/a/a';
import a from '../bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    p: {
        show: [2, false]
    },
    d: {
        reasonList: [
            {
                id: 1,
                desc: '收货地址或手机号码填错了'
            },
            {
                id: 2,
                desc: '忘记支付密码/余额不足'
            },
            {
                id: 3,
                desc: '无法正常支付'
            },
            {
                id: 4,
                desc: '买错了/不想买了'
            },
            {
                id: 5,
                desc: '其他原因'
            }
        ],
        selectedReason: {
            id: ''
        }
    },
    m: {
        close() {
            this.t('close');
        },
        n3(s) {
            var { item: i } = (0, e.g)(s);
            this.s({
                selectedReason: i
            });
        },
        handleConfirm() {
            var { selectedReason: s } = this;
            if (s.id) {
                this.t('confirm', {
                    reason: s
                });
            } else {
                (0, e.h)({
                    title: '请选择原因'
                });
            }
        }
    }
});
</script>
<style></style>
