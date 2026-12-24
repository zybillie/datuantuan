<template>
    <view>
        <p overHeader @close="cancel" :disableScroll="disableScroll" :show="show" :showGrayBottomLine="showGrayBottomLine" :slow="slow" :title="title">
            <v class="vm items-class" slot="body">
                <v v-if="haveBefore">
                    <slot name="before"></slot>
                    <v class="p5" v-if="haveBeforeBorder"></v>
                </v>
                <scroll-view scrollY class="tc">
                    <v
                        @tap.native.stop.prevent="nh($event, { disable: item.disable, idx: index, key: item.key })"
                        class="item"
                        :data-disable="item.disable"
                        :data-idx="index"
                        :data-key="item.key"
                        v-for="(item, index) in list"
                        :key="index"
                    >
                        <v
                            class="item-wrap"
                            :style="
                                (item.height ? 'height: ' + item.height + 'rpx;' : '') +
                                ' justify-content: ' +
                                (item.justifyContent || 'center') +
                                '; padding-left: ' +
                                (item.paddingLeft || 0) +
                                'rpx; color: ' +
                                (item.color || '#000') +
                                ';' +
                                (disabledMap[item.key] ? 'color: #9c9c9c;' : '') +
                                ';font-size: ' +
                                fontSize +
                                'rpx'
                            "
                        >
                            <a
                                :externalStyle="'width: ' + item.preIcon.width + 'rpx; margin-right: ' + item.preIcon.marginRight + 'rpx'"
                                mode="widthFix"
                                :src="item.preIcon.src"
                                vClass="gp"
                                v-if="item.preIcon"
                            ></a>
                            <v class="aku" v-if="item.title === tipsKey || item.showRedPoint"></v>
                            <text>{{ item.title }}</text>
                            <v class="akv" v-if="item.dotTip">{{ item.dotTip }}</v>
                            <text class="vn" v-if="tips[index]">({{ tips[index] }})</text>
                            <v class="h1" v-if="item.subtitle">{{ item.subtitle }}</v>
                        </v>

                        <v class="vr" v-if="showSelectIcon && value === item.key"></v>
                    </v>
                </scroll-view>
                <block v-if="selectCloseImmediately">
                    <block v-if="showCancel">
                        <v class="p5"></v>
                        <v @tap.native="cancel" class="item-wrap" v-if="showCancel">取消</v>
                    </block>
                </block>
                <v @tap.native="confirm" class="akx" v-else>
                    <v class="aky">确定</v>
                </v>
                <t bgColor="#fff" v-if="showBottomArea"></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../b7/c';
import __wtu_imp_t from '../b4/a/a';
import a from '../bv/e';
var e = require('../../c');
require('../../n/bh/a');
var t = (0, e.b$)({
    externalClasses: ['body-class', 'picker-panel-class'],
    p: {
        show: [2, false],
        slow: [2, false],
        maskBgColor: [0, 'rgba(0, 0, 0, .5)'],
        title: [0, ''],
        showGrayBottomLine: [2, true],
        disableScroll: [2, true]
    },
    m: {
        ff(e) {
            var { isSelected: t, value: s, option: i } = void 0 === e ? {} : e;
            var { slow: a } = this;
            this.t('beforeClose');
            this.s(
                {
                    show: false
                },
                () => {
                    setTimeout(
                        () => {
                            this.show ||
                                this.t('close', {
                                    closeData: {
                                        isSelected: t,
                                        value: s,
                                        option: i
                                    }
                                });
                        },
                        a ? 420 : 220
                    );
                }
            );
        }
    }
});
(0, e.p)({
    b: [
        (0, e.b$)({
            initProperties: {
                preIndex: 0
            },
            b: [t],
            p: {
                options: [
                    4,
                    [],
                    function (e) {
                        this.s({
                            list: e.map((e) =>
                                'object' != typeof e
                                    ? {
                                          title: e,
                                          key: e
                                      }
                                    : e
                            )
                        });
                    }
                ],
                value: [0, ''],
                selectCloseImmediately: [2, true]
            },
            d: {
                list: []
            },
            m: {
                _fg() {
                    var e = this.preIndex;
                    var { list: t } = this;
                    var s = t[e];
                    var i = s.key;
                    this.t('onValueChange', {
                        value: i,
                        option: s,
                        idx: e
                    });
                    this.ff({
                        isSelected: true,
                        value: i,
                        option: s
                    });
                },
                fh(t) {
                    var { idx: s } = (0, e.g)(t);
                    var { list: i, selectCloseImmediately: a } = this;
                    var l = i[s].key;
                    this.s({
                        value: l
                    });
                    this.preIndex = s;
                    if (a) {
                        this._fg();
                    }
                }
            }
        })
    ],
    options: {
        multipleSlots: true
    },
    externalClasses: ['items-class'],
    d: {
        tipsKey: ''
    },
    lifetimes: {
        attached() {
            var e = uni.getStorageSync('93');
            (false !== e && 'false' !== e) ||
                this.s({
                    tipsKey: ''
                });
        }
    },
    p: {
        showCancel: [2, true],
        showSelectIcon: [2, false],
        showGrayBottomLine: [2, false],
        slow: [2, true],
        tips: [4, []],
        haveBefore: [2, false],
        haveBeforeBorder: [2, true],
        disabledMap: [3, {}],
        showBottomArea: [2, true],
        fontSize: [1, 34]
    },
    m: {
        _afL() {
            var { list: e } = this;
            var t = this.preIndex;
            var { title: s, key: i, disable: a } = e[t];
            this.t('chooseChange', {
                idx: t,
                type: s,
                key: i,
                disable: a
            });
        },
        nh: function (t) {
            var { disabledMap: s, selectCloseImmediately: i } = this;
            var { disable: a, key: l } = t.currentTarget.dataset;
            if (a) {
                var { disableClickMsg: o } = s[l] || {};
                if (o) {
                    (0, e.h)({
                        title: o,
                        icon: 'none',
                        image: '',
                        duration: 1500
                    });
                }
            } else {
                this.fh(t);
                if (i) {
                    this._afL();
                }
            }
        },
        cancel: function (e) {
            this.ff(e);
            this.t('cancel');
            this.s({
                tipsKey: ''
            });
            uni.setStorage({
                key: '93',
                data: 'false'
            });
        },
        confirm: function () {
            this._fg();
            this._afL();
        }
    }
});
</script>
<style></style>
