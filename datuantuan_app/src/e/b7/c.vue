<template>
    <view>
        <v
            @tap.native="close($event, { closeType: 'bg' })"
            @touchmove.native.stop.prevent="move($event, { closeType: 'bg' })"
            :class="'k3 ' + (overHeader ? 'afn' : '')"
            data-close-type="bg"
            :style="'background-color:' + maskBgColor + '; ' + calcIndex.getMaskIndex(customIndex)"
            v-if="showMask"
        ></v>
        <v
            @tap.native.stop.prevent="parseEventDynamicCode($event, disableScroll ? 'move' : '')"
            @touchmove.native.stop.prevent="parseEventDynamicCode($event, disableScroll ? 'move' : '')"
            :class="'afo body-class ' + (innerVisible ? 'h4' : '') + ' ' + (slow ? 'afp' : '') + ' ' + (hasTabBar ? 'afq' : '')"
            :style="calcIndex.getBodyIndex(customIndex)"
            v-if="innerShow"
        >
            <v :class="'h- title-class ' + (showGrayBottomLine ? 'afr' : '')" v-if="title">
                <v class="t">{{ '个人主页' }}</v>
                <slot name="sup-title"></slot>
                <v @tap.native="close($event, { closeType: 'icon' })" class="bq" data-close-type="icon" v-if="showClose"></v>
            </v>
            <slot name="body"></slot>
        </v>
    </view>
</template>

<script>
import a from '../bv/e';
var s = require('../../c');
(0, s.p)({
    externalClasses: ['body-class', 'title-class'],
    options: {
        multipleSlots: true
    },
    p: {
        show: [
            2,
            false,
            function (s) {
                if (s && !this.innerVisible) {
                    this.showPanel();
                } else {
                    if (!s && this.innerShow) {
                        this.hidePanel(false);
                    }
                }
            }
        ],
        slow: [2, false],
        overHeader: [2, false],
        maskBgColor: [0, 'rgba(0, 0, 0, .5)'],
        customIndex: [3],
        title: [0, ''],
        showGrayBottomLine: [2, true],
        useCustomClose: [2, false],
        showClose: [2, true],
        disableScroll: [2, true]
    },
    d: {
        showMask: false,
        innerShow: false,
        innerVisible: false
    },
    lifetimes: {
        attached() {
            this.s({
                hasTabBar: (0, s.cZ)()
            });
        }
    },
    m: {
        showPanel() {
            if (this.timer) {
                clearTimeout(this.timer);
            }
            this.s(
                {
                    innerShow: true,
                    showMask: true
                },
                () => {
                    this.s({
                        innerVisible: true
                    });
                }
            );
        },
        hidePanel(s) {
            if (void 0 === s) {
                s = true;
            }
            var { slow: e } = this;
            if (this.timer) {
                clearTimeout(this.timer);
            }
            this.s(
                {
                    innerVisible: false,
                    showMask: false
                },
                () => {
                    this.timer = setTimeout(
                        () => {
                            this.s({
                                innerShow: false
                            });
                            if (s) {
                                this.t('close');
                            }
                        },
                        e ? 420 : 220
                    );
                }
            );
        },
        close(e) {
            var { useCustomClose: i } = this;
            var t = (0, s.g)(e, 'closeType');
            i
                ? this.t('close', {
                      closeType: t
                  })
                : (this.t('beforeClose'), this.hidePanel());
        },
        move() {}
    }
});
</script>
<style></style>
