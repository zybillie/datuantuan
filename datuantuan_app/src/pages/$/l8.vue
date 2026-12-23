<template>
    <view>
        <v class="bqs">
            <v class="bqt">
                <g externalClass="bqu" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/f84e5c.png.slim.png"></g>
                <v class="bqv">
                    <v class="bqw">
                        <block v-if="realNameCardInfo.idCardName">{{ realNameCardInfo.idCardName }}，{{ realNameCardInfo.idCardNo }}</block>
                        <block v-else>实名信息</block>
                    </v>
                    <v :class="'bqx ' + (realNameCardInfo.idCardName ? 'bqy' : '')">相关法律法规要求，购买无人机需填写实名信息</v>
                </v>
            </v>
            <v @tap.native="handleFillTap" class="bqz" v-if="!realNameCardInfo.idCardName">填写</v>
        </v>
        <root-portal v-if="showDialog">
            <c @close="handleCloseDialog" closeType="inner">
                <v class="bq0">
                    <v class="cj">填写实名信息</v>
                    <v class="bq1">相关法律法规要求，购买无人机需填写实名信息</v>
                    <v class="bq2">
                        <v class="bq3">
                            <v class="bq4">真实姓名</v>
                            <input
                                @blur="handleStandardBlur"
                                @input="L"
                                class="bq5"
                                data-path="realName"
                                placeholder="请输入购买人真实姓名"
                                placeholderClass="bq6"
                                type="text"
                                :value="realName"
                            />
                        </v>
                        <v class="bq3">
                            <v class="bq4">身份证号</v>
                            <input
                                @blur="handleStandardBlur"
                                @input="L"
                                class="bq5"
                                data-path="idCard"
                                placeholder="请输入购买人身份证号"
                                placeholderClass="bq6"
                                type="idcard"
                                :value="idCard"
                            />
                        </v>
                    </v>
                    <v @tap.native="handleSave" class="bq7">保存</v>
                </v>
            </c>
        </root-portal>
    </view>
</template>

<script>
import g from '../../e/bz/d';
import c from '../../e/b4/e/a';
import __wtu_imp_a from '../../e/bv/e';
var a = require('../../c');
(0, a.p)({
    behaviors: [a.s],
    properties: {
        realNameCardInfo: {
            type: Object,
            value: {}
        }
    },
    data: {
        realName: '',
        idCard: '',
        showDialog: false
    },
    methods: {
        handleFillTap() {
            this.setData({
                showDialog: true
            });
        },
        handleCloseDialog() {
            this.setData({
                showDialog: false
            });
        },
        handleSave: (0, a.bM)(
            (0, a._)(function () {
                var that = this;
                var { realName: r, idCard: t } = that;
                var d = new a.bN();
                d.add('required', r, '请输入姓名');
                d.add('required', t, '请输入身份证号');
                var i = d.validate();
                if (!i) {
                    return (0, a.f)(
                        that
                            .$baseRequest({
                                url: '/api/origenes/strong/update/user/card',
                                data: {
                                    id_card_name: r,
                                    id_card_no: t,
                                    scene: 'KTT_ORDER',
                                    page_version: '2'
                                },
                                $c: true,
                                $e: true
                            })
                            .catch((a) => {
                                var { errorCode: r, errorMsg: t } = a;
                                that.$showToast({
                                    title: 110000 === r ? '当前实名认证服务繁忙，请稍后重试' : t || '实名信息提交失败，请重试~'
                                });
                            }),
                        function (a) {
                            if (a) {
                                var { cardSnapshotId: d } = a;
                                that.$emit('update', {
                                    detail: {
                                        realNameCardInfo: {
                                            idCardName: r,
                                            idCardNo: t,
                                            cardSnapshotId: d
                                        }
                                    }
                                });
                                that.setData({
                                    showDialog: false
                                });
                            }
                        }
                    );
                }
                that.$showToast({
                    title: i
                });
            })
        )
    }
});
</script>
<style>
.bqs {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    box-sizing: border-box;
    height: 132rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.bqs,
.bqs .bqt {
    align-items: center;
    display: flex;
}
.bqs .bqt {
    flex: 1;
    min-width: 0;
}
.bqs .bqu {
    height: 36rpx;
    width: 36rpx;
}
.bqs .bqv {
    flex: 1;
    margin-left: 22rpx;
}
.bqs .bqw {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1.4;
}
.bqs .bqx {
    color: #ff6722;
    font-size: 24rpx;
    line-height: 1.4;
    margin-top: 4rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bqs .bqx.bqy {
    color: #9c9c9c;
}
.bqs .bqz {
    align-items: center;
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 48rpx;
    justify-content: center;
    margin-left: 16rpx;
    width: 96rpx;
}
.bq0 {
    background-color: #fff;
    border-radius: 16rpx;
    box-sizing: border-box;
    padding: 40rpx 32rpx 32rpx;
    width: 580rpx;
}
.bq0 .cj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 48rpx;
    text-align: center;
}
.bq0 .bq1 {
    color: #ff6722;
    font-size: 24rpx;
    line-height: 36rpx;
    margin-top: 16rpx;
    text-align: center;
}
.bq0 .bq2 {
    margin-top: 32rpx;
}
.bq0 .bq2 .bq3 {
    align-items: center;
    border-bottom: 1rpx solid rgba(0, 0, 0, 0.06);
    display: flex;
    height: 88rpx;
}
.bq0 .bq2 .bq3 .bq4 {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 42rpx;
    width: 136rpx;
}
.bq0 .bq2 .bq3 .bq5 {
    color: #151516;
    flex: 1;
    font-size: 30rpx;
    height: 88rpx;
    line-height: 88rpx;
    min-width: 0;
}
.bq0 .bq2 .bq3 .bq6 {
    color: #9c9c9c;
    font-size: 30rpx;
}
.bq0 .bq7 {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    height: 88rpx;
    justify-content: center;
    margin-top: 32rpx;
    width: 100%;
}
</style>
