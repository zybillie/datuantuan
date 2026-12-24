<template>
    <view>
        <slot @touchend.native.capture="fe" @touchmove.native.capture="onTouchMove" @touchstart.native.capture="fe"></slot>
        <da></da>
        <db></db>
    </view>
</template>

<script>
import da from '../dc/a';
import db from '../4/a';
import a from '../bv/e';
var r = require('../../c');
(0, r.p)({
    b: [
        (0, r.b$)({
            m: {
                report(o) {
                    var t;
                    null === (t = (0, r.aW)()) || void 0 === t || t.touchHandler(o);
                },
                fe(r) {
                    this.report(r);
                },
                onTouchMove(r) {
                    this.report(r);
                }
            }
        })
    ],
    options: {
        virtualHost: true
    }
});
</script>
<style></style>
