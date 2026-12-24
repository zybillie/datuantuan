<template>
    <view>
        <r style="display: contents">
            <el>
                <ni style="width: 100%"></ni>
            </el>
            <v v-if="isEmpty">
                <v class="ef-">
                    <v class="ega">
                        <bw>
                            <v class="bm2">暂无内容</v>
                            <v class="bm2">
                                相册内容来自
                                <block v-if="xcNickname">
                                    【
                                    <text class="egi">{{ xcNickname }}</text>
                                    】的
                                </block>
                                <block v-else>你的</block>
                                快团团App
                            </v>
                            <v @tap.native="handleToXc($event, { log: '5486384' })" class="edn" data-log="5486384">立即添加</v>
                        </bw>
                    </v>
                </v>
                <v class="egb">
                    <v class="t">素材库使用说明</v>
                    <v class="cr-">
                        <v class="dh3">
                            <a src="wx/adf0" vClass="hu"></a>
                            <v class="egc">相册素材库（快团团App）能快捷辅助我在快团团做什么？</v>
                        </v>
                        <v class="ht">
                            <v class="egd">
                                一键开团：可使用相册素材库一键开团
                                <v @tap.native="handleView" class="ege"></v>
                            </v>
                            <v class="egd">朋友圈营销神器：团购可在相册素材库设置素材，团长和帮卖团长分享团时可用</v>
                        </v>
                    </v>
                    <v class="cr-">
                        <v class="dh3">
                            <a src="wx/5a4b" vClass="hu"></a>
                            <v class="egc">除此之外，快团团App还能为我做什么？</v>
                        </v>
                        <v class="ht">
                            <v class="egd">团队开团素材共享</v>
                            <v class="egd">开团素材快捷发布</v>
                            <v class="egd">高效自动化发圈/好友</v>
                            <v class="egd">快捷获取外网素材：微x相册，淘宝，京东，拼多多等电商平台，直接抓取可用等</v>
                        </v>
                    </v>
                </v>
            </v>
            <block v-else>
                <v :class="'bk6 ' + (hideConfigChoose ? 'ef_' : '')">
                    <nj
                        @onItemClick="handleItemClick($event, { tagId: 'xcMaterialList' })"
                        @onListChange="handleListChange($event, { tagId: 'xcMaterialList' })"
                        id="xcMaterialList"
                        :logs="logs"
                        :showPrice="showPrice"
                        :singular="singular"
                        :xcNickname="xcNickname"
                    ></nj>
                    <t></t>
                </v>
                <v class="ha">
                    <v @tap.native="handleShowImportConfigPanel($event, { log: '5581352' })" class="egj" data-log="5581352" v-if="!hideConfigChoose">
                        <v class="egk">
                            设置
                            <v @tap.native.stop.prevent="handleView($event, { log: '5397887' })" class="cl-" data-log="5397887"></v>
                        </v>
                        <v class="egl">导入为{{ importConfig.desc }}</v>
                    </v>
                    <v class="arp">
                        <v class="ars">
                            <v @tap.native="handleAddMaterial($event, { log: '5597221' })" class="edn bm1" data-log="5597221">添加相册素材</v>
                            <v @tap.native="handleImport($event, { log: '5397884' })" :class="'hk bm1 ' + (chooseListLength ? '' : 'c3u')" data-log="5397884">
                                {{ importText || (isBackImport ? '导入团购' : '去开团') }}{{ importText ? '' : '(已选' + chooseListLength + ')' }}
                            </v>
                        </v>
                    </v>
                    <t></t>
                </v>
            </block>
            <p slow @close="setDataBooleanChange($event, { path: 'showImportConfigPanel' })" data-path="showImportConfigPanel" :show="showImportConfigPanel">
                <v class="ego" slot="body">
                    <v class="t">
                        设置
                        <v class="m2">(团购内容和团购商品至少选择1项)</v>
                        <v @tap.native="setDataBooleanChange($event, { path: 'showImportConfigPanel' })" class="bq" data-path="showImportConfigPanel"></v>
                    </v>
                    <v class="config-list">
                        <v @tap.native="handleConfigChoose($event, { config: 'imageContent' })" class="egp egq" data-config="imageContent">
                            <m :disabled="onlyMaterial" :select="tempImportConfig.imageContentType"></m>
                            <v class="bm_">
                                <v class="egr">导入为团购内容（文字+图片）</v>
                                <v class="egs">
                                    <v
                                        @tap.native.stop.prevent="handleConfigChoose($event, { config: 'imageContentType', type: MediaType.POSTER })"
                                        :class="'egt ' + (tempImportConfig.imageContentType === MediaType.POSTER ? 'cyy' : '')"
                                        data-config="imageContentType"
                                        :data-type="MediaType.POSTER"
                                    >
                                        大图样式
                                    </v>
                                    <v
                                        @tap.native.stop.prevent="handleConfigChoose($event, { config: 'imageContentType', type: MediaType.THUMBNAIL })"
                                        :class="'egt ' + (tempImportConfig.imageContentType === MediaType.THUMBNAIL ? 'cyy' : '')"
                                        data-config="imageContentType"
                                        :data-type="MediaType.THUMBNAIL"
                                    >
                                        小图样式
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v @tap.native="handleConfigChoose($event, { config: 'chooseGoods' })" class="egp" data-config="chooseGoods" v-if="!onlyMaterial">
                            <m :disabled="onlyMaterial" :select="tempImportConfig.chooseGoods"></m>
                            <v class="bm_">
                                <v class="egr">导入为团购商品</v>
                            </v>
                        </v>
                    </v>
                    <v class="egu"></v>
                    <v @tap.native="handleConfirmConfig" class="uo">确认</v>
                    <t></t>
                </v>
            </p>
            <!-- parse <include src="../../b/a/a.wxml"></include> -->
            <block>
                <c @close="setDataBooleanChange($event, { path: 'showAdminIntroPopup' })" closeType="inner" data-path="showAdminIntroPopup" v-if="showAdminIntroPopup">
                    <v class="ed_">
                        <e useNew log="5597219">
                            <v class="t">管理员不支持去小程序编辑</v>
                            <v class="ed-">
                                <v class="dh3">管理员如何编辑团长相册素材库?</v>
                                <v class="cr-">
                                    <a src="wx/adf0" vClass="hu"></a>
                                    <v>团长在【快团团App】将你设置为子账号</v>
                                </v>
                                <v class="cr-">
                                    <a src="wx/5a4b" vClass="hu"></a>
                                    <v>用你的账号登录【快团团App】并切换为子账号模式</v>
                                </v>
                                <v class="cr-">
                                    <a src="wx/7b5a" vClass="hu"></a>
                                    <v>你就可以使用【快团团App】编辑团长的相册素材了</v>
                                </v>
                            </v>
                            <v
                                @tap.native="setDataBooleanChange($event, { log: '5597219', path: 'showAdminIntroPopup' })"
                                class="a37"
                                data-log="5597219"
                                data-path="showAdminIntroPopup"
                            >
                                知道了
                            </v>
                        </e>
                    </v>
                </c>
            </block>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var o = require('../../$/a5');
