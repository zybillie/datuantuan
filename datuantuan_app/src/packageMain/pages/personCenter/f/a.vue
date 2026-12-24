<template>
    <view>
        <v :class="'byr ' + (smallSize ? 'bok' : '') + ' external-class'">
            <v @tap.native="Ny" class="huj">
                <text v-if="searchType === SEARCH_TYPE.group">团购</text>
                <text v-else-if="searchType === SEARCH_TYPE.goodsId">商品ID</text>
                <a src="https://promotion.pddpic.com/promo/ktt/wx/de2e.png.slim.png" vClass="g3f"></a>
                <bq arrowClass="oe" @close="Nx" popoverClass="of" v-if="showPopover">
                    <v @tap.native.stop.prevent="doNothing" class="og">
                        <v
                            @tap.native.stop.prevent="Nz($event, { type: SEARCH_TYPE.group })"
                            :class="'b4r ' + (searchType === SEARCH_TYPE.group ? 'lz' : '')"
                            :data-type="SEARCH_TYPE.group"
                        >
                            团购
                        </v>
                        <v
                            @tap.native.stop.prevent="Nz($event, { type: SEARCH_TYPE.goodsId })"
                            :class="'b4r ' + (searchType === SEARCH_TYPE.goodsId ? 'lz' : '')"
                            :data-type="SEARCH_TYPE.goodsId"
                        >
                            商品ID
                        </v>
                    </v>
                </bq>
                <v class="h9"></v>
            </v>
            <v class="huh">
                <eg
                    isPlaceHolderAlignLeft
                    @onSearch="handleSearch($event, { log: '7331188' })"
                    data-log="7331188"
                    exClsSearchAreaClass="hug"
                    exClsSearchClass="bys"
                    exClsSearchIconClass="hui"
                    :placeholder="searchType === SEARCH_TYPE.goodsId ? '搜索商品ID' : '搜索团购标题'"
                    placeholderStyle="color: #9C9C9C"
                    :searchValue="searchValue"
                ></eg>
            </v>
        </v>
    </view>
</template>

<script>
import bq from '../../../../e/c6/a';
import eg from '../../../../e/b4/k/b';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    externalClasses: ['external-class'],
    p: {
        searchType: [1, e.j3.group],
        searchValue: [0, ''],
        smallSize: [2, false]
    },
    d: {
        SEARCH_TYPE: e.j3,
        searchType: e.j3.group,
        showPopover: false
    },
    lifetimes: {
        attached() {}
    },
    m: {
        Nx() {
            this.s({
                showPopover: false
            });
        },
        Ny() {
            this.s({
                showPopover: true
            });
        },
        doNothing() {},
        handleSearch(s) {
            var { value: a = '' } = (0, e.g)(s);
            this.t('onSearch', {
                value: a
            });
        },
        Nz(s) {
            var { type: a } = (0, e.g)(s);
            this.Nx();
            this.t('changeType', {
                type: a
            });
        }
    }
});
</script>
<style></style>
