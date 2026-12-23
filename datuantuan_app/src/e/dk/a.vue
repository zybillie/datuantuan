<template>
    <view>
        <c @close="close" closeType="inner" :styles="$appData.isAndroid && keyboardHeight ? 'top:auto;bottom:' + keyboardHeight + 'px;transform:translate(-50%,0);' : ''">
            <v class="aq4">
                <v class="aq5">{{ isModify ? '修改' : '添加' }}备注</v>
                <v class="aq6">
                    <textarea
                        disableDefaultPadding
                        fixed
                        :adjustPosition="!$appData.isAndroid"
                        @blur="changeValue"
                        @input="changeValue"
                        @keyboardheightchange="rD"
                        class="aq7"
                        :maxlength="100"
                        placeholder="最多100个字哦"
                        placeholderStyle="color: #9c9c9c"
                        :value="remark"
                    ></textarea>
                </v>
                <v @tap.native="submit" class="aq8">确认{{ isModify ? '修改' : '添加' }}</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../b4/e/a';
import a from '../bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        isModify: [2, false],
        remark: [0, '']
    },
    d: {
        keyboardHeight: 0
    },
    lifetimes: {
        attached() {
            this.submit = (0, t.t)(this.submit, 2000);
        }
    },
    m: {
        close() {
            this.t('close');
        },
        rD(e) {
            var { height: i } = (0, t.g)(e);
            if (this.keyboardHeight !== i) {
                this.s({
                    keyboardHeight: i
                });
            }
        },
        changeValue(e) {
            var i = e.detail.value;
            this.s({
                remark: e.detail.value
            });
            if (i.length > 100) {
                (0, t.h)({
                    title: '备注最多可输入100个字',
                    icon: 'none'
                });
            }
        },
        submit() {
            setTimeout(() => {
                var { remark: e } = this;
                if (e && e.length > 100) {
                    (0, t.h)({
                        title: '备注已超过100个字',
                        icon: 'none'
                    });
                } else {
                    this.t('submit', {
                        remark: e
                    });
                }
            }, 300);
        }
    }
});
</script>
<style></style>
