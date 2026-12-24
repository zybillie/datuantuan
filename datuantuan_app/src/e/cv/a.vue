<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="af-">
                <v class="t">修改团内昵称</v>
                <v class="ah4">
                    <input
                        @blur="L"
                        @input="handleStandardBlur"
                        class="ans"
                        :data-maxlength="8"
                        data-maxlength-message="最多不能超过8个字"
                        data-path="inputValue"
                        placeholder="请输入团内昵称"
                        placeholderStyle="color:#9c9c9c"
                        :value="inputValue"
                    />
                    <text>{{ inputValue.length }}/8</text>
                </v>
                <v @tap.native="handleSubmit" class="btn">确定</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../b4/e/a';
import __wtu_imp_a from '../bv/e';
var t = require('../../c');
(0, t.p)({
    b: [t.s],
    p: {
        nickname: [
            0,
            '',
            function (t) {
                this.s({
                    inputValue: t
                });
            }
        ],
        activityNo: [0, '']
    },
    d: {
        inputValue: ''
    },
    lifetimes: {
        attached() {}
    },
    m: {
        validateAcgGroup() {
            var { inputValue: i } = this;
            var a = new t.bN();
            a.add('required', i, '请输入团内昵称');
            a.add('maxLength', i, 8, '团内昵称不能超过8个字');
            var e = a.validate();
            return (
                !e ||
                (this.$showToast({
                    title: e
                }),
                false)
            );
        },
        handleSubmit: (0, t.bM)(
            (0, t._)(function () {
                var that = this;
                var { activityNo: a, inputValue: e } = that;
                if (that.validateAcgGroup()) {
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/acg/activity_customer/modify_exclusive_nick_name',
                                $c: true,
                                noRequestLog: true,
                                data: {
                                    activity_no: a,
                                    exclusive_nick_name: e
                                }
                            })
                            .catch(t.e),
                        function (t) {
                            if (null == t ? void 0 : t.success) {
                                that.t('modify', {
                                    nickname: e
                                });
                            }
                        }
                    );
                }
            })
        ),
        close() {
            this.t('close');
        }
    }
});
</script>
<style></style>
