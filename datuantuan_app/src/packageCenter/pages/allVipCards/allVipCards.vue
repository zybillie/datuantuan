<template>
    <view>
        <r style="display: contents">
            <el usePlace title="会员卡"></el>
            <v class="acj" v-if="vipInfoList.length || hasMore">
                <s @loadMore="Bl" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="transform" noMoreText="" :rootMargin="400">
                    <v class="cvs" v-for="(item, index) in vipInfoList" :key="index">
                        <ja :ownerAvatar="item.ownerAvatar" :ownerNickname="item.ownerNickname" :ownerUserNo="item.ownerUserNo" :vipBaseInfo="item.vipBaseInfo"></ja>
                    </v>
                </s>
            </v>
            <v class="tt" v-else>
                <bw hintText="暂无会员卡" type="goods"></bw>
            </v>
            <t deltaHeight="24"></t>
        </r>
    </view>
</template>

<script>
var a = require('../../../c');
var i = require('../../c');
var s = function (a) {
    if (void 0 === a) {
        a = [];
    }
    return a.map((a) => {
        a.vipBaseInfo = a.vipBaseInfo || {};
        var { score: i = 0 } = a.vipBaseInfo;
        Object.assign(a.vipBaseInfo, {
            score: parseInt(i, 10)
        });
        return a;
    });
};
(0, a.f_)({
    pageProperties: i.m,
    initProperties: {
        pageNum: 1
    },
    behaviors: [a.dF],
    data: {
        isLoading: false,
        hasMore: true,
        vipInfoList: []
    },
    methods: {
        onShow() {
            if (this.hasShow && this.settingBackCaptainSubscribeTrack) {
                this.settingBackCaptainSubscribeTrack();
            }
        },
        onLoad() {
            this.initData();
        },
        initData() {
            this.Bl();
        },
        Bl: (0, a._)(function () {
            var that = this;
            if (that.hasMore && !that.isLoading) {
                that.s({
                    isLoading: true
                });
                return (0, a.f)(
                    (0, i.q)({
                        data: {
                            pageNum: that.pageNum,
                            pageSize: 50
                        }
                    }),
                    function (a) {
                        if (a && a.success) {
                            var { hasMore: i, vipInfoList: e = [] } = a.result || {};
                            var n = 1 === that.pageNum;
                            that.pageNum++;
                            that.s({
                                hasMore: i,
                                vipInfoList: (n ? [] : that.vipInfoList).concat(s(e)),
                                isLoading: false
                            });
                        }
                    }
                );
            }
        })
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
page {
    background-color: #fff;
    min-height: 100vh;
}
.acj {
    padding: 24rpx 32rpx 0;
}
.acj .cvs {
    margin: 0 auto;
}
.acj .cvs:not(:first-child) {
    margin-top: 24rpx;
}
</style>
