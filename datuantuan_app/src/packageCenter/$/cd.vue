<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="u-">
                <v class="va">
                    <a src="wx/0949"></a>
                    团购链接
                </v>
                <scroll-view scrollY @scrolltolower="n1" class="vb">
                    <v class="vc">
                        <v class="vd" v-for="(item, index) in shortLinkList" :key="index">
                            <v class="link-name">{{ index + 1 }}、{{ item.pageTitle }}</v>

                            <v class="ve">
                                点击下单
                                <text>{{ item.shortLink }}</text>
                            </v>
                        </v>
                    </v>
                    <v class="vf"></v>
                </scroll-view>
                <v class="vg" v-if="showLinkMask && shortLinkList.length > 3"></v>
                <v @tap.native="copyLink" class="ga">立即复制</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    p: {
        shortLinkList: [4, []],
        batchTracking: [3, {}]
    },
    d: {
        showLinkMask: true
    },
    lifetimes: {
        attached() {
            var { batchTracking: t, shortLinkList: a } = this;
            if (t.batchCopyEle) {
                this.$impr({
                    page_el_sn: t.batchCopyEle,
                    extParams: {
                        batch_num: a.length
                    }
                });
            }
        }
    },
    m: {
        copyLink() {
            var { shortLinkList: a, batchTracking: s } = this;
            if (s.copyBtn) {
                this.$click({
                    page_el_sn: s.copyBtn,
                    extParams: {
                        batch_num: a.length
                    }
                });
            }
            var i = (a || [])
                .map((t, a) => {
                    var { shortLink: s, pageTitle: i = '' } = t;
                    return a + 1 + '、' + i + '\n' + s;
                })
                .join('\n');
            (0, t.P)({
                data: i,
                success: () => {
                    this.close();
                }
            });
        },
        close() {
            this.t('close');
        },
        n1() {
            this.s({
                showLinkMask: false
            });
        }
    }
});
</script>
<style>
.u- {
    background: #fff;
    border-radius: 16rpx;
    flex-direction: column;
    padding: 40rpx 0;
    position: relative;
    width: 580rpx;
}
.u-,
.u- .va {
    align-items: center;
    display: flex;
}
.u- .va {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
}
.u- .va image {
    height: 46rpx;
    margin-right: 8rpx;
    width: 46rpx;
}
.u- .vb {
    border-radius: 8rpx;
    margin-top: 24rpx;
    max-height: 734rpx;
    overflow: hidden;
    width: 500rpx;
}
.u- .vb .vc {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
}
.u- .vb .vd {
    color: #151516;
    font-size: 26rpx;
    line-height: 34rpx;
    margin: 0 auto;
    padding: 20rpx 0;
    width: 454rpx;
}
.u- .vb .vd:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.u- .vb .vd .ve {
    margin-top: 8rpx;
}
.u- .vb .vd .ve text {
    color: #5c7099;
}
.u- .vb .vf {
    height: 40rpx;
    width: 100%;
}
.u- .vg {
    background: linear-gradient(180deg, hsla(0, 0%, 100%, 0), #fff);
    bottom: 130rpx;
    height: 80rpx;
    left: 0;
    position: absolute;
    width: 580rpx;
    z-index: 9;
}
.u- .ga {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 500rpx;
}
</style>
