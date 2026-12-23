<template>
    <view>
        <c @close="handleClose" closeType="inner">
            <v class="aq4">
                <v class="aq5">导出到邮箱</v>
                <v class="bdt">
                    <input @blur="lC" @input="lC" class="y4" placeholder="请输入邮箱地址" placeholderClass="c" type="text" :value="email" />
                </v>
                <v @tap.native="submitEmail" class="aq8">发送</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
(0, a.p)({
    p: {
        show: [2, false],
        exportUrl: [0, ''],
        exportParams: [3, {}]
    },
    d: {
        email: ''
    },
    m: {
        handleClose() {
            this.t('close');
        },
        lC(e) {
            var { value: r } = (0, a.g)(e);
            this.s({
                email: r
            });
        },
        submitEmail: (0, a._)(function () {
            var r;
            var that = this;
            var { email: s, exportUrl: i, exportParams: o } = that;
            var l = (s || '').trim().replace(/ /g, '');
            return (r = l) && r.indexOf('@') > 0
                ? (that.$showLoading(),
                  (0, a.f)(
                      that
                          .$baseRequest({
                              url: i,
                              convertToCamel: true,
                              convertRequestToSnake: false,
                              data: e(
                                  e({}, o),
                                  {},
                                  {
                                      emailAddress: l
                                  }
                              )
                          })
                          .catch(a.e),
                      function (e) {
                          that.$hideLoading();
                          if (e && e.success) {
                              that.$showToast({
                                  title: '导出成功，请到邮箱查看'
                              });
                          }
                          that.handleClose();
                      }
                  ))
                : (that.$showToast({
                      title: '请输入正确的邮箱～'
                  }),
                  void that.$errorV2({
                      name: 'amountDetail invalid email address',
                      error: {
                          message: l
                      }
                  }));
        })
    }
});
</script>
<style>
.aq4 {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    height: auto;
    padding: 48rpx 44rpx;
    width: 590rpx;
}
.aq4 .aq5 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    margin-bottom: 48rpx;
}
.aq4 .bdt {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    margin-bottom: 48rpx;
    padding: 0 24rpx;
    width: 100%;
}
.aq4 .bdt .y4 {
    color: #151516;
    height: 30rpx;
}
.aq4 .bdt .c {
    color: #9c9c9c;
}
.aq4 .aq8 {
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
