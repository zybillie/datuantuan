<template>
    <view>
        <c @close="close">
            <v class="hwk">
                <v class="aq5">{{ isModify ? '编辑分组' : '添加分组' }}备注</v>
                <v class="item">
                    <v class="dd">
                        <input @input="changeValue" class="y4" maxlength="50" placeholder="最多50个字哦" :value="remark" />
                    </v>
                    <v class="hwl">
                        <v class="hwm">{{ remark.length }}</v>
                        <v class="hwn">/8</v>
                    </v>
                </v>
                <v @tap.native="submit" class="aq8">确认添加</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        isModify: Boolean,
        remark: [0, '']
    },
    m: {
        close() {
            this.t('close');
        },
        changeValue(t) {
            var a = t.detail.value;
            this.s({
                remark: t.detail.value
            });
            if (a.length >= 50) {
                (0, e.h)({
                    title: '备注最多可输入50个字',
                    icon: 'none'
                });
            }
        },
        submit: (0, e.t)(function () {
            this.t('submit', {
                remark: this.remark
            });
        })
    }
});
</script>
<style>
.hwk {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 44rpx;
    width: 590rpx;
}
.hwk .item {
    border-bottom: 1rpx solid #ececec;
    display: flex;
    flex-direction: row;
    padding-bottom: 46rpx;
    padding-top: 38rpx;
    width: 100%;
}
.hwk .item .dd {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    flex-grow: 1;
    padding-bottom: 24rpx;
}
.hwk .item .dd .y4 {
    color: #9c9c9c;
    font-size: 32rpx;
    max-width: 436rpx;
}
.hwk .item .hwl {
    display: flex;
    flex-direction: row;
    font-size: 28rpx;
    font-weight: 400;
    height: 50rpx;
    justify-content: flex-end;
    line-height: 50rpx;
    width: 90rpx;
}
.hwk .item .hwl .hwm {
    color: #58595b;
}
.hwk .item .hwl .hwn {
    color: #9c9c9c;
}
.hwk .aq8 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 502rpx;
}
</style>
