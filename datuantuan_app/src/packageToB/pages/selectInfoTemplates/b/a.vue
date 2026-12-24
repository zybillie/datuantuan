<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="h77">
                <v class="t">{{ dialogTitle }}</v>
                <v class="a_-">模板名称</v>
                <v class="dd y4">
                    <input @input="ahT" :maxlength="templateNameMaxLength + 10" placeholder="请输入模板名称" placeholderClass="aam" type="text" :value="templateName" />
                    <v class="d9t">{{ templateName.length || 0 }}/{{ templateNameMaxLength }}</v>
                </v>
                <v class="a_-">通知内容</v>
                <v class="dd aq7">
                    <textarea
                        @input="ahU"
                        :maxlength="templateContentMaxLength + 10"
                        placeholder="请输入通知内容，最多20个字"
                        placeholderClass="b4a"
                        :value="templateContent"
                    ></textarea>
                    <v class="d9t">{{ templateContent.length || 0 }}/{{ templateContentMaxLength }}</v>
                </v>
                <button @tap="submit" :class="'lf ' + (disabledSubmit ? 'b' : '')">{{ submitBtnText }}</button>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../c');
var e = require('../../../c');
(0, t.p)({
    p: {
        templateName: [0, ''],
        templateContent: [0, ''],
        editType: [
            1,
            e.dD.CREATE,
            function (t) {
                this.s({
                    dialogTitle: t === e.dD.CREATE ? '自定义模板' : '修改模板',
                    submitBtnText: t === e.dD.CREATE ? '添加' : '保存'
                });
            }
        ]
    },
    lifetimes: {
        attached() {
            this.ahV();
        }
    },
    d: {
        CUSTOM_TEMPLATE_EDIT_TYPE: e.dD,
        templateNameMaxLength: 15,
        templateContentMaxLength: 20,
        disabledSubmit: true,
        dialogTitle: '自定义模板',
        submitBtnText: '添加'
    },
    m: {
        ahT(e) {
            var { value: a = '' } = (0, t.g)(e);
            this.s({
                templateName: a
            });
            if (a.length > this.templateNameMaxLength) {
                (0, t.h)({
                    title: '模板名称最多输入个' + this.templateNameMaxLength + '字',
                    icon: 'none'
                });
            }
            this.ahV();
        },
        ahU(e) {
            var { value: a = '' } = (0, t.g)(e);
            this.s({
                templateContent: a
            });
            if (a.length > this.templateContentMaxLength) {
                (0, t.h)({
                    title: '模板名称最多输入个' + this.templateContentMaxLength + '字',
                    icon: 'none'
                });
            }
            this.ahV(a);
        },
        ahV: (0, t.t)(function (t) {
            var { templateContent: e = '' } = void 0 === t ? {} : t;
            var a = e || this.templateContent || '';
            this.s({
                disabledSubmit: !a.length
            });
        }, 50),
        close() {
            this.t('close');
        },
        submit() {
            var { templateName: e = '', templateContent: a = '', templateNameMaxLength: n = 15, templateContentMaxLength: i = 50 } = this;
            e.length > n
                ? (0, t.h)({
                      title: '模板名称最多输入个' + n + '字',
                      icon: 'none'
                  })
                : a.length > i
                ? (0, t.h)({
                      title: '模板名称最多输入个' + i + '字',
                      icon: 'none'
                  })
                : a.length
                ? (this.t('submit', {
                      templateName: e || '自定义模板',
                      templateContent: a
                  }),
                  this.close())
                : (0, t.h)({
                      title: '请先填写通知内容',
                      icon: 'none'
                  });
        }
    }
});
</script>
<style>
button,
button::after {
    border: none;
    margin: 0;
}
.h77 {
    background-color: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    padding: 0 32rpx;
    width: 600rpx;
}
.h77 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
    padding: 48rpx 0 32rpx;
    text-align: center;
}
.h77 .a_- {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.h77 .dd {
    margin: 16rpx 0 32rpx;
}
.h77 .dd.y4 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 80rpx;
    justify-content: space-between;
    position: relative;
}
.h77 .dd.y4 .aam {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
}
.h77 .dd.y4 input {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
    padding-left: 24rpx;
    width: 370rpx;
}
.h77 .dd.y4 .d9t {
    color: #9c9c9c;
    flex: none;
    font-size: 24rpx;
    line-height: 1;
    position: absolute;
    right: 24rpx;
    top: 50%;
    transform: translate(0, -50%);
}
.h77 .dd.aq7 {
    background: rgba(0, 0, 0, 0.03);
    padding: 20rpx 24rpx;
    position: relative;
}
.h77 .dd.aq7 .b4a {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
}
.h77 .dd.aq7 textarea {
    color: #58595b;
    font-size: 28rpx;
    height: 160rpx;
    line-height: 40rpx;
    width: 100%;
}
.h77 .dd.aq7 .d9t {
    bottom: 20rpx;
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    position: absolute;
    right: 24rpx;
}
.h77 .lf {
    background-color: var(--theme-color-green, #07c160) !important;
    border-radius: 8rpx;
    color: #fff !important;
    font-size: 34rpx;
    height: 90rpx;
    margin-bottom: 48rpx;
}
.h77 .lf.b {
    opacity: 0.3;
}
</style>
