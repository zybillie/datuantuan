<template>
    <view>
        <c useDefaultBg @close="closeDialog" :showClose="false">
            <v class="v2 add-custom-dialog-container">
                <v class="cj">{{ editingCustomItem && editingCustomItem.name ? '编辑' : '添加' }}上传图片项</v>
                <v class="ak3">
                    <v class="blf d27">
                        <input
                            @input="handleInput"
                            class="mz"
                            cursorSpacing="50"
                            maxlength="15"
                            placeholder="请输入名称，如集赞截图"
                            placeholderClass="c"
                            type="text"
                            :value="content"
                        />
                        <v class="d9t">{{ content.length }}/15</v>
                    </v>
                    <v @tap.native="Hi" class="blf hri">
                        <v :class="'ld ' + (isHidden ? '' : 'lz')"></v>
                        <v class="brf">在跟团记录中公开图片</v>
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
        editingCustomIndex: [1, 0]
    },
    d: {
        content: '',
        isHidden: true
    },
    lifetimes: {
        attached() {
            if (this.editingCustomItem && this.editingCustomItem.name) {
                var { name: t, isHidden: i } = this.editingCustomItem;
                this.s({
                    content: t,
                    isHidden: i
                });
            }
        }
    },
    m: {
        closeDialog() {
            this.t('close', {
                type: t.bF.PICTURE
            });
        },
        handleInput(t) {
            this.s({
                content: t.detail.value
            });
        },
        Hi() {
            this.s({
                isHidden: !this.isHidden
            });
        },
        submit: (0, t.t)(function () {
            if (this.validate()) {
                var { editingCustomIndex: i, content: e, isHidden: n } = this;
                this.t('submit', {
                    index: i,
                    name: e.trim(),
                    isHidden: n,
                    type: t.bF.PICTURE
                });
            }
        }),
        validate() {
            var { content: i } = this;
            var e = i.trim();
            return e.length <= 0
                ? ((0, t.h)({
                      title: '名称不能为空',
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
.v2 .ak3 {
    padding: 24rpx 44rpx 40rpx;
}
.v2 .blf {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 24rpx 0;
}
.v2 .blf .d9t {
    color: #151516;
    font-size: 28rpx;
}
.v2 .blf .mz {
    color: #151516;
    font-size: 30rpx;
    width: 400rpx;
}
.v2 .blf .c {
    color: #9c9c9c;
    font-size: 32rpx;
}
.v2 .blf + .blf {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.v2 .blg {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
    display: flex;
    font-size: 34rpx;
    height: 92rpx;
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
    display: flex;
    justify-content: flex-start;
}
.v2 .hri .ld {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/552a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 36rpx 36rpx;
    height: 40rpx;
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
</style>
