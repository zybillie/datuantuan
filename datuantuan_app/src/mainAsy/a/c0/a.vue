<template>
    <view>
        <e useNew :log="log">
            <v @tap.native="vW" class="bx6">
                <v class="shop-cart-wrap">
                    <g externalClass="e_" :src="imgUtil.getCDNImgURL('wx/471b')"></g>
                    <v class="gp">
                        <g externalClass="gp" :src="imgUtil.getCDNImgURL('wx/0441')"></g>
                        <b4 :content="skuAmount > 99 ? '99+' : skuAmount" externalClass="nl"></b4>
                    </v>
                </v>
            </v>
        </e>
    </view>
</template>

<script>
import b4 from '../../../e/p/a';
import __wtu_imp_e from '../../../e/b1/b';
import g from '../../../e/bz/d';
import a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
(0, e.p)({
    p: {
        log: [0, '']
    },
    d: {
        skuAmount: 0
    },
    needRefresh: false,
    isLoading: false,
    created() {
        this.needRefresh = false;
        this.isLoading = false;
    },
    attached() {
        var {
            biz: { shopCartInfo: s }
        } = e.aR.getState && e.aR.getState();
        this.s(t({}, s));
        e.J.listen('signIn', () => {
            this.vV();
        });
        e.J.listen(153, () => {
            this.needRefresh = true;
        });
    },
    pageLifetimes: {
        show() {
            if (this.needRefresh) {
                this.needRefresh = false;
                this.vV();
            }
        }
    },
    m: {
        vV() {
            this.isLoading ||
                ((this.isLoading = true),
                (0, e.b)({
                    url: '/api/ktt_gateway/shopcart/sku/amount',
                    $s: true,
                    $c: true,
                    $e: true
                })
                    .then((t) => {
                        var { result: s = {} } = t;
                        this.isLoading = false;
                        var { skuAmount: i = 0 } = s || {};
                        (0, e.b5)(
                            (0, e.fS)({
                                skuAmount: i
                            })
                        );
                        this.s({
                            skuAmount: i
                        });
                    })
                    .catch(() => {
                        this.isLoading = false;
                    }));
        },
        vW() {
            this.needRefresh = true;
            (0, e.O)({
                url: e.L.shoppingCart
            });
            this.$click({
                page_el_sn: this.log
            });
            this.t('toShopCart');
        }
    }
});
</script>
<style>
.bx6 {
    bottom: 198rpx;
    position: fixed;
    right: 0;
    z-index: 105;
}
.bx6,
.bx6 .e_ {
    height: 128rpx;
    width: 128rpx;
}
.bx6 .gp {
    height: 52rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 52rpx;
}
.bx6 .gp image {
    height: 100%;
    width: 100%;
}
.bx6 .nl {
    position: absolute;
    right: 0;
    top: 0;
}
</style>
