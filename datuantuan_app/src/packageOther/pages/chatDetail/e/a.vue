<template>
    <view>
        <v class="hvm">
            {{ messageItem.message.info.data.title }}
            <text @tap="handleClick" class="hvn">{{ messageItem.message.info.data.richText.text }}</text>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = require('../../../../c');
require('../../../../n/bh/a');
(0, e.p)({
    p: {
        isSubscribed: [2, false],
        messageItem: [3, {}]
    },
    d: {},
    m: {
        handleClick() {
            var r = (0, e.k)(this.messageItem, 'message.info.data.richText.clickAction.params') || {};
            var { webKey: s, search: a } = r;
            if (!s) {
                return this.$error({
                    msg: 'kttInfoTextRiskTipCard no webKey'
                });
            }
            (0, e.O)({
                url: s + '?' + a
            });
        }
    }
});
</script>
<style>
.hvm {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
    margin: 0 auto;
    width: 616rpx;
}
.hvm .hvn {
    color: #07c160;
}
</style>
