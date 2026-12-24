<template>
    <view>
        <c :showClose="false" v-if="showDialog">
            <v class="dnb">
                <v class="dnc">{{ editLabel }}{{ specLabel }}</v>
                <v class="ak3">
                    <v class="lj">规格名称</v>
                    <input
                        focus
                        @blur="handleStandardBlur"
                        @input="L"
                        class="y4"
                        :cursorSpacing="104"
                        :data-maxlength="30"
                        data-path="inputValue"
                        :placeholder="'请输入' + specLabel + '名称'"
                        placeholderClass="aam"
                        :value="inputValue"
                    />
                </v>
                <v class="dnd" v-if="showEditWarning">修改后，当前规格详细信息需重新填写</v>
                <v class="dne">
                    <v @tap.native="handleClose" class="btn u6">取消</v>
                    <v @tap.native="handleConfirm" class="btn lm">保存</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
var t = require('../../../c');
(0, t.p)({
    b: [t.s],
    p: {
        showDialog: [
            2,
            false,
            function (t) {
                if (t) {
                    this.s({
                        inputValue: this.defaultValue || ''
                    });
                }
            }
        ],
        showEditWarning: [2, false],
        defaultValue: [
            0,
            '',
            function (t) {
                this.s({
                    inputValue: t
                });
            }
        ],
        isSpecAttr: [
            2,
            false,
            function (t) {
                this.s({
                    specLabel: t ? '具体规格' : '规格'
                });
            }
        ],
        isEdit: [
            2,
            false,
            function (t) {
                this.s({
                    editLabel: t ? '修改' : '添加'
                });
            }
        ]
    },
    d: {
        specLabel: '规格',
        editLabel: '添加',
        inputValue: ''
    },
    m: {
        handleConfirm: (0, t.bV)(function () {
            var { specLabel: t } = this;
            var { inputValue: i = '' } = this;
            (i = i.trim())
                ? (this.t('confirm', {
                      value: i
                  }),
                  this.handleClose())
                : this.$showToast({
                      title: '请输入' + t + '名称'
                  });
        }, 100),
        handleClose() {
            this.t('close');
        }
    }
});
</script>
<style>
.dnb {
    background: #fff;
    border-radius: 16rpx;
    width: 580rpx;
}
.dnb .dnc {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
    padding: 48rpx 0 30rpx;
    text-align: center;
}
.dnb .aam {
    color: #9c9c9c;
}
.dnb .dnd::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/468b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 26rpx;
    margin-right: 6rpx;
    width: 26rpx;
}
.dnb .dnd {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 20rpx;
    padding: 0 40rpx;
}
.dnb .dne {
    display: flex;
    margin-top: 48rpx;
}
.dnb .btn {
    font-size: 34rpx;
    height: 112rpx;
    line-height: 112rpx;
    text-align: center;
    width: 290rpx;
}
.dnb .lm {
    box-shadow: -2rpx -2rpx 0 0 rgba(0, 0, 0, 0.039);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.dnb .u6 {
    box-shadow: 0-2rpx 0 0 rgba(0, 0, 0, 0.039);
    color: #9c9c9c;
}
.dnb .ak3 {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 44rpx;
    margin: 0 40rpx;
}
.dnb .ak3 .lj {
    color: #151516;
    flex-shrink: 0;
    min-width: 154rpx;
    white-space: nowrap;
}
.dnb .ak3 .y4 {
    color: #58595b;
    flex: 1;
    width: 300rpx;
}
</style>
