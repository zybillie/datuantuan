<template>
    <view>
        <r style="display: contents">
            <el usePlace title="用户画像"></el>
            <v class="gxm">提示：数据统计截止到昨天</v>
            <v class="a9p" v-if="isEmpty">
                <v class="gxs"></v>
                <v class="acs">暂无数据</v>
            </v>
            <v class="gxn" v-else>
                <v class="gxo" v-if="sexList && sexList.length">
                    <v class="e1e">性别</v>
                    <v class="dl2" v-for="(item, index) in sexList" :key="index">
                        <text class="dmq">{{ item.itemName }}</text>

                        <text class="gxq">{{ item.value }}人</text>

                        <text class="gxr">占{{ item.percentStr }}</text>
                    </v>
                </v>
                <v class="gxo" v-if="srcList && srcList.length">
                    <v class="e1e">用户来源</v>
                    <v class="dl2" v-for="(item, index) in srcList" :key="index">
                        <text class="dmq">{{ item.itemName }}</text>

                        <text class="gxq">{{ item.value }}人</text>

                        <text class="gxr">占{{ item.percentStr }}</text>
                    </v>
                </v>
                <v class="gxo" v-if="userList && userList.length">
                    <v class="e1e">参与活动用户</v>
                    <v class="gxp" v-if="userList && userList.length">以下所有统计，以发生过支付行为为准</v>
                    <v class="dl2" v-for="(item, index) in userList" :key="index">
                        <text class="dmq">{{ item.itemName }}</text>

                        <text class="gxq">{{ item.value }}人</text>

                        <text class="gxr">占{{ item.percentStr }}</text>
                    </v>
                </v>
                <v class="gxo" v-if="prvnList && prvnList.length">
                    <v class="e1e">省份</v>
                    <v class="dl2" v-for="(item, index) in prvnList" :key="index">
                        <text class="dmq">{{ item.itemName }}</text>

                        <text class="gxq">{{ item.value }}人</text>

                        <text class="gxr">占{{ item.percentStr }}</text>
                    </v>
                </v>
                <v class="gxo" v-if="cityList && cityList.length">
                    <v class="e1e">城市</v>
                    <v class="dl2" v-for="(item, index) in cityList" :key="index">
                        <text class="dmq">{{ item.itemName }}</text>

                        <text class="gxq">{{ item.value }}人</text>

                        <text class="gxr">占{{ item.percentStr }}</text>
                    </v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var i = require('../../$/a5');
var r = require('../../c');
var s = (t) => (t.percent && (t.percentStr = (0, e.jK)(t.percent)), t);
(0, i.p)({
    pageProperties: r.ej,
    data: {
        isEmpty: false,
        sexList: [],
        srcList: [],
        userList: [],
        prvnList: [],
        cityList: []
    },
    onLoad() {
        this.activityNo = this.$query.collection_activity_no;
        this.getUserProfile().catch(e.e);
    },
    getUserProfile: (0, e._)(function () {
        var that = this;
        return (0, e.G)(
            (0, e.o)(function () {
                return (0, e.f)(
                    (0, e.b)(
                        t(
                            t({}, r.ek),
                            {},
                            {
                                data: {
                                    activity_no: that.activityNo
                                }
                            }
                        )
                    ),
                    function (t) {
                        var { sexList: e = [], srcList: r = [], userList: n = [], prvnList: a = [], cityList: c = [] } = t;
                        var p = !(e.length || r.length || n.length || a.length || c.length);
                        that.setData({
                            isEmpty: p,
                            sexList: e.map(s),
                            srcList: r.map(s),
                            userList: n.map(s),
                            prvnList: a.map(s),
                            cityList: c.map(s)
                        });
                    }
                );
            }, e.q)
        );
    })
});
</script>
<style>
.gxm {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    font-size: 30rpx;
    padding: 32rpx;
}
.gxm,
.gxn .gxo {
    background-color: #fff;
    line-height: 1;
}
.gxn .gxo {
    font-size: 26rpx;
    padding: 32rpx 32rpx 26rpx;
}
.gxn .gxo:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.gxn .gxo .e1e {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
}
.gxn .gxo .gxp {
    color: rgba(0, 0, 0, 0.52);
    padding-top: 24rpx;
}
.gxn .gxo .dl2 {
    line-height: 38rpx;
    padding-top: 18rpx;
    white-space: wrap;
    width: 100%;
    word-break: break-all;
}
.gxn .gxo .dl2 .dmq {
    color: rgba(0, 0, 0, 0.52);
}
.gxn .gxo .dl2 .gxq {
    color: #151516;
    font-weight: 500;
    padding-left: 8rpx;
}
.gxn .gxo .dl2 .gxr {
    color: #151516;
    font-weight: 500;
    padding-left: 24rpx;
}
.a9p {
    align-items: center;
    background-color: #fff;
    bottom: 0;
    display: flex;
    flex-direction: column;
    height: 100vh;
    justify-content: center;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    width: 100vw;
    z-index: -1;
}
.a9p .gxs {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3858.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 260rpx;
    width: 260rpx;
}
.a9p .acs {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
</style>
