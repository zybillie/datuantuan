<template>
    <view>
        <v @tap.native="sd" class="bvz">
            <g
                @tap.native.stop.prevent="confirm($event, { shareId: item.id })"
                :data-share-id="item.id"
                externalClass="bv0"
                :src="headerNavigation.getData($isAcgTheme, item)"
                v-for="(item, index) in copyLinkItems"
                :key="index"
            ></g>
            <v class="dl">链接有效期30天</v>
        </v>
    </view>
</template>

<script>
import g from '../../bz/d';
import a from '../../bv/e';
(0, require('../../../c').p)({
    p: {
        copyLinkItems: [4, []]
    },
    d: {},
    m: {
        sd() {
            this.t('close');
        },
        confirm(t) {
            var i;
            this.t('confirm', null === (i = null == t ? void 0 : t.currentTarget) || void 0 === i ? void 0 : i.dataset);
        }
    }
});
</script>
<style></style>
