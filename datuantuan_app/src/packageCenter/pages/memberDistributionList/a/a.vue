<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <v class="yo">
                <block v-if="vipStatus === vipStatusMap.PREVIEW">
                    <v class="t">确认开启会员功能吗？</v>
                    <v class="dfa">
                        <v class="c33">
                            <v class="ly"></v>
                            <v class="dd">系统将根据团员历史消费自动完成分组</v>
                        </v>
                        <v class="c33">
                            <v class="ly"></v>
                            <v class="dd">功能开启后，将对全体成员生效</v>
                        </v>
                        <v class="c33">
                            <v class="ly"></v>
                            <v class="dd">请检查所有配置，避免不必要的损失</v>
                        </v>
                    </v>
                </block>
                <block v-else-if="vipStatus === vipStatusMap.CLOSED">
                    <v class="t">确认开启会员功能吗？</v>
                    <v class="dfa">
                        <v class="c33">
                            <v class="ly"></v>
                            <v class="dd">系统将根据团员历史消费自动完成分组</v>
                        </v>
                        <v class="c33">
                            <v class="ly"></v>
                            <v class="dd">功能开启后，将对全体成员生效</v>
                        </v>
                        <v class="c33">
                            <v class="ly"></v>
                            <v class="dd">请检查所有配置，避免不必要的损失</v>
                        </v>
                    </v>
                </block>
                <block v-else>
                    <v class="t">确认修改会员规则吗？</v>
                    <v class="dfa">
                        <v class="c33">
                            <v class="ly"></v>
                            <v class="dd">确认修改后，配置将对全体成员生效</v>
                        </v>
                        <v class="c33">
                            <v class="ly"></v>
                            <v class="dd">用户已有成长值保留，等级将重新划分</v>
                        </v>
                        <v class="c33">
                            <v class="ly"></v>
                            <v class="dd">请检查所有配置，避免不必要的损失</v>
                        </v>
                    </v>
                </block>
            </v>
            <v class="lm">
                <v @tap.native="close" class="_">再想想</v>
                <v @tap.native="confirm" class="aa">确认</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
var i = require('../../../$/ih');
(0, require('../../../../c').p)({
    p: {
        vipStatus: [1, 0]
    },
    d: {
        vipStatusMap: i.V
    },
    m: {
        close() {
            this.t('close');
        },
        confirm() {
            this.t('confirm');
        }
    }
});
</script>
<style>
.yo {
    padding: 48rpx 40rpx 0;
}
.yo .t {
    color: #151516;
    font-size: 34rpx;
    text-align: center;
}
.yo .dfa {
    margin-top: 24rpx;
}
.yo .dfa .c33 {
    display: flex;
}
.yo .dfa .c33 .ly {
    background-color: #58595b;
    border-radius: 50%;
    height: 6rpx;
    margin-top: 16rpx;
    width: 6rpx;
}
.yo .dfa .c33 .dd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-left: 6rpx;
}
.lm {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    margin-top: 52rpx;
}
.lm,
.lm ._,
.lm .aa {
    align-items: center;
    display: flex;
}
.lm ._,
.lm .aa {
    font-size: 34rpx;
    height: 96rpx;
    justify-content: center;
    width: 50%;
}
.lm ._ {
    border-right: 1px solid rgba(0, 0, 0, 0.04);
    color: #9c9c9c;
}
.lm .aa {
    color: var(--theme-color-green, #07c160);
}
</style>
