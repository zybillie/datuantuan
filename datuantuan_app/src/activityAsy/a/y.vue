<template>
    <view>
        <i overDialog show wxModal @cancel="cancel" @confirm="confirm" cancelText="取消" confirmText="去管理" v-if="showSupplyLimitModal">
            <v class="is">
                <v class="it">已{{ supplyCnt > cntLimit ? '超' : '达' }}可帮卖供货团长数上限</v>
                <v class="iu">
                    当前可帮卖供货团长数：
                    <text>{{ supplyCnt }}</text>
                    /{{ cntLimit }}
                </v>
                <v class="iv">管理建议：1. 删除不常帮卖的供货团长 2. 撤销长时间未通过的申请</v>
            </v>
        </i>
    </view>
</template>

<script>
import __wtu_imp_i from '../../e/cl/b';
import a from '../../e/bv/e';
var t = require('../../c');
var i = require('../$/ac');
(0, t.p)({
    b: [i.s],
    p: {
        supplyCntNum: [1, 0],
        cntLimitNum: [1, 0]
    },
    d: {},
    lifetimes: {
        attached() {
            var { cntLimitNum: t, supplyCntNum: i } = this;
            console.log('cntLimitNum', t);
            if (t > 0) {
                this.s({
                    showSupplyLimitModal: true,
                    supplyCnt: i,
                    cntLimit: t
                });
            } else {
                this.loadRelaCntWithLimit();
            }
        }
    },
    m: {
        cancel() {
            this.C();
            this.t('close');
        },
        confirm() {
            this.cancel();
            (0, t.O)({
                url: t.L.supplyerManage
            });
        }
    }
});
</script>
<style>
.is {
    text-align: center;
}
.is .it {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.is .iu {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.is .iu text {
    color: #ff6722;
}
.is .iv {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin: 32rpx auto 0;
    width: 450rpx;
}
</style>
