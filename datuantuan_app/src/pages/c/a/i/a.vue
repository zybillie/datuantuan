<template>
    <view>
        <block v-if="!isLoading">
            <e :log="TRACKING.ADD_MATERIAL" v-if="arrUtil.concat(formatMomentsInfoList, parentGroupMomentsList).length === 0 && (isSelf || isAdmin) && !isHelpSellAct">
                <v @tap.native="aeb" class="h9_">
                    <v class="left">
                        <g
                            externalClass="d21"
                            :src="$isAcgTheme ? 'https://promotion.pddpic.com/promo/ktt/wx/d4eb.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/24e2.png.slim.png'"
                        ></g>
                        添加精选素材
                    </v>
                    <v class="right">
                        {{ isHelpSellActivity ? '增加帮卖优势,提高开团销量' : '可将素材批量分享社群及朋友圈' }}
                        <v class="ev"></v>
                    </v>
                </v>
            </e>
            <v
                @tap.native="ad_"
                class="h9-"
                v-else-if="arrUtil.concat(formatMomentsInfoList, parentGroupMomentsList).length > 0 && (isSelf || isAdmin || isHelpSellGroup || isHelpSellAct)"
            >
                <e useNew @onImpr="aec">
                    <v class="b50">
                        本团精选素材({{ arrUtil.concat(formatMomentsInfoList, parentGroupMomentsList).length }})
                        <v class="right">
                            <v class="h_a">{{ arrUtil.getFirstMomentsItem(formatMomentsInfoList, parentGroupMomentsList).momentsDesc.content }}</v>
                            <g
                                lazyLoad
                                externalClass="h_b"
                                mode="aspectFill"
                                :quality="50"
                                resizeWidth="198"
                                :src="arrUtil.getFirstMomentsItem(formatMomentsInfoList, parentGroupMomentsList).coverUrl || imgUtil.getCDNImgURL('wx/02f7')"
                            ></g>
                            <v class="ev"></v>
                        </v>
                    </v>
                </e>
            </v>
        </block>
    </view>
</template>

