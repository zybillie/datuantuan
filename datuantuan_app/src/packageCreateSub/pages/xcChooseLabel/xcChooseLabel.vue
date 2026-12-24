<template>
    <view>
        <r style="display: contents">
            <el usePlace title="选择标签"></el>
            <hw @cancel="handleCancel" @confirm="handleConfirm" :okText="'确定(' + selectCount + ')'" type="cancel-confirm">
                <nh @onSelectChange="handleSelectChange($event, { tagId: 'xcLabelList' })" id="xcLabelList" :initSelectMap="selectMap" slot="main" v-if="isInit"></nh>
            </hw>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var t = require('../../../c');
var a = require('../../c');
(0, e.p)({
    mixins: [t.gl],
    pageProperties: a.g,
    data: {
        selectMap: {}
    },
    onLoad() {
        var { labels: e } = this.$query;
        try {
            var t = (JSON.parse(e) || []).reduce((e, t) => ((e[t] = true), e), {});
            this.setData({
                isInit: true,
                selectMap: t,
                selectCount: Object.keys(t).length
            });
        } catch (e) {
            console.log('CatchClause', e);
            console.log('CatchClause', e);
        }
    },
    handleSelectChange(e) {
        var { selectCount: a } = (0, t.g)(e);
        this.setData({
            selectCount: a
        });
    },
    handleCancel() {
        (0, t.dy)();
    },
    handleConfirm() {
        var e = this.zpSelectComponent('#xcLabelList');
        if (e) {
            this.$eventChannel.emitPromise(32, e.getSelectList(), false);
            (0, t.dy)();
        }
    }
});
</script>
<style>
page {
    background-color: #fff;
}
</style>
