<template>
    <view>
        <v class="ef7" slot="main">
            <j externalClass="ef8" :src="avatar"></j>
            <v class="ef9">
                <v class="ef6">
                    <v class="t">{{ nickName }}</v>
                    <v class="dh" v-if="minPrice">
                        <v class="g5">￥{{ priceInYuan }}</v>
                        <v class="abm" v-if="priceDesc">{{ priceDesc }}</v>
                    </v>
                    <v class="dl" v-if="momentsContent">{{ momentsContent }}</v>
                </v>
                <e useNew :log="trackingData.imgEle" v-if="momentsImgaes.length">
                    <v class="e9">
                        <v @tap.native="handlePreview" class="fj" :data-index="index" v-for="(item, index) in momentsImgaes" :key="index">
                            <nc externalClass="d8-" :src="item.type === 'video' ? item.poster : item.url" width="188"></nc>

                            <a src="wx/2845" vClass="ea" v-if="item.type === 'video' && item.poster"></a>
                        </v>
                    </v>
                </e>
                <v class="d1" v-if="publishTime">{{ publishTime }}</v>
            </v>
        </v>
    </view>
</template>

<style></style>
