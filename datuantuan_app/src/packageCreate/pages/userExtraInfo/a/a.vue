<template>
    <view>
        <c @close="closeDialog" :showClose="false" :styles="'transform: translate(-50%,0);top: auto; bottom: ' + keyboardHeight + 'px'">
            <v class="v2 add-custom-dialog-container" :style="'bottom: ' + cursorSpacing + 'rpx'">
                <v class="cj">{{ editingCustomItem && editingCustomItem.name ? '编辑' : '添加' }}选择项</v>
                <v class="hrf">
                    <v class="t">标题</v>
                    <v class="bvw d27">
                        <input
                            @input="Hf"
                            @keyboardheightchange="Hh"
                            class="mz"
                            maxlength="15"
                            placeholder="请输入标题，如：送货时间"
                            placeholderClass="c"
                            type="text"
                            :value="'个人主页'"
                        />
                        <v class="d9t">{{ title.length }}/15</v>
                    </v>
                </v>
                <v class="hrf">
                    <v class="t">选项</v>
                    <scroll-view scrollWithAnimation scrollY class="hrg" :scrollIntoView="'option-index-' + toViewIndex">
                        <v class="bvw d27" :id="'option-index-' + index" v-for="(item, index) in optionList" :key="index">
                            <input
                                @input="Hg"
                                @keyboardheightchange="Hh"
                                class="mz"
                                :data-index="index"
                                maxlength="15"
                                :placeholder="'选项' + (index + 1) + '，如：' + (index === 0 ? '上午10-12点' : '下午6-8点')"
                                placeholderClass="c"
                                type="text"
                                :value="item"
                            />

                            <v @tap.native="Hd($event, { index })" class="dnk" :data-index="index" v-if="optionList.length > 2"></v>
                        </v>
                    </scroll-view>
                    <v @tap.native="He" class="hrh">
                        <v class="ax3"></v>
                        <v>添加选项</v>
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
var t = require('../../../../@babel/runtime/a');
var i = require('../../../../c');
(0, i.p)({
    p: {
        editingCustomItem: [3, {}],
        editingCustomIndex: [1, 0]
    },
    d: {
        title: '',
        optionList: ['', ''],
        toViewIndex: 0,
        lastHeight: 0,
        keyboardHeight: 300,
        cursorSpacing: 0
    },
    lifetimes: {
        attached() {
            if (this.editingCustomItem && this.editingCustomItem.optionList) {
                this.s({
                    title: this.editingCustomItem.name,
                    optionList: this.editingCustomItem.optionList
                });
            }
            this.onKeyBoardChange();
        }
    },
    m: {
        closeDialog() {
            this.t('close', {
                type: i.bF.OPTION
            });
        },
        Hd(t) {
            var { index: e } = (0, i.g)(t);
            var { optionList: s } = this;
            s.splice(e, 1);
            this.s({
                optionList: s
            });
        },
        onKeyBoardChange() {
            uni.onKeyboardHeightChange((t) => {
                var { height: i } = t;
                if (i && i !== this.keyboardHeight) {
                    this.s({
                        keyboardHeight: i
                    });
                }
            });
        },
        He() {
            var { optionList: t } = this;
            if (t.length >= 50) {
                (0, i.h)({
                    title: '最多只能添加50个选项',
                    icon: 'none'
                });
            } else {
                t.push('');
                this.s({
                    optionList: t,
                    toViewIndex: t.length - 1
                });
            }
        },
        Hf(t) {
            var { value: e } = (0, i.g)(t);
            this.s({
                title: e
            });
        },
        Hg(e) {
            var { value: s, index: n } = (0, i.g)(e);
            this.s(t({}, 'optionList[' + n + ']', s));
        },
        Hh(t) {
            var { height: e = 0 } = (0, i.g)(t);
            if (e !== this.lastHeight) {
                this.s({
                    cursorSpacing: 0 === e ? e : 220,
                    lastHeight: e
                });
            }
        },
        validate() {
            var { title: t, optionList: e } = this;
            var s = t.trim();
            return s.length <= 0
                ? ((0, i.h)({
                      title: '选择项标题不能为空',
                      icon: 'none'
                  }),
                  false)
                : s.length > 15
                ? ((0, i.h)({
                      title: '标题字数超过限制',
                      icon: 'none'
                  }),
                  false)
                : e.length < 2
                ? ((0, i.h)({
                      title: '该类型自定义项下需至少有两个选项',
                      icon: 'none'
                  }),
                  false)
                : !e.some((t) => !t.trim()) ||
                  ((0, i.h)({
                      title: '选项不能为空',
                      icon: 'none'
                  }),
                  false);
        },
        submit: (0, i.t)(function () {
            var { title: t, editingCustomIndex: e, optionList: s } = this;
            if (this.validate()) {
                this.t('submit', {
                    type: i.bF.OPTION,
                    index: e,
                    name: t.trim(),
                    optionList: s
                });
            }
        })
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
    background-color: #fff;
    border-radius: 16rpx;
    bottom: 0;
    display: flex;
    flex-direction: column;
    padding: 36rpx 0 0;
    transition: all 0.4s ease-in-out;
    width: 580rpx;
}
.v2 .cj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    text-align: center;
}
.v2 .hrf {
    padding: 0 38rpx;
}
.v2 .hrf .hrg {
    background-color: #fff;
    max-height: 288rpx;
}
.v2 .hrf .hrg .bvw:first-child {
    padding-top: 0;
}
.v2 .hrf .t {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    padding: 26rpx 0 22rpx;
}
.v2 .hrf .bvw {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 22rpx 0;
    position: relative;
}
.v2 .hrf .bvw input {
    width: 400rpx;
}
.v2 .hrf .bvw .d9t {
    color: #151516;
    font-size: 28rpx;
}
.v2 .hrf .bvw .dnk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ca49.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 40rpx;
    box-sizing: initial;
    height: 40rpx;
    padding: 10rpx 20rpx;
    transform: translateX(20rpx);
    width: 40rpx;
}
.v2 .hrf .bvw .mz {
    color: #151516;
    font-size: 30rpx;
}
.v2 .hrf .bvw .c {
    color: #9c9c9c;
    font-size: 30rpx;
}
.v2 .hrf .hrh {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 32rpx;
    height: 90rpx;
}
.v2 .hrf .hrh .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/148c.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 16rpx;
    width: 36rpx;
}
.v2 .blg {
    align-items: center;
    border-top: 1rpx solid rgba(0, 0, 0, 0.1);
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
    border-right: 1rpx solid rgba(0, 0, 0, 0.1);
    color: #9c9c9c;
    flex: 1;
}
.v2 .blg .lm {
    border-radius: 0 0 16rpx 0;
    color: var(--theme-color-green, #07c160);
    flex: 1;
}
</style>
