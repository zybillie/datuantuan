<template>
    <view>
        <r style="display: contents">
            <el hiddenBorder usePlace :title="pageTitle"></el>
            <v class="g5v">
                <o2 id="order-list" :query="query" :trackingData="trackingData" v-if="ready"></o2>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.LIST_SCENE_MAP = exports.LIST_SCENE = void 0;
var e = require('../../../@babel/runtime/a');
var r = require('../../../c');
var t = require('../../$/a5');
var o = require('../../c');
var a = (exports.LIST_SCENE = {
    DEFAULT: 'default',
    LOCAL_LIFE_SERVER: 'local_life_server'
});
var s = (exports.LIST_SCENE_MAP = e(
    e({}, a.LOCAL_LIFE_SERVER, {
        pageTitle: '本地生活订单',
        hideUnPaidTab: true,
        fetchParams: {
            searchLocalLifeServiceOrder: 1
        }
    }),
    a.DEFAULT,
    {
        pageTitle: '我购买的订单',
        hideUnPaidTab: false,
        fetchParams: {}
    }
));
(0, t.p)({
    pageProperties: o.a5,
    data: {
        userInfo: {},
        trackingData: {
            submitRefundBtn: 4451051,
            callOwnerBtn: 4451052,
            groupBuyShareBtn: 4461754,
            shareOrderDetailBtn: 4864048,
            publishShareOrderBtn: 4864047,
            closeOrderBtn: 4954464,
            goPayBtn: 4954465,
            closeOrderReason: 4956634,
            buyOneMoreOrder: 5492058
        },
        ready: false,
        query: {}
    },
    onLoad() {
        (0, r.g2)();
    },
    onSignIn() {
        var { list_scene_to_c: e } = this.$query;
        this.setData({
            query: this.$query,
            ready: true,
            pageTitle: (s[e] || s[a.DEFAULT]).pageTitle
        });
    },
    getListComp() {
        this.listComp || (this.listComp = this.zpSelectComponent('#order-list'));
        return this.listComp;
    },
    onPullDownRefresh: (0, r._)(function () {
        var e = this.getListComp();
        return (0, r.d)(
            function () {
                if (e && e.onPullDownRefresh) {
                    return (0, r.a8)(null);
                }
            },
            function () {
                setTimeout(() => {
                    uni.stopPullDownRefresh();
                });
            }
        );
    }),
    onPageScroll(e) {
        var { scrollTop: r } = e;
        var t = this.getListComp();
        if (t && t.onPageScroll) {
            t.onPageScroll({
                scrollTop: r
            });
        }
    },
    onShareAppMessage(e) {
        var t = (0, r.g)(e, 'info') || r.gx;
        return r.gk.call(
            this,
            {},
            {
                shareinfo: t
            }
        );
    }
});
</script>
<style>
.g5v {
    background: #f0f0f0;
}
</style>
