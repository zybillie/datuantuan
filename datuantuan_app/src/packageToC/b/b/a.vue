<template>
    <view>
        <s @loadMore="onLoadData" :hasMore="hasMore" :loading="loading" noMoreText="" :rootMargin="200">
            <block v-for="(addressInfoVo, index) in nearbyList" :key="index">
                <v class="h9" v-if="index !== 0"></v>

                <v class="a_5">
                    <vd
                        @onSelectChange="handleSelectChange"
                        :data="addressInfoVo"
                        :hideAddressDetail="hideAddressDetail"
                        :selectAddress="selectAddress"
                        :showLastTag="addressInfoVo.isLastTimeUsed"
                        :showNearestTag="addressInfoVo.isClosestSite"
                    ></vd>
                </v>
            </block>
            <v class="gye" v-if="farAwayList.length">以下自提点距你超过100km</v>
            <block v-for="(addressInfoVo, index) in farAwayList" :key="index">
                <v class="h9"></v>

                <vd
                    @onSelectChange="handleSelectChange"
                    :data="addressInfoVo"
                    :hideAddressDetail="hideAddressDetail"
                    :selectAddress="selectAddress"
                    :showLastTag="addressInfoVo.isLastTimeUsed"
                ></vd>
            </block>
        </s>
    </view>
</template>

<script>
import __wtu_imp_s from '../../../e/b4/h/b';
import vd from '../a/a';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
export default {
    components: {
        s,
        vd,
        a
    },
    data() {
        return {
            nearbyList: [],
            farAwayList: [],

            addressInfoVo: {
                isLastTimeUsed: '',
                isClosestSite: ''
            }
        };
    },
    props: {
        hasMore: {
            type: Boolean,
            default: false
        },
        loading: {
            type: Boolean,
            default: false
        },
        selectAddress: {
            type: Object,
            default: () => ({})
        },
        topList: {
            type: Array,
            default: () => []
        },
        list: {
            type: Array,
            default: () => []
        },
        hideAddressDetail: {
            type: Boolean,
            default: false
        }
    },
    methods: {
        init() {
            var { topList: e, list: t } = this;
            var a = [];
            var s = [];
            var i = {};
            [...e, ...t].forEach((e) => {
                i[e.siteNo] || ((i[e.siteNo] = true), e.distance > 100000 ? s.push(e) : a.push(e));
            });
            this.setData({
                nearbyList: a,
                farAwayList: s
            });
        },
        onLoadData() {
            this.$emit('onLoadData');
        },
        handleSelectChange(t) {
            this.$emit('onSelectChange', {
                detail: (0, e.g)(t)
            });
        }
    },
    created: function () {},
    watch: {
        topList: {
            handler: function () {
                this.init();
            },

            immediate: true,
            deep: true
        },

        list: {
            handler: function () {
                this.init();
            },

            immediate: true,
            deep: true
        }
    }
};
</script>
<style>
.h9 {
    background-color: #f5f5f5;
    height: 1px;
    margin: auto;
}
.gye {
    background: #fff;
    color: #ff6722;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 24rpx 32rpx;
}
.a_5 + .gye {
    margin-top: 20rpx;
}
</style>
