<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="hxy">
                <v class="t">{{ '个人主页' }}</v>
                <v class="dsc">
                    <input @input="lC" class="y4" maxlength="15" placeholder="输入收款码名称" placeholderClass="c" type="text" :value="inputValue" />
                    <v class="y5">{{ inputValue.length }}/15</v>
                </v>
                <v @tap.native="confirm" class="lm">{{ confirmText }}</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
var t = require('../../../../c');
(0, t.p)({
    p: {
        codeName: [0, '']
    },
    d: {
        inputValue: ''
    },
    attached: (0, t._)(function () {
        var that = this;
        var { codeName: i } = that;
        if (i) {
            that.s({
                title: '修改收款码名称',
                confirmText: '确认修改',
                inputValue: i
            });
        } else {
            that.s({
                title: '新增收款码',
                confirmText: '确认新增'
            });
        }
        return (0, t.f)();
    }),
    m: {
        close() {
            this.t('close');
        },
        lC(t) {
            var e = t.detail.value;
            this.s({
                inputValue: e
            });
        },
        confirm: (0, t._)(function () {
            var that = this;
            if (!that.locking) {
                that.locking = true;
                var { inputValue: i } = that;
                return i
                    ? (that.t('confirm', {
                          codeName: i
                      }),
                      setTimeout(() => {
                          that.locking = false;
                      }, 1000),
                      (0, t.f)())
                    : (that.$showToast({
                          title: '请输入收款码名称'
                      }),
                      void (that.locking = false));
            }
        })
    }
});
</script>
<style>
.hxy {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    height: auto;
    padding: 48rpx 44rpx;
    width: 590rpx;
}
.hxy .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
}
.hxy .dsc,
.hxy .t {
    margin-bottom: 48rpx;
}
.hxy .dsc {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    padding: 0 24rpx;
    position: relative;
    width: 100%;
}
.hxy .dsc .y4 {
    color: #58595b;
    height: 30rpx;
}
.hxy .dsc .c {
    color: #9c9c9c;
}
.hxy .dsc .y5 {
    color: #9c9c9c;
    font-size: 26rpx;
    position: absolute;
    right: 24rpx;
}
.hxy .lm {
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
