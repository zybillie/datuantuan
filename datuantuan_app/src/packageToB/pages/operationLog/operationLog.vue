<template>
    <view>
        <r style="display: contents">
            <el usePlace title="操作日志"></el>
            <v class="grf" v-if="list.length || loading">
                <v class="fqe">
                    <v class="gl6">
                        <v class="grg">{{ activityName }}</v>
                    </v>
                </v>
                <v class="gdj">
                    <s @loadMore="getList" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="loading" noMoreText="" :rootMargin="200" v-if="list.length">
                        <v class="f1j" :style="'height: ' + (index === list.length - 1 ? 32 : 54) + 'rpx;'" v-for="(item, index) in list" :key="index">
                            <v class="hs">
                                <v class="gri"></v>
                                <v class="grj"></v>
                            </v>

                            <v class="grk">
                                <v class="grl grm">{{ item.name }}</v>
                                <v class="grl grn">{{ item.displayType || item.operateType }}</v>
                                <v class="grl gro">{{ item.displayTime }}</v>
                            </v>
                        </v>
                    </s>
                </v>
            </v>
            <v class="grp" v-else-if="!loading">暂无操作记录</v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../@babel/runtime/a');
var a = require('../../../c');
var i = require('../../$/a5');
var o = require('../../c');
var r = e(e(e(e(e(e(e(e({}, 1, '创建'), 2, '隐藏'), 3, '取消隐藏'), 4, '置顶'), 5, '取消置顶'), 6, '修改'), 7, '结束'), 8, '重启');
(0, i.p)({
    pageProperties: o.bT,
    data: {
        hasMore: true,
        collectionActivityNo: 0,
        list: [],
        activityName: '',
        loading: true
    },
    pageNum: 1,
    onLoad() {
        var { collection_activity_no: t } = this.$query;
        this.setData({
            collectionActivityNo: t
        });
        this.getList();
    },
    onPullDownRefresh() {
        this.pageNum = 1;
        this.setData({
            activityName: '',
            list: []
        });
        this.getList().then(() => {
            uni.stopPullDownRefresh();
        });
    },
    getList: (0, a._)(function () {
        var that = this;
        that.setData({
            loading: true
        });
        return (0, a.G)(
            (0, a.o)(
                function () {
                    return (0, a.f)(
                        (0, a.b)(
                            t(
                                t({}, o.bU),
                                {},
                                {
                                    data: {
                                        activityNo: that.collectionActivityNo,
                                        pageNo: that.pageNum,
                                        pageSize: 20
                                    }
                                }
                            )
                        ),
                        function (t) {
                            var { result: { modifyLogItemVos: i, activityName: o = '', hasNextPage: s } = {} } = t;
                            i.forEach((t) => {
                                t.displayTime = a.N.formatTime(t.updateDate / 1000, 'YYYY-MM-dd hh:mm:ss');
                                t.displayType = r[t.operateType];
                            });
                            that.setData({
                                activityName: o,
                                list: that.list.concat(i),
                                hasMore: s,
                                loading: false,
                                loadMoreError: false
                            });
                            that.pageNum++;
                        }
                    );
                },
                function () {
                    that.setData({
                        loadMoreError: true,
                        loading: false
                    });
                }
            )
        );
    })
});
</script>
<style>
.grf {
    font-family: PingFangSC-Regular, PingFang SC;
    padding-bottom: 138rpx;
}
.grf .fqe {
    background-color: #fff;
    box-shadow: 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.05);
    color: #151516;
    font-size: 32rpx;
    font-weight: 400;
    height: 92rpx;
    width: 100%;
    z-index: 99;
}
.grf .fqe .gl6 {
    align-items: center;
    display: flex;
    height: 92rpx;
    justify-content: center;
}
.grf .fqe .gl6 .grg {
    display: block;
    max-width: 600rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.grf .gdj {
    background-color: #fff;
    display: flex;
    flex-direction: column;
    margin-top: 2rpx;
    padding: 40rpx 32rpx;
}
.grf .gdj .f1j {
    align-items: stretch;
    display: flex;
    height: 54rpx;
}
.grf .gdj .f1j .hs {
    border-color: #409eff;
    color: #409eff;
    display: flex;
}
.grf .gdj .f1j .hs .gri {
    background-color: #e0e0e0;
    bottom: 0;
    display: block;
    height: 100%;
    left: 7rpx;
    position: relative;
    top: 2rpx;
    width: 2rpx;
}
.grf .gdj .f1j .hs .grj {
    align-items: center;
    background: #d8d8d8;
    border-radius: 50%;
    box-sizing: border-box;
    display: inline-flex;
    height: 10rpx;
    justify-content: center;
    position: relative;
    top: 2rpx;
    transition: 0.15s ease-out;
    width: 10rpx;
}
.grf .gdj .f1j .grk {
    display: flex;
    font-size: 26rpx;
    font-weight: 400;
    margin-left: 22rpx;
}
.grf .gdj .f1j .grk .grl {
    display: inline;
    margin-left: 16rpx;
}
.grf .gdj .f1j .grk .grm {
    color: #58595b;
    display: inline-block;
    max-width: 220rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.grf .gdj .f1j .grk .grn {
    color: #151516;
}
.grf .gdj .f1j .grk .gro,
.grp {
    color: #58595b;
}
.grp {
    align-items: center;
    background-color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 60rpx;
    justify-content: center;
}
</style>
