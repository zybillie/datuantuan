<template>
    <view>
        <v class="ih">
            <g
                @tap.native.stop.prevent="showSelect"
                externalClass="hoq"
                :externalStyle="itemContent.height ? 'height:' + itemContent.height + 'px;' : ''"
                mode="widthFix"
                resizeMaxWidth="981"
                :src="itemContent.content"
            ></g>
        </v>
    </view>
</template>

<script>
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        itemContent: [3, {}]
    },
    m: {
        close: function () {
            this.t('close');
        },
        showSelect() {
            var { itemContent: t } = this;
            this.t('changeMediaInfo', {
                itemContent: t
            });
        }
    }
});
</script>
<style>
.ih .hoq {
    border-radius: 8rpx;
    width: 100%;
}
</style>
