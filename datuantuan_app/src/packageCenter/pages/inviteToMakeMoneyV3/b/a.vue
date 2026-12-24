<template>
    <view>
        <p slow @close="close" :show="show" :title="displayMonth + '月预估新增奖励'" titleClass="hhh">
            <v class="hhi" slot="sup-title">(数据每天更新1次)</v>
            <v class="rn" slot="body">
                <block v-if="inited">
                    <block v-if="list.length > 0">
                        <v class="ack da9">
                            <v class="m3">头像/昵称</v>
                            <v class="ess">任务奖励(元)</v>
                        </v>
                        <scroll-view scrollY class="mr">
                            <s @loadMore="DN" :hasMore="hasMore" noMoreBgColor="#fff" :rootMargin="200">
                                <v class="ack" v-for="(item, index) in list" :key="index">
                                    <v class="m3">
                                        <v class="h">
                                            <a :src="item.userInfo.avatar"></a>
                                        </v>
                                        <v class="j2">{{ item.userInfo.nickname }}</v>
                                    </v>

                                    <v class="ess">
                                        <text>{{ item.monthLadderBonusStr }}</text>
                                    </v>
                                </v>
                            </s>
                        </scroll-view>
                    </block>
                    <bw :hintText="'暂无奖励'" type="order" v-else></bw>
                </block>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import s from '../../../../e/b4/h/b';
import __wtu_imp_t from '../../../../e/b4/a/a';
import bw from '../../../../e/b4/f/c';
import p from '../../../../e/b7/c';
import a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
var n = require('../../../c');
var i = (n) =>
    t(
        t({}, n),
        {},
        {
            monthComssBonusStr: e.N.price(n.monthComssBonus, 100),
            monthLadderBonusStr: e.N.price(n.monthLadderBonus, 100)
        }
    );
(0, e.p)({
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    this.DN();
                }
            }
        ],
        displayMonth: [0, '']
    },
    d: {
        inited: false,
        list: [],
        page: 1,
        hasMore: true
    },
    fetching: false,
    m: {
        close() {
            this.t('close');
        },
        DN: (0, e._)(function () {
            var that = this;
            var { page: o, hasMore: r, list: a } = that;
            if (!that.fetching && r) {
                that.fetching = true;
                return (0, e.n)(
                    (0, e.o)(function () {
                        return (0, e.f)(
                            that.$baseRequest(
                                t(
                                    t({}, n.bn),
                                    {},
                                    {
                                        data: {
                                            page: o,
                                            size: n.bh
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                var e = (t.list || []).map(i);
                                that.s({
                                    inited: true,
                                    list: 1 === o ? e : a.concat(e),
                                    hasMore: e.length >= n.bh,
                                    page: o + 1
                                });
                            }
                        );
                    }, e.q),
                    function () {
                        that.fetching = false;
                    }
                );
            }
        })
    }
});
</script>
<style>
.rn {
    background-color: #fff;
    min-height: 50vh;
}
.rn .mr {
    max-height: 60vh;
}
.rn .ack {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 28rpx;
    height: 108rpx;
    justify-content: space-between;
    padding: 0 28rpx;
    width: 100%;
}
.rn .ack.da9 {
    color: #58595b;
    font-size: 24rpx;
    height: 72rpx;
}
.rn .ack .m3 {
    align-items: center;
    display: flex;
    justify-content: flex-start;
    width: 75%;
}
.rn .ack .m3 .h {
    border-radius: 8rpx;
    height: 64rpx;
    overflow: hidden;
    width: 64rpx;
}
.rn .ack .m3 .h image {
    height: 100%;
    width: 100%;
}
.rn .ack .m3 .j2 {
    margin-left: 16rpx;
    max-width: 679rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.rn .ack .ess {
    width: 25%;
}
.rn .ack text {
    color: #ff6722;
    font-family: ktt-number;
    font-weight: 700;
}
.hhh {
    display: flex;
}
.hhi {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    margin-left: 4rpx;
}
</style>
