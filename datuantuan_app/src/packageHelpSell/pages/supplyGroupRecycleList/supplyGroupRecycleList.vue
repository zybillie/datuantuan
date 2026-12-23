<template>
    <view>
        <r style="display: contents">
            <el usePlace title="推荐组回收站"></el>
            <s
                @loadMore="loadSupplyGroup"
                :hasMore="hasMore"
                :loadMoreError="loadMoreError"
                :loading="loading"
                noMoreText=""
                :rootMargin="250"
                v-if="hasMore || loading || loadMoreError || supplyOwnerGroupList.length"
            >
                <v class="ack" v-for="(item, index) in supplyOwnerGroupList" :key="index">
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

                    <b9 @tap.native="handleRecycle($event, { id: item.groupId })" :data-id="item.groupId" exClsButtonClass="a76" text="还原" type="cancel"></b9>
                </v>
            </s>
            <v class="tt" v-else>
                <bw hintText="暂无数据" type="search"></bw>
            </v>
            <t></t>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var r = require('../../$/a5');
var t = require('../../c');
class a extends e.B {
    constructor() {
        super({
            requestConfig: {
                url: '/api/ktt_gateway/rec_owner_group/query_deleted_group',
                $c: true
            },
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 20,
            key: 'groupId',
            name: 'RecOwnerGroupInfosModel'
        });
    }
    formatList(e) {
        return e.recOwnerGroupInfos;
    }
}
(0, r.p)({
    pageProperties: t.bX,
    data: {
        supplyOwnerGroupList: [],
        hasMore: true,
        loading: false,
        loadMoreError: false
    },
    model: null,
    onLoad() {
        this.loadSupplyGroup();
    },
    getModel() {
        this.model || (this.model = new a());
        return this.model;
    },
    loadSupplyGroup() {
        this.setData({
            loading: true,
            hasMore: true,
            loadMoreError: false
        });
        this.getModel()
            .getNextPage()
            .then((e) => {
                var { abort: r, originList: t = [], list: a = [], isFirstPage: o } = e;
                r ||
                    this.setData({
                        supplyOwnerGroupList: o ? a : this.supplyOwnerGroupList.concat(a),
                        hasMore: !!t.length,
                        loading: false
                    });
            })
            .catch(() => {
                this.setData({
                    loading: false,
                    hasMore: false,
                    loadMoreError: true
                });
            });
    },
    handleRecycle(r) {
        var { id: t } = (0, e.g)(r);
        this.$showLoading();
        this.$baseRequest({
            url: '/api/ktt_gateway/rec_owner_group/create_group',
            $c: true,
            data: {
                group_id: t
            }
        })
            .then(() => {
                this.setData({
                    supplyOwnerGroupList: this.supplyOwnerGroupList.filter((e) => e.groupId !== t)
                });
                this.$hideLoading();
                this.$showToast({
                    title: '还原成功'
                });
            })
            .catch(e.e);
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.ack {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 0 32rpx 0 52rpx;
}
.ack .left {
    display: flex;
    flex-shrink: 0;
    justify-content: center;
    padding-top: 44rpx;
    width: 100rpx;
}
.ack .gn {
    flex: 1;
    margin: 16rpx 0 24rpx;
}
.ack .gn .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    justify-content: flex-start;
    line-height: 1.5;
}
.ack .gn .t .aiz {
    font-weight: 700;
    max-width: 490rpx;
}
.ack .gn .dl,
.ack .gn .t .aiz {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ack .gn .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 12rpx;
    max-width: 500rpx;
}
.ack .gn .exl {
    align-items: center;
    display: flex;
    justify-content: flex-start;
    margin-top: 16rpx;
    padding-left: 15rpx;
}
.ack .gn .exl .cwu {
    border: 2rpx solid #fff;
    border-radius: 8rpx;
    height: 40rpx;
    margin-left: -16rpx;
    width: 40rpx;
}
.ack .gn .exl .exm {
    height: 36rpx;
    margin-left: -16rpx;
    width: 36rpx;
}
.ack .a76 {
    border-radius: 8rpx;
    flex-shrink: 0;
    font-size: 26rpx;
    font-weight: 400;
    height: 50rpx;
    width: 110rpx;
}
</style>
