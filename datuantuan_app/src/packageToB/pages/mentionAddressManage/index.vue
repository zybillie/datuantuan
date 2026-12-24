<template>
    <view>
        <r style="display: contents">
            <el usePlace title="自提点管理"></el>
            <v class="chl" :style="'top: ' + kttHeader.navBarHeight + 'px'">
                <v
                    @tap.native="handleTabChange($event, { tabKey: item.tabKey })"
                    :class="'tab-item ' + (activeTabKey === item.tabKey ? 'lz' : '')"
                    :data-tab-key="item.tabKey"
                    v-for="(item, index) in TAB_LIST"
                    :key="index"
                >
                    <v class="a97">{{ item.desc }}</v>
                </v>
            </v>
            <v class="gmt"></v>
            <t8 :id="TAB_KEY.CREATOR + '_view'" style="flex-grow: 1; display: flex; flex-direction: column" v-if="activeTabKey === TAB_KEY.CREATOR"></t8>
            <t9 :id="TAB_KEY.MANAGER + '_view'" style="flex-grow: 1; display: flex; flex-direction: column" v-if="activeTabKey === TAB_KEY.MANAGER"></t9>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var a = require('../../c');
var t = {
    CREATOR: 'creator',
    MANAGER: 'manager'
};
var i = [
    {
        tabKey: t.CREATOR,
        desc: '我创建的自提点'
    },
    {
        tabKey: t.MANAGER,
        desc: '我管理的自提点'
    }
];
(0, e.f_)({
    withTicket: true,
    pageProperties: a.bi,
    behaviors: [e.Z],
    data: {
        activeTabKey: i[0].tabKey,
        TAB_LIST: i,
        TAB_KEY: t
    },
    methods: {
        handleTabChange(a) {
            var { tabKey: t } = (0, e.g)(a);
            if (t !== this.activeTabKey) {
                this.s({
                    activeTabKey: t
                });
            }
        }
    }
});
</script>
<style>
page {
    flex-direction: column;
    min-height: 100vh;
}
.chl,
page {
    display: flex;
    width: 100%;
}
.chl {
    align-items: stretch;
    background-color: #fff;
    border-bottom: 1px solid #f7f7f7;
    flex-shrink: 0;
    height: 96rpx;
    position: fixed;
    top: 0;
    z-index: 100;
}
.chl .tab-item {
    display: flex;
    height: 100%;
    justify-content: center;
    width: 50%;
}
.chl .tab-item .a97 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 100%;
}
.chl .tab-item.lz .a97 {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.chl .tab-item.lz .a97:after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.gmt {
    border-bottom: 1px solid #f7f7f7;
    height: 96rpx;
    opacity: 0;
    width: 100%;
}
</style>
