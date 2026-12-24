<template>
    <view>
        <v :class="'htj weui-movable-view ' + (icon ? 'hto' : '')" style="width: 100%; height: 100%">
            <v
                @touchend.native="parseEventDynamicCode($event, handler.touchend)"
                @touchmove.native="parseEventDynamicCode($event, handler.touchmove)"
                @touchstart.native="parseEventDynamicCode($event, handler.touchstart)"
                @transitionend.native="parseEventDynamicCode($event, handler.transitionEnd)"
                :change:convId="handler.convIdChange"
                :change:disable="handler.disableChange"
                :change:duration="handler.durationChange"
                :change:prop="handler.sizeReady"
                :change:rebounce="handler.rebounceChange"
                :change:restore="handler.restoreChange"
                :change:show="handler.showChange"
                class="htk left"
                :convId="convId"
                :disable="disable"
                :duration="duration"
                :prop="size"
                :rebounce="rebounce"
                :restore="restore"
                :show="show"
                style="width: 100%"
            >
                <slot></slot>
            </v>
            <v class="htl right">
                <v class="weui-slideview__buttons" style="height: 100%; width: 100%" v-if="buttons && buttons.length">
                    <v :class="'btn htm __' + item.className" v-for="(item, index) in buttons" :key="index">
                        <v @tap.native="parseEventDynamicCode($event, handler.hideButton)" :class="'__' + item.extClass" :data-data="item.data" :data-index="index">
                            <text v-if="!icon">{{ item.text }}</text>
                            <g externalClass="htp" :src="item.src" v-else></g>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    options: {
        addGlobalClass: true,
        multipleSlots: true
    },
    p: {
        buttons: [
            4,
            [],
            function () {
                this.Lp();
            }
        ],
        disable: [2, false],
        restore: [2, false],
        icon: [2, false],
        show: [2, false],
        duration: [1, 350],
        throttle: [1, 40],
        rebounce: [1, 0],
        convId: [0, '']
    },
    d: {
        size: null
    },
    ready() {
        this.Lo();
        this.Lp();
    },
    m: {
        Lo() {
            var { show: t, disable: e, throttle: s, rebounce: i } = this;
            uni.createSelectorQuery()
                .in(this)
                .select('.left')
                .boundingClientRect((o) => {
                    if (o) {
                        uni.createSelectorQuery()
                            .in(this)
                            .selectAll('.btn')
                            .boundingClientRect((n) => {
                                this.s({
                                    size: {
                                        buttons: n,
                                        button: o,
                                        show: t,
                                        disable: e,
                                        throttle: s,
                                        rebounce: i
                                    }
                                });
                            })
                            .exec();
                    }
                })
                .exec();
        },
        Lp() {
            var { buttons: t, icon: e } = this;
            t.forEach((t) => {
                if (e) {
                    t.className = '';
                } else {
                    if ('warn' === t.type) {
                        t.className = 'weui-slideview__btn-group_warn';
                    } else {
                        t.className = 'weui-slideview__btn-group_default';
                    }
                }
            });
            this.s({
                buttons: t
            });
        },
        buttonTapByWxs(t) {
            this.t('buttontap', t, {});
        },
        hide() {
            this.t('hide', {}, {});
        },
        show() {
            this.t('show', {}, {});
        },
        transitionEnd() {}
    }
});
</script>
<style></style>
