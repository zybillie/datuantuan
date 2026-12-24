<template>
    <view>
        <v @tap.native.stop.prevent="rE" class="aq_">
            <v class="aq-" v-if="isB">
                <v class="ka">
                    <v class="ara">
                        <e @onImpr="rF">{{ goodsRemind.count }}</e>
                    </v>
                    个团员提醒{{ goodsItem.quantity ? '过' : '' }}你补货
                </v>
                <v class="ev"></v>
            </v>
            <v @tap.native.stop.prevent="remindCaptain" :class="'btn ' + (goodsRemind.isReminded ? 'arb' : '')" v-else>{{ goodsRemind.isReminded ? '已提醒' : '提醒补货' }}</v>
        </v>
    </view>
</template>

<script>
import e from '../../e/b1/b';
import a from '../../e/bv/e';
var i = require('../../c');
(0, i.p)({
    externalClasses: ['container-class'],
    p: {
        isB: [2, false],
        goodsItem: [3, {}],
        collectionActivityNo: [0, ''],
        goodsRemind: [
            3,
            {},
            function (i) {
                if (i && !i.isReminded) {
                    this.$impr({
                        page_el_sn: 5048658
                    });
                }
            }
        ]
    },
    d: {},
    m: {
        rE() {
            var { goodsItem: t, isB: e, collectionActivityNo: o } = this;
            if (e) {
                i.J.cancel(219);
                i.J.trigger(219, {
                    goodsInfo: t,
                    collectionActivityNo: o
                });
                (0, i.O)({
                    url: i.L.reminderList,
                    params: {
                        quantity: t.quantity
                    }
                });
            }
        },
        remindCaptain() {
            var {
                goodsItem: { goodsId: i },
                goodsRemind: t = {}
            } = this;
            var { isReminded: e } = t || {};
            if (i && !e) {
                this.t('remindCaptain', {
                    goodsId: i
                });
            }
        },
        rF() {
            this.$impr({
                page_el_sn: i.a1.REMIND_NUM
            });
        }
    }
});
</script>
<style>
.aq_ {
    flex: 1;
    justify-content: flex-end;
}
.aq_,
.aq_ .aq-,
.aq_ .ka {
    align-items: center;
    display: flex;
}
.aq_ .ka {
    font-size: 26rpx;
    line-height: 1;
}
.aq_ .btn,
.aq_ .ka,
.aq_ .ka .ara {
    color: var(--theme-color-green, #07c160) !important;
}
.aq_ .btn {
    align-items: center;
    border: 1px solid var(--theme-color-green, #07c160) !important;
    border-radius: 8rpx;
    display: flex;
    font-size: 26rpx;
    height: 60rpx;
    justify-content: center;
    width: 162rpx;
}
.aq_ .btn.arb {
    opacity: 0.3;
}
.aq_ .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c6d4.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 22rpx;
    margin-left: 2rpx;
    width: 22rpx;
}
</style>
