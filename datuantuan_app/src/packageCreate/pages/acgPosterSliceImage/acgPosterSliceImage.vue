<template>
    <view>
        <r style="display: contents">
            <el usePlace title="海报自动切图"></el>
            <v class="b69">
                <v class="asp">
                    <g externalClass="ih" mode="aspectFill" resizeWidth="224" :src="posterUrl"></g>
                </v>
                <v class="cb8">
                    <v class="tab-wrap">
                        <v
                            @tap.native="handleChange($event, { type: SEGM_TYPE.square })"
                            :class="'tab-item ' + (segmentType === SEGM_TYPE.square ? 'b8a' : '')"
                            :data-type="SEGM_TYPE.square"
                        >
                            <v class="dpz"></v>
                            标准
                        </v>
                        <v
                            @tap.native="handleChange($event, { type: SEGM_TYPE.circle })"
                            :class="'tab-item ' + (segmentType === SEGM_TYPE.circle ? 'b8a' : '')"
                            :data-type="SEGM_TYPE.circle"
                        >
                            <v class="dij"></v>
                            圆形
                        </v>
                    </v>
                    <v class="si">
                        <v
                            @tap.native="handleSelect($event, { index })"
                            :class="'e9 ' + (item.isSelected ? 'cn5' : '')"
                            :data-index="index"
                            v-for="(item, index) in segmentUrlList"
                            :key="index"
                        >
                            <g externalClass="uz" mode="aspectFill" resizeWidth="224" :src="item.url"></g>

                            <v @tap.native.stop.prevent="handlePreview($event, { index })" class="bh1" :data-index="index"></v>

                            <v class="bix">
                                <m :select="item.isSelected"></m>
                            </v>
                        </v>
                    </v>
                </v>
                <t :deltaHeight="138"></t>
                <v class="aya">
                    <v class="jr">
                        <v @tap.native="handleAllSelect" class="b0c">
                            <m :select="isAllSelect"></m>
                            <text>全选</text>
                        </v>
                        <v @tap.native="handleConfirm" class="aa">选好了(已选{{ selectNum }})</v>
                    </v>
                    <t></t>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../c');
