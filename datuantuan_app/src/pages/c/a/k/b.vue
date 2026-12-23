<template>
    <view>
        <v @tap.native="aef($event, { path: 'show' })" class="h_j" data-path="show">
            <v class="left">
                <g externalClass="lj" src="https://promotion.pddpic.com/promo/ktt/wx/be89.png.slim.png"></g>
                <v class="_w"></v>
                <v class="dd">{{ guaranteeSummary }}</v>
            </v>
            <v class="ev"></v>
        </v>
        <p showClose @close="aef($event, { path: 'show' })" data-path="show" :show="show" title="服务保障">
            <v class="hqv" slot="body">
                <v class="blb">特色保障</v>
                <g
                    @tap.native="aef($event, { path: 'showStartPromisePanel' })"
                    data-path="showStartPromisePanel"
                    externalClass="h_k"
                    src="https://promotion.pddpic.com/promo/ktt/wx/c94a.png.slim.png"
                ></g>
                <v class="blb">团长保障</v>
                <v class="h_l">
                    <v @tap.native="aee($event, { valueId: item.valueId })" class="h_m" :data-value-id="item.valueId" v-for="(item, index) in guaranteeList" :key="index">
                        <v class="bnq">
                            <g externalClass="gp" :src="item.icon"></g>
                        </v>

                        <v class="gr">
                            <v class="b11">
                                <v class="h_n">{{ item.promiseShowName }}</v>
                                <v class="ev" v-if="item.hasEntry"></v>
                            </v>
                            <v class="abi">{{ item.promiseShowContent }}</v>
                        </v>
                    </v>
                </v>
                <t></t>
            </v>
        </p>
        <ot @close="aef($event, { path: 'showStartPromisePanel' })" data-path="showStartPromisePanel" :show="showStartPromisePanel"></ot>
    </view>
</template>

