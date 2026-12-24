<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" title="素材场景标签介绍"></el>
            <v class="bk6">
                <v class="t">什么是场景标签</v>
                <v class="c6v">
                    用户可将商品的素材按照分享场景进行分类，目前支持
                    <text class="eg9">种草、实拍、好评、比价</text>
                    四种标签。
                </v>
                <v class="t">为什么要设置场景标签</v>
                <v class="c6v">
                    按场景对素材进行分类，团长可以更方便地管理自己的团购商品素材，在社群、朋友圈分享，吸引顾客下单。
                    向帮卖团长提供各种场景所使用的素材，帮卖团长可以更方便全面地分享商品，帮助帮卖团长更好宣传商品，提高销量。
                </v>
                <v class="eg_">
                    <v class="aiy" v-for="(item, index) in sceneTagList" :key="index">
                        <v class="b4s"></v>

                        <v id="init-card" v-if="index === 0"></v>

                        <v class="ch3">
                            <j externalClass="h" :src="item.avatar"></j>
                            <v class="gn">
                                <v class="j2">{{ item.name }}</v>
                                <v class="ee8" :data-index="0">
                                    <v class="eg-">
                                        {{ item.sceneTag }}
                                        <v class="d"></v>
                                    </v>
                                    {{ item.content }}
                                </v>
                                <nd showSelect :index="0" :momentsResourceList="item.momentsResourceList"></nd>
                                <v class="cxm">
                                    <v class="left">
                                        <v class="dlp" :data-index="0"></v>
                                    </v>
                                    <v class="right">
                                        <v class="btn bvv">保存图文</v>
                                    </v>
                                </v>
                            </v>
                        </v>

                        <v class="eha">{{ item.sceneTag }}</v>

                        <v class="ehb">{{ item.sceneTagDesc }}</v>
                    </v>
                </v>
                <v class="ch4"></v>
                <t></t>
                <v class="ha">
                    <v class="arp">
                        <v @tap.native="handleConfirm" class="s-">{{ bottomText }}</v>
                    </v>
                    <t></t>
                </v>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e;
