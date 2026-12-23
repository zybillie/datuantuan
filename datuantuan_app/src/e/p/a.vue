<template>
    <view>
        <v class="u7 external-class">
            <slot></slot>
            <v class="u8" :style="extraBias ? 'transform: translateX(' + -extraBias + 'px);' : ''">
                <v :class="'badge ka ' + (pureText ? 'u_' : 'u9') + ' ' + (isText ? 'd4' : '')" v-if="content">{{ content }}</v>
                <v :class="'badge ly ' + (pureText ? 'u_' : 'u9')" v-else-if="dot"></v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../bv/e';
(0, require('../../c').p)({
    observer: void 0,
    externalClasses: ['external-class'],
    options: {
        virtualHost: true
    },
    p: {
        content: [
            0,
            '',
            function (t) {
                if (t && '0' !== t && 'false' !== t) {
                    this.s(
                        {
                            isText: !/^\d+\+?$/.test(t)
                        },
                        () => {
                            this.n0();
                        }
                    );
                } else {
                    this.s({
                        content: ''
                    });
                }
            }
        ],
        dot: [2, false],
        pureText: [2, false],
        noExtra: [2, false]
    },
    d: {
        isText: false,
        extraBias: 0
    },
    m: {
        n0() {
            this.noExtra ||
                (this.observer && this.observer.disconnect(),
                (this.observer = this.createIntersectionObserver({})),
                this.observer
                    .relativeToViewport({
                        right: 0
                    })
                    .observe('.badge', (t) => {
                        var { relativeRect: e, boundingClientRect: s } = t || {};
                        if (e.right - s.right < 4) {
                            var r = 4 - e.right + s.right;
                            this.s({
                                extraBias: r
                            });
                        }
                    }));
        }
    }
});
</script>
<style></style>
