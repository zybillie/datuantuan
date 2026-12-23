<template>
    <view>
        <i overHeader wxModal :id="modalId">
            <v class="an4">
                <v class="t">
                    <text>确定</text>
                    <text class="margin-text">{{ total > 1 ? '所选' : '' }}</text>
                    <text style="color: #ff6722" v-if="total > 1">{{ total }}</text>
                    <text class="margin-text">{{ total > 1 ? '笔订单' : '' }}</text>
                    <text>收到货了吗？</text>
                </v>
                <v class="h1">
                    为保障您的权益，请
                    <text class="an6">确认无误</text>
                    再收货
                </v>
                <v class="an5" v-if="reveiveModalOrderList.length < 3">
                    <v class="an7" v-for="(orderList, index) in reveiveModalOrderList" :key="index">
                        <v class="ads" v-for="(item, index1) in orderList" :key="index1">
                            <j :src="item.thumbUrl"></j>

                            <v class="ame">共{{ item.goodsNumber }}件</v>
                        </v>
                    </v>
                </v>
                <v v-else>
                    <scroll-view enableFlex scrollY class="an8">
                        <v class="an7" v-for="(orderList, index) in reveiveModalOrderList" :key="index">
                            <v class="ads" v-for="(item, index1) in orderList" :key="index1">
                                <j :src="item.thumbUrl"></j>

                                <v class="ame">共{{ item.goodsNumber }}件</v>
                            </v>
                        </v>
                        <v class="an7">
                            <v class="an9"></v>
                        </v>
                    </scroll-view>
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import __wtu_imp_i from '../cl/b';
import j from '../b6/b';
import a from '../bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        modalId: [0, '_receiveModal']
    },
    d: {
        total: 0,
        reveiveModalOrderList: []
    },
    m: {
        showReceiveModal(r) {
            var i = r.map((r) => {
                var i;
                var l;
                return {
                    thumbUrl: (null === (l = null === (i = r.subOrderList) || void 0 === i ? void 0 : i[0]) || void 0 === l ? void 0 : l.thumbUrl) || (0, e.ed)(),
                    goodsNumber: r.goodsNumber
                };
            });
            var l = [];
            if (4 === i.length) {
                l.push(i.slice(0, 2));
                l.push(i.slice(2));
            } else {
                l.push(i.slice(0, 3));
                if (i.length > 3) {
                    for (var s = 3; s < i.length; s += 3) {
                        l.push(i.slice(s, s + 3));
                    }
                }
            }
            this.s({
                total: r.length,
                reveiveModalOrderList: l
            });
            return this.$showModal({
                id: this.modalId,
                confirmText: '确认收货'
            });
        }
    }
});
</script>
<style></style>
