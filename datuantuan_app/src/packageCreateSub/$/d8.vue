<template>
    <view>
        <scroll-view scrollY :class="'arc ' + (isPanel ? 'are' : '')">
            <v class="arg">
                为什么要设置场景标签？
                <v @tap.native="handleTipClick" class="arh">查看</v>
            </v>
            <v class="arf" v-for="(xc, xcIndex) in xcList" :key="xcIndex">
                <v class="ari">
                    <v class="arj">请选择</v>
                    <v class="gu">
                        <e useNew :log="tracking[tag.value]" v-for="(tag, index) in sceneTagOpts" :key="index">
                            <v
                                @tap.native="rG($event, { index: xcIndex, item: tag, log: tracking[tag.value] })"
                                :class="'arl ' + (xc.tag === tag.value ? 'lz' : '') + ' ' + (index === sceneTagOpts.length - 1 ? '' : 'ark')"
                                :data-index="xcIndex"
                                :data-item="tag"
                                :data-log="tracking[tag.value]"
                            >
                                {{ tag.label }}
                            </v>
                        </e>
                    </v>
                </v>

                <v class="h-">
                    <v class="t" v-if="xc.content">{{ xc.content }}</v>
                    <v class="arm" v-else>暂无描述</v>
                </v>

                <v class="fs" v-if="xc.momentsResourceList && xc.momentsResourceList.length > 0">
                    <v class="arn" v-for="(img, index) in util.formatImgs(xc.momentsResourceList)" :key="index">
                        <a :src="img.url" vClass="e_"></a>

                        <v class="aro" v-if="index === 4">+{{ xc.momentsResourceList.length - 4 }}</v>
                    </v>
                </v>
            </v>
            <v class="ard"></v>
            <t></t>
        </scroll-view>
        <v class="ha">
            <v class="arp">
                <e log="6705609">
                    <v @tap.native="rI" class="arq">
                        <a :src="imgUtil.getCDNImgURL('wx/5740')" vClass="arr"></a>
                        <v class="dd">批量设置</v>
                    </v>
                </e>
                <e log="6705608">
                    <v @tap.native="handleComplete($event, { log: '6705608' })" class="ars" data-log="6705608">完成</v>
                </e>
            </v>
            <t></t>
        </v>
        <p :show="showBatchSet" title="将素材批量设置为">
            <v slot="body">
                <v class="art">
                    <v class="aru">
                        <v
                            @tap.native="rJ($event, { item: tag })"
                            :class="'arv ' + (batchSceneTag === tag.value ? 'lz' : '')"
                            :data-item="tag"
                            v-for="(tag, index) in sceneTagOpts"
                            :key="index"
                        >
                            <e :log="trackingBatch[tag.value]">{{ tag.label }}</e>
                        </v>
                    </v>
                    <v class="ha">
                        <v class="arw">
                            <v @tap.native="rK($event, { log: '6720508' })" class="arx" data-log="6720508">确定</v>
                        </v>
                        <t></t>
                    </v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import __wtu_imp_e from '../../e/b1/b';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var a = require('../../c');
