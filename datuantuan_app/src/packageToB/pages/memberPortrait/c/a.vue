<template>
    <view>
        <v class="list-container">
            <v class="ach" v-if="list.length">
                <s @loadMore="loadMore" :hasMore="hasMore" noMoreBgColor="transparent" noMoreText="没有更多了～" :rootMargin="250">
                    <b2
                        @goToActivity="goToActivity"
                        @updateListItemWithData="updateListItemWithData"
                        :index="index"
                        :item="item"
                        :wxAvatar="wxAvatar"
                        :wxNickname="wxNickname"
                        v-for="(item, index) in list"
                        :key="index"
                    ></b2>
                </s>
            </v>
            <v class="tz" v-else-if="!loading">
                <v class="t1 tt">
                    <bw bottomMarginRatio="0" hintText="暂无订单" type="order"></bw>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import s from '../../../../e/b4/h/b';
import b2 from './b/a';
import bw from '../../../../e/b4/f/c';
import __wtu_imp_a from '../../../../e/bv/e';
var a = require('../../../../@babel/runtime/a');
var e = require('../../../../@babel/runtime/w');
var i = require('../../../../c');
var t = require('../../../c');
(0, i.p)({
    pageNumber: 1,
    p: {
        followerUserNo: [
            0,
            '',
            function () {
                this.initData();
            }
        ],
        activeTab: [
            1,
            -1,
            function () {
                this.initData();
            }
        ],
        isCaptainSelf: [2, false],
        wxAvatar: [0, ''],
        wxNickname: [0, '']
    },
    d: {
        hasMore: true,
        list: [],
        loading: false
    },
    m: {
        initData() {
            var { followerUserNo: a, activeTab: e } = this;
            if (e === t.bb.value && a) {
                this.pageNumber = 1;
                this.loadMore();
            }
        },
        loadMore: (0, i._)(function () {
            var that = this;
            if (!that.loading) {
                that.s({
                    loading: true
                });
                var r = 1 === that.pageNumber;
                return (0, i.f)(
                    (0, i.b)(
                        e(
                            e({}, t.b7),
                            {},
                            {
                                data: {
                                    user_no: that.followerUserNo,
                                    page_number: that.pageNumber,
                                    page_size: 10
                                }
                            }
                        )
                    ).catch(() => {
                        that.s({
                            hasMore: false,
                            loading: false
                        });
                    }),
                    function (e) {
                        that.pageNumber++;
                        var t = (e || {}).result || [];
                        if (t.length) {
                            that.s({
                                list: (r ? [] : that.list).concat(t.map(i.cM)),
                                hasMore: true,
                                loading: false
                            });
                        } else {
                            that.s({
                                hasMore: false,
                                loading: false
                            });
                        }
                    }
                );
            }
        }),
        goToActivity(a) {
            var { isCaptainSelf: e } = this;
            var { collectionActivityNo: t, displayType: r } = (0, i.g)(a);
            if (t) {
                (0, i.bK)(t, {
                    isSelf: e,
                    displayType: r
                });
            }
        },
        updateListItemWithData(t) {
            var { index: r, updateInfo: s } = (0, i.g)(t);
            var o = this.list[r];
            if (o) {
                this.s(a({}, 'list[' + r + ']', e(e({}, o), s)));
            }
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
.tz {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    padding: 240rpx 0;
    width: 100%;
}
.tz .tt {
    height: 260rpx;
    min-height: 0;
    width: 260rpx;
}
</style>
