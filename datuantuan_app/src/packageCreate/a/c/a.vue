<template>
    <view>
        <v class="aiy">
            <v class="b4s">
                <v class="b9j">
                    <v :class="'baf ' + (enablePicture ? 'dng' : '')">{{ specInfo.parentName || '规格名称' }}</v>
                    <v
                        @tap.native="agI($event, { disable: !!disableEditSpecMsg, msg: disableEditSpecMsg, path: 'showSpecDialog' })"
                        class="rl"
                        :data-disable="!!disableEditSpecMsg"
                        :data-msg="disableEditSpecMsg"
                        data-path="showSpecDialog"
                        v-if="!isPowerBank"
                    ></v>
                    <v @tap.native="setDataBooleanChange($event, { path: 'showPicture' })" class="dnf" data-path="showPicture" v-if="enablePicture">
                        <m height="28" :select="showPicture" width="28"></m>
                        <v class="dnh">添加图片</v>
                    </v>
                </v>
                <v class="right">
                    <slot></slot>
                </v>
            </v>
            <v class="ctr">
                <v
                    data-is-edit
                    @tap.native="agJ($event, { activeIndex: index, defaultValue: item.name, disable: !!disableEditSpecMsg, msg: disableEditSpecMsg })"
                    class="f9"
                    :data-active-index="index"
                    :data-default-value="item.name"
                    :data-disable="!!disableEditSpecMsg"
                    :data-msg="disableEditSpecMsg"
                    v-for="(item, index) in specInfo.specList"
                    :key="index"
                >
                    <v class="a-f" v-if="showPicture">
                        <cr
                            isRect
                            @onImgChange.stop.prevent="agK($event, { activeIndex: index, disable: !!disableEditSpecMsg, msg: disableEditSpecMsg })"
                            :data="item.galleryItem"
                            :data-active-index="index"
                            :data-disable="!!disableEditSpecMsg"
                            :data-msg="disableEditSpecMsg"
                        ></cr>
                    </v>

                    <v class="dni">
                        <v class="dnj">{{ item.name }}</v>
                        <v
                            @tap.native.stop.prevent="
                                cG($event, {
                                    confirmMessage: '确认删除该规格吗？',
                                    disable: !!disableEditSpecMsg,
                                    eventName: 'specAttrDelete',
                                    index,
                                    msg: disableEditSpecMsg,
                                    path: _prePath + 'specList'
                                })
                            "
                            class="dnk"
                            data-confirm-message="确认删除该规格吗？"
                            :data-disable="!!disableEditSpecMsg"
                            data-event-name="specAttrDelete"
                            :data-index="index"
                            :data-msg="disableEditSpecMsg"
                            :data-path="_prePath + 'specList'"
                        ></v>
                    </v>
                </v>
                <v class="h9">
                    <v @tap.native="cG($event, { eventName: 'addSpecAttr' })" class="a1a" data-event-name="addSpecAttr">添加具体规格</v>
                </v>
            </v>
        </v>
        <k_
            isEdit
            @close="setDataBooleanChange($event, { eventName: 'specEdit', path: 'showSpecDialog', targetPath: _prePath + 'parentName' })"
            @confirm="cG($event, { eventName: 'specEdit', path: 'showSpecDialog', targetPath: _prePath + 'parentName' })"
            data-event-name="specEdit"
            data-path="showSpecDialog"
            :data-target-path="_prePath + 'parentName'"
            :defaultValue="specInfo.parentName"
            :showDialog="showSpecDialog"
            :showEditWarning="showEditWarning"
        ></k_>
        <k_
            isSpecAttr
            @close="setDataBooleanChange($event, { path: 'specAttrsDialogData.show', targetPath: _prePath + 'specList[' + specAttrsDialogData.activeIndex + ']' })"
            @confirm="handleSpecAttrEdit($event, { path: 'specAttrsDialogData.show', targetPath: _prePath + 'specList[' + specAttrsDialogData.activeIndex + ']' })"
            data-path="specAttrsDialogData.show"
            :data-target-path="_prePath + 'specList[' + specAttrsDialogData.activeIndex + ']'"
            :defaultValue="specAttrsDialogData.defaultValue"
            :isEdit="specAttrsDialogData.isEdit"
            :showDialog="specAttrsDialogData.show"
            :showEditWarning="showEditWarning"
        ></k_>
    </view>
</template>

