<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <v class="div">
                <v
                    class="t"
                    v-if="
                        targetKey === 'pointPerYuan' ||
                        targetKey === 'subscribePoint' ||
                        targetKey === 'signInPoint' ||
                        targetKey === 'commentsPoint' ||
                        targetKey === 'shareAfterOrderPoint'
                    "
                >
                    修改团员积分获得方式
                </v>
                <v class="t" v-else-if="targetKey === 'prizeLimitPerDay'">修改团员积分使用限制</v>
                <v class="aw2" v-if="targetKey === 'pointPerYuan'">
                    <v class="hw7">每消费1元</v>
                    <v class="hw8">
                        奖励
                        <v class="feh">
                            <input @blur="ahk" @input="onValueChange" class="hw9" placeholder="请输入" type="number" :value="startDate" />
                            <v class="v6">积分</v>
                        </v>
                    </v>
                </v>
                <v class="aw2" v-else-if="targetKey === 'subscribePoint'">
                    <v class="hw7">首次订阅</v>
                    <v class="hw8">
                        奖励
                        <v class="feh">
                            <input @blur="ahk" @input="onValueChange" class="hw9" placeholder="请输入" type="number" :value="startDate" />
                            <v class="v6">积分</v>
                        </v>
                    </v>
                </v>
                <block v-else-if="targetKey === 'shareAfterOrderPoint'">
                    <v class="aw2">
                        <v class="hw7">获得积分设置</v>
                        <v class="hw8">
                            <v class="feh">
                                <input @blur="ahk" @input="onValueChange" class="hw9" placeholder="请输入" type="number" :value="startDate" />
                                <v class="v6">积分</v>
                            </v>
                        </v>
                    </v>
                    <v class="bz0">分享条件设置</v>
                    <v @tap.native="handleSelect($event, { type: 0 })" class="arl" :data-type="0">
                        <v class="bix">
                            <m :select="shareType === 0"></m>
                        </v>
                        <v class="cqj">
                            团员跟团后将卡片
                            <text>分享至群聊</text>
                            ，群内任意成员
                            <text>点击卡片</text>
                            后可获得积分
                        </v>
                    </v>
                    <v @tap.native="showMaterial" class="hw_">
                        <a src="wx/ba49"></a>
                        保存团员宣传素材
                    </v>
                    <v @tap.native="handleSelect($event, { type: 1 })" class="arl" :data-type="1">
                        <v class="bix">
                            <m :select="shareType === 1"></m>
                        </v>
                        <v class="cqj">团员跟团后分享跟团卡片，可获得积分</v>
                    </v>
                </block>
                <v class="aw2" v-else-if="targetKey === 'prizeLimitPerDay'">
                    <v class="hw7">每位团员每天最多</v>
                    <v class="hw8">
                        <v class="feh">
                            <input @blur="ahk" @input="onValueChange" class="hw9" placeholder="请输入" type="number" :value="startDate" />
                            <v class="v6">次奖品</v>
                        </v>
                    </v>
                </v>
                <v class="aw2" v-else-if="targetKey === 'commentsPoint'">
                    <v class="hw7">收货后晒单</v>
                    <v class="hw8">
                        奖励
                        <v class="feh">
                            <input @blur="ahk" @input="onValueChange" class="hw9" placeholder="请输入" type="number" :value="startDate" />
                            <v class="v6">积分</v>
                        </v>
                    </v>
                </v>
                <v class="aw2" v-else-if="targetKey === 'signInPoint'">
                    <v class="hw7">每日打卡团长主页</v>
                    <v class="hw8">
                        <v class="feh">
                            <input @blur="ahk" @input="onValueChange" class="hw9" placeholder="请输入" type="number" :value="startDate" />
                            <v class="v6">积分</v>
                        </v>
                    </v>
                </v>
                <v class="z">
                    <v @tap.native="close" class="a76">取消</v>
                    <v @tap.native="handleConfirm" class="uo">确定</v>
                </v>
            </v>
        </c>
        >
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import m from '../../../../e/b4/c/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../c');
var a = require('../../../c');
(0, e.p)({
    p: {
        targetKey: [0, ''],
        originValue: [
            0,
            '',
            function (e) {
                this.s({
                    value: e
                });
            }
        ],
        shareConditionType: [
            1,
            0,
            function (e) {
                this.s({
                    shareType: e
                });
            }
        ]
    },
    d: {
        value: '',
        shareType: 0
    },
    lifetimes: {},
    m: {
        close() {
            this.t('cancel');
        },
        handleConfirm: (0, e.bV)(function () {
            var e;
            var { value: t, targetKey: s, shareType: r } = this;
            switch (s) {
                case 'prizeLimitPerDay':
                    e = (0, a.bm)(t);
                    break;
                case 'subscribePoint':
                    e = (0, a.bl)(t);
                    break;
                case 'pointPerYuan':
                    e = (0, a.bk)(t);
                    break;
                case 'commentsPoint':
                    e = (0, a.bo)(t);
                    break;
                case 'shareAfterOrderPoint':
                    e = (0, a.bp)(t);
                    break;
                case 'signInPoint':
                    e = (0, a.bn)(t);
            }
            if (e) {
                this.$showToast({
                    title: e
                });
            } else {
                this.t('confirm', {
                    value: t,
                    targetKey: s,
                    shareType: r
                });
            }
        }, 100),
        onValueChange(a) {
            var { value: t } = (0, e.g)(a);
            this.value = t;
        },
        ahk(a) {
            var { value: t } = (0, e.g)(a);
            this.s({
                value: t
            });
        },
        showMaterial() {
            var { targetKey: e } = this;
            this.t('showMaterial', {
                targetKey: e
            });
        },
        handleSelect(a) {
            var { type: t } = (0, e.g)(a);
            this.s({
                shareType: t
            });
        }
    }
});
</script>
<style>
.div {
    background-color: #fff;
    border-radius: 16rpx;
    left: 50%;
    line-height: 1.5;
    padding-top: 48rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 580rpx;
}
.div .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    padding: 0 36rpx;
    text-align: center;
}
.div .aw2 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 48rpx;
    padding: 0 40rpx;
}
.div .aw2 .hw7 {
    color: #151516;
    font-size: 30rpx;
}
.div .aw2 .hw8 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    justify-content: flex-end;
}
.div .aw2 .hw8 .feh {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 66rpx;
    justify-content: space-between;
    margin-left: 16rpx;
    padding: 0 16rpx;
    width: 228rpx;
}
.div .aw2 .hw8 .feh .hw9 {
    caret-color: var(--theme-color-green, #07c160);
    color: #151516;
    flex: 1;
    font-size: 30rpx;
    width: 100%;
}
.div .aw2 .hw8 .feh .hw9::-webkit-input-placeholder {
    color: #9c9c9c;
}
.div .aw2 .hw8 .feh .hw9::placeholder {
    color: #9c9c9c;
}
.div .aw2 .hw8 .feh .v6 {
    margin-left: 16rpx;
}
.div .bz0 {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 40rpx;
    padding: 0 40rpx;
}
.div .arl {
    align-items: flex-start;
    display: flex;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 0 40rpx;
}
.div .arl .bix {
    padding-top: 8rpx;
}
.div .arl .cqj {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    width: 448rpx;
}
.div .arl .cqj text {
    color: #151516;
}
.div .hw_ {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 60rpx;
    margin-top: 12rpx;
}
.div .hw_ image {
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.div .z {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    display: flex;
    height: 112rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 100%;
}
.div .z .a76,
.div .z .uo {
    color: #9c9c9c;
    font-size: 34rpx;
    height: 100%;
    line-height: 112rpx;
    text-align: center;
    width: 50%;
}
.div .z .uo {
    border-left: 1px solid rgba(0, 0, 0, 0.04);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
</style>
