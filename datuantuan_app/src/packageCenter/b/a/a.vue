<template>
    <view>
        <p slow @close="cG($event, { eventName: 'close' })" data-event-name="close" :show="show" title="适用团购">
            <v class="aw2" slot="body">
                <v @tap.native="handleToDetail" class="eh">
                    <hz :activityNo="activityInfo.collectionActivityNo" :item="activityInfo" :showEditControl="false"></hz>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import hz from '../../../d/m/a';
import t from '../../../e/b4/a/a';
import a from '../../../e/bv/e';
var i = require('../../../c');
(0, i.p)({
    b: [i.dM],
    p: {
        show: [2, false],
        activityInfo: [3, {}]
    },
    d: {},
    m: {
        handleToDetail() {
            (0, i.O)({
                url: i.L.chainDetail,
                params: {
                    collection_activity_no: this.activityInfo.activityNo
                }
            });
        }
    }
});
</script>
<style>
.aw2 {
    background-color: #f0f0f0;
    padding-bottom: 58rpx;
}
.eh {
    background-color: #fff;
}
</style>
