<template>
    <view>
        <p slow @close="handleClose" :show="show" title="转移会话">
            <v class="a9j" slot="body">
                <scroll-view scrollY class="ale">
                    <v @tap.native="t7($event, { idx: index, item })" class="item" :data-idx="index" :data-item="item" v-for="(item, index) in csUserNoList" :key="index">
                        <v class="dy">
                            <a :src="item.avatar" vClass="a9k"></a>
                            <v class="a9l">{{ ownSellRecord.nickname }}</v>
                        </v>

                        <v class="gu" v-if="selectIdx === index"></v>
                    </v>
                </scroll-view>
                <v class="jr">
                    <v @tap.native="confirm" class="btn" :style="selectIdx === -1 ? 'opacity:0.5' : ''">确认</v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    this.init();
                }
            }
        ],
        userList: [4, []],
        hadSelectConvIdList: [4, []]
    },
    d: {
        csUserNoList: [],
        selectIdx: -1
    },
    m: {
        init: (0, t._)(function () {
            var that = this;
            that.s({
                selectIdx: -1
            });
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_chat/cs_manager/granted/role/list',
                        $e: true,
                        $c: true,
                        $s: true,
                        data: {
                            roleTypes: [2]
                        }
                    })
                    .catch(),
                function (t) {
                    var { result: s } = t;
                    var a = s && s.csManagerRoleMap ? s.csManagerRoleMap[2] : [];
                    that.s({
                        csUserNoList: a
                    });
                }
            );
        }),
        t7(e) {
            var { idx: s } = (0, t.g)(e);
            this.s({
                selectIdx: s === this.selectIdx ? -1 : s
            });
        },
        confirm: (0, t._)(function () {
            var that = this;
            var { selectIdx: s, csUserNoList: a, userList: n, hadSelectConvIdList: c } = that;
            if (!(s < 0)) {
                var r = a[s].userNo;
                return (0, t.cf)(r)
                    ? that.$showToast({
                          title: '无法将会话转移给自己',
                          icon: 'none'
                      })
                    : (0, t.G)(
                          (0, t.o)(
                              function () {
                                  return (0, t.f)(
                                      that.$baseRequest({
                                          url: '/api/ktt_chat/conv_transfer/manual_move_out_convs',
                                          $e: true,
                                          $c: true,
                                          $s: true,
                                          data: {
                                              targetCsUserNo: r,
                                              visitorUserNoList: n
                                          }
                                      }),
                                      function (s) {
                                          var { success: a } = s;
                                          return (0, t.D)(function () {
                                              if (a) {
                                                  return (0, t.f)(
                                                      (0, t.aj)({
                                                          title: '转移成功',
                                                          icon: 'none'
                                                      }),
                                                      function () {
                                                          var s = (0, t.k)(that.$currentPage, 'pageProperties.page_name');
                                                          'ktt_chat_detail' === s
                                                              ? (that.t('closePanel'),
                                                                t.J.cancel(270),
                                                                t.J.listen(270, () => {
                                                                    that.t('transferChatSuccess', {
                                                                        hadSelectConvIdList: c
                                                                    });
                                                                    t.J.cancel(270);
                                                                }),
                                                                (0, t.dy)())
                                                              : 'ktt_chat_center' === s &&
                                                                (that.t('closePanel'),
                                                                that.t('transferChatSuccess', {
                                                                    hadSelectConvIdList: c
                                                                }));
                                                      }
                                                  );
                                              }
                                          });
                                      }
                                  );
                              },
                              function () {
                                  that.$showToast({
                                      title: '转移失败，请重试',
                                      icon: 'none'
                                  });
                              }
                          )
                      );
            }
        }),
        handleClose() {
            this.t('closePanel');
        }
    }
});
</script>
<style>
.a9j {
    background: #fff;
}
.a9j .ale {
    max-height: calc(80vh - 108rpx);
    min-height: 544rpx;
}
.a9j .ale .item {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.a9j .ale .item .dy {
    display: flex;
}
.a9j .ale .item .dy .a9k {
    height: 56rpx;
    margin-right: 16rpx;
    width: 56rpx;
}
.a9j .ale .item .dy .a9l {
    max-width: 480rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.a9j .ale .item .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0e6e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 46rpx;
    width: 44rpx;
}
.a9j .jr {
    padding: 24rpx 24rpx calc(24rpx + env(safe-area-inset-bottom));
}
.a9j .jr .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 92rpx;
    justify-content: center;
}
</style>
