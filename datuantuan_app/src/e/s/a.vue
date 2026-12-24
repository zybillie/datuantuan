<template>
    <view>
        <v class="vi" v-if="businessRemarkMediaList && businessRemarkMediaList.length > 0">
            <v
                @tap.native.stop.prevent="n2($event, { idx: index, item })"
                class="e9"
                :data-idx="index"
                :data-item="item"
                v-for="(item, index) in businessRemarkMediaList"
                :key="index"
            >
                <g externalClass="vj" mode="aspectFill" :src="item.coverUrl || item.url"></g>

                <v class="ea" v-if="item.type === ELEMENTS_INFO_TYPE.VIDEO"></v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../bz/d';
import a from '../bv/e';
var e = require('../../@babel/runtime/w');
var r = require('../../c');
require('../../n/bh/a');
(0, r.p)({
    p: {
        businessRemarkMediaList: [4, []]
    },
    d: {
        ELEMENTS_INFO_TYPE: r.d4
    },
    m: {
        n2(i) {
            var { idx: a } = (0, r.g)(i);
            var { businessRemarkMediaList: s = [] } = this;
            var t = s.map((r) => {
                var { type: i } = r;
                return 0 === i
                    ? e(
                          e({}, r),
                          {},
                          {
                              type: 'image'
                          }
                      )
                    : 1 === i
                    ? e(
                          e({}, r),
                          {},
                          {
                              type: 'video'
                          }
                      )
                    : r;
            });
            uni.previewMedia({
                current: a,
                sources: t
            });
        }
    }
});
</script>
<style></style>
