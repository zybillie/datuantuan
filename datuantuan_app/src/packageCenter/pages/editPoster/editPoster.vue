<template>
    <view>
        <r style="display: contents">
            <el usePlace title="二维码海报设置"></el>
            <v class="rr">您可以将海报制作成线下物料，用于涨粉哦~</v>
            <v class="c2d">
                <image :class="'c2e ' + (editType === 'helpSell' ? 'c2f' : '')" :src="previewImage + '?imageMogr2/thumbnail/!300x300r/quality/100'"></image>
                <v class="c2g">
                    <image class="buz" v-if="showLoading" :src="imgUtil.getCDNImgURL('wx/a239')"></image>
                    <v>预览效果</v>
                </v>
            </v>
            <v class="c2h">
                <v class="c2i bw3">
                    <v class="c2p">
                        <v class="c2q">{{ cellTitle }}</v>
                        <v class="c2w">
                            <input
                                @blur="handleEditBlurByKey"
                                @focus="handleEditFocus"
                                @input="handleEditInputByKey"
                                class="cuu"
                                cursorSpacing="60"
                                :maxlength="20"
                                :placeholder="!isFocus ? defaultCustomSetup.introduction : ''"
                                placeholderClass="c"
                                :value="customSetup.introduction"
                            />
                        </v>
                    </v>
                </v>
                <v class="c2i row2">
                    <v class="c2j">
                        <v class="c2k">团长标签</v>
                        <v class="c2l">(单选)</v>
                    </v>
                    <v class="c2m">
                        <v @tap.native="clickTagCheckBox($event, { selected: '1' })" class="c2n" data-selected="1">
                            <m :select="customSetup.showTagKind == 1"></m>
                            <v class="c2o">默认标签</v>
                        </v>
                        <v @tap.native="clickTagCheckBox($event, { selected: '2' })" class="c2n" data-selected="2" v-if="!isEnterpriseTagUser">
                            <m :select="customSetup.showTagKind == 2"></m>
                            <v class="c2o">我的标签</v>
                        </v>
                    </v>
                </v>
                <v class="c2i">
                    <v class="c2j">
                        <v class="c2k">团长数据</v>
                        <v class="c2l">(多选，最多3项)</v>
                    </v>
                    <v class="c2m">
                        <v @tap.native="clickDataCheckBox($event, { selected: 'member' })" class="c2n" :data-selected="'member'">
                            <m :select="imgUtil.includes(customSetup.showDataList, showDataListEnum.member)"></m>
                            <v class="c2o">团员数</v>
                        </v>
                        <v @tap.native="clickDataCheckBox($event, { selected: 'groupNumber' })" class="c2n" :data-selected="'groupNumber'" v-if="editType == 'homePage'">
                            <m :select="imgUtil.includes(customSetup.showDataList, showDataListEnum.groupNumber)"></m>
                            <v class="c2o">优质团购</v>
                        </v>
                        <v @tap.native="clickDataCheckBox($event, { selected: 'helpSellCount' })" class="c2n" :data-selected="'helpSellCount'" v-if="editType == 'helpSell'">
                            <m :select="imgUtil.includes(customSetup.showDataList, showDataListEnum.helpSellCount)"></m>
                            <v class="c2o">帮卖团长数</v>
                        </v>
                        <v @tap.native="clickDataCheckBox($event, { selected: 'brokerage' })" class="c2n" :data-selected="'brokerage'" v-if="editType == 'helpSell'">
                            <m :select="imgUtil.includes(customSetup.showDataList, showDataListEnum.brokerage)"></m>
                            <v class="c2o">累计发放佣金</v>
                        </v>
                        <v @tap.native="clickDataCheckBox($event, { selected: 'salesCount' })" class="c2n" :data-selected="'salesCount'">
                            <m :select="imgUtil.includes(customSetup.showDataList, showDataListEnum.salesCount)"></m>
                            <v class="c2o">累计销量</v>
                        </v>
                        <v @tap.native="clickDataCheckBox($event, { selected: 'saleroom' })" class="c2n" :data-selected="'saleroom'">
                            <m :select="imgUtil.includes(customSetup.showDataList, showDataListEnum.saleroom)"></m>
                            <v class="c2o">累计销售额</v>
                        </v>
                        <v @tap.native="clickDataCheckBox($event, { selected: 'followCount' })" class="c2n" :data-selected="'followCount'">
                            <m :select="imgUtil.includes(customSetup.showDataList, showDataListEnum.followCount)"></m>
                            <v class="c2o">跟团人次</v>
                        </v>
                    </v>
                </v>
                <image
                    @error="showPreviewImage"
                    @load="showPreviewImage"
                    class="c2v"
                    mode="widthFix"
                    :src="cachePreviewImage + '?imageMogr2/thumbnail/!300x300r/quality/100'"
                ></image>
            </v>
            <v class="ha">
                <v class="c2s">
                    <v @tap.native="regainPoster" class="c2t">恢复默认</v>
                    <v @tap.native="submitChange" class="c2u">确认使用此样式</v>
                </v>
                <t></t>
            </v>
            <t :deltaHeight="168"></t>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var s = require('../../c');
