<template>
    <view>
        <v
            @tap.native="parseEventDynamicCode($event, limitShare[selectShareIndex].shareType.isShow ? 'onSubsNoticeTap' : '')"
            :class="'dot d0q d0h ' + (limitShare[selectShareIndex].shareType.isShow ? '' : 'ab')"
        >
            <v class="bfw d1l">
                <text>{{ groupInformTitle }}</text>
            </v>
            <v class="dym">
                <text class="cyy">{{ informTypeTextMap[informType] }}</text>
                <v class="d"></v>
            </v>
        </v>
    </view>
</template>

<style></style>
