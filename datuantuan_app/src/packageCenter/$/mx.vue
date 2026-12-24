<template>
    <view>
        <v @tap.native="tl($event, { tagId: 'tab-item-wrap' })" id="tab-item-wrap">
            <slot></slot>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
(0, require('../../c').p)({
    relations: {
        eq: {
            type: 'parent'
        }
    },
    p: {
        key: [0, '']
    },
    d: {},
    lifetimes: {
        attached() {}
    },
    m: {
        getSelfTabRect() {
            return new Promise((t) => {
                uni.createSelectorQuery()
                    .in(this)
                    .select('#tab-item-wrap')
                    .boundingClientRect((r) => {
                        if (r) {
                            t(
                                e(
                                    {
                                        key: this.key
                                    },
                                    r
                                )
                            );
                        }
                    })
                    .exec();
            });
        },
        tl() {
            (this.getRelationNodes('eq') || []).forEach((e) => {
                e.tabScroll(this.key);
            });
        }
    }
});
</script>
<style></style>
