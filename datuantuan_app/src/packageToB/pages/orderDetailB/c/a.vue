<template>
    <view>
        <p slow @close="close" :show="show" title="采购记录">
            <scroll-view scrollY class="br4" slot="body">
                <v class="h4e">
                    <v class="mn">
                        <v class="h4g ex2">操作人</v>
                        <v class="h4g h4f">操作信息</v>
                        <v class="h4g dl_">操作时间</v>
                    </v>
                    <v class="djt" v-for="(item, index) in recordList" :key="index">
                        <v class="ex2">{{ ownSellRecord.nickname }}</v>

                        <v class="h4g h4f">{{ item.operateDesc }}</v>

                        <v class="h4g dl_">{{ item.operateAt }}</v>
                    </v>
                </v>
            </scroll-view>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        show: [2, false],
        recordList: [4, []]
    },
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.br4 .h4e::after,
.br4 .h4e::before {
    background-color: #ebebeb;
    content: ' ';
    height: 100%;
    position: absolute;
    top: 0;
    width: 1px;
}
.br4 {
    background-color: #fff;
    max-height: 1200rpx;
    overflow: scroll;
    padding: 32rpx;
}
.br4 .h4e {
    border: 1px solid #ebebeb;
    border-bottom: none;
    position: relative;
}
.br4 .h4e::after {
    right: 184rpx;
}
.br4 .h4e::before {
    left: 192rpx;
}
.br4 .h4e .mn {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.04);
    display: flex;
    font-size: 24rpx;
}
.br4 .h4e .h4f {
    flex: 1;
    word-break: break-word;
}
.br4 .h4e .h4g {
    padding: 30rpx 24rpx;
}
.br4 .h4e .djt,
.br4 .h4e .h4g {
    align-items: center;
    display: flex;
}
.br4 .h4e .djt {
    border-bottom: 1px solid #ebebeb;
    color: #151516;
    font-size: 24rpx;
    line-height: 36rpx;
}
.br4 .h4e .djt:last-child {
    margin-bottom: 20rpx;
}
.br4 .h4e .ex2 {
    overflow: hidden;
    padding: 30rpx 24rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 192rpx;
}
.br4 .h4e .dl_ {
    width: 184rpx;
}
</style>
