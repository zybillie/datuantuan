<template>
    <view>
        <r style="display: contents">
            <v @touchend.native="$onPageViewTouchEnd">
                <up id="mainContent" :orderSn="orderSn"></up>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var n = require('../../../c');
var t = require('../../c');
require('../../../n/bh/a');
(0, e.p)({
    pageProperties: t.cb,
    mixins: [n.h9],
    data: {
        orderSn: '',
        isRefund: false,
        showLog: false
    },
    mainContentComp: null,
    onSignIn() {
        this.setBaseData();
        this.queryMyAdminPerm(false);
    },
    setBaseData() {
        var { order_sn: e, proxy_no: n } = this.$query;
        if (n) {
            this.$switchUserNo(n);
        }
        this.setData({
            orderSn: e
        });
        this.mainContentComp = this.zpSelectComponent('#mainContent') || null;
    },
    onPullDownRefresh() {
        if (this.mainContentComp) {
            this.mainContentComp._onPagePullDownRefresh();
        }
        setTimeout(() => {
            n.w.stopPullDownRefresh();
        });
    }
});
</script>
<style></style>
