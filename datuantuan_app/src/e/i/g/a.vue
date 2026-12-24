<template>
    <view>
        <p @close="close" :show="show" title="请选择">
            <v class="aw2" slot="body">
                <e :log="tracking.panelImpr">
                    <v class="bto">
                        <v class="btp"></v>
                        <v class="gn">
                            <v class="t">我是供货团长</v>
                            <v class="dl">
                                <v>发送链接给帮卖团长</v>
                                <v>由帮卖团长提醒团员收货</v>
                            </v>
                        </v>
                        <button @tap="handleBtnClick" class="b-" :data-el-sn="tracking.toHelpSellBtn" :data-info="pushHelpSellShareInfo" openType="share">发送给帮卖</button>
                    </v>
                    <v class="bto">
                        <v class="btq"></v>
                        <v class="gn">
                            <v class="t">我是自卖团长</v>
                            <v class="dl">
                                <v>发送链接给团员</v>
                                <v>提醒团员收货</v>
                            </v>
                        </v>
                        <button @tap="handleBtnClick" class="b-" :data-el-sn="tracking.toMemberBtn" :data-info="pushReceiveShareInfo" openType="share">发送给团员</button>
                    </v>
                </e>
                <t v-if="!hasTabBar"></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../b7/c';
import t from '../../b4/a/a';
import __wtu_imp_e from '../../b1/b';
import a from '../../bv/e';
var e = require('../../../c');
(0, e.p)({
    p: {
        show: [2, false],
        pushReceiveShareInfo: [3, {}],
        pushHelpSellShareInfo: [3, {}]
    },
    d: {
        tracking: {
            panelImpr: 8730463,
            toHelpSellBtn: 8730464,
            toMemberBtn: 8730465
        },
        hasTabBar: false
    },
    lifetimes: {
        attached() {
            this.s({
                hasTabBar: (0, e.cZ)()
            });
        }
    },
    m: {
        handleBtnClick(a) {
            var { elSn: l } = (0, e.g)(a);
            this.$click({
                page_el_sn: l
            });
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style></style>
