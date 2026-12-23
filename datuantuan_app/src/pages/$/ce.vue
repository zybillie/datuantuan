<template>
    <view>
        <v :class="'vh ' + (show ? 'h4' : '') + ' bubble-class'" v-if="bubbleType === BUBBLE_TYPE.SCROLL_UP">
            <slot></slot>
        </v>
        <v :class="'q ' + (show ? 'h4' : '') + ' bubble-class'" v-else>
            <slot></slot>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../c');
var t = {
    SCROLL_UP: 'scrollUp',
    DEFAULT: 'default',
    TOP_BG: 'topBg'
};
var i = function (e) {
    if (void 0 === e) {
        e = t.DEFAULT;
    }
    return e === t.SCROLL_UP
        ? {
              showTime: 3000,
              hideTime: 100
          }
        : e === t.TOP_BG
        ? {
              showTime: 5000,
              hideTime: 7000
          }
        : {
              showTime: 5000,
              hideTime: 1000
          };
};
(0, e.p)({
    externalClasses: ['bubble-class'],
    p: {
        bubbleList: [4, []],
        turnIntervalTime: [1, 0],
        bubbleType: [0, t.DEFAULT]
    },
    d: {
        show: false,
        bubbleIdx: -1,
        BUBBLE_TYPE: t
    },
    timer: null,
    lifetimes: {
        attached() {
            this.show();
        },
        detached() {
            if (this.timer) {
                clearTimeout(this.timer);
            }
        }
    },
    m: {
        show() {
            var { bubbleList: e, bubbleType: t } = this;
            var { bubbleIdx: b } = this;
            if (e && 0 !== e.length) {
                var s = (b + 1) % e.length;
                var h = e[s];
                this.s(
                    {
                        show: true,
                        bubbleIdx: s
                    },
                    () => {
                        this.timer = setTimeout(() => {
                            this.hide();
                        }, i(t).showTime);
                    }
                );
                this.t('bubbleChange', {
                    bubbleInfo: h
                });
            }
        },
        hide() {
            var { bubbleIdx: e, bubbleList: t, turnIntervalTime: b, bubbleType: s } = this;
            var h = i(s).hideTime;
            var l = (e === t.length - 1 ? b : h) || h;
            this.s(
                {
                    show: false
                },
                () => {
                    this.timer = setTimeout(() => {
                        this.show();
                    }, l);
                }
            );
        }
    }
});
</script>
<style>
.q {
    opacity: 0;
    position: relative;
    transition: opacity 0.4s;
}
.q.h4 {
    opacity: 1;
}
.vh {
    overflow: hidden;
    position: relative;
    transform: translateY(100%);
}
.vh.h4 {
    animation: scrollUp 3s;
}
@keyframes scrollUp {
    0% {
        transform: translateY(100%);
    }
    20% {
        transform: translateY(0);
    }
    80% {
        transform: translateY(0);
    }
    100% {
        transform: translateY(-100%);
    }
}
</style>
