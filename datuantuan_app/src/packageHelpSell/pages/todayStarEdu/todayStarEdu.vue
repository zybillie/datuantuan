<template>
    <view>
        <r style="display: contents">
            <el :showHeader="false" title="【明星团】攻略" :usePlace="false"></el>
            <hw @confirm="handleConfirm" :containerClass="hideBtn ? 'e3q' : ''" :noBottom="hideBtn" okText="我知道了，去体验">
                <v slot="main">
                    <a mode="widthFix" :src="item" vClass="aef" v-for="(item, index) in list" :key="index"></a>
                </v>
            </hw>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var o = require('../../c');
(0, t.f_)({
    pageProperties: o.b$,
    behaviors: [t.cj],
    data: {
        freqShowStore: {
            92: false
        },
        list: [
            'https://promotion.pddpic.com/promo/ktt/wx/ac0a.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/5b42.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/f824.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/3c4b.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/2942.png.slim.png'
        ],
        hideBtn: false
    },
    methods: {
        onLoad() {
            this.initQuery();
        },
        onSignIn: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.checkFrequencyShow(92), function () {
                that.hideFrequencyShow(92);
            });
        }),
        initQuery() {
            var { hide_btn: t = false } = this.$query;
            this.s({
                hideBtn: !!t
            });
        },
        handleConfirm() {
            this.$click({
                page_el_sn: 8357255
            });
            (0, t.dz)({
                url: t.L.todayStarCaptains
            });
        }
    }
});
</script>
<style>
page {
    background-color: #f9f0e4;
}
.aef {
    display: block;
    width: 100%;
}
.e3q {
    padding-bottom: 0 !important;
}
</style>
