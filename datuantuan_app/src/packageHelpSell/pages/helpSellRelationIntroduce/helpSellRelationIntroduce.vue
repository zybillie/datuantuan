<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="isIntroduce ? '个人介绍' : '帮卖必看'"></el>
            <v class="aiy">
                <v class="b4s">
                    <v class="t">设置{{ isIntroduce ? '个人介绍' : '帮卖必看' }}</v>
                </v>
                <v class="b4x">
                    <f3
                        autoHeight
                        autoFocus
                        @blur="handleFirstContentBlur($event, { maxlength: '5000' })"
                        cursorSpacing="40"
                        data-maxlength="5000"
                        inputType="textarea"
                        inputareaClass="b4y"
                        maxlength="-1"
                        :placeholder="isIntroduce ? '例如：基本背景、选品规则、社群理念等等…' : '例如：基本背景、选品规则、社群理念等等…'"
                        placeholderStyle="color: #9C9C9C"
                        v-if="!imageContentList.length"
                    ></f3>
                    <block v-for="(item, index) in imageContentList" :key="index">
                        <v :class="'b4t ' + (index === 0 ? 'a6a' : '')">
                            <v class="dzo">{{ IntroMediaTypeName[imageContentMap[item].type] }}</v>
                            <v class="b4u">
                                <text @tap="positionMoveUp" :class="'b4v ' + (index === 0 ? 'ab' : '')" :data-index="index" data-path="imageContentList">上移</text>
                                <text
                                    @tap="positionMoveDown"
                                    :class="'b4v ' + (index === imageContentList.length - 1 ? 'ab' : '')"
                                    :data-index="index"
                                    data-path="imageContentList"
                                >
                                    下移
                                </text>
                                <text @tap="positionSetTop" :class="'b4v ' + (index === 0 ? 'ab' : '')" :data-index="index" data-path="imageContentList">置顶</text>
                                <text @tap="handleAddItemContent" class="b4v a1a" :data-index="index">添加</text>
                                <text @tap="positionDelete" class="b4v" :data-index="index" data-path="imageContentList">删除</text>
                            </v>
                        </v>

                        <f3
                            autoHeight
                            autoFocus
                            @blur="L($event, { maxlength: '5000', path: 'imageContentMap.' + item + '.contentList[0]' })"
                            @input="handleStandardBlur($event, { maxlength: '5000', path: 'imageContentMap.' + item + '.contentList[0]' })"
                            cursorSpacing="40"
                            data-maxlength="5000"
                            :data-path="'imageContentMap.' + item + '.contentList[0]'"
                            :initValue="imageContentMap[item].contentList[0]"
                            inputType="textarea"
                            inputareaClass="b4y"
                            maxlength="-1"
                            :placeholder="isIntroduce ? '例如：基本背景、选品规则、社群理念等等…' : '例如：基本背景、选品规则、社群理念等等…'"
                            placeholderStyle="color: #9C9C9C"
                            v-if="imageContentMap[item].type === IntroMediaType.DESCRIBE"
                        ></f3>

                        <a
                            noProcessUrl
                            @tap.native="handlePosterClick($event, { unique: item })"
                            :data-unique="item"
                            mode="widthFix"
                            :src="imageContentMap[item].contentList[0]"
                            v-else-if="imageContentMap[item].type === IntroMediaType.POSTER"
                        ></a>

                        <v class="b4w" v-else-if="imageContentMap[item].type === IntroMediaType.THUMBNAIL">
                            <ee
                                data-no-confirm
                                noPreview
                                @addImage="addThumbnailByItem($event, { path: 'imageContentMap.' + item + '.contentList', unique: item })"
                                @deleteGallery="positionDelete($event, { path: 'imageContentMap.' + item + '.contentList', unique: item })"
                                @onImgClick="handleThumbnailClick($event, { path: 'imageContentMap.' + item + '.contentList', unique: item })"
                                :data-path="'imageContentMap.' + item + '.contentList'"
                                :data-unique="item"
                                :galleryUrl="imageContentMap[item].contentList"
                                :grap="24"
                                :itemHeight="196"
                                :itemWidth="196"
                                :length="100"
                            ></ee>
                        </v>
                    </block>
                </v>
                <v class="wz">
                    <v @tap.native="addPoster" class="item b4z">
                        <v class="gp"></v>
                        <text class="a-1">大图</text>
                    </v>
                    <v @tap.native="addThumbnails" class="item b40">
                        <v class="gp"></v>
                        <text class="a-1">小图</text>
                    </v>
                    <v @tap.native="onAddDescClick" class="item bvn">
                        <v class="gp"></v>
                        <text class="a-1">文字</text>
                    </v>
                </v>
            </v>
            <t deltaHeight="138"></t>
            <v class="ha">
                <v @tap.native="handleSubmit" class="btn">确定</v>
                <t></t>
            </v>
            <!-- parse <include src="../../$/s.wxml"></include> -->
            <block>
                <d2
                    @close="handleOperatePanelClose($event, { type: operatePanelType })"
                    @onValueChange="handleOperateChange($event, { type: operatePanelType })"
                    :data-type="operatePanelType"
                    :disableScroll="operatePanelDisableScroll"
                    :itemsClass="'__' + itemsClass"
                    :operatePanelTheme="operatePanelTheme"
                    :options="operatePanelOptions"
                    :show="showOperatePanel"
                    :showCancel="operatePanelShowCancel"
                    :showGrayBottomLine="!!operatePanelTitle"
                    :showSelectIcon="operatePanelSelectIcon"
                    :title="operatePanelTitle"
                    :value="operatePanelValue"
                ></d2>
            </block>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var n = require('../../$/a5');
