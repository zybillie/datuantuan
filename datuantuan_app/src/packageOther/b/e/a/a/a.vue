<template>
    <view>
        <v @tap.native.stop.prevent="Ps" class="aiy">
            <v class="hvj">{{ messageItem.info.data.title }}</v>
            <a :src="messageItem.info.data.imageUrl" vClass="hvk"></a>
            <v class="ib1">{{ messageItem.info.data.button.text }}</v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../../e/bv/e';
var e = require('../../../../../c');
var a = require('../../../../c');
require('../../../../../n/bh/a');
(0, e.p)({
    p: {
        messageItem: [3, {}],
        bigCommanderUserNo: [0, '']
    },
    d: {},
    m: {
        Ps() {
            var { messageItem: r = {}, bigCommanderUserNo: t } = this;
            if (r.type === a.M.ENTERPRISE_WECHAT)
                (0, e.gr)({
                    contactUrl: r.content
                });
            else if (r.templateName === a.C.KTT_CS_LOCAL_LIFE_CUSTOMER_SERVICE) {
                var c = (0, e.k)(r, 'info.data.button.clickAction.params.webKey') || '';
                (0, e.gr)({
                    contactUrl: c,
                    contactUrlParams: {
                        h: t
                    }
                });
            }
        }
    }
});
</script>
<style>
.aiy .hvj {
    font-size: 30rpx;
    line-height: 36rpx;
}
.aiy .hvk {
    height: 260rpx;
}
.aiy .hvk,
.aiy .ib1 {
    margin-top: 16rpx;
    width: 420rpx;
}
.aiy .ib1 {
    background-color: #07c160;
    border-radius: 4px;
    color: #fff;
    font-size: 32rpx;
    height: 82rpx;
    line-height: 82rpx;
    text-align: center;
}
</style>
