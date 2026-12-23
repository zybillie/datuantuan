<template>
    <view>
        <r style="display: contents">
            <el usePlace title="管理分组"></el>
            <v class="t">
                <v>已有推荐组</v>
                <v @tap.native="handleListSort($event, { path: 'draging' })" :class="'eo7 ' + (draging ? 'draging' : '')" data-path="draging">
                    <a src="wx/e398" vClass="dk8" :webp="false" v-if="!draging"></a>
                    {{ draging ? '完成' : '调整顺序' }}
                </v>
            </v>
            <n1
                @handleModify="handleModify"
                @onListChange="handleListChange"
                countOneLine="1"
                :enableDrag="draging"
                grap="0"
                itemHeight="96"
                itemWidth="0"
                :list="list"
                v-if="list.length"
            ></n1>
            <v class="tt" v-else>
                <bw hintText="暂无分组" type="search"></bw>
            </v>
            <t deltaHeight="138"></t>
            <v class="cy5" v-if="!draging">
                <v class="eo8">
                    <v @tap.native="handleToRecycle" class="eo9">
                        <a src="wx/420d" vClass="eo_" :webp="false"></a>
                        <v>回收站</v>
                    </v>
                    <v @tap.native="handleAdd" class="btn">添加推荐组({{ list.length }}/200)</v>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var r = require('../../$/a5');
var t = require('../../c');
(0, r.p)({
    mixins: [a.gl],
    pageProperties: t.G,
    data: {
        list: [],
        draging: false
    },
    preRandIdList: [],
    onLoad() {
        this.queryTab();
    },
    onShow() {
        if (this.$hasShow) {
            this.queryTab();
        }
    },
    queryTab() {
        this.$baseRequest(e({}, t.x)).then((a) => {
            var {
                result: { recOwnerGroupInfos: r }
            } = a;
            this.setData({
                list: (r || []).map((a) =>
                    e(
                        e({}, a),
                        {},
                        {
                            name: a.groupName,
                            key: '' + a.groupId
                        }
                    )
                )
            });
            this.preRandIdList = (r || []).map((e) => e.rankId);
        });
    },
    handleListChange(e) {
        var { list: r } = (0, a.g)(e);
        this.setData({
            list: r
        });
    },
    handleAdd() {
        (0, a.O)({
            url: a.L.helpSellerBatchRec,
            params: {
                is_from_circle: 1
            }
        });
    },
    handleListSort: (0, a._)(function (e) {
        var that = this;
        return (0, a.D)(function () {
            if (that.draging) {
                that.$showLoading();
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/rec_owner_group/manage_group',
                            $c: true,
                            $s: true,
                            data: {
                                recGroupManageVolist: that.list
                                    .map((e, a) => ({
                                        groupId: e.groupId,
                                        rankId: that.preRandIdList[a]
                                    }))
                                    .reverse()
                            }
                        })
                        .then(() => {
                            that.setDataBooleanChange(e);
                        })
                        .catch(a.e),
                    function () {
                        that.$hideLoading();
                    }
                );
            }
            that.setDataBooleanChange(e);
        });
    }),
    handleToRecycle() {
        (0, a.O)({
            url: a.L.supplyGroupRecycleList
        });
    },
    handleModify(e) {
        var { groupInfo: r } = (0, a.g)(e);
        this.$eventChannel.cancel(282);
        this.$eventChannel.emitPromise(282, r);
        (0, a.O)({
            url: a.L.helpSellerBatchRecGroup,
            params: {
                is_from_circle: 1
            }
        });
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
.t {
    background-color: #fff;
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.t,
.t .eo7 {
    align-items: center;
    display: flex;
}
.t .eo7 {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    font-weight: 400;
    line-height: 1;
    padding: 12rpx;
}
.t .eo7 .dk8 {
    height: 30rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.cy5 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 99;
}
.eo8 {
    align-items: center;
    display: flex;
    justify-content: center;
}
.eo8 .eo9 {
    color: #58595b;
    font-size: 22rpx;
    margin-left: -8rpx;
    margin-right: 16rpx;
    text-align: center;
    width: 156rpx;
}
.eo8 .eo9 .eo_ {
    display: block;
    height: 52rpx;
    margin: auto auto 8rpx;
    width: 52rpx;
}
.eo8 .btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 538rpx;
}
</style>
