<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="aq4">
                <v class="aq5">邮箱地址</v>
                <v class="bdt">
                    <input @input="lC" class="y4" placeholder="请输入邮箱地址" placeholderClass="c" type="text" :value="emailValue" />
                </v>
                <v class="hci" v-if="postData.warningTip">{{ postData.warningTip }}</v>
                <v @tap.native="send" class="aq8">发送</v>
                <v class="blh" v-if="lastEmailDownloadUrl">
                    无法收到邮件？点击此处
                    <v @tap.native.stop.prevent="T" class="bli">复制下载链接</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var a = require('../../../c');
(0, t.p)({
    b: [t.af],
    p: {
        activityNo: [0, ''],
        fileType: [1, a.aD.ORDER],
        orderExportFilterCondition: [
            3,
            {
                startDate: (0, a.cn)(),
                endDate: 0,
                isSelectOrderSn: false,
                startOrderSn: '',
                endOrderSn: '',
                conditionList: []
            }
        ],
        postData: [3, {}]
    },
    d: {
        emailValue: '',
        endDate: 0
    },
    attached: (0, t._)(function () {
        var that = this;
        return (0, t.f)((0, t.ah)().catch(t.e), function (t) {
            if (t && t.emailAddress) {
                that.s({
                    emailValue: t.emailAddress
                });
            }
            that.endDate ||
                that.s({
                    endDate: new Date().getTime() + 86400000
                });
            var i = a.cB[that.fileType];
            if (i) {
                that.P(i);
            }
        });
    }),
    m: {
        close() {
            this.t('close');
        },
        lC(e) {
            var t = e.detail.value;
            this.s({
                emailValue: t
            });
        },
        send: (0, t._)(function () {
            var that = this;
            var { emailValue: r, activityNo: s, fileType: n, orderExportFilterCondition: d, postData: o } = that;
            var { startDate: c, endDate: l, isSelectOrderSn: u, startOrderSn: D, endOrderSn: O, conditionList: f } = d;
            var m = (0, a.aB)(f);
            var p = {};
            Object.assign(
                p,
                e({}, m),
                u
                    ? {
                          participateNoStart: D,
                          participateNoEnd: O
                      }
                    : {}
            );
            var E;
            var S = (r || '').trim().replace(/ /g, '');
            if (!((E = S) && E.indexOf('@') > 0)) {
                that.$showToast({
                    title: '邮箱格式不正确！'
                });
                return void that.$error({
                    msg: 'invalid email address',
                    e: new Error(),
                    data: {
                        message: S
                    }
                });
            }
            that.$showLoading({
                title: '发送中'
            });
            var v = [a.aD.EXPRESS, a.aD.GOODS_LOGISTICS_TEMPLATE].includes(n);
            var g = {
                emailAddress: S,
                fileType: n,
                activityNo: s
            };
            var h = a.cD;
            n === a.aD.MENTION_ORDER ? (h = a.cE) : v ? (h = a.cF) : n === a.aD.GOODS ? (h = a.cG) : n === a.aD.MENTION_GOODS && (h = a.cH);
            v
                ? Object.assign(
                      g,
                      e(
                          {
                              startDate: 0
                          },
                          o
                      )
                  )
                : Object.assign(
                      g,
                      e(
                          {
                              startDate: c,
                              endDate: l
                          },
                          p
                      )
                  );
            return (0, t.G)(
                (0, t.o)(
                    function () {
                        var r = {
                            success: false
                        };
                        return (0, t.d)(
                            function () {
                                return n === a.aD.ORDER
                                    ? (0, t.f)(
                                          (0, a.cC)({
                                              data: e(
                                                  e(e({}, o), p),
                                                  {},
                                                  {
                                                      emailAddress: S
                                                  }
                                              )
                                          }),
                                          function (e) {
                                              r = e;
                                          }
                                      )
                                    : (0, t.f)(
                                          that.$baseRequest(
                                              e(
                                                  e({}, h),
                                                  {},
                                                  {
                                                      data: g
                                                  }
                                              )
                                          ),
                                          function (e) {
                                              r = e;
                                          }
                                      );
                            },
                            function () {
                                that.$hideLoading();
                                r && r.success
                                    ? (that.$showToast({
                                          title: '操作成功，正在导出到邮箱'
                                      }),
                                      that.close(),
                                      setTimeout(() => {
                                          that.t('hideExportOrderInfoPanel');
                                      }, 500))
                                    : that.$error({
                                          msg: 'send email fail',
                                          e: new Error(),
                                          data: {
                                              message: S
                                          }
                                      });
                            }
                        );
                    },
                    function (e) {
                        that.$hideLoading();
                        that.$error({
                            msg: 'invalid email address',
                            e: e
                        });
                    }
                )
            );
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
.aq4 .hci {
    color: #ff6722;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 16rpx;
    width: 100%;
}
.aq4 .aq8 {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    margin-top: 32rpx;
    width: 502rpx;
}
.aq4 .aq8,
.aq4 .blh {
    align-items: center;
    display: flex;
    justify-content: center;
}
.aq4 .blh {
    color: #58595b;
    font-size: 26rpx;
    margin-top: 24rpx;
    width: 100%;
}
.aq4 .blh .bli {
    color: var(--theme-color-green, #07c160);
    margin-left: 6rpx;
}
</style>
