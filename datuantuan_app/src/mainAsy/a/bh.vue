<template>
    <view>
        <c :showClose="false" :style="loadedNum >= 2 ? '' : 'display: none'">
            <v @longpress.native="t0" @tap.native="handleTap" class="aia">
                <v @tap.native="close" class="bq" v-if="showClose"></v>
                <a showMenuByLongpress @imgLoadFinish="tV" mode="widthFix" :src="frontFixedParam.bgUrl" vClass="a5z" v-if="frontFixedParam.bgUrl"></a>
                <a showMenuByLongpress @imgLoadFinish="tV" :externalStyle="frontFixedParam.contentStyle" :src="contentUrl" vClass="a50" v-if="contentUrl"></a>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    p: {
        contentUrl: [0, ''],
        frontFixedParam: [
            3,
            {
                contentStyle: '',
                bgUrl: '',
                jumpUrl: '',
                pageElSn: '',
                op: []
            }
        ],
        showClose: [2, true]
    },
    d: {
        loadedNum: 0
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
            var a = (0, t.k)(this, 'frontFixedParam.pageElSn');
            if (a) {
                this.$impr({
                    page_el_sn: a
                });
            }
        }
    },
    m: {
        close() {
            this.t('close');
        },
        tZ(a) {
            var e = (0, t.k)(this, 'frontFixedParam.op') || [];
            var i = (0, t.k)(this, 'frontFixedParam.pageElSn');
            if (i && e.includes(a)) {
                this.$click({
                    page_el_sn: i
                });
            }
        },
        handleTap() {
            var a = (0, t.k)(this, 'frontFixedParam.jumpUrl');
            this.tZ('click');
            if (a) {
                (0, t.O)({
                    url: a
                });
            }
            this.close();
        },
        tV() {
            var { loadedNum: t } = this;
            this.s({
                loadedNum: t + 1
            });
        },
        t0() {
            this.tZ('longpress');
        }
    }
});
</script>
<style>
.aia {
    position: relative;
}
.aia .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9b16.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 0;
    top: -16rpx;
    transform: translateY(-100%);
    width: 48rpx;
}
.aia .a5z {
    width: 580rpx;
}
</style>
