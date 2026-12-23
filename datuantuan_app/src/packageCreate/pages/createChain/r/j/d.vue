<template>
    <view>
        <v class="d03">
            <v
                @tap.native="handleEditShareValue"
                :class="'dot d0q ' + (editControl[EDIT_CONFIG.canEditShareValue] ? '' : 'ab')"
                :data-edit-key="EDIT_CONFIG.canEditShareValue"
                v-if="editControl[EDIT_CONFIG.showEditShareValue]"
            >
                <text class="bfw">团购转发设置</text>
                <v class="dym">
                    <text class="cyy">{{ limitShare[selectShareIndex].shareValue }}</text>
                    <v class="d"></v>
                </v>
            </v>
        </v>
    </view>
</template>

<style></style>
