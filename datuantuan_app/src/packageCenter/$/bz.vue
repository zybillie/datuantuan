<template>
    <view>
        <p slow @close="handleClose" :show="show" title="切换店铺营业状态">
            <v class="rs" slot="body">
                <v class="br4">
                    <v @tap.native="aeV($event, { value: MALL_STATUS.ACTIVE })" class="rt" :data-value="MALL_STATUS.ACTIVE">
                        <m :select="status === MALL_STATUS.ACTIVE"></m>
                        <v class="ru">
                            <v class="lj">开始营业</v>
                            <v class="dl">团长主页将显示店铺入口</v>
                        </v>
                    </v>
                    <v @tap.native="aeV($event, { value: MALL_STATUS.PAUSED })" class="rt" :data-value="MALL_STATUS.PAUSED">
                        <m :select="status === MALL_STATUS.PAUSED"></m>
                        <v class="ru">
                            <v class="lj">暂停营业</v>
                            <v class="dl">团长主页将隐藏店铺入口</v>
                        </v>
                    </v>
                </v>
                <v class="rv">
                    <v class="rw">
                        <v @tap.native="setMallBizStatus" class="lm">确定</v>
                    </v>
                    <t></t>
                </v>
                <t deltaHeight="138"></t>
            </v>
        </p>
        <an id="_wxModal"></an>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import m from '../../e/b4/c/a';
import an from '../../e/ep/b';
import __wtu_imp_t from '../../e/b4/a/a';
import a from '../../e/bv/e';
var t = require('../../c');
var s = require('./gs.js');
(0, t.p)({
    p: {
        show: [2, false],
        mallBizStatus: [
            1,
            s.M.ACTIVE,
            function (t) {
                this.s({
                    status: t
                });
            }
        ]
    },
    d: {
        MALL_STATUS: s.M,
        status: s.M.ACTIVE
    },
    m: {
        handleClose() {
            this.t('close');
        },
        aeV(s) {
            var { value: a } = (0, t.g)(s);
            this.s({
                status: a
            });
        },
        setMallBizStatus: (0, t._)(function () {
            var that = this;
            var { status: e, mallBizStatus: i } = that;
            var n = true;
            return (0, t.d)(
                function () {
                    if (e === s.M.PAUSED) {
                        return (0, t.f)(
                            that.$showModal({
                                title: '确定切换为“暂停营业”吗？',
                                content: '暂停营业后，团长主页和团购详情页将隐藏店铺入口，团员不可查看店铺',
                                cancelText: '暂不切换',
                                confirmText: '确定'
                            }),
                            function (t) {
                                n = (t || {}).confirm;
                            }
                        );
                    }
                },
                function () {
                    if (n) {
                        var u = true;
                        return (0, t.d)(
                            function () {
                                if (e !== i) {
                                    return (0, t.f)(
                                        (0, t.ct)({
                                            data: {
                                                mallBizStatus: e
                                            }
                                        }).catch((t) => {
                                            that.$showToast({
                                                title: t.errorMsg || '网络异常，请稍后重试'
                                            });
                                        }),
                                        function (t) {
                                            u = t;
                                        }
                                    );
                                }
                            },
                            function () {
                                if (u) {
                                    that.$showToast({
                                        title: '店铺已' + (e === s.M.PAUSED ? '暂停' : '开始') + '营业'
                                    });
                                    that.t('succeed', {
                                        status: e
                                    });
                                    that.handleClose();
                                }
                            }
                        );
                    }
                }
            );
        })
    }
});
</script>
<style>
.rs {
    background-color: #fff;
    height: 704rpx;
    position: relative;
    width: 750rpx;
}
.rs .rt {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 132rpx;
    line-height: 1;
    padding: 32rpx;
}
.rs .rt .ru {
    margin-left: 24rpx;
}
.rs .rt .ru .lj {
    color: #151516;
    font-size: 30rpx;
}
.rs .rt .ru .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 12rpx;
}
.rs .rv {
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
}
.rs .rv .rw {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.rs .rv .rw .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
