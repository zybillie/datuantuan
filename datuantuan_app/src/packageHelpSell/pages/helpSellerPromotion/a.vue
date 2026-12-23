<template>
    <view>
        <block v-if="supplyOwnerGroupList.length > 0">
            <v @tap.native="JS" class="ack" :data-group-info="item" v-for="(item, index) in supplyOwnerGroupList" :key="index">
                <v class="gn">
                    <v class="t">
                        <v class="aiz">{{ item.groupName }}</v>
                        <v class="d"></v>
                    </v>
                    <v class="dl">{{ item.groupDesc }}</v>
                    <v class="exl">
                        <a :src="el.avatar" vClass="cwu" :webp="false" v-if="index < 3" v-for="(el, index1) in item.recOwnerUserInfos" :key="index1"></a>
                        <a mode="aspectFit" src="wx/8b3a" vClass="exm" v-if="item.recOwnerUserInfos.length > 3"></a>
                    </v>
                </v>

                <v @tap.native.stop.prevent="JT" class="btn" :data-group-info="item">
                    <e useNew log="8220005">去推荐</e>
                </v>
            </v>
        </block>
        <v class="exn" v-else-if="groupReady">
            <v class="bl4"></v>
            <v class="acs">暂无推荐组，快新建一个吧～</v>
            <v @tap.native="JR" class="b-a">立即新建</v>
        </v>
    </view>
</template>

<style></style>