var i = require('../../$/ld');
var a = require('../../$/e3');
var s = require('../../c');
var n = require('../../$/gk');
var r = {
    desc: '团购内容（大图样式）+团购商品',
    imageContentType: a.M.POSTER,
    chooseGoods: true
};
(0, o.p)({
    mixins: [e.gl, e.hm, e.hh, s.e, s.p],
    pageProperties: s.j,
    staticData: {
        goodsMap: {}
    },
    data: {
        userInfo: null,
        onlyMaterial: false,
        isSelectAll: false,
        showConfirmDialog: false,
        isBackImport: false,
        chooseListLength: 0,
        goodsListLength: 0,
        isEmpty: false,
        MediaType: a.M,
        showImportConfigPanel: false,
        tempImportConfig: r,
        importConfig: r,
        logs: {
            searchInputClick: '5397888',
            btnFilterClick: '5397889',
            listItemImpr: '5397886'
        },
        showPrice: false,
        singular: false,
        importText: '',
        hideConfigChoose: false,
        $gray: {
            materialLibrarySelectedMax: 10
        }
    },
    onLoad() {
        var { back_import: o, hide_xc_config_choose: i, only_material: s, import_goods: n, import_material: h, show_price: l, singular: g, import_text: c } = this.$query;
        var m = t({}, r);
        if (s || h)
            Object.assign(m, {
                desc: '团购内容（大图样式）',
                chooseGoods: false,
                imageContentType: a.M.POSTER
            });
        else if (n) {
            Object.assign(m, {
                desc: '团购商品',
                imageContentType: null,
                chooseGoods: true
            });
        } else {
            try {
                Object.assign(m, e.w.getStorageSync('6'));
                this.needSaveConfig = true;
            } catch (o) {
                console.log('CatchClause', o);
                console.log('CatchClause', o);
            }
        }
        this.calculateDesc(m);
        this.checkMomentsEmpty();
        this.setData({
            isBackImport: !!o,
            onlyMaterial: !!s,
            importConfig: m,
            showPrice: l,
            singular: g,
            importText: c,
            hideConfigChoose: i
        });
        this.$eventChannel.on(42, (t) => {
            var { momentsId: e } = t;
            this.$addNextShowCallback(() => {
                var t = this.getListControl();
                if (t) {
                    if (this.chooseListLength < 4) {
                        t.handleItemSelect(e, 'unShift');
                    }
                    t.updateList();
                }
            });
        });
    },
    onUnload() {
        if (this.needSaveConfig) {
            e.w.setStorage({
                key: '6',
                data: this.importConfig
            });
        }
    },
    handleShowImportConfigPanel(e) {
        this.standardLogClick(e);
        this.setData({
            showImportConfigPanel: true,
            tempImportConfig: t({}, this.importConfig)
        });
    },
    handleConfirmConfig() {
        var e = t({}, this.tempImportConfig);
        this.setData({
            showImportConfigPanel: false,
            importConfig: e
        });
    },
    checkMomentsEmpty() {
        this.$baseRequest({
            url: '/api/ktt_gateway/moments/has_moments',
            $e: true,
            $c: true
        })
            .then((t) => {
                var {
                    result: { hasMoments: e }
                } = t;
                var o = !e;
                this.setData({
                    isEmpty: o
                });
                this.listControl = null;
            })
            .catch(e.e);
    },
    handleView(t) {
        this.standardLogClick(t);
        (0, e.eC)({
            path: n.h.xcMaterialLibrary
        });
    },
    handleToXc(t) {
        this.standardLogClick(t);
        if (this.$getCurrentProxyUserNo()) {
            return this.setData({
                showAdminIntroPopup: true
            });
        }
        (0, i.b)({
            url: 'packageCreate/pages/goodsEdit/goodsEdit',
            params: {
                _x_ext_src: 'ktt_material_library'
            },
            scene: 'ktt_material_library'
        });
        this.$addNextShowCallback(() => {
            var { isEmpty: t } = this;
            var e = this.getListControl();
            if (t) {
                this.checkMomentsEmpty();
            } else {
                if (e) {
                    e.updateList();
                }
            }
        });
    },
    getListControl() {
        this.listControl || (this.listControl = this.zpSelectComponent('#xcMaterialList'));
        return this.listControl;
    },
    handleItemClick(t) {
        var { isSelect: o } = (0, e.g)(t);
        var i = this.getListControl();
        this.$click({
            page_el_sn: '5397886'
        });
        if (i) {
            var a = this.$gray.materialLibrarySelectedMax;
            if (!o && this.chooseListLength >= a) {
                return this.$showToast({
                    title: '一次最多导入' + a + '个素材，可多次导入'
                });
            }
            i.handleToggleChoose(t);
        }
    },
    handleImport(t) {
        var o = this.getListControl();
        if (o) {
            var { goodsList: i } = o.getChooseGoods();
            if (!i.length) {
                return this.$showToast({
                    title: '请选择素材'
                });
            }
            var {
                isBackImport: a,
                importConfig: { chooseGoods: s, imageContentType: n }
            } = this;
            this.standardLogClick(t);
            this.$eventChannel.emitPromise(
                41,
                {
                    goodsList: i,
                    imageContentType: n,
                    onlyMaterial: !s
                },
                false
            );
            if (a) {
                (0, e.dy)();
            } else {
                (0, e.dz)({
                    url: e.L.createChain,
                    params: {
                        from_library: true
                    }
                });
            }
        }
    },
    handleListChange(t) {
        var { isSelectAll: o, chooseListLength: i, goodsListLength: a } = (0, e.g)(t);
        this.setData({
            isSelectAll: o,
            chooseListLength: i,
            goodsListLength: a
        });
    },
    calculateDesc(t) {
        var e = !!t.imageContentType;
        t.desc = (e ? ['团购内容（' + (t.imageContentType === a.M.POSTER ? '大' : '小') + '图样式）'] : []).concat(t.chooseGoods ? ['团购商品'] : []).join('+');
    },
    changeImportConfig(t) {
        var { tempImportConfig: e, onlyMaterial: o } = this;
        var i = Object.assign({}, e, t);
        var a = !!i.imageContentType;
        this.calculateDesc(i);
        if (!a) {
            if (o) {
                return;
            }
            if (!i.chooseGoods) {
                return this.$showToast({
                    title: '内容和商品至少勾选1项'
                });
            }
        }
        this.setData({
            tempImportConfig: i
        });
    },
    handleConfigChoose(t) {
        var { config: o, type: i } = (0, e.g)(t);
        var {
            onlyMaterial: s,
            tempImportConfig: { chooseGoods: n, imageContentType: r }
        } = this;
        'imageContentType' === o
            ? this.changeImportConfig({
                  imageContentType: i === r ? null : i
              })
            : 'imageContent' === o
            ? this.changeImportConfig({
                  imageContentType: r ? null : r || a.M.POSTER
              })
            : 'chooseGoods' !== o ||
              s ||
              this.changeImportConfig({
                  chooseGoods: !n
              });
    },
    handleAddMaterial(t) {
        this.standardLogClick(t);
        (0, e.O)({
            url: e.L.xcAddMaterial
        });
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.ed_ {
    background-color: #fff;
    border-radius: 16rpx;
    color: #151516;
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.ed_ .t {
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-bottom: 49rpx;
    text-align: center;
}
.ed_ .ed- {
    background-color: rgba(21, 21, 22, 0.03);
    border-radius: 16rpx;
    font-size: 30rpx;
    padding: 40rpx 32rpx;
}
.ed_ .ed- .dh3 {
    line-height: 42rpx;
    margin-bottom: 40rpx;
    text-align: center;
}
.ed_ .ed- .cr- {
    align-items: flex-start;
    color: #58595b;
    display: flex;
    line-height: 46rpx;
    margin-top: 24rpx;
}
.ed_ .ed- .hu {
    flex-shrink: 0;
    height: 40rpx;
    margin-right: 22rpx;
    margin-top: 2rpx;
    width: 40rpx;
}
.ed_ .a37 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 49rpx;
    text-align: center;
}
.cl- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6d79.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
}
.bk6 {
    color: #58595b;
    display: flex;
    flex: 1;
    flex-direction: column;
    padding-bottom: 270rpx;
    position: relative;
}
.ef_ {
    padding-bottom: 182rpx;
}
.ef- {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 512rpx;
    justify-content: center;
}
.ega {
    height: 424rpx;
    position: relative;
    width: 100%;
}
.ega .edn {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    margin-top: 32rpx;
    padding: 0 16rpx;
}
.ega .edn,
.egb {
    border-radius: 8rpx;
}
.egb {
    background-color: #fff;
    margin: 24rpx 24rpx 80rpx;
    padding: 32rpx 0;
}
.egb .t {
    font-size: 36tpx;
    font-weight: 700;
    line-height: 1;
    padding: 24rpx 0 20rpx;
    text-align: center;
}
.egb .cr- {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 40rpx 32rpx 32rpx;
}
.egb .cr- .dh3 {
    align-items: flex-start;
    display: flex;
}
.egb .cr- .hu {
    flex-shrink: 0;
    height: 40rpx;
    margin-right: 16rpx;
    width: 40rpx;
}
.egb .cr- .egc {
    font-size: 30rpx;
    font-weight: 700;
    line-height: 40rpx;
}
.egb .cr- .ht {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 56rpx;
    margin-top: 30rpx;
}
.egb .cr- .egd {
    line-height: 40rpx;
    margin-top: 12rpx;
    padding-left: 28rpx;
    position: relative;
}
.egb .cr- .egd::before {
    background-color: #ccc;
    border-radius: 50%;
    content: '';
    flex-shrink: 0;
    height: 8rpx;
    left: 0;
    margin-right: 20rpx;
    position: absolute;
    top: 16rpx;
    width: 8rpx;
}
.egb .cr- .egd .ege {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6d79.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 36rpx;
    position: absolute;
    transform: translateX(4rpx);
    width: 36rpx;
}
.egb .cr-:last-child {
    border: none;
}
.bm2 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin-bottom: 8rpx;
}
.bm2 .egi {
    max-width: 234rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ha {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    font-size: 28rpx;
    left: 0;
    position: fixed;
    right: 0;
    z-index: 99;
}
.ha .egj {
    color: #151516;
    font-size: 28rpx;
    height: 88rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.ha .egj,
.ha .egj .egk {
    align-items: center;
    display: flex;
}
.ha .egj .cl- {
    height: 36rpx;
    margin-left: 4rpx;
    width: 36rpx;
}
.ha .egj .egl {
    align-items: center;
    color: #58595b;
    display: flex;
}
.ha .egj .egl::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.ha .arp {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.ha .arp,
.ha .arp .ars {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.ha .arp .ars {
    flex: 1;
    padding: 24rpx;
}
.ha .arp .bm1 {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 340rpx;
}
.ha .arp .edn {
    background-color: #fff;
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.ha .arp .hk {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
.ha .arp .hk.c3u {
    opacity: 0.5;
}
.ego {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.ego .t {
    align-items: flex-end;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 114rpx;
    line-height: 1;
    padding-bottom: 40rpx;
    padding-left: 32rpx;
    position: relative;
}
.ego .t .m2 {
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
    margin-left: 8rpx;
}
.ego .t .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx;
    height: 108rpx;
    position: absolute;
    right: 0;
    top: 50%;
    transform: translate(0, -50%);
    width: 108rpx;
    z-index: 10;
}
.ego .egp {
    align-items: flex-start;
    display: flex;
    padding: 38rpx 0 0 32rpx;
}
.ego .egp.egq {
    padding-top: 40rpx;
}
.ego .egp:last-child .bm_ {
    border: none;
}
.ego .egp .bm_ {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    flex: 1;
    font-size: 34rpx;
    line-height: 1;
    margin-left: 24rpx;
    padding-bottom: 38rpx;
}
.ego .egp .egr {
    align-items: center;
    display: flex;
}
.ego .egp .egs {
    display: flex;
    margin-bottom: 4rpx;
    margin-top: 24rpx;
}
.ego .egp .cl- {
    height: 36rpx;
    margin-left: 4rpx;
    width: 36rpx;
}
.ego .egp .egt {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    margin-right: 24rpx;
    padding: 16rpx 41rpx;
}
.ego .egp .egt.cyy {
    background-color: rgba(7, 193, 96, 0.06);
    color: var(--theme-color-green, #07c160);
    position: relative;
}
.ego .egp .egt.cyy::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ff33.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    border-bottom-left-radius: 8rpx;
    border-top-right-radius: 8rpx;
    content: '';
    height: 24rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 24rpx;
}
.ego .egu {
    background-color: #f6f6f6;
    padding-top: 24rpx;
}
.ego .uo {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: 24rpx;
    text-align: center;
}
</style>