<script>
import __wtu_imp_e from '../../../../e/b1/b';
import g from '../../../../e/bz/d';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../c');
var e = require('../../../$/at');
var i = require('../../../$/hd');
var a = require('../../../$/ha');
var r = [
    {
        name: '从本团生成素材',
        icon: (0, t.u)('wx/7110'),
        desc: '从本团内容选择图片和文案生成素材',
        url: t.L.xcAddByActivity,
        track: e.F.FROM_CAPTAIN
    },
    {
        name: '从本地添加',
        icon: (0, t.u)('wx/241e'),
        desc: '从本地直接上传图/文/视频',
        url: t.L.xcAddMaterial,
        track: e.F.UPLOAD_MATERIAL
    }
];
(0, t.p)({
    p: {
        formatMomentsInfoList: [
            4,
            [null],
            (0, t._)(function (e, i) {
                var that = this;
                if (Array.isArray(e)) {
                    return (0, t.D)(function () {
                        if (i !== e && null !== e[0]) {
                            return (0, t.D)(function () {
                                if (0 === e.length) {
                                    return (0, t.A)(a.g, function (t) {
                                        that.s({
                                            isLoading: false,
                                            menuList: t
                                        });
                                    });
                                }
                                if (e.length > 0) {
                                    that.s({
                                        isLoading: false,
                                        showPanel: false
                                    });
                                }
                            });
                        }
                    });
                }
            })
        ],
        parentGroupMomentsList: [4, []],
        newParentMoments: [1, 0],
        isSelf: [2, false],
        isHelpSellGroup: [2, false],
        collectionActivityNo: [0, ''],
        isHelpSellAct: [2, false],
        isHelpSellActivity: [2, false]
    },
    b: [t.x],
    d: {
        TRACKING: e.F,
        showPanel: false,
        showTip: true,
        menuList: r,
        isLoading: true,
        isAdmin: false,
        SCENE_TAG_MAP: i.S
    },
    lifetimes: {
        attached() {
            this.s({
                isAdmin: !!this.$getCurrentProxyUserNo()
            });
            t.J.cancel(287);
            this.ad9 = t.J.listen(287, () => {
                this.aeb();
            });
        },
        detached() {
            this.ad9();
        }
    },
    m: {
        ad9() {},
        ad_() {
            var { collectionActivityNo: i, isAdmin: a, isSelf: r } = this;
            this.$addNextShowCallback(() => {
                this.t('refreshFormatMomentsInfoList');
            });
            (0, t.O)({
                url: t.L.activityFeaturedMaterial,
                params: {
                    collection_activity_no: i,
                    show_create_xc_panel: 1
                }
            });
            this.$click({
                page_el_sn: e.F.CAPTAIN_MATERIAL,
                extParams: {
                    identity: a || r ? 0 : 1
                }
            });
        },
        formatMomentsInfoList: function (t) {
            if (void 0 === t) {
                t = [];
            }
            return t.map((t) => {
                var { momentsResourceList: e = [] } = t;
                var i = e.map((t) => {
                    var { type: e, coverUrl: i } = t;
                    if (1 === e) {
                        t.url = i;
                    }
                    return t;
                });
                t.momentsResourceList = i;
                if (i.length > 0) {
                    t.coverUrl = i[0].url;
                }
                return t;
            });
        },
        handleItemTap(e) {
            var { idx: i } = (0, t.g)(e);
            var { menuList: a, collectionActivityNo: r } = this;
            var { url: n, track: s } = a[i];
            if (n === t.L.xcTimelineMaterial && this.$currentPage) {
                this.$currentPage.$eventChannel.emitPromise(40, {
                    isLibraryStyle: true
                });
            }
            this.$addNextShowCallback(() => {
                this.t('refreshFormatMomentsInfoList');
            });
            (0, t.O)({
                url: n,
                params: {
                    collection_activity_no: r
                }
            });
            this.$click({
                page_el_sn: s
            });
        },
        _aea: function () {
            var that = this;
            return (0, t.f)(
                (0, t.o)(
                    function () {
                        return (0, t.f)(that.getCloudStorage(65));
                    },
                    function () {
                        return null;
                    }
                )
            );
        },
        aeb: (0, t._)(function () {
            var that = this;
            var { collectionActivityNo: a } = that;
            that.$addNextShowCallback(() => {
                that.t('refreshFormatMomentsInfoList');
            });
            return (0, t.f)(that._aea(), function (r) {
                (0, t.O)({
                    url: r ? t.L.addActivityFeaturedMaterial : t.L.addActivityFeaturedMaterialGuide,
                    params: {
                        collection_activity_no: a,
                        init_with_none_material: '1'
                    }
                });
                that.$click({
                    page_el_sn: e.F.ADD_MATERIAL
                });
            });
        }),
        aec() {
            var { isAdmin: t, isSelf: i } = this;
            this.$impr({
                page_el_sn: e.F.CAPTAIN_MATERIAL,
                extParams: {
                    identity: t || i ? 0 : 1
                }
            });
        }
    }
});
</script>
<style>
.h9_ {
    border-radius: 6px;
    box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(0, 0, 0, 0.09);
    height: 104rpx;
    justify-content: space-between;
    margin-bottom: 24rpx;
}
.h9_,
.h9_ .left {
    align-items: center;
    display: flex;
}
.h9_ .left {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    padding-left: 20rpx;
}
.h9_ .left .d21 {
    height: 40rpx;
    margin-right: 8rpx;
    width: 40rpx;
}
.h9_ .right {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    padding-right: 20rpx;
}
.h9- {
    border-radius: 6px;
    box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(0, 0, 0, 0.09);
    display: flex;
    flex-direction: column;
    margin-bottom: 24rpx;
    padding: 24rpx 0 24rpx 24rpx;
}
.h9- .b50 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    justify-content: space-between;
}
.h9- .b50,
.h9- .right {
    align-items: center;
    display: flex;
}
.h9- .right {
    color: #58595b;
    font-size: 28rpx;
    font-size: 26rpx;
    padding-right: 24rpx;
}
.h9- .right .h_a {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    max-width: 280rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.h9- .right .h_b {
    border-radius: 8rpx;
    height: 56rpx;
    margin-left: 12rpx;
    margin-right: 16rpx;
    width: 56rpx;
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8e67.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin: 2rpx 0 0 8rpx;
    width: 14rpx;
}
</style>
