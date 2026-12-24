<template>
    <view>
        <p slow @close="close" :show="show" title="选择自提点">
            <v class="br4" slot="body">
                <s @loadMore="loadList" :hasMore="hasMore" :loading="loading" noMoreBgColor="transparent" noMoreText="没有更多了" :rootMargin="300">
                    <v class="h79">
                        <v @tap.native="handleChange($event, { siteInfo: item })" class="h7_" :data-site-info="item" v-for="(item, index) in siteList" :key="index">
                            <v class="j2">{{ item.siteName }}</v>

                            <v class="ni">
                                <v class="bnh" v-if="item.siteNo === selectedSiteNo"></v>
                            </v>
                        </v>
                    </v>
                </s>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import s from '../../../../e/b4/h/b';
import __wtu_imp_t from '../../../../e/b4/a/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var i = require('../../../c');
(0, t.p)({
    p: {
        selectedSiteNo: [0, ''],
        show: [2, false]
    },
    d: {
        siteList: []
    },
    pageNumber: 1,
    listHelper: null,
    lifetimes: {
        attached() {
            this.reloadList();
        }
    },
    m: {
        close() {
            this.t('close');
        },
        handleChange(e) {
            var { siteInfo: i } = (0, t.g)(e);
            this.t('change', {
                siteInfo: i
            });
            this.close();
        },
        reloadList() {
            this.pageNumber = 1;
            this.loadList();
        },
        loadList: (0, t._)(function () {
            var that = this;
            var a = 1 === that.pageNumber;
            that.s({
                loading: true
            });
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, i.bj),
                            {},
                            {
                                data: {
                                    page: that.pageNumber++,
                                    pageSize: 10
                                }
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    var { records: t = [] } = (null == e ? void 0 : e.result) || {};
                    var i = that.getListHelper(a).formatListData(t);
                    that.s({
                        loading: false,
                        siteList: (a ? [] : that.siteList).concat(i),
                        hasMore: t.length > 0
                    });
                }
            );
        }),
        getListHelper(e) {
            if (void 0 === e) {
                e = false;
            }
            (this.listHelper && !e) ||
                (this.listHelper = new t.ap({
                    uniqueKey: 'siteNo'
                }));
            return this.listHelper;
        }
    }
});
</script>
<style>
.br4 {
    background-color: #fff;
    max-height: 50vh;
    overflow: auto;
}
.br4 .h79 .h7_ {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 40rpx 32rpx;
}
.br4 .h79 .h7_ .j2 {
    color: #151516;
    flex-grow: 1;
    font-size: 32rpx;
    line-height: 38rpx;
    overflow: hidden;
}
.br4 .h79 .h7_ .ni {
    flex-shrink: 0;
    height: 44rpx;
    margin-left: 32rpx;
    width: 44rpx;
}
.br4 .h79 .h7_ .ni .bnh {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
</style>
