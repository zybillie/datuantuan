<template>
    <view>
        <r style="display: contents">
            <el usePlace title="不参与龙虎榜的团"></el>
            <block v-if="feedsList.length">
                <cn
                    @handleShare="handleShare"
                    @updateFeedsItem="updateFeedsItem"
                    :canCreateModifyGroup="canCreateModifyGroup"
                    :index="index"
                    :item="item"
                    v-for="(item, index) in feedsList"
                    :key="index"
                ></cn>
                <t></t>
            </block>
            <v class="tt" v-else-if="!isLoading">
                <bw hintText="暂无数据"></bw>
            </v>
            <eu @close="hideShare" :shareInfo="shareInfo" :shareTrackingInfo="shareTrackingInfo" :show="showShare"></eu>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var s = require('../../c');
var r = require('../../$/bj');
(0, i.p)({
    pageProperties: s.bu,
    mixins: [a.gy, r.h],
    data: {
        feedsList: [],
        isLoading: true,
        CURRENT_HELP_SELL_STATUS: a.cn,
        shareTrackingInfo: {}
    },
    onLoad() {
        this.$eventChannel.once(249, (e) => {
            var { selectList: t } = e;
            this.queryActNoFeeds(t);
        });
    },
    queryActNoFeeds: (0, a._)(function (e) {
        var that = this;
        that.setData({
            isLoading: true
        });
        return (0, a.f)(
            that
                .$baseRequest(
                    t(
                        t({}, s.bv),
                        {},
                        {
                            data: {
                                activity_no_list: e
                            }
                        }
                    )
                )
                .catch(() => {
                    that.setData({
                        isLoading: false
                    });
                }),
            function (e) {
                if (e && e.result) {
                    var { activityFeeds: t = [] } = e.result;
                    var s = t.map((e) => (0, a.dO)(e));
                    that.setData({
                        feedsList: s,
                        isLoading: false
                    });
                }
            }
        );
    }),
    updateFeedsItem: (0, a._)(function (i) {
        var that = this;
        var { activityNo: r } = (0, a.g)(i);
        that.$baseRequest(
            t(
                t({}, a.hS),
                {},
                {
                    data: {
                        activityNo: r
                    }
                }
            )
        )
            .then((t) => {
                var { helpSellStatus: i } = t.result || {};
                var { feedsList: n } = that;
                var c = n.findIndex((e) => e.activityNo === r);
                if (c >= 0) {
                    var u = n[c];
                    var { canCopyHelpSell: l, helpSellCopyActivity: o = {} } = u || {};
                    o.status = i;
                    u.helpSellCopyActivity = o;
                    u.canCopyHelpSell = l && i === a.cn.CAN_SELL;
                    that.setData(e({}, 'feedsList[' + c + ']', u));
                }
            })
            .catch(a.e);
        return (0, a.f)();
    })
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
</style>
