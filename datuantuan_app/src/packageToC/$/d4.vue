<template>
    <view>
        <scroll-view scrollX class="aqb" :scrollY="false" v-if="associatedWordList.length">
            <v class="aqc main-class">
                <e
                    @onImpr="bh($event, { log: '7198598', value: item.word })"
                    @tap.native="handleSearch($event, { log: '7198598', value: item.word })"
                    :class="'aqd item-class ' + (activeKey === item.word ? 'lz' : '')"
                    data-log="7198598"
                    :data-value="item.word"
                    v-for="(item, index) in associatedWordList"
                    :key="index"
                >
                    {{ item.word }}
                </e>
            </v>
        </scroll-view>
    </view>
</template>

<script>
import __wtu_imp_e from '../../e/b1/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    externalClasses: ['main-class', 'item-class'],
    b: [e.cd],
    p: {
        scene: [1, 1],
        searchValue: [
            0,
            '',
            function (e) {
                this.$baseRequest({
                    url: '/api/ktt_search_rec/associated_words/associated_words_list',
                    $c: true,
                    data: {
                        scene: this.scene,
                        search_keyword: e
                    }
                }).then((e) => {
                    var {
                        result: { associatedWordList: s, requestId: a }
                    } = e;
                    this.s({
                        associatedWordList: s,
                        requestId: a
                    });
                });
            }
        ]
    },
    d: {
        associatedWordList: [],
        requestId: '',
        activeKey: ''
    },
    m: {
        handleSearch(s) {
            var a = (0, e.g)(s, 'value');
            var { requestId: t } = this;
            this.standardLogClick(s);
            this.s({
                activeKey: a
            });
            this.t('onSearch', {
                value: a,
                requestId: t,
                operation: 'recKeyword'
            });
        }
    }
});
</script>
<style>
.aqb {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
}
.aqc {
    color: #58595b;
    display: flex;
    flex-wrap: nowrap;
    font-size: 26rpx;
    line-height: 1;
    overflow: auto;
    padding: 18rpx 22rpx;
}
.aqc .aqd {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: inline-block;
    margin-left: 16rpx;
    padding: 16rpx;
    white-space: nowrap;
}
.aqc .aqd.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.aqc .aqd:first-child {
    margin-left: 0;
}
</style>