var i = require('../../$/jz');
var r = {
    '1_1_3': 'homePage',
    '1_1_6': 'helpSell'
};
(0, a.p)({
    pageProperties: s.ap,
    data: {
        previewImage: '',
        showDataListEnum: {
            member: 1,
            groupNumber: 2,
            salesCount: 3,
            saleroom: 4,
            helpSellCount: 5,
            brokerage: 6,
            followCount: 7
        },
        editType: '',
        customSetup: {
            introduction: '',
            showDataList: [1, 2],
            showTagKind: 1
        },
        isFocus: false,
        showLoading: false,
        isEnterpriseTagUser: false
    },
    onLoad: (0, t._)(function () {
        var that = this;
        var { can_edit_scene: a } = that.$query;
        var s = r[a];
        (0, t.g2)();
        that.setData({
            editType: s || 'homePage',
            cellTitle: 'homePage' === s ? '团长简介' : '邀请语'
        });
        that.reqPreviewImage();
        that.queryUserDetail();
        return (0, t.f)();
    }),
    handleEditInputByKey(e) {
        var { value: a } = (0, t.g)(e);
        if (a && 20 === a.length) {
            (0, t.h)({
                title: '最多输入20个字',
                icon: 'none',
                image: '',
                duration: 2000
            });
        }
        this.setData({
            'customSetup.introduction': a
        });
        this.refreshPoster();
    },
    reqPreviewImage: (0, t._)(function () {
        var that = this;
        return (0, t.f)(that.queryCustomImage().catch(t.e), function (a) {
            var s = (0, t.k)((a = a || {}), 'result.customSetup');
            var i = (0, t.k)(a, 'result.defaultCustomSetup');
            var { showDataList: r, showTagKind: u } = s || {};
            s.showDataList = r || i.showDataList || [];
            s.showTagKind = u || i.showTagKind;
            that.setData({
                customSetup: s,
                defaultCustomSetup: i
            });
            var n = {
                data: {
                    customScene: that.$query.can_edit_scene || '1_1_3',
                    customSetup: s
                }
            };
            return (0, t.f)(that.previewCustomImage(n).catch(t.e), function (a) {
                var s = (0, t.k)((a = a || {}), 'result.imageUrl');
                that.setData({
                    previewImage: s
                });
            });
        });
    }),
    clickTagCheckBox(e) {
        var { selected: a } = (0, t.g)(e);
        this.setData({
            'customSetup.showTagKind': +a
        });
        this.refreshPoster();
    },
    submitChange: (0, t._)(function () {
        var that = this;
        var { customSetup: s, defaultCustomSetup: i } = that;
        var { can_edit_scene: r } = that.$query;
        if (s.introduction === i.introduction) {
            s.introduction = null;
        }
        var u = {
            data: {
                custom_scene: r || '1_1_3',
                customSetup: s
            }
        };
        that.$click({
            page_el_sn: 5389734
        });
        return (0, t.f)(
            (function (a) {
                if (void 0 === a) {
                    a = {};
                }
                return (0, t.b)(
                    e(
                        {
                            url: '/api/ktt_gateway/kttshare/custom/image/save',
                            $s: true,
                            $c: true
                        },
                        a
                    )
                );
            })(u).catch(t.e),
            function (e) {
                e = e || '';
                return (0, t.D)(function () {
                    if (e) {
                        t.J.triggerOnce(250, {
                            canEditScene: r
                        });
                        return (0, t.f)(
                            (0, t.aj)({
                                title: '保存成功',
                                icon: 'none',
                                image: '',
                                duration: 2000
                            }),
                            function () {
                                (0, t.dy)();
                            }
                        );
                    }
                });
            }
        );
    }),
    refreshPoster: (0, t.bV)(
        (0, t._)(function () {
            var that = this;
            var { customSetup: a } = that;
            that.setData({
                showLoading: true
            });
            return (0, t.G)(
                (0, t.o)(
                    function () {
                        var s = {
                            data: {
                                customScene: that.$query.can_edit_scene || '1_1_3',
                                customSetup: a
                            }
                        };
                        return (0, t.f)(that.previewCustomImage(s).catch(t.e), function (a) {
                            var s = (0, t.k)((a = a || {}), 'result.imageUrl');
                            that.setData({
                                cachePreviewImage: s
                            });
                        });
                    },
                    function () {
                        that.setData({
                            showLoading: false
                        });
                    }
                )
            );
        }),
        50
    ),
    showPreviewImage() {
        var { cachePreviewImage: e } = this;
        this.setData({
            previewImage: e,
            showLoading: false
        });
    },
    regainPoster() {
        var { defaultCustomSetup: t } = this;
        this.$click({
            page_el_sn: 5389736
        });
        this.setData(
            {
                customSetup: e({}, t)
            },
            () => {
                this.submitChange();
            }
        );
    },
    clickDataCheckBox(e) {
        var { selected: a } = (0, t.g)(e);
        var s = this.customSetup.showDataList;
        var i = this.showDataListEnum[a];
        var r = s.indexOf(i);
        if (-1 === r) {
            if (s.length > 2) {
                return void (0, t.h)({
                    title: '最多选择3项',
                    icon: 'none',
                    image: '',
                    duration: 2000
                });
            }
            s.push(i);
        } else {
            if (1 === s.length) {
                return void (0, t.h)({
                    title: '最少选择1项',
                    icon: 'none',
                    image: '',
                    duration: 2000
                });
            }
            s.splice(r, 1);
        }
        this.setData({
            'customSetup.showDataList': s
        });
        this.refreshPoster();
    },
    queryCustomImage: (0, t._)(function () {
        return ((a = {
            data: {
                customScene: this.$query.can_edit_scene || '1_1_3'
            }
        }),
        void 0 === a && (a = {}),
        (0, t.b)(
            e(
                {
                    url: '/api/ktt_gateway/kttshare/custom/image/query',
                    $s: true,
                    $c: true
                },
                a
            )
        )).catch(t.e);
        var a;
    }),
    previewCustomImage: (0, t._)(function (a) {
        if (void 0 === a) {
            a = {};
        }
        return (0, t.f)(
            (function (a) {
                if (void 0 === a) {
                    a = {};
                }
                return (0, t.b)(
                    e(
                        {
                            url: '/api/ktt_gateway/kttshare/custom/image/preview',
                            $s: true,
                            $c: true
                        },
                        a
                    )
                );
            })(a).catch(t.e),
            function (e) {
                return e || '';
            }
        );
    }),
    handleEditBlurByKey(e) {
        this.setData({
            isFocus: false
        });
    },
    handleEditFocus(e) {
        this.setData({
            isFocus: true
        });
    },
    queryUserDetail: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that
                .$baseRequest(
                    e(
                        e({}, i.q),
                        {},
                        {
                            noErrorToast: false
                        }
                    )
                )
                .catch(t.e),
            function (e) {
                if (e && e.success) {
                    var { isEnterpriseTagUser: t } = e.result || {};
                    that.setData({
                        isEnterpriseTagUser: t
                    });
                }
            }
        );
    })
});
</script>
<style>
.rr {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    font-weight: 400;
    height: 70rpx;
    line-height: 70rpx;
    padding-left: 32rpx;
    width: 100%;
}
.c2d {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    height: 684rpx;
    justify-content: center;
    padding: 32rpx 0;
}
.c2d .c2e {
    border: 1px solid rgba(0, 0, 0, 0.04);
    border-radius: 12rpx;
    height: 588rpx;
    width: 350rpx;
}
.c2d .c2e.c2f {
    height: 568rpx;
    width: 390rpx;
}
.c2d .c2g {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 400;
    height: 28rpx;
    justify-content: center;
    letter-spacing: 0;
    line-height: 28rpx;
    margin-top: 20rpx;
    position: relative;
    text-align: center;
}
.c2d .c2g .buz {
    animation: loadingframe 1s linear infinite;
    height: 34rpx;
    left: -46rpx;
    position: absolute;
    top: 0;
    width: 34rpx;
}
.c2h {
    background: #fff;
    margin-top: 24rpx;
}
.c2h .bw3 {
    height: 96rpx;
    padding: 32rpx;
}
.c2h .c2i:nth-child(3) {
    border-bottom: none;
}
.c2h .c2i {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.c2h .c2i .c2j {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 94rpx;
    justify-content: flex-start;
    padding-left: 32rpx;
}
.c2h .c2i .c2j .c2k {
    color: #151516;
    font-size: 30rpx;
}
.c2h .c2i .c2j .c2k,
.c2h .c2i .c2j .c2l {
    font-weight: 400;
    letter-spacing: 0;
    line-height: 30rpx;
}
.c2h .c2i .c2j .c2l {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-left: 4rpx;
}
.c2h .c2i .c2m {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    font-size: 30rpx;
    padding: 0 32rpx;
}
.c2h .c2i .c2m .c2n {
    align-items: center;
    display: flex;
    flex-direction: row;
    margin-bottom: 32rpx;
}
.c2h .c2i .c2m .c2n .c2o {
    color: #58595b;
    margin-left: 12rpx;
    min-width: 250rpx;
}
.c2h .c2i .c2p {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
}
.c2h .c2i .c2p .c2q {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    font-weight: 400;
    letter-spacing: 0;
    line-height: 30rpx;
    white-space: nowrap;
}
.ha {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 750rpx;
}
.c2s {
    display: flex;
    flex-direction: row;
    font-size: 34rpx;
    justify-content: space-between;
}
.c2s .c2t {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    margin-right: 24rpx;
    width: 302rpx;
}
.c2s .c2t,
.c2s .c2u {
    align-items: center;
    display: flex;
    flex: 1;
    height: 90rpx;
    justify-content: center;
}
.c2s .c2u {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
}
.c2v {
    display: none;
}
.c2w {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-grow: 1;
    font-size: 30rpx;
    justify-content: space-between;
    position: relative;
}
.c2w .c {
    color: #9c9c9c;
}
.c2w .cuu {
    color: #58595b;
    font-size: 30rpx;
    margin-left: 24rpx;
    text-align: right;
    width: 100%;
}
@keyframes loadingframe {
    0% {
        transform: rotate(0);
    }
    100% {
        transform: rotate(1turn);
    }
}
</style>
