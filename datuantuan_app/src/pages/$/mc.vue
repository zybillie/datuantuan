<template>
    <view>
        <c showClose @close="close" :canBgClose="false" closeType="inner">
            <v class="ak3">
                <v class="t">下单需知</v>
                <v class="h1">快团团仅为一款小程序工具，不参与用户间的交易。我在此承诺，我与此团长间的采购行为系基于真实的贸易需求。</v>
                <v @tap.native="mp" class="brz">
                    <m :select="agree"></m>
                    <v class="dl">我已阅读并同意以上内容</v>
                </v>
                <v @tap.native="confirm" :class="'lm ' + (!agree ? 'b' : '')">确认</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import m from '../../e/b4/c/a';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var r = require('../../c');
var t = {
    url: '/api/ktt_gateway/user/rela/protocol/sign',
    $s: true,
    $c: true
};
(0, r.p)({
    p: {
        ownerUserNo: [0, '']
    },
    d: {
        agree: false
    },
    m: {
        close() {
            var e;
            null === (e = this.$currentPage) ||
                void 0 === e ||
                e.$eventChannel.emitPromise(332, {
                    close: true
                });
        },
        confirm: (0, r._)(function () {
            var a;
            var that = this;
            return that.agree
                ? (that.$showLoading(),
                  (0, r.f)(
                      that
                          .$baseRequest(
                              e(
                                  e({}, t),
                                  {},
                                  {
                                      data: {
                                          protoType: 1,
                                          ownerUserNo: that.ownerUserNo
                                      }
                                  }
                              )
                          )
                          .catch(r.e),
                      function (e) {
                          that.$hideLoading();
                          if (null == e ? void 0 : e.result) {
                              null === (a = that.$currentPage) ||
                                  void 0 === a ||
                                  a.$eventChannel.emitPromise(
                                      332,
                                      {
                                          confirm: true
                                      },
                                      true
                                  );
                          }
                      }
                  ))
                : that.$showToast({
                      title: '请阅读并同意以上内容'
                  });
        }),
        mp() {
            this.s({
                agree: !this.agree
            });
        }
    }
});
</script>
<style>
.ak3 {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.ak3 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
}
.ak3 .h1 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 40rpx;
    margin-top: 32rpx;
}
.ak3 .brz {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 32rpx;
}
.ak3 .brz .dl {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-left: 16rpx;
}
.ak3 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 24rpx;
    text-align: center;
    width: 100%;
}
.ak3 .lm.b {
    opacity: 0.3;
}
</style>
