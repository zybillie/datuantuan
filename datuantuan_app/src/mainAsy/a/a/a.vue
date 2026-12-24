<template>
    <view>
        <v @tap.native="vt" class="bw0" v-if="isShow">
            <e useNew log="9937461">
                <g
                    @tap.native="qt"
                    externalClass="a0s"
                    :externalStyle="'top: ' + (guidePosition.top + 5) + 'px; right:' + guidePosition.right + 'px;'"
                    src="https://promotion.pddpic.com/promo/ktt/wx/cfe1.png.slim.png"
                ></g>
            </e>
        </v>
    </view>
</template>

<script>
import __wtu_imp_e from '../../../e/b1/b';
import g from '../../../e/bz/d';
import a from '../../../e/bv/e';
var e = require('../../../c');
require('../../../n/bh/a');
var i = 'add_favorite_guide';
var s = new Date().getMonth() + 1;
(0, e.p)({
    d: {
        isShow: false,
        guidePosition: {
            top: 0,
            right: 0
        }
    },
    lifetimes: {
        attached() {
            this.vr();
        }
    },
    m: {
        vr() {
            if (e.w.checkIsAddedToMyMiniProgram) {
                e.w
                    .checkIsAddedToMyMiniProgram({
                        success: (e) => {
                            if (e && !e.added) {
                                var t = uni.getStorageSync(i);
                                if (Number(s) !== Number(t)) {
                                    this.vs();
                                }
                            }
                        }
                    })
                    .catch((e) => {
                        console.log('checkIsAddedToMyMiniProgram error: ', e);
                    });
            }
        },
        vs() {
            var i = (0, e.dE)();
            e.w.getSystemInfo({
                success: (e) => {
                    this.s({
                        guidePosition: {
                            top: i.bottom,
                            right: e.screenWidth - i.right + 2
                        },
                        isShow: true
                    });
                }
            });
        },
        vt() {
            this.s({
                isShow: false
            });
        },
        qt() {
            this.$click({
                page_el_sn: '9937461'
            });
            this.s({
                isShow: false
            });
            uni.setStorageSync(i, s);
        }
    }
});
</script>
<style>
.bw0 {
    background: rgba(0, 0, 0, 0.7);
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 99999;
}
.bw0 .a0s {
    height: 856rpx;
    position: fixed;
    width: 580rpx;
}
</style>