<script>
import __wtu_imp_p from '../../../../e/b7/c';
import __wtu_imp_t from '../../../../e/b4/a/a';
import ot from '../../../$/el';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var o = require('../../../../@babel/runtime/a');
var p = require('../../../../c');
var t = {
    100101: {
        promiseShowName: '24小时内发货',
        promiseShowContent: '消费者下单后24小时内发货',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/6c65.png.slim.png'
    },
    100102: {
        promiseShowName: '48小时内发货',
        promiseShowContent: '消费者下单后48小时内发货',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/6c65.png.slim.png'
    },
    100103: {
        promiseShowName: '72小时内发货',
        promiseShowContent: '消费者下单后72小时内发货',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/6c65.png.slim.png'
    },
    100104: {
        promiseShowName: '7天内发货',
        promiseShowContent: '消费者下单后7天内发货',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/6c65.png.slim.png'
    },
    100105: {
        promiseShowName: '5天内发货',
        promiseShowContent: '消费者下单后5天内发货',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/6c65.png.slim.png'
    },
    100106: {
        promiseShowName: '10天内发货',
        promiseShowContent: '消费者下单后10天内发货',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/6c65.png.slim.png'
    },
    100107: {
        promiseShowName: '15天内发货',
        promiseShowContent: '消费者下单后15天内发货',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/6c65.png.slim.png'
    },
    100201: {
        promiseShowName: '24小时售后',
        promiseShowContent: '帮卖团长同意售后后，在24小时内同意或拒绝售后',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/5464.png.slim.png'
    },
    100202: {
        promiseShowName: '48小时内售后',
        promiseShowContent: '帮卖团长同意售后后，在48小时内同意或拒绝售后',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/5464.png.slim.png'
    },
    100203: {
        promiseShowName: '72小时内售后',
        promiseShowContent: '帮卖团长同意售后后，在72小时内同意或拒绝售后',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/5464.png.slim.png'
    },
    100301: {
        promiseShowName: '全场包邮',
        promiseShowContent: '本团所有商品包邮（偏远地区除外）',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/a031.png.slim.png'
    },
    100302: {
        promiseShowName: '顺丰包邮',
        promiseShowContent: '承诺指定区域“顺丰包邮”',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/a031.png.slim.png'
    },
    100402: {
        promiseShowName: '7天无理由退货',
        promiseShowContent: '收货后不满意，不影响二次售后情况下，允许退货退款',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/0cdc.png.slim.png'
    },
    100501: {
        promiseShowName: '假一赔四',
        promiseShowContent: '若买家收到商品是假冒品牌，需支付4倍现金赔偿',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/5464.png.slim.png'
    },
    100601: {
        promiseShowName: '品质保障',
        promiseShowContent: '品质优选，品牌授权保障',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/6d32.png.slim.png'
    },
    100701: {
        promiseShowName: '支持退款',
        promiseShowContent: '商品未发货前支持无理由退款',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/5464.png.slim.png'
    },
    100801: {
        promiseShowName: '退货包运费',
        promiseShowContent: '因商品质量问题造成买家退货包运费',
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/6d32.png.slim.png'
    }
};
(0, p.p)({
    p: {
        servicePromiseInfo: [
            3,
            {},
            function (o) {
                var { starServicePromiseInfo: p = {} } = o || {};
                var i = (p.promiseInfoVOList || []).map((o) => {
                    var { valueId: p } = o;
                    o.icon = t[p].icon;
                    o.hasEntry = 100601 === p;
                    return o;
                });
                var m = i.reduce((o, p, t) => o + (t ? '· ' : '') + p.promiseShowName + ' ', '');
                this.s({
                    guaranteeList: i,
                    guaranteeSummary: m
                });
            }
        ],
        collectionActivityNo: [0, ''],
        captainData: [3, {}]
    },
    d: {
        guaranteeList: [],
        guaranteeSummary: '',
        authDocType: 100601,
        show: false,
        showStartPromisePanel: false
    },
    m: {
        aee(o) {
            var { valueId: t } = (0, p.g)(o);
            var { authDocType: i, collectionActivityNo: m, captainData: n } = this;
            if (t === i) {
                (0, p.O)({
                    url: p.L.authorizationDocument,
                    params: {
                        collection_activity_no: m,
                        nick_name: n.userName
                    }
                });
            }
        },
        aef(t) {
            var { path: i } = (0, p.g)(t);
            this.s(o({}, i, !this[i]));
        }
    }
});
</script>
<style>
.h_j {
    background: #fef6e1;
    border-radius: 4px;
    justify-content: space-between;
    margin-bottom: 16rpx;
    padding: 18rpx 24rpx;
}
.h_j,
.left {
    align-items: center;
    display: flex;
}
.lj {
    height: 28rpx;
    width: 172rpx;
}
._w {
    background: #fa8100;
    height: 20rpx;
    margin: 0 16rpx;
    opacity: 0.4;
    width: 2rpx;
}
.dd {
    color: #7e3d00;
    font-size: 24rpx;
    line-height: 1;
    max-width: 392rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e6a2.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 24rpx;
}
.hqv {
    background-color: #fff;
    padding: 40rpx 32rpx 100rpx;
}
.hqv .blb {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.hqv .h_k {
    display: block;
    height: 136rpx;
    margin: 24rpx 0 40rpx;
    width: 100%;
}
.hqv .h_l {
    margin-top: 24rpx;
}
.hqv .h_m {
    align-items: center;
    display: flex;
    padding-bottom: 46rpx;
}
.hqv .h_m:last-child {
    padding-bottom: 0;
}
.hqv .gp {
    display: block;
    height: 48rpx;
    width: 48rpx;
}
.hqv .bnq {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    display: flex;
    height: 72rpx;
    justify-content: center;
    width: 72rpx;
}
.hqv .gr {
    margin-left: 20rpx;
}
.hqv .b11 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.hqv .b11 .h_n {
    margin-right: 8rpx;
}
.hqv .abi {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
}
</style>