<script>
import cr from '../../../e/by/a';
import m from '../../../e/b4/c/a';
import k_ from '../b/a';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../c');
var e = require('../../c');
var a = 'custom-addSpecTemplete';
function s(t) {
    return t.priceInYuan || t.costPriceInYuan || t.totalQuantity !== e.U || t.galleryItem.url || t.externalSkuId;
}
(0, t.p)({
    b: [t.dM, t.a, t.hk],
    p: {
        enablePicture: [2, false],
        specInfo: [3, {}],
        disableEditSpecMsg: [0, ''],
        isEdit: [2, false],
        prePath: [
            0,
            '',
            function (t) {
                this.s({
                    _prePath: t ? t + '.' : ''
                });
            }
        ],
        isPowerBank: [2, false],
        batterySpecItem: [3, {}]
    },
    d: {
        showSpecDialog: false,
        showPicture: false,
        specAttrsDialogData: {
            show: false,
            activeIndex: 0,
            isEdit: false
        },
        showEditWarning: false,
        _prePath: ''
    },
    m: {
        agH(t, e) {
            var i = this.$currentPage.$eventChannel;
            var { specInfo: n } = this;
            i.cancel(a);
            i.once(a, (a) => {
                var { specList: i } = a;
                'showSpecDialogEdit' === t
                    ? this.s({
                          showEditWarning: i.some(s)
                      })
                    : 'showSpecAttrsDialogData' === t &&
                      this.s({
                          showEditWarning: i.filter((t) => t.specDetailList.find((t) => t.parentName === n.parentName).name === e).some(s)
                      });
            });
            this.t('getSpecList', {
                eventName: a
            });
        },
        agI(t) {
            this.agH('showSpecDialogEdit');
            this.setDataBooleanChange(t);
        },
        agJ(a) {
            if (this.checkEventAllow(a)) {
                var { activeIndex: s = -1, isEdit: i = false, defaultValue: n = '' } = (0, t.g)(a);
                var {
                    specAttrsDialogData: r = {},
                    isPowerBank: c,
                    specInfo: { parentName: h }
                } = this;
                (c && h === e.B) ||
                    (this.agH('showSpecAttrsDialogData', n),
                    Object.assign(r, {
                        show: !r.show,
                        activeIndex: s,
                        isEdit: i,
                        defaultValue: n
                    }),
                    this.s({
                        specAttrsDialogData: r
                    }));
            }
        },
        agK(e) {
            var { url: a, activeIndex: s } = (0, t.g)(e);
            this.t('onImageSet', {
                url: a,
                targetPath: this._prePath + 'specList[' + s + ']'
            });
        },
        showAddSpecAttrsDialog() {
            var { specInfo: t = {} } = this;
            this.agJ({
                detail: {
                    activeIndex: t.specList.length
                }
            });
        },
        handleSpecAttrEdit(e) {
            var { value: a, targetPath: s } = (0, t.g)(e);
            var {
                specInfo: { parentName: i }
            } = this;
            this.t('specAttrEdit', {
                targetPath: s,
                value: {
                    name: a,
                    parentName: i
                }
            });
        }
    }
});
</script>
<style>
.aiy {
    background-color: #fff;
    border-radius: 8rpx;
    margin: 24rpx;
    overflow: hidden;
    position: relative;
}
.aiy .b4s {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 32rpx;
    font-weight: 700;
    justify-content: space-between;
    line-height: 96rpx;
    padding: 0 24rpx;
}
.aiy .b4s,
.aiy .b4s .b9j,
.aiy .b4s .dnf {
    align-items: center;
    display: flex;
}
.aiy .b4s .dnf {
    margin-left: 34rpx;
}
.aiy .b4s .baf {
    max-width: 352rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.aiy .b4s .baf.dng {
    max-width: 210rpx;
}
.aiy .b4s .rl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/942b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 8rpx;
    width: 40rpx;
}
.aiy .b4s .dnh {
    font-size: 30rpx;
    font-weight: 400;
    margin-left: 6rpx;
}
.aiy .ctr {
    display: flex;
    flex-wrap: wrap;
    padding: 0 0 24rpx 24rpx;
}
.aiy .ctr .f9 {
    margin-right: 24rpx;
    margin-top: 24rpx;
}
.aiy .ctr .dni {
    background-color: rgba(7, 193, 96, 0.08);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    position: relative;
    text-align: center;
    width: 200rpx;
}
.aiy .ctr .a-f {
    margin-bottom: 16rpx;
}
.aiy .ctr .dnj {
    height: 56rpx;
    line-height: 56rpx;
    overflow: hidden;
    padding: 0 46rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.aiy .ctr .h9 {
    width: 100%;
}
.aiy .ctr .a1a {
    align-items: center;
    background-color: #fff;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 24rpx;
    height: 60rpx;
    justify-content: center;
    margin-top: 24rpx;
    width: 200rpx;
}
.aiy .ctr .a1a::before {
    background: #fff;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c1c8.png');
    content: '';
    height: 28rpx;
    margin-right: 2rpx;
    width: 28rpx;
}
.aiy .ctr .a1a::before,
.aiy .dnk {
    background-repeat: no-repeat;
    background-size: contain;
}
.aiy .dnk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/342a.png');
    height: 32rpx;
    position: absolute;
    right: 14rpx;
    top: 50%;
    transform: translateY(-50%);
    width: 32rpx;
}
</style>
