<template>
    <view>
        <r style="display: contents">
            <el usePlace title="添加素材"></el>
            <v class="bk6">
                <a mode="widthFix" :src="item" vClass="a4j" v-for="(item, index) in images" :key="index"></a>
            </v>
            <hw @confirm="handleConfirm($event, { log: '7121954' })" data-log="7121954" okText="立即添加精选素材" type="confirm" v-if="collectionActivityNo"></hw>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var i = require('../../$/a5');
var o = require('../../c');
(0, i.p)({
    mixins: [t.hh, t.gm],
    pageProperties: o.d,
    data: {
        collectionActivityNo: null,
        images: [
            'https://promotion.pddpic.com/promo/ktt/wx/b54a.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/9f4a.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/c5fb.png.slim.png'
        ]
    },
    onLoad() {
        var { collection_activity_no: t } = this.$query;
        this.setData({
            collectionActivityNo: t
        });
        if (t) {
            this.setCloudStorage({
                scene: 65,
                data: 1
            });
        }
    },
    handleConfirm(i) {
        this.standardLogClick(i);
        var { collection_activity_no: o, init_with_none_material: a } = this.$query;
        (0, t.dz)({
            url: t.L.addActivityFeaturedMaterial,
            params: {
                collection_activity_no: o,
                init_with_none_material: a || ''
            }
        });
    }
});
</script>
<style>
.bk6 {
    background: #07c160;
    background-image: linear-gradient(-63deg, #11e28b, #3dda78);
}
.bk6,
.bk6 .a4j {
    width: 100vw;
}
</style>