var i = require('../c');
var e = (0, a._)(function (t, a) {
    var e = t.map((t) => (null == t ? void 0 : t.tag));
    var n = t.map((t) => (null == t ? void 0 : t.id));
    return (0, i.u)(e, {
        data: {
            momentsIdList: n,
            activityNo: a
        }
    });
});
(0, a.p)({
    b: [a.cd],
    p: {
        xcList: [4, []],
        activityNo: [0, ''],
        isPanel: [2, true]
    },
    hasValidChangedItem: false,
    d: {
        tracking: {
            1: 6689979,
            2: 6689980,
            3: 6689981
        },
        trackingBatch: {
            1: 6689986,
            2: 6689988,
            3: 6689987
        },
        sceneTagOpts: [
            {
                label: '种草',
                value: 1
            },
            {
                label: '实拍',
                value: 2
            },
            {
                label: '好评',
                value: 3
            },
            {
                label: '比价',
                value: 4
            }
        ],
        showBatchSet: false,
        batchSceneTag: 0
    },
    m: {
        handleTipClick() {
            (0, a.O)({
                url: a.L.xcSceneTagIntroduce
            });
        },
        rG(i) {
            this.standardLogClick(i);
            var { item: e, index: n } = (0, a.g)(i);
            var r = [...this.xcList];
            r[n] = t(
                t({}, r[n]),
                {},
                {
                    tag: e.value
                }
            );
            var c = r.findIndex((t) => !!(null == t ? void 0 : t.tag)) > -1;
            this.hasValidChangedItem = c;
            this.s({
                xcList: r
            });
        },
        rH() {
            return this.hasValidChangedItem;
        },
        handleComplete(t) {
            var that = this;
            this.standardLogClick(t);
            var { xcList: n, activityNo: r } = this;
            e(n, r).then(
                (0, a._)(function (t) {
                    return (0, a.D)(function () {
                        if (!(null == t ? void 0 : t.errMsg)) {
                            return (0, a.f)(
                                (0, a.aj)({
                                    title: '设置场景标签成功',
                                    duration: 1000
                                }),
                                function () {
                                    that.t('onSceneTagChange', {
                                        xcList: that.xcList,
                                        activityNo: r
                                    });
                                }
                            );
                        }
                    });
                })
            );
        },
        rI(t) {
            this.standardLogClick(t);
            this.s({
                showBatchSet: true,
                batchSceneTag: 0
            });
        },
        rJ(t) {
            var { item: i } = (0, a.g)(t);
            this.s({
                batchSceneTag: i.value
            });
        },
        rK: (0, a._)(function (i) {
            var n = false;
            var that = this;
            that.standardLogClick(i);
            return (0, a.d)(
                function () {
                    if (!that.batchSceneTag) {
                        return (0, a.f)(
                            (0, a.aj)({
                                title: '请选择场景标签'
                            }),
                            function () {
                                n = true;
                            }
                        );
                    }
                },
                function (i) {
                    if (n) {
                        return i;
                    }
                    var c = that.xcList.map((a) =>
                        t(
                            t({}, a),
                            {},
                            {
                                tag: that.batchSceneTag
                            }
                        )
                    );
                    var { activityNo: s } = that;
                    that.$showLoading();
                    return (0, a.f)(e(c, s), function (t) {
                        return (0, a.D)(function () {
                            if (!(null == t ? void 0 : t.errMsg)) {
                                that.$hideLoading();
                                that.s({
                                    xcList: c,
                                    showBatchSet: false
                                });
                                return (0, a.f)(
                                    (0, a.aj)({
                                        title: '设置场景标签成功',
                                        duration: 1000
                                    }),
                                    function () {
                                        that.t('onSceneTagChange', {
                                            xcList: c,
                                            activityNo: s
                                        });
                                    }
                                );
                            }
                            that.$hideLoading();
                            that.$showToast({
                                title: (null == t ? void 0 : t.errMsg) || '设置标签失败'
                            });
                        });
                    });
                }
            );
        })
    }
});
</script>
<style>
.arc {
    background-color: #f0f0f0;
}
.arc .ard {
    height: 138rpx;
}
.are {
    height: 1016rpx;
}
.arf {
    background-color: #fff;
}
.arf:not(:last-child) {
    margin-bottom: 24rpx;
}
.arg {
    background-color: #fff3ce;
    color: #ff6722;
    display: flex;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.arg,
.arh {
    font-size: 26rpx;
    line-height: 70rpx;
}
.arh {
    color: #9c9c9c;
}
.ari {
    align-items: center;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    margin: 0 32rpx;
}
.ari:not(:last-child) {
    border-bottom: 1rpx solid #efefef;
}
.ari .arj {
    color: #000;
    font-size: 28rpx;
    font-weight: 500;
    line-height: 40rpx;
}
.ari .gu {
    display: flex;
}
.ari .ark {
    margin-right: 16rpx;
}
.ari .arl {
    align-items: center;
    background-color: #f8f8f8;
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    width: 100rpx;
}
.ari .lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: #07c160;
}
.h- {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    line-height: 42rpx;
    max-height: 136rpx;
    padding: 20rpx 32rpx 16rpx;
    width: 100%;
}
.h- .t {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.h- .arm {
    color: #58595b;
}
.fs {
    margin: 0 32rpx;
    padding-bottom: 32rpx;
}
.fs,
.fs .arn {
    display: flex;
    position: relative;
}
.fs .arn {
    align-items: center;
    justify-content: center;
    width: 20%;
}
.fs .arn:not(:last-child) {
    margin-right: 16rpx;
}
.fs .arn .aro {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.32);
    bottom: 0;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.fs .e_ {
    height: 120rpx;
    width: 120rpx;
}
.ha {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    color: #58595b;
    font-size: 28rpx;
    left: 0;
    padding: 24rpx 0;
    position: fixed;
    right: 0;
    z-index: 99;
}
.ha .arp {
    justify-content: space-between;
    padding-right: 32rpx;
}
.ha .arp,
.ha .arp .arq {
    align-items: center;
    display: flex;
}
.ha .arp .arq {
    flex-direction: column;
    justify-content: center;
    margin-left: 16rpx;
    width: 250rpx;
}
.ha .arp .arq .arr {
    height: 40rpx;
    width: 40rpx;
}
.ha .arp .dd {
    margin-top: 12rpx;
}
.ha .arp .ars {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 472rpx;
}
.art {
    background-color: #fff;
    height: 700rpx;
    width: 100%;
}
.aru {
    justify-content: space-between;
    padding: 40rpx 32rpx;
}
.aru,
.arv {
    display: flex;
}
.arv {
    align-items: center;
    background-color: #f8f8f8;
    border-radius: 8rpx;
    color: #58595b;
    flex: 1;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
}
.arv:not(:last-child) {
    margin-right: 16rpx;
}
.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: #07c160;
}
.arw {
    justify-content: space-between;
    padding: 0 24rpx;
}
.arw,
.arx {
    align-items: center;
    display: flex;
}
.arx {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 752rpx;
}
</style>
