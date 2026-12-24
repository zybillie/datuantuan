<template>
    <view>
        <v id="check-main">
            <slot></slot>
        </v>
    </view>
</template>

<script>
import a from '../bv/e';
var e = require('../../c');
(0, e.p)({
    d: {},
    timer: void 0,
    p: {
        elementName: [0, ''],
        checkElementHeight: [1, 0],
        extraReportData: [3, {}],
        needDisappear: [2, false]
    },
    lifetimes: {
        attached() {
            this.timer = setTimeout(() => {
                this.tG();
            }, 5000);
        },
        detached() {
            if (this.timer) {
                clearTimeout(this.timer);
            }
        }
    },
    m: {
        tG: (0, e._)(function () {
            var that = this;
            var { needDisappear: a, checkElementHeight: i } = that;
            return (0, e.f)((0, e.eP)(that, '#check-main'), function (e) {
                if ((a && e > 0) || (!a && e <= i)) {
                    that.tH();
                }
            });
        }),
        tH() {
            var { elementName: t, extraReportData: a } = this;
            this.$error({
                data: a,
                msg: t + '_5000 white screen',
                errorCode: 17726229
            });
            (0, e.K)({
                type: 'white_screen',
                tags: {
                    whiteScreenElementName: t + '_5000'
                }
            });
        }
    }
});
</script>
<style></style>
