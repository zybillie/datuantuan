<template>
    <view>
        <r style="display: contents">
            <el usePlace title="分渠道推广数据"></el>
            <block v-if="listData.length || hasMore">
                <s @loadMore="loadMoreData" :hasMore="hasMore" :loading="isLoading" noMoreText="">
                    <v class="item" v-for="(item, index) in listData" :key="index">
                        <v class="j2">{{ item.channelName }}</v>

                        <v class="gn">
                            <v class="bbm">
                                累计推荐佣金
                                <text>¥{{ item.recCommissionYuan }}</text>
                            </v>
                            <v class="bbm">
                                累计推荐人次
                                <text>{{ item.recCount }}人次</text>
                            </v>
                        </v>
                    </v>
                </s>
                <t></t>
            </block>
            <v class="tt" v-if="!listData.length && !isLoading && !hasMore">
                <bw hintText="暂无渠道推广数据"></bw>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = require('../../c');
function i(t) {
    return e(
        e({}, t),
        {},
        {
            recCommissionYuan: a.N.price(t.recCommission, 100)
        }
    );
}
class r extends a.B {
    constructor(a) {
        if (void 0 === a) {
            a = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gateway/rec_channel/query_data/list',
                    $c: true,
                    $s: true
                },
                a
            ),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 20,
            key: 'channelId',
            name: 'ChannelDataModel'
        });
    }
    formatData(e) {
        var { recChannelDataVolist: a } = e.result;
        return (a || []).map(i);
    }
}
(0, a.f_)({
    pageProperties: t._,
    behaviors: [],
    initProperties: {
        channelModel: null
    },
    data: {
        listData: [],
        isLoading: true,
        hasMore: false
    },
    methods: {
        onSign() {
            this.loadMoreData();
        },
        getModel() {
            this.channelModel || (this.channelModel = new r());
            return this.channelModel;
        },
        loadMoreData() {
            var e = this.getModel();
            this.s({
                isLoading: true
            });
            return e
                .getNextPage()
                .then((e) => {
                    var { originList: a = [], list: t = [], pageNumber: i } = e;
                    this.s({
                        hasMore: a.length > 0,
                        listData: 1 === i ? t : this.listData.concat(t),
                        isLoading: false
                    });
                })
                .catch(() => {
                    this.s({
                        isLoading: false,
                        hasMore: false
                    });
                });
        }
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
.item,
page {
    background: #fff;
}
.item {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.item .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.item .gn {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
}
.item .gn .bbm {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-right: 24rpx;
}
.item .gn .bbm text {
    color: #ff6722;
    margin-left: 10rpx;
}
</style>
