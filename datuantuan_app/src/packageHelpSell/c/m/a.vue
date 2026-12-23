<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="multiGoodsList" v-if="false">
            <v class="abd">
                <s
                    @loadMore="loadData"
                    :hasMore="tabGoodsList.hasMore"
                    :loadMoreError="tabGoodsList.loadMoreError"
                    :loading="tabGoodsList.loading"
                    noMoreBgColor="#ffffff"
                    noMoreText=""
                >
                    <!-- parse <template is="goodsCard" :data="{list:tabGoodsList.list,showSelect:showSelect,canSelect:canSelect,selectMap:selectMap,isB:isB}"></template> -->
                    <block name="goodsCard">
                        <v
                            @tap.native="parseEventDynamicCode($event, !isB ? 'handleCardSelect' : '')"
                            :class="'r5 ' + (item.hide && isB ? 'emn' : '')"
                            :data-help-sell="item.isHelpSell || !!b2c"
                            :data-index="index"
                            v-for="(item, index) in tabGoodsList.list"
                            :key="index"
                        >
                            <v class="left" v-if="!isB">
                                <m :disabled="item.isHelpSell || !!b2c" :select="selectMap[item.userNo]"></m>
                            </v>

                            <v class="right">
                                <a mode="aspectFill" :src="item.avatar" :vClass="'h ' + (item.isHelpSell || !!b2c ? 'emo' : '')" :webp="false"></a>
                                <v class="emp">
                                    <v @tap.native.stop.prevent="parseEventDynamicCode($event, isB ? '' : 'handleToUserDetail')" class="ek9" :data-user="item.userNo">
                                        <v class="j2">{{ ownSellRecord.nickname }}</v>
                                        <v @tap.native.stop.prevent="handleShowHide" class="emq" :data-index="index" v-if="isB">
                                            <v>{{ item.hide ? '已隐藏' : '已展示' }}</v>
                                            <v :class="'emr ' + (item.hide ? 'ems' : '')"></v>
                                        </v>
                                        <v class="ev" v-else></v>
                                    </v>
                                    <v class="th">
                                        <iy :tagList="item.userTagVolist"></iy>
                                    </v>
                                    <v class="vy">
                                        成员：
                                        <text class="emt">{{ item.desensitiMemberNumStr }}</text>
                                    </v>
                                    <v class="vy">
                                        跟团人次：
                                        <text class="emt">{{ item.desensitiSupplyOrderCntStr }}</text>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </block>
                </s>
                <v class="tt" v-if="!tabGoodsList.loading && !tabGoodsList.hasMore && !tabGoodsList.loadMoreError && !tabGoodsList.list.length">
                    <bw hintText="暂无供货团长" type="search"></bw>
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsCard" v-if="false">
            <v
                @tap.native="parseEventDynamicCode($event, showSelect ? 'handleCardSelect' : '')"
                :class="'r5 ' + (item.hide && isB ? 'emn' : '')"
                :data-help-sell="item.isHelpSell || !canSelect"
                :data-index="index"
                v-for="(item, index) in tabGoodsList.list"
                :key="index"
            >
                <v class="left" v-if="showSelect">
                    <m :disabled="item.isHelpSell || !canSelect" :select="selectMap[item.userNo]"></m>
                </v>

                <v class="right">
                    <a mode="aspectFill" :src="item.avatar" :vClass="'h ' + (item.isHelpSell || !canSelect ? 'emo' : '')" :webp="false"></a>
                    <v class="emp">
                        <v @tap.native.stop.prevent="parseEventDynamicCode($event, isB ? '' : 'handleToUserDetail')" class="ek9" :data-user="item.userNo">
                            <v class="j2">{{ ownSellRecord.nickname }}</v>
                            <v @tap.native.stop.prevent="handleShowHide" class="emq" :data-index="index" v-if="isB">
                                <v>{{ item.hide ? '已隐藏' : '已展示' }}</v>
                                <v :class="'emr ' + (item.hide ? 'ems' : '')"></v>
                            </v>
                            <v class="ev" v-else></v>
                        </v>
                        <v class="th">
                            <iy :tagList="item.userTagVolist"></iy>
                        </v>
                        <v class="vy">
                            成员：
                            <text class="emt">{{ item.desensitiMemberNumStr }}</text>
                        </v>
                        <v class="vy">
                            跟团人次：
                            <text class="emt">{{ item.desensitiSupplyOrderCntStr }}</text>
                        </v>
                    </v>
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="multiTabList" v-if="false">
            <v class="emm">
                <mk @onChangeTab="handleChangeTab" :selectTabKey="selectTabKey" :style="'padding-bottom: ' + 468 + kttHeader.navBarHeightRpx + 'rpx'" :tabBarList="tabBarList"></mk>
                <t></t>
            </v>
        </block>
    </view>
</template>

<style>
@import '@/packageHelpSell/c/m/a.css';
</style>
