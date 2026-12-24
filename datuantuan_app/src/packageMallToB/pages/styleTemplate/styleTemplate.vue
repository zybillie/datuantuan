<template>
    <view>
        <r style="display: contents">
            <el title="店铺装修"></el>
            <v class="gk" :style="'margin-top: ' + kttHeader.navBarHeight + 'px'">
                <v :class="'aiy ' + (index === 1 ? 'fgf' : '')" v-for="(item, index) in TEMPLATES" :key="index">
                    <v @tap.native="Pm($event, { key: item.key })" :class="'fs ' + (item.key === styleTemplateType ? 'lz' : '')" :data-key="item.key">
                        <a mode="widthFix" :src="item.image" vClass="e_"></a>
                    </v>

                    <v @tap.native="handleSelect($event, { key: item.key })" class="ah-" :data-key="item.key">
                        <v class="deu">
                            <m :select="item.key === styleTemplateType"></m>
                            <v class="d4">{{ item.title }}</v>
                        </v>
                    </v>
                </v>
                <t></t>
            </v>
            <v class="fbs">
                <v @tap.native="handleConfirm" class="vt">
                    <v :class="'btn ' + (styleTemplateType === defaultTemplateType ? 'b' : '')">{{ styleTemplateType === defaultTemplateType ? '使用中' : '立即使用' }}</v>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../c');
var p = require('../../$/g8');
var i = require('../../c');
var o = t(
    t(t({}, p.S.DEFAULT, 'https://promotion.pddpic.com/promo/ktt/wx/294f.png.slim.png'), p.S.FRESH, 'https://promotion.pddpic.com/promo/ktt/wx/fe75.png.slim.png'),
    p.S.CLOTHE,
    'https://promotion.pddpic.com/promo/ktt/wx/1c3f.png.slim.png'
);
(0, e.f_)({
    behaviors: [e.Z],
    pageProperties: i.j,
    data: {
        TEMPLATES: [
            {
                key: p.S.DEFAULT,
                image: 'https://promotion.pddpic.com/promo/ktt/wx/294f.png.slim.png',
                subtitle: '快团团专属店铺风格',
                title: '默认模板'
            },
            {
                key: p.S.FRESH,
                image: 'https://promotion.pddpic.com/promo/ktt/wx/fe75.png.slim.png',
                subtitle: '文案建议只展示一行',
                title: '生鲜百货类模板'
            },
            {
                key: p.S.CLOTHE,
                image: 'https://promotion.pddpic.com/promo/ktt/wx/1c3f.png.slim.png',
                subtitle: '适合美妆/服饰类商品',
                title: '服饰家居类模板'
            }
        ],
        styleTemplateType: p.S.UNKNOWN,
        shopActivityNo: '',
        defaultTemplateType: -1
    },
    methods: {
        onSign() {
            var { style_template_type: t, collection_activity_no: e } = this.$query;
            var p = parseInt(t, 10);
            this.s({
                styleTemplateType: p,
                defaultTemplateType: p,
                shopActivityNo: e
            });
        },
        handleSelect(t) {
            var { key: p } = (0, e.g)(t);
            this.s({
                styleTemplateType: parseInt(p, 10)
            });
        },
        handleConfirm: (0, e._)(function () {
            var that = this;
            var { styleTemplateType: p, shopActivityNo: o, defaultTemplateType: l } = that;
            if (p !== l) {
                e.J.trigger(4, {
                    styleTemplateType: p
                });
                return (0, e.a8)(
                    (0, i.u)({
                        activityNo: o,
                        styleTemplateType: p
                    })
                        .then(
                            (0, e._)(function (p) {
                                return (0, e.D)(function () {
                                    if (p.modifyResult) {
                                        return (0, e.f)(
                                            (0, e.aj)({
                                                title: '设置成功'
                                            }),
                                            function () {
                                                (0, e.dy)();
                                            }
                                        );
                                    }
                                    that.$showToast({
                                        title: '设置失败'
                                    });
                                });
                            })
                        )
                        .catch(e.e)
                );
            }
        }),
        Pm(t) {
            var { key: p } = (0, e.g)(t);
            var { shopActivityNo: i, defaultTemplateType: l } = this;
            this.$click({
                page_el_sn: 7631750,
                extParams: {
                    style_template_type: p
                }
            });
            (0, e.O)({
                url: e.L.styleTemplatePreview,
                params: {
                    style_template_type: p,
                    collection_activity_no: i,
                    preview_img: o[p],
                    disabled: parseInt(p, 10) === l ? 1 : 0
                }
            });
        }
    }
});
</script>
<style>
.gk {
    display: flex;
    flex-flow: wrap;
    padding: 32rpx 32rpx 148rpx;
}
.gk .aiy {
    height: 602rpx;
    width: 328rpx;
}
.gk .fs {
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 8rpx;
    height: 470rpx;
    overflow: hidden;
    position: relative;
    width: 328rpx;
}
.gk .lz {
    border: 1px solid #07c160;
}
.gk .e_ {
    height: 470rpx;
    width: 328rpx;
}
.gk .fgf {
    margin-left: 30rpx;
}
.gk .ah- {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 76rpx;
    justify-content: flex-end;
}
.gk .ah- .deu {
    color: #151516;
    display: flex;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 36rpx;
    margin-bottom: 16rpx;
}
.gk .ah- .deu .d4 {
    margin-left: 8rpx;
}
.fbs {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100vw;
    z-index: 2;
}
.fbs .vt {
    padding: 24rpx;
    width: 100%;
}
.fbs .vt .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    text-align: center;
    width: 702rpx;
}
.b {
    background-color: #84e0af !important;
}
</style>
