<template>
    <view>
        <r style="display: contents">
            <el title="模板预览"></el>
            <v class="e6" :style="'margin-top: ' + kttHeader.navBarHeight + 'px'">
                <a mode="widthFix" :src="previewImg" vClass="e_"></a>
                <t :deltaHeight="144"></t>
            </v>
            <v class="fbs">
                <v @tap.native="handleSubmit" class="vt">
                    <v :class="'btn ' + (disabled ? 'b' : '')">{{ disabled ? '使用中' : '立即使用' }}</v>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../$/g8');
var a = require('../../c');
(0, e.f_)({
    behaviors: [e.Z],
    pageProperties: a.k,
    data: {
        styleTemplateType: t.S.DEFAULT,
        previewImg: '',
        disabled: 1
    },
    methods: {
        onSign() {
            var { style_template_type: e, preview_img: t, disabled: a } = this.$query;
            this.s({
                styleTemplateType: parseInt(e, 10),
                disabled: parseInt(a, 10),
                previewImg: t
            });
        },
        handleSubmit: (0, e._)(function () {
            var that = this;
            var { style_template_type: i, collection_activity_no: r } = that.$query;
            var { disabled: s } = that;
            if (!s) {
                that.$click({
                    page_el_sn: 7632088,
                    extParams: {
                        style_template_type: i
                    }
                });
                var l = parseInt(i, 10);
                return (0, e.a8)(
                    (0, a.u)({
                        activityNo: r,
                        styleTemplateType: l
                    })
                        .then(
                            (0, e._)(function (a) {
                                return (0, e.D)(function () {
                                    if (a.modifyResult) {
                                        return (0, e.f)(
                                            (0, e.aj)({
                                                title: '设置成功'
                                            }),
                                            function () {
                                                e.J.trigger(4, {
                                                    styleTemplateType: l
                                                });
                                                (0, e.dy)({
                                                    delta: 2
                                                });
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
        })
    }
});
</script>
<style>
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
.e6 {
    margin-left: 24rpx;
    margin-right: 24rpx;
}
.e6,
.e_ {
    width: 702rpx;
}
.e_ {
    border-radius: 16rpx;
    margin-top: 22rpx;
}
.b {
    background-color: #84e0af !important;
}
</style>