var t;
var p = require('../../../c');
var a = require('../../$/a5');
var r = require('../../c');
var u = require('../../$/at');
var o = [
    {
        avatar: (0, p.u)('wx/7f61'),
        name: '团团',
        content: '苹果种草',
        momentsResourceList: [
            {
                type: 0,
                url: (0, p.u)('wx/ce47.jpeg')
            },
            {
                type: 0,
                url: (0, p.u)('wx/78e5.jpeg')
            },
            {
                type: 0,
                url: (0, p.u)('wx/8a72.jpeg')
            },
            {
                type: 0,
                url: (0, p.u)('wx/c1a6.jpeg')
            }
        ],
        sceneTag: '种草',
        sceneTagDesc: '通过种草类素材向顾客介绍商品，传递商品价值，吸引用户。发布商品图片、视频、功能、用法、效果等内容，让用户种草商品。'
    },
    {
        avatar: (0, p.u)('wx/7f61'),
        name: '团团',
        content: '苹果实拍',
        momentsResourceList: [
            {
                type: 0,
                url: (0, p.u)('wx/ea7e.jpeg')
            },
            {
                type: 0,
                url: (0, p.u)('wx/bb47.jpeg')
            },
            {
                type: 0,
                url: (0, p.u)('wx/bffd.jpeg')
            },
            {
                type: 0,
                url: (0, p.u)('wx/e955.jpeg')
            }
        ],
        sceneTag: '实拍',
        sceneTagDesc: '商品实拍图可有效提升下单量。提供商品实拍图片、素材，通过真实的商品图片，向顾客展示真实商品及细节。'
    },
    {
        avatar: (0, p.u)('wx/7f61'),
        name: '团团',
        content: '超多好评晒单，顾客多次购买',
        momentsResourceList: [
            {
                type: 0,
                url: (0, p.u)('wx/1f79.jpeg')
            },
            {
                type: 0,
                url: (0, p.u)('wx/3ee3.jpeg')
            },
            {
                type: 0,
                url: (0, p.u)('wx/9f45.jpeg')
            },
            {
                type: 0,
                url: (0, p.u)('wx/7979.jpeg')
            }
        ],
        sceneTag: '晒单',
        sceneTagDesc: '顾客晒单可显著提高下单数，分享顾客的好评和晒图到社群、朋友圈，带动其他顾客下单购买。'
    },
    {
        avatar: (0, p.u)('wx/7f61'),
        name: '团团',
        content: '各种比价截图，凸显价格优势',
        momentsResourceList: [
            {
                type: 0,
                url: (0, p.u)('wx/1f79.jpeg')
            },
            {
                type: 0,
                url: (0, p.u)('wx/3ee3.jpeg')
            },
            {
                type: 0,
                url: (0, p.u)('wx/9f45.jpeg')
            },
            {
                type: 0,
                url: (0, p.u)('wx/7979.jpeg')
            }
        ],
        sceneTag: '比价',
        sceneTagDesc: '各电商平台的比价截图，可以凸显团购的价格优势和性价比，有效促进用户下单。'
    }
];
(t = e || (e = {})).KNOWN = '我知道了';
t.SETTING = '去设置';
(0, a.p)({
    data: {
        sceneTagList: o,
        momentsList: [
            {
                type: 0,
                url: 'https://promotion.pddpic.com/promo/ktt/wx/a652.jpeg'
            },
            {
                type: 0,
                url: 'https://promotion.pddpic.com/promo/ktt/wx/2a5b.jpeg'
            },
            {
                type: 0,
                url: 'https://promotion.pddpic.com/promo/ktt/wx/e227.jpeg'
            },
            {
                type: 0,
                url: 'https://promotion.pddpic.com/promo/ktt/wx/0b2a.jpeg'
            }
        ],
        bottomText: e.KNOWN
    },
    pageProperties: r.n,
    handleBack() {
        (0, p.dy)();
    },
    handleConfirm() {
        var { activityNo: t } = this.$query;
        switch (this.bottomText) {
            case e.KNOWN:
                (0, p.dy)();
                break;
            case e.SETTING:
                this.$click({
                    page_el_sn: u.t.xcSceneTagIntroduceGoSettingBtn
                });
                (0, p.O)({
                    url: p.L.xcSceneTagSetting,
                    params: {
                        activityNo: t
                    }
                });
        }
    },
    onLoad() {
        var { go_setting: t } = this.$query;
        if (t) {
            this.setData({
                bottomText: e.SETTING
            });
        }
    }
});
</script>
<style>
.bk6 {
    align-items: center;
    background-color: #fff;
    color: #000;
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
}
.eg9 {
    color: #06c05f;
}
.eg9,
.t {
    font-weight: 500;
}
.t {
    font-size: 32rpx;
    line-height: 44rpx;
    margin-top: 48rpx;
}
.c6v,
.t {
    padding: 0 32rpx;
}
.c6v {
    line-height: 40rpx;
    margin-top: 24rpx;
}
.c6v,
.ha {
    font-size: 28rpx;
}
.ha {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    color: #58595b;
    left: 0;
    padding: 24rpx 0;
    position: fixed;
    right: 0;
    z-index: 99;
}
.ch4 {
    height: 138rpx;
    width: 100%;
}
.arp {
    justify-content: space-between;
    padding: 0 24rpx;
}
.arp,
.s- {
    align-items: center;
    display: flex;
}
.s- {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 752rpx;
}
.eg_ {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 24rpx 0;
    width: 100vw;
}
.aiy {
    border-radius: 16rpx;
    box-shadow: 0 4rpx 40rpx 0 hsla(0, 0%, 61%, 0.2);
    margin-bottom: 24rpx;
    min-height: 786rpx;
    overflow: hidden;
    position: relative;
    width: 606rpx;
}
.aiy .b4s {
    box-shadow: 0 4rpx 8rpx 0 rgba(0, 0, 0, 0.5);
    display: flex;
}
.aiy .ch3 {
    align-items: flex-start;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 28rpx 24rpx;
}
.aiy .ch3 .h {
    border-radius: 8rpx;
    height: 70rpx;
    width: 70rpx;
}
.aiy .ch3 .gn {
    padding-left: 16rpx;
    width: 100%;
}
.aiy .ch3 .gn .j2 {
    color: #151516;
    font-size: 28rpx;
    line-height: 40rpx;
    width: 476rpx;
}
.aiy .ch3 .gn .ee8 {
    color: #151516;
    font-size: 20rpx;
    line-height: 30rpx;
    margin-bottom: 12rpx;
    margin-top: 12rpx;
    width: 476rpx;
}
.aiy .ch3 .gn .ee8 .eg- {
    border: 1px solid #07c160;
    border-radius: 6rpx;
    color: #07c160;
    display: inline-block;
    padding: 0 8rpx;
}
.aiy .ch3 .gn .ee8 .eg- .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5ec9.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 8rpx;
    margin-bottom: 3rpx;
    margin-left: 2rpx;
    width: 12rpx;
}
.aiy .ch3 .gn .cxm {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 20rpx;
    padding-right: 32rpx;
}
.aiy .ch3 .gn .cxm .left {
    position: relative;
}
.aiy .ch3 .gn .cxm .dlp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4cb5.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    width: 64rpx;
    z-index: 99;
}
.aiy .ch3 .gn .cxm .btn,
.aiy .ch3 .gn .cxm .right {
    align-items: center;
    display: flex;
}
.aiy .ch3 .gn .cxm .btn {
    border-radius: 8rpx;
    font-size: 28rpx;
    height: 56rpx;
    padding: 0 16rpx;
}
.aiy .ch3 .gn .cxm .bvv {
    background: var(--theme-color-green, #07c160);
    color: #fff;
    margin-left: 16rpx;
}
.aiy .eha {
    align-items: center;
    background-color: rgba(7, 193, 96, 0.1);
    border-radius: 4rpx;
    color: #07c160;
    display: flex;
    font-size: 32rpx;
    font-weight: 500;
    height: 52rpx;
    justify-content: center;
    line-height: 44rpx;
    margin: 24rpx;
    width: 104rpx;
}
.aiy .ehb {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-bottom: 32rpx;
    padding: 0 24rpx;
}
.aiy #init-card {
    height: 300rpx;
    position: absolute;
    right: 48rpx;
    width: 0rpx;
}
</style>
