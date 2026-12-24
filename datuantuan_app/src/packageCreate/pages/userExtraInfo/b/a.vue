<template>
    <view>
        <c useDefaultBg @close="closeDialog" :showClose="false">
            <v class="v2 add-custom-dialog-container">
                <v class="cj">{{ editingCustomItem && editingCustomItem.name ? '编辑' : '添加' }}填写项</v>
                <v class="ak3">
                    <v class="blf d27">
                        <input @input="handleInput" class="mz" cursorSpacing="50" maxlength="15" placeholder="请输入填写项" placeholderClass="c" type="text" :value="content" />
                        <v class="d9t">{{ content.length }}/15</v>
                    </v>
                    <v @tap.native="Hi" :class="'blf hri ' + (isEdit ? 'ab' : '')" v-if="canEditType">
                        <v :class="'ld ' + (isNumberInput ? 'lz' : '')"></v>
                        <v class="brf">用户填写时只能输入数字</v>
                    </v>
                </v>
                <v class="blg">
                    <button @tap="closeDialog" class="u6">取消</button>
                    <button @tap="submit" class="lm">确认</button>
                </v>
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
        editingCustomItem: [3, {}],
        editingCustomIndex: [1, 0],
        canEditType: [2, true]
    },
    d: {
        content: '',
        isNumberInput: false,
        isEdit: false
    },
    lifetimes: {
        attached() {
            var { editingCustomItem: i } = this;
            if (i && i.name) {
                var { type: e, name: n } = i;
                this.s({
                    isEdit: true,
                    isNumberInput: [t.bF.NUMBER_FILL_IN, t.bF.SIGN_UP_CODE].indexOf(e) > -1,
                    content: n
                });
            }
        }
    },
    m: {
        closeDialog() {
            this.t('close', {
                type: t.bF.FILL_IN
            });
        },
        handleInput(t) {
            this.s({
                content: t.detail.value
            });
        },
        submit: (0, t.t)(function () {
            if (this.validate()) {
                this.t('submit', {
                    index: this.editingCustomIndex,
                    name: this.content.trim(),
                    type: this.isNumberInput ? t.bF.NUMBER_FILL_IN : t.bF.FILL_IN
                });
            }
        }),
        validate() {
            var { content: i } = this;
            var e = i.trim();
            return e.length <= 0
                ? ((0, t.h)({
                      title: '自定义项不能为空',
                      icon: 'none'
                  }),
                  false)
                : !(
                      e.length > 15 &&
                      ((0, t.h)({
                          title: '字数超过限制',
                          icon: 'none'
                      }),
                      1)
                  );
        },
        Hi() {
            this.isEdit ||
                this.s({
                    isNumberInput: !this.isNumberInput
                });
        }
    }
});
</script>
<style>
button,
button::after {
    border: none;
    border-radius: 0;
}
.v2 {
    display: flex;
    flex-direction: column;
    padding: 36rpx 0 0;
}
.v2 .cj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    text-align: center;
}
.v2 .blf {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    margin: 24rpx 44rpx 0;
    padding: 24rpx 0 8rpx;
}
.v2 .blf .d9t {
    color: #151516;
    font-size: 28rpx;
}
.v2 .blf .mz {
    color: #151516;
    font-size: 30rpx;
}
.v2 .blf .c {
    color: #9c9c9c;
    font-size: 32rpx;
}
.v2 .blg {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
    display: flex;
    font-size: 34rpx;
    height: 92rpx;
    margin-top: 46rpx;
    width: 100%;
}
.v2 .blg button {
    background-color: #fff;
    font-size: 34rpx;
    height: 90rpx;
}
.v2 .blg .u6 {
    border-radius: 0 0 0 16rpx;
    border-right: 1px solid rgba(0, 0, 0, 0.1);
    color: #9c9c9c;
    flex: 1;
}
.v2 .blg .lm {
    border-radius: 0 0 16rpx 0;
    color: var(--theme-color-green, #07c160);
    flex: 1;
}
.v2 .hri {
    align-items: center;
    border-bottom: 0;
    display: flex;
    justify-content: flex-start;
    line-height: 1;
    margin-top: 10rpx;
}
.v2 .hri .ld {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/552a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 16rpx;
    width: 36rpx;
}
.v2 .hri .ld.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/49af.png.slim.png');
}
.v2 .hri .brf {
    color: #58595b;
    font-size: 28rpx;
}
.v2 .hri.ab {
    opacity: 0.5;
}
</style>
