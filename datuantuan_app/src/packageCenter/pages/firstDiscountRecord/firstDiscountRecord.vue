<template>
    <view>
        <r style="display: contents">
            <el usePlace title="店优惠记录"></el>
            <v class="c28">
                <s @loadMore="queryDiscountRecord" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="200" v-if="recordList.length">
                    <v class="l7" v-for="(item, index) in recordList" :key="index">
                        <j9 :discountItem="item"></j9>
                    </v>
                </s>
                <t></t>
            </v>
            <v class="tt" v-if="!isLoading && !recordList.length">
                <bw hintText="暂无优惠记录"></bw>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../$/a5');
var a = require('../../../c');
var r = require('../../c');
class i extends a.B {
    constructor(t) {
        super({
            requestConfig: e(e({}, r.aV), t),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'eventNo',
            name: 'DiscountModel'
        });
    }
    formatData(e) {
        var { discountInfoList: t } = e.result;
        return t.map(r.aW);
    }
}
(0, t.p)({
    pageProperties: r.aU,
    data: {
        hasMore: false,
        isLoading: true,
        recordList: []
    },
    onLoad() {
        this.queryDiscountRecord();
    },
    getModel() {
        this.discountModel || (this.discountModel = new i());
        return this.discountModel;
    },
    queryDiscountRecord() {
        var e = this.getModel();
        this.setData({
            isLoading: true
        });
        e.getNextPage()
            .then((e) => {
                var { list: t, pageNumber: a, abort: r, originList: i } = e;
                r ||
                    this.setData({
                        hasMore: i.length > 0,
                        recordList: 1 === a ? t : this.recordList.concat(t),
                        isLoading: false
                    });
            })
            .catch(() => {
                this.setData({
                    isLoading: false,
                    hasMore: false
                });
            });
    }
});
</script>
<style>
.c28 {
    padding: 24rpx;
}
.c28 .l7 {
    margin-top: 24rpx;
}
.c28 .l7:first-child {
    margin-top: 0;
}
</style>