var i = require('../../c');
var a = require('../../$/aa');
var r = require('../../$/f');
var o = require('../../$/m');
var s = require('../../$/gx');
(0, n.p)({
    pageProperties: i.a8,
    mixins: [a.m, t.hm, r.a, o.m],
    data: {
        IntroMediaType: s.I,
        isIntroduce: true
    },
    onLoad() {
        this.$eventChannel.on(299, (e) => {
            var { textImg: t, isIntroduce: n } = e;
            var { imageContentList: i, imageContentMap: a } = this.formatImageTextVos(t);
            this.setData({
                imageContentList: i,
                imageContentMap: a,
                isIntroduce: n
            });
        });
    },
    formatImageTextVos(n) {
        var i = {};
        return {
            imageContentList: n.map((n) => {
                var a = (0, t.bO)();
                var r = e(
                    e({}, n),
                    {},
                    {
                        unique: a
                    }
                );
                if (n.type === s.I.THUMBNAIL) {
                    Object.assign(r, {
                        contentList: n.contentList.map((e) => ({
                            url: e
                        }))
                    });
                }
                i[a] = r;
                return a;
            }),
            imageContentMap: i
        };
    },
    handleAddItemContent(e) {
        var { index: n } = (0, t.g)(e);
        this.setData({
            editIndex: n
        });
        this.handleShowOperatePanel({
            options: [
                {
                    title: '向下添加大图',
                    key: s.I.POSTER
                },
                {
                    title: '向下添加小图',
                    key: s.I.THUMBNAIL
                },
                {
                    title: '向下添加文字',
                    key: s.I.DESCRIBE
                }
            ],
            type: o.O.IMAGE_CONTENT
        });
    },
    handleSubmit: (0, t._)(function () {
        var that = this;
        var { imageContentList: n, imageContentMap: a, isIntroduce: r } = that;
        var o = n
            .filter((e) => {
                var { contentList: t } = a[e];
                return t.filter((e) => e).length;
            })
            .map((e) => {
                var { contentList: t, type: n } = a[e];
                return {
                    type: n,
                    contentList: n === s.I.THUMBNAIL ? t.map((e) => e.url) : t
                };
            });
        that.$showLoading({
            title: '保存中'
        });
        return (0, t.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/rec_owner_group/create_hsell_circle_intro',
                    method: 'POST',
                    $c: true,
                    $s: true,
                    data: {
                        scene: r ? i.a1.PERSONAL : i.a1.HELPSELL,
                        textImg: o
                    }
                })
                .catch(t.e),
            function (n) {
                n = n || {};
                that.$hideLoading();
                return (0, t.D)(function () {
                    if (n && n.success) {
                        return (0, t.f)(
                            (0, t.aj)({
                                title: '保存成功'
                            }),
                            function () {
                                that.$eventChannel.emitPromise(298, {
                                    textImg: o
                                });
                                (0, t.dy)();
                            }
                        );
                    }
                });
            }
        );
    })
});
</script>
<style>
.aiy {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 24rpx;
}
.aiy .b4s {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 32rpx;
    font-weight: 700;
    line-height: 44rpx;
    padding: 32rpx 32rpx 36rpx 24rpx;
}
.aiy .b4s,
.aiy .b4t {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.aiy .b4t {
    font-size: 30rpx;
    margin: 64rpx 0 16rpx;
}
.aiy .b4t:first-child {
    margin-top: 8rpx;
}
.aiy .b4u {
    flex: 1;
    justify-content: flex-end;
}
.aiy .b4u,
.aiy .b4v {
    align-items: center;
    display: flex;
}
.aiy .b4v {
    border: 1px solid rgba(88, 80, 91, 0.5);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    margin-left: 24rpx;
    width: 72rpx;
}
.aiy .b4v.ab {
    border-color: hsla(0, 0%, 61%, 0.5);
    color: #9c9c9c;
}
.aiy .b4w {
    margin-top: 34rpx;
}
.b4x {
    padding: 24rpx;
}
.b4x .b4y {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    min-height: 80rpx;
    width: 100%;
    word-break: break-all;
}
.wz {
    padding: 24rpx 38rpx 40rpx;
    position: relative;
}
.wz,
.wz .item {
    align-items: center;
    display: flex;
}
.wz .item {
    flex-direction: column;
    margin-right: 84rpx;
    width: 48rpx;
}
.wz .item .gp {
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin: auto;
    width: 48rpx;
}
.wz .item.b4z .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7d26.png');
}
.wz .item.b40 .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7f76.png.slim.png');
}
.wz .item.bvn .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4bcf.png.slim.png');
}
.wz .item .a-1 {
    color: #58595b;
    display: block;
    font-size: 26rpx;
    line-height: 28rpx;
    margin-top: 4rpx;
    white-space: nowrap;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 10;
}
.ha .btn {
    background-color: var(--theme-color-green, #07c160);
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 86rpx;
    text-align: center;
    width: 702rpx;
}
</style>
