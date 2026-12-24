<template>
    <view>
        <p slow :show="show" title="转移数量">
            <v class="hwj" slot="body">
                <scroll-view scrollY class="ale">
                    <v @tap.native="select($event, { item })" class="item" :data-item="item" v-for="(item, index) in constant.getTransferSize('list')" :key="index">
                        <v class="t">
                            <text class="ka">{{ item.num }}</text>
                            <text class="dl">{{ item.desc }}</text>
                        </v>

                        <v class="gu" v-if="item.num === selectNum"></v>
                    </v>
                </scroll-view>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import a from '../../../../e/bv/e';
var t = require('../../../../c');
(0, t.p)({
    p: {
        show: [2, false],
        transferSize: [
            1,
            -1,
            function (t, e) {
                this.s({
                    selectNum: t
                });
            }
        ]
    },
    d: {
        selectNum: 20
    },
    m: {
        select(e) {
            var { selectNum: s } = this;
            var { item: a } = (0, t.g)(e);
            if (a.num !== s) {
                this.s({
                    selectNum: a.num
                });
                this.t('changeData', {
                    dataPath: 'pageData.transferSize',
                    val: a.num
                });
            }
            this.s({
                show: false
            });
        }
    }
});
</script>
<style>
.hwj {
    background: #fff;
}
.hwj .ale {
    max-height: calc(80vh - 108rpx);
    min-height: 544rpx;
}
.hwj .ale .item {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.hwj .ale .item .t .ka {
    font-size: 34rpx;
}
.hwj .ale .item .t .dl {
    color: #9c9c9c;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.hwj .ale .item .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/869a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 46rpx;
    width: 44rpx;
}
</style>
