<template>
    <view>
        <p show slow @close="close" title="运费">
            <v class="dns" slot="body">
                <v @tap.native="handleSelect($event, { expressType: item.type })" class="y_" :data-express-type="item.type" v-for="(item, index) in selectList" :key="index">
                    <v class="express-left">
                        <v class="j2">{{ item.name }}</v>
                        <v class="dl" v-if="item.desc">{{ item.desc }}</v>
                    </v>

                    <v class="vr" v-if="item.type === expressType"></v>
                </v>
                <v class="jr">
                    <v @tap.native="confirm" class="btn">{{ expressType === ACG_EXPRESS_TYPE.freight ? '下一步' : '确定' }}</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var s = require('../../../c');
(0, e.p)({
    p: {
        acgExpressInfoVo: [
            3,
            {},
            function (e) {
                if (e && e.acgExpressType) {
                    this.s({
                        expressType: e.acgExpressType
                    });
                }
            }
        ]
    },
    d: {
        selectList: [
            {
                type: s.aY.freight,
                name: '需要设置运费'
            },
            {
                type: s.aY.free,
                name: '全国包邮'
            },
            {
                type: s.aY.postage,
                name: '后续补邮',
                desc: '拼单时暂不收取运费，后续运费由团长与团员自行协商收款'
            }
        ],
        expressType: null,
        ACG_EXPRESS_TYPE: s.aY
    },
    m: {
        handleSelect(s) {
            var { expressType: p } = (0, e.g)(s);
            this.s({
                expressType: p
            });
        },
        close() {
            this.t('close');
        },
        confirm() {
            this.close();
            this.t('change', {
                acgExpressType: this.expressType
            });
        }
    }
});
</script>
<style>
.dns {
    background: #fff;
}
.dns .y_ {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    min-height: 112rpx;
    padding: 28rpx 32rpx;
}
.dns .y_ .j2 {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.dns .y_ .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.dns .y_ .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/07dd.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
.dns .jr {
    padding: 24rpx;
}
.dns .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 702rpx;
}
</style>
