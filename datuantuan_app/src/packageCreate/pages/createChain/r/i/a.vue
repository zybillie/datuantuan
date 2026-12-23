<template>
    <view>
        <p slow @close="handleChangeCategory" :show="showGroupCategoryDialog" title="团购分类" titleClass="dy3">
            <v @tap.native.stop.prevent="handleToGroupCategoryIntr" class="b0w" slot="sup-title"></v>
            <v class="a3_" slot="body">
                <v class="acj">
                    <v
                        @tap.native="handleChangeGroupCategory"
                        :class="'item ' + (item.categoryId === activityCategory ? 'h7' : '')"
                        :data-index="index"
                        v-for="(item, index) in groupAddCategoryList"
                        :key="index"
                    >
                        <v class="ax3" v-if="item.isAddBtn"></v>

                        {{ item.categoryName }}
                    </v>
                </v>
                <v class="m2">
                    <v>更多操作(排序、修改、删除等)，请前往</v>
                    <v @tap.native="handleJump2CategoryManage" class="a3-">分类管理</v>
                    <v class="asx"></v>
                </v>
                <t></t>
            </v>
        </p>
        <me @close="hideEditDialog" @confirm="handleEdit" originValue="" title="添加" v-if="editDialogVisible"></me>
    </view>
</template>

<style></style>
