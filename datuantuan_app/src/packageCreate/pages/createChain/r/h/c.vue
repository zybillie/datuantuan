<template>
    <view>
        <block v-if="tabsMap[tab].list.length > 1 && tabsMap[tab].doingList.length > 1">
            <text @tap="moveUp" :class="'dyq ' + (inViewIndex === 0 || isSearch ? 'ab' : '')" :data-in-view-index="inViewIndex">上移</text>
            <text @tap="moveDown" :class="'dyq ' + (inViewIndex === tabsMap[tab].doingList.length - 1 || isSearch ? 'ab' : '')" :data-in-view-index="inViewIndex" :data-tab="tab">
                下移
            </text>
            <text @tap="setTop" :class="'dyq ' + (inViewIndex === 0 ? 'ab' : '')" :data-in-view-index="inViewIndex" :data-unique="item">置顶</text>
        </block>
    </view>
</template>

<style></style>
