<template>
    <view>
        <r style="display: contents">
            <el usePlace title="更换模版"></el>
            <v class="h6">
                <v
                    @tap.native="toggleCategoryId($event, { id: item.categoryId })"
                    :class="'tab-item ' + (curCategoryId === item.categoryId ? 'lz' : '')"
                    :data-id="item.categoryId"
                    v-for="(item, index) in categoryModels"
                    :key="index"
                >
                    <v class="a97">{{ item.categoryName }}</v>
                </v>
            </v>
            <v class="fwb">
                <v
                    @tap.native="selectTemplate($event, { template: item })"
                    class="dt_"
                    :data-template="item"
                    v-for="(item, index) in categoryTemplatesMap[curCategoryId]"
                    :key="index"
                >
                    <v :class="'gp ' + (curTemplate.templateId === item.templateId ? 'b4-' : '')"></v>

                    <v class="gj4">{{ item.showContent }}</v>
                </v>
            </v>
            <t :deltaHeight="140 + 24"></t>
            <v class="cy5">
                <button @tap="handleConfirm" class="lm">确认</button>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = require('../../$/a5');
var r = require('../../c');
require('../../../n/bh/a');
(0, t.p)({
    pageProperties: r.bx,
    data: {
        categoryModels: [],
        categoryTemplatesMap: {}
    },
    onLoad() {
        this.initData();
    },
    onUnload() {
        this.$eventChannel.cancel(265);
    },
    initData: (0, a._)(function () {
        var that = this;
        return (0, a.f)(that.loadSmsTemplate(), function () {
            that.$eventChannel.once(266, (a) => {
                var { template: t } = a;
                if (t) {
                    that.setData({
                        curTemplate: t
                    });
                    Object.entries(that.categoryTemplatesMap || {}).some((a) => {
                        var [r, o] = a;
                        var c = o.some((e) => e.templateId === t.templateId);
                        if (c) {
                            that.setData({
                                curCategoryId: r
                            });
                        }
                        return c;
                    });
                }
            });
        });
    }),
    loadSmsTemplate: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            (0, r.u)({
                data: {
                    scene: 1
                }
            }),
            function (r) {
                if (r && r.success) {
                    var { categoryModels: o = [], categoryTemplatesMap: c = {} } = r.result || {};
                    that.setData({
                        categoryModels: o.map((t) =>
                            e(
                                e({}, t),
                                {},
                                {
                                    categoryId: (0, a.b_)(t.categoryId)
                                }
                            )
                        ),
                        categoryTemplatesMap: c
                    });
                    if (!that.curCategoryId && that.categoryModels && that.categoryModels.length) {
                        var { categoryId: s } = that.categoryModels[0] || {};
                        that.setData({
                            curCategoryId: s
                        });
                    }
                    if (!that.curTemplate && c[that.curCategoryId] && c[that.curCategoryId].length) {
                        that.setData({
                            curTemplate: c[that.curCategoryId][0]
                        });
                    }
                }
            }
        );
    }),
    toggleCategoryId(e) {
        var { id: t } = (0, a.g)(e);
        if (t) {
            this.setData({
                curCategoryId: t
            });
        }
    },
    selectTemplate(e) {
        var { template: t } = (0, a.g)(e);
        if (t) {
            this.setData({
                curTemplate: t
            });
        }
    },
    handleConfirm() {
        if (this.curTemplate) {
            this.$eventChannel.emit(265, {
                template: this.curTemplate
            });
            setTimeout(() => {
                (0, a.dy)();
            }, 250);
        }
    }
});
</script>
<style>
button,
button::after {
    border: none;
}
.h6 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
}
.h6 .tab-item {
    color: #58595b;
    display: flex;
    flex: 1;
    font-size: 32rpx;
    height: 100%;
    justify-content: center;
    line-height: 96rpx;
    text-align: center;
}
.h6 .tab-item .a97 {
    position: relative;
}
.h6 .tab-item.lz {
    color: #07c160;
}
.h6 .tab-item.lz .a97::after {
    background: #07c160;
    bottom: 0;
    content: '';
    display: block;
    height: 2px;
    left: 0;
    position: absolute;
    right: 0;
    width: 100%;
}
.fwb {
    background-color: #fff;
    padding: 32rpx 0;
}
.fwb .dt_ {
    align-items: center;
    display: flex;
}
.fwb .dt_:not(:first-child) {
    margin-top: 32rpx;
}
.fwb .gp {
    flex: none;
    position: relative;
}
.fwb .gp::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.fwb .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6599.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.fwb .gp.b4- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/28b4.png.slim.png');
}
.fwb .gp {
    margin: 0 32rpx 0 24rpx;
}
.fwb .gj4 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-right: 32rpx;
    padding: 32rpx;
    text-align: justify;
}
.cy5 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 10;
}
.cy5 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
}
</style>
