<template>
    <view>
        <v class="uc" v-if="orderUserCnt > 2 && showOldFollow">
            <v class="ud">
                <v :class="'ue ' + (index == 0 ? 'uh' : '')" v-for="(item, index) in orderUserAvatarList" :key="index">
                    <a :src="item.avatar" vClass="uf ug"></a>
                </v>
                <v class="ui">
                    <v class="uj">已有</v>
                    <v class="uk">{{ orderUserCnt }}</v>
                    <v class="uj">个社群好友购买</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var r = require('../../@babel/runtime/w');
var t = require('../../c');
var o = {
    url: '/api/ktt_group/activity_goods/query_goods_atmosphere',
    $e: true,
    $c: true,
    logFilter: t.d3
};
(0, t.p)({
    p: {
        goodsId: [
            0,
            '',
            function (r, t) {
                if (r !== t) {
                    this.nS();
                }
            }
        ],
        collectionActivityNo: [
            0,
            '',
            function (r, t) {
                if (r !== t) {
                    this.nS();
                }
            }
        ],
        participateCount: [
            1,
            0,
            function (r) {
                console.log('vla', r);
            }
        ],
        title: [0, ''],
        needPadding: [2, true],
        showOldFollow: [2, true]
    },
    d: {
        orderUserCnt: 0,
        orderUserAvatarList: [],
        follower: ''
    },
    m: {
        nS: (0, t._)(function () {
            var that = this;
            var { goodsId: i, collectionActivityNo: n } = that;
            if (n && i) {
                return (0, t.G)(
                    (0, t.o)(
                        function () {
                            return (0, t.f)(
                                (0, t.b)(
                                    r(
                                        r({}, o),
                                        {},
                                        {
                                            data: {
                                                goods_id: i,
                                                activity_no: n
                                            }
                                        }
                                    )
                                ),
                                function (r) {
                                    if (r && r.result) {
                                        var t = (r.result.orderUserAvatarList || [])
                                            .filter((r) => !!r.nickname)
                                            .map((r) => r.nickname)
                                            .join('、');
                                        that.s({
                                            orderUserAvatarList: r.result.orderUserAvatarList || [],
                                            orderUserCnt: +r.result.orderUserCnt,
                                            follower: t
                                        });
                                    }
                                }
                            );
                        },
                        function () {
                            that.s({
                                orderUserAvatarList: [],
                                orderUserCnt: 0,
                                follower: ''
                            });
                        }
                    )
                );
            }
        })
    }
});
</script>
<style>
.uc {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
    padding: 0 32rpx;
    width: 100vw;
}
.uc,
.uc .ud {
    align-items: center;
    display: flex;
    flex-direction: row;
}
.uc .ud {
    height: 48rpx;
    justify-content: space-between;
}
.uc .ud .ue {
    margin-left: -12rpx;
}
.uc .ud .ue,
.uc .ud .uf {
    border-radius: 8rpx;
    height: 48rpx;
    width: 48rpx;
}
.uc .ud .uf.ug {
    border: 2rpx solid #fff;
}
.uc .ud .ue.uh {
    margin-left: 0rpx;
}
.uc .ui {
    align-items: center;
    display: flex;
    flex-direction: row;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    margin-left: 16rpx;
}
.uc .ui .uj {
    color: #58595b;
}
.uc .ui .uk {
    color: var(--theme-color-green, #07c160);
}
</style>
