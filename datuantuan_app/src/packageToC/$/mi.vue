<template>
    <view>
        <v class="observer-line"></v>
        <v :class="'bts ' + (isFixedSticky ? 'btu' : 'btt') + ' external-class'" :style="isFixedSticky ? 'top:' + navBarHeight + 'px;' : ''">
            <v
                @tap.native="onTap($event, { log: item.log, tabKey: item.tabKey })"
                :class="'tab-item ' + (activeTab === item.tabKey ? 'lz' : '')"
                :data-log="item.log"
                :data-tab-key="item.tabKey"
                v-for="(item, index) in tabs"
                :key="index"
            >
                <e useNew :log="item.log">
                    <v class="a0o">
                        {{ item.tabName }}
                        <v class="btv" v-if="activeTab === item.tabKey"></v>
                    </v>
                </e>
            </v>
        </v>
        <v class="v4" v-if="isFixedSticky"></v>
    </view>
</template>

<script>
import __wtu_imp_e from '../../e/b1/b';
import a from '../../e/bv/e';
var e = require('../../c');
var { navBarHeight: i } = (0, e.H)();
(0, e.p)({
    externalClasses: ['external-class'],
    p: {
        tabs: [4, []],
        activeTab: [0, '']
    },
    d: {
        navBarHeight: i || 64,
        isFixedSticky: false
    },
    intersectionObserver: void 0,
    lifetimes: {
        attached() {
            this.oF();
        },
        detached() {
            var e;
            var i;
            null === (i = null === (e = this.intersectionObserver) || void 0 === e ? void 0 : e.disconnect) || void 0 === i || i.call(e);
        }
    },
    m: {
        oF() {
            this.intersectionObserver = this.createIntersectionObserver({});
            this.intersectionObserver
                .relativeToViewport({
                    top: -i
                })
                .observe('.observer-line', (e) => {
                    var { intersectionRatio: i } = e || {};
                    0 === i
                        ? this.s({
                              isFixedSticky: true
                          })
                        : this.s({
                              isFixedSticky: false
                          });
                });
        },
        onTap(i) {
            var { tabKey: t, log: s } = (0, e.g)(i);
            var { activeTab: r } = this || {};
            if (r !== t) {
                if (s) {
                    this.$click({
                        page_el_sn: s
                    });
                }
                this.t('onTabChange', {
                    tabKey: t
                });
            }
        }
    }
});
</script>
<style>
.observer-line {
    background: transparent;
    height: 1px;
    position: relative;
    width: 100%;
}
.bts {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: center;
}
.btt {
    border-radius: 16rpx 16rpx 0 0;
    position: relative;
}
.btu {
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 201;
}
.tab-item {
    align-items: center;
    color: #58595b;
    display: flex;
    flex: 1;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    position: relative;
    z-index: 0;
}
.tab-item.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 500;
}
.tab-item .a0o {
    align-items: center;
    display: flex;
    height: 96rpx;
    position: relative;
}
.tab-item .btv {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.v4 {
    height: 96rpx;
    position: relative;
}
</style>
