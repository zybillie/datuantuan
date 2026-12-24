<template>
    <view>
        <r style="display: contents">
            <el usePlace title="选择团购商品"></el>
            <gz @onSubmit="handleSubmit" :maxSelectCnt="maxSelectCnt" :selectList="selectList"></gz>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var e = require('../../$/a5');
var i = require('../../c');
(0, e.p)({
    pageProperties: i.C,
    data: {
        selectList: [],
        maxSelectCnt: i.M
    },
    onLoad() {
        this.$eventChannel.once(254, (t) => {
            var { activityNoList: e = [] } = t;
            this.setData({
                selectList: e
            });
        });
        var { max_select_cnt: t } = this.$query;
        this.setData({
            maxSelectCnt: t ? +t : i.M
        });
    },
    handleSubmit(e) {
        var { selectList: i, activityInfo: a } = (0, t.g)(e);
        this.$eventChannel.emitPromise(255, {
            selectList: i,
            activityInfo: a
        });
        (0, t.dy)();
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
</style>
