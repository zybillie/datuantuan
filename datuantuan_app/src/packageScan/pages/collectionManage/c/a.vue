<template>
    <view>
        <v class="hxz tab-bar-class">
            <v
                @tap.native="handleTabChange($event, { tabKey: tabItem.tabKey })"
                :class="'tab-item ' + (activeTabKey === tabItem.tabKey ? 'lz' : '')"
                :data-tab-key="tabItem.tabKey"
                v-for="(tabItem, index) in tabs"
                :key="index"
            >
                <v class="a0o">
                    {{ tabItem.tabName }}
                    <v class="btv" v-if="activeTabKey === tabItem.tabKey"></v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = require('../../../../c');
export default {
    components: {
        a
    },
    data() {
        return {
            tabItem: {
                tabKey: ''
            }
        };
    },
    externalClasses: ['tab-bar-class'],
    props: {
        tabs: {
            type: Array,
            default: () => []
        },
        activeTabKey: {
            type: Number
        }
    },
    methods: {
        handleTabChange(a, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(a, _dataset);
            /* ---处理dataset end--- */
            var { tabKey: t } = (0, e.g)(a);
            var { activeTabKey: r } = this;
            if (r !== t) {
                this.$emit('change', {
                    detail: {
                        tabKey: t
                    }
                });
            }
        }
    },
    created: function () {}
};
</script>
<style>
.hxz {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    height: 96rpx;
    line-height: 1;
    position: relative;
}
.hxz,
.hxz .tab-item {
    align-items: center;
    display: flex;
    justify-content: center;
}
.hxz .tab-item {
    color: #9c9c9c;
    flex: 1;
    font-size: 32rpx;
    height: 100%;
    z-index: 0;
}
.hxz .tab-item.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.hxz .tab-item .a0o {
    align-items: center;
    display: flex;
    height: 100%;
    position: relative;
}
.hxz .tab-item .btv {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
</style>
