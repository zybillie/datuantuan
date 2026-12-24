<template>
    <view>
        <v
            class="aev"
            :style="
                'width: ' +
                (isVertical ? '100%' : itemSize + 'px') +
                '; height: ' +
                (isVertical ? itemSize + 'px' : '100%') +
                '; transform: ' +
                (isVertical ? 'translate3d(0,' + base + 'px,0)' : 'translate3d(' + base + 'px,0,0)') +
                '; transition: opacity 1ms linear; opacity: ' +
                jig +
                ';'
            "
        >
            <slot></slot>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../bv/e';
(0, require('../../c').p)({
    relations: {
        d: {
            type: 'parent'
        }
    },
    options: {
        virtualHost: true
    },
    d: {
        base: 0,
        itemSize: 0,
        isVertical: false,
        jig: 1
    },
    m: {
        applyLayout(i) {
            var e = this;
            var t = i.base !== e.base || i.itemSize !== e.itemSize || i.isVertical !== e.isVertical;
            if (t || i.jig) {
                var a = {};
                if (t) {
                    a.base = i.base;
                    a.itemSize = i.itemSize;
                    a.isVertical = i.isVertical;
                }
                if (i.jig) {
                    a.jig = 1 === e.jig ? 0.999 : 1;
                }
                this.s(a);
            }
        }
    }
});
</script>
<style></style>