(0, e.f_)({
    pageProperties: t.j,
    behaviors: [],
    initProperties: {},
    data: {
        segmentUrlList: [],
        posterUrl: '',
        isAllSelect: false,
        selectNum: 0,
        canAddCount: 0,
        segmentType: 1,
        SEGM_TYPE: {
            square: 1,
            circle: 2
        }
    },
    methods: {
        onSign() {
            this.$eventChannel.on(364, (e) => {
                var { posterUrl: t, canAddCount: s } = e;
                this.s({
                    posterUrl: t,
                    canAddCount: s
                });
                this.FO();
            });
        },
        FO: (0, e._)(function () {
            var that = this;
            var { posterUrl: s, canAddCount: l, segmentType: i } = that;
            that.$showLoading();
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/acg/image/poster_segment',
                        $c: true,
                        data: {
                            poster_url: s,
                            segment_type: i
                        }
                    })
                    .catch(e.e),
                function (e) {
                    that.$hideLoading();
                    if (null == e ? void 0 : e.result) {
                        var { segmentUrlList: s } = e.result;
                        var i = l >= s.length;
                        that.s({
                            segmentUrlList: (s || []).map((e) => ({
                                url: e,
                                isSelected: i
                            })),
                            isAllSelect: i,
                            selectNum: i ? s.length : 0
                        });
                    }
                }
            );
        }),
        handleChange(t) {
            var { type: s } = (0, e.g)(t);
            var { segmentType: l } = this;
            if (s !== l) {
                this.s({
                    segmentType: s
                });
                this.FO();
            }
        },
        handlePreview(t) {
            var { index: s } = (0, e.g)(t);
            var { segmentUrlList: l } = this;
            var i = l.map((e) => e.url);
            e.w.previewImage({
                current: i[s],
                urls: i
            });
        },
        handleSelect(t) {
            var { index: s } = (0, e.g)(t);
            var { segmentUrlList: l, canAddCount: i, selectNum: n } = this;
            var { isSelected: r } = l[s];
            if (!r && n >= i) {
                this.$showToast({
                    title: '最多可添加' + i + '个角色'
                });
            } else {
                l[s].isSelected = !r;
                var a = l.filter((e) => e.isSelected).length;
                this.s({
                    selectNum: a,
                    segmentUrlList: l,
                    isAllSelect: l.length === a
                });
            }
        },
        handleAllSelect() {
            var { segmentUrlList: e, isAllSelect: t, canAddCount: s } = this;
            e.length > s && !t
                ? this.$showToast({
                      title: '最多可添加' + s + '个角色'
                  })
                : (e.forEach((e) => {
                      e.isSelected = !t;
                  }),
                  this.s({
                      selectNum: t ? 0 : e.length,
                      segmentUrlList: e,
                      isAllSelect: !t
                  }));
        },
        handleConfirm() {
            var { segmentUrlList: t, selectNum: s, canAddCount: l } = this;
            s
                ? s > l
                    ? this.$showToast({
                          title: '最多可添加' + l + '个角色'
                      })
                    : (this.$eventChannel.emitPromise(365, {
                          imgUrls: t.filter((e) => e.isSelected)
                      }),
                      (0, e.dy)())
                : this.$showToast({
                      title: '请选择图片'
                  });
        }
    }
});
</script>
<style>
.asp {
    align-items: center;
    display: flex;
    justify-content: center;
    padding: 28rpx 0;
}
.asp .ih {
    border-radius: 16rpx;
    height: 224rpx;
    width: 224rpx;
}
.cb8 {
    background: #fff;
    min-height: 980rpx;
}
.cb8,
.cb8 .tab-wrap {
    border-radius: 24rpx 24rpx 0 0;
    width: 100%;
}
.cb8 .tab-wrap {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.cb8 .tab-wrap .tab-item {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    line-height: 1;
    width: 50%;
}
.cb8 .tab-wrap .tab-item.b8a {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.cb8 .tab-wrap .tab-item.b8a::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 136rpx;
    position: absolute;
    width: 104rpx;
}
.cb8 .tab-wrap .tab-item.b8a .dpz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fb0b.png.slim.png');
}
.cb8 .tab-wrap .tab-item.b8a .dij,
.cb8 .tab-wrap .tab-item.b8a .dpz {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.cb8 .tab-wrap .tab-item.b8a .dij {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/64d6.png.slim.png');
}
.cb8 .tab-wrap .tab-item .dpz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c4f8.png.slim.png');
}
.cb8 .tab-wrap .tab-item .dij,
.cb8 .tab-wrap .tab-item .dpz {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.cb8 .tab-wrap .tab-item .dij {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/93fa.png.slim.png');
}
.si {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    padding: 32rpx 0 32rpx 32rpx;
    width: 100%;
}
.si .e9 {
    border: 1px solid #fff;
    border-radius: 8rpx;
    height: 160rpx;
    margin-bottom: 32rpx;
    margin-left: 16rpx;
    overflow: hidden;
    position: relative;
    width: 160rpx;
}
.si .e9:nth-child(4n + 1) {
    margin-left: 0;
}
.si .e9.cn5 {
    border: 1px solid #07c160;
}
.si .e9 .uz {
    height: 160rpx;
    width: 160rpx;
}
.si .e9 .bh1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6f48.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 42rpx;
    left: 8rpx;
    position: relative;
    top: 8rpx;
    width: 42rpx;
    z-index: 11;
}
.si .e9 .bh1::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 8rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.si .e9 .bh1 {
    position: absolute;
}
.si .e9 .bix {
    height: 36rpx;
    position: relative;
    right: 8rpx;
    top: 8rpx;
    width: 36rpx;
    z-index: 11;
}
.si .e9 .bix::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 8rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.si .e9 .bix {
    position: absolute;
}
.aya {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 99;
}
.aya .jr {
    justify-content: space-between;
    padding: 24rpx;
    width: 100%;
}
.aya .jr,
.aya .jr .b0c {
    align-items: center;
    display: flex;
}
.aya .jr .b0c {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
}
.aya .jr .b0c text {
    margin-left: 16rpx;
}
.aya .jr .aa {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 456rpx;
}
</style>
