<template>
    <view>
        <i overDialog showClose @close="close($event, { tagId: 'beHelpSellDialog' })" contentClass="lt" highLightClass="a4l" id="beHelpSellDialog" wrapClass="a4k">
            <v>
                恭喜您已经成为
                <text class="ll">{{ customA }}</text>
                {{ customB }}的帮卖团长，赶快前往帮卖吧
            </v>
            <v class="a4m">
                <v class="h" v-for="(item, index) in avatars" :key="index">
                    <a :src="item" vClass="m4"></a>
                </v>
                <v class="j">{{ nickNames }}</v>
            </v>
        </i>
    </view>
</template>

<script>
import __wtu_imp_i from '../../e/cl/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    p: {
        bizToastData: [
            3,
            {},
            function (e) {
                if (e) {
                    this.initData(e);
                }
            }
        ],
        userNo: [0, '']
    },
    lifetimes: {
        ready: (0, t._)(function () {
            var that = this;
            that.t('onConfirmCommonToast');
            var s = (0, t.k)(that.$currentPage, 'pageProperties.page_sn');
            var i = s === t.f2.page_sn || s === t.f1.page_sn;
            return (0, t.f)(
                that.$showModal({
                    title: '恭喜成为帮卖团长',
                    confirmText: i ? '知道了' : '立即帮卖',
                    showCancel: false,
                    showClose: true,
                    highlightBtn: true,
                    id: 'beHelpSellDialog'
                }),
                function (s) {
                    if (s.confirm) {
                        var { ownerInfoList: a } = that;
                        if (i) {
                            return;
                        }
                        1 === a.length
                            ? (0, t.O)({
                                  url: t.L.captain,
                                  params: {
                                      user_no: a[0].userNo
                                  }
                              })
                            : (0, t.O)({
                                  url: t.L.helpSellActivity
                              });
                    }
                    that.t('close');
                }
            );
        })
    },
    m: {
        initData(t) {
            var { ownerInfoList: s = [] } = t || {};
            var i = s.map((e) => e.avatar).slice(0, 4);
            var a = s.map((e) => e.nickName);
            var n = {
                ownerInfoList: s
            };
            var r = s.length;
            var o = s.findIndex((e) => e.userNo === this.userNo);
            var c = s[-1 === o ? 0 : o].nickName;
            if (c.length > 10) {
                c = c.substr(0, 10) + '…';
            }
            if (1 === s.length)
                Object.assign(n, {
                    customA: c,
                    customB: ''
                });
            else if (-1 !== o) {
                var l = a.splice(o, 1);
                var u = i.splice(o, 1);
                a.unshift(...l);
                i.push(...u);
                Object.assign(n, {
                    customA: c,
                    customB: '等' + r + '个团长'
                });
            } else {
                Object.assign(n, {
                    customA: '以下' + r + '个团长',
                    customB: ''
                });
            }
            this.s(
                e(
                    e({}, n),
                    {},
                    {
                        nickNames: a.join('、'),
                        avatars: i
                    }
                )
            );
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.a4k .lt {
    padding: 40rpx;
}
.a4k .a4l {
    margin: 0 40rpx 40rpx;
}
.a4k .ll {
    color: #151516;
}
.a4m {
    align-items: center;
    background-color: #f6f6f6;
    border-radius: 8rpx;
    display: flex;
    justify-content: flex-start;
    margin-top: 24rpx;
    padding: 24rpx;
}
.a4m .h {
    flex-shrink: 0;
}
.a4m .h:not(:first-child) {
    margin-left: -32rpx;
}
.a4m .h .m4 {
    border: 1px solid #fff;
    border-radius: 8rpx;
    display: block;
    height: 56rpx;
    width: 56rpx;
}
.a4m .j {
    color: #58595b;
    font-size: 28rpx;
    line-height: 64rpx;
    margin-left: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
