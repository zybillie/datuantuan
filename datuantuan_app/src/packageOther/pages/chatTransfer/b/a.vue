<template>
    <view>
        <p slow :show="show" title="转移优先级">
            <v class="hwj" slot="body">
                <scroll-view scrollY class="ale">
                    <v @tap.native="select($event, { item })" class="item" :data-item="item" v-for="(item, index) in constant.getPriorityType('list')" :key="index">
                        <v class="t">{{ item.title }}</v>

                        <v class="gu" v-if="item.id === selectId"></v>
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
        priorityType: [
            1,
            -1,
            function (t, e) {
                this.s({
                    selectId: t
                });
            }
        ]
    },
    d: {
        selectId: 1
    },
    m: {
        select(e) {
            var { selectId: s } = this;
            var { item: i } = (0, t.g)(e);
            if (i.id !== s) {
                this.s({
                    selectId: i.id
                });
                this.t('changeData', {
                    dataPath: 'pageData.priorityType',
                    val: i.id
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
.hwj .ale .item .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/869a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 46rpx;
    width: 44rpx;
}
</style>
