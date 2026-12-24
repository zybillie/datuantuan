<template>
    <view>
        <p useCustomClose @close="close" :show="show">
            <v class="bee" slot="body">
                <scroll-view scrollY class="ux" :scrollTop="scrollTop">
                    <v class="gk">
                        <v class="fo">
                            <v class="t">选择团购商品</v>
                            <v @tap.native="close" class="bq"></v>
                        </v>
                        <gz @onSubmit="handleSubmit($event, { tagId: 'activity-panel' })" id="activity-panel" :selectList="selectList"></gz>
                    </v>
                </scroll-view>
            </v>
        </p>
    </view>
</template>

<script>
import gz from '../../../../a/a/a';
import p from '../../../../../e/b7/c';
import a from '../../../../../e/bv/e';
var t = require('../../../../../@babel/runtime/w');
var i = require('../../../../../c');
var e = require('../../../../c');
(0, i.p)({
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    this.wo();
                }
            }
        ],
        liveShowConfigVo: [
            3,
            {},
            function (t) {
                var { liveShowActivityVolist: i } = t || {};
                var e = (i || []).map((t) => t.activityNo);
                this.s({
                    selectList: e
                });
            }
        ],
        kttShowId: [0, ''],
        fansCard: [3, {}]
    },
    activityComponent: null,
    d: {
        selectList: [],
        scrollTop: 0
    },
    m: {
        close() {
            this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-panel'));
            (this.activityComponent && this.activityComponent.checkCloseInnerPanel()) ||
                (this.s({
                    scrollTop: 0
                }),
                this.t('close'));
        },
        handleSubmit: (0, i._)(function (o) {
            var that = this;
            var { selectList: n } = (0, i.g)(o);
            if (null == n ? void 0 : n.length) {
                var { liveShowConfigVo: a, kttShowId: c, fansCard: r } = that;
                return (0, i.G)(
                    (0, i.o)(function () {
                        var o = {
                            cover: a.cover,
                            title: a.title,
                            list_style: a.listStyle,
                            push_type: a.pushType,
                            activity_no_list: n,
                            entry_type: 2,
                            ktt_show_id: c,
                            live_show_start_time: a.liveShowStartTime
                        };
                        if (null == r ? void 0 : r.cardId) {
                            var { cardName: l, cardDesc: h, cardId: v, cardUrl: d } = r;
                            o.fans_card = {
                                card_id: v,
                                card_name: l,
                                card_url: d,
                                card_desc: h
                            };
                        }
                        return (0, i.f)(
                            that.$baseRequest(
                                t(
                                    t({}, e.m),
                                    {},
                                    {
                                        data: o
                                    }
                                )
                            ),
                            function (t) {
                                if (t.result && t.success) {
                                    that.$showToast({
                                        title: '修改成功'
                                    });
                                    that.close();
                                    that.t('onRefresh');
                                }
                            }
                        );
                    }, i.q)
                );
            }
            that.$showToast({
                title: '请选择团购'
            });
        }),
        wo() {
            this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-panel'));
            if (this.activityComponent) {
                this.activityComponent.refresh();
            }
        }
    }
});
</script>
<style>
.bee {
    background-color: #f5f5f5;
    border-radius: 24rpx 24rpx 0 0;
}
.bee .fo {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx 24rpx;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 3;
}
.bee .fo .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.bee .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7136.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.bee .ux {
    height: 80vh;
    position: relative;
}
</style>
