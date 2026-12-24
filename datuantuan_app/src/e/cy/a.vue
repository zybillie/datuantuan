<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="hidden" v-if="false">
            <v class="ae2">不公开</v>
        </block>
        <v class="gm">
            <v class="item" v-if="!showEllipsis || showAll || index === 0" v-for="(item, index) in itemList" :key="index">
                <v class="an_">{{ index + 1 }}.</v>

                <v class="uz" v-if="item.type === SIGN_UP_INFO_TYPE.THUMB">
                    <v class="j2">{{ item.name }}</v>
                    <v class="si">
                        <v
                            @tap.native="handlePreviewImg($event, { previewCurrent: url, previewUrls: item.attachmentList })"
                            class="e9"
                            :data-preview-current="url"
                            :data-preview-urls="item.attachmentList"
                            v-if="!showEllipsis || showAll || index !== 0 || urlIndex < 8"
                            v-for="(url, urlIndex) in item.attachmentList"
                            :key="urlIndex"
                        >
                            <j>
                                <g lazyLoad externalClass="e_" mode="aspectFill" :resizeWidth="144" :src="url"></g>
                            </j>
                        </v>
                    </v>
                    <!-- parse <template is="hidden" data v-if="item.isHidden"></template> -->
                    <block name="hidden" v-if="item.isHidden">
                        <v class="ae2">不公开</v>
                    </block>
                </v>

                <v class="an-" v-else-if="item.type === SIGN_UP_INFO_TYPE.AUDIO">
                    <v class="j2">{{ item.name }}</v>
                    <v class="aoa">
                        <v @tap.native="playAudio($event, { src: item.audio.audioUrl })" class="aob" :data-src="item.audio.audioUrl">
                            <v :class="'aoc ' + (isAudioPlaying && 'aod')"></v>
                            <v class="aog">{{ item.formatValue }}″</v>
                        </v>
                        <!-- parse <template is="hidden" data v-if="item.isHidden"></template> -->
                        <block name="hidden" v-if="(false) && (item.isHidden)">
                            <v class="ae2">不公开</v>
                        </block>
                    </v>
                </v>

                <v class="aoh" :data-location="item.formatValue" v-else-if="item.type === SIGN_UP_INFO_TYPE.POSITION">
                    <v class="j2">{{ item.name }}</v>
                    <v class="aoj">{{ item.formatValue.name }}</v>
                    <!-- parse <template is="hidden" data v-if="item.isHidden"></template> -->
                    <block name="hidden" v-if="(false) && (item.isHidden)">
                        <v class="ae2">不公开</v>
                    </block>
                </v>

                <v class="aok" v-else-if="item.type === SIGN_UP_INFO_TYPE.MUL_RADIO">
                    <v class="j2">{{ item.name }}</v>
                    <n @onShowControl="afM" :content="item.formatValueStr" :showAll="showAll" :showFolderControl="false" v-if="showEllipsis && index === 0"></n>
                    <v :class="'aon ' + (showEllipsis && (index !== 0 || showAll) ? '' : 'ellipsis')" v-else>
                        <block v-for="(mulRadio, mulRadioIndex) in item.formatValue" :key="mulRadioIndex">{{ mulRadioIndex === 0 ? '' : '，' }}{{ mulRadio }}</block>
                    </v>
                    <!-- parse <template is="hidden" data v-if="item.isHidden"></template> -->
                    <block name="hidden" v-if="(false) && (item.isHidden)">
                        <v class="ae2">不公开</v>
                    </block>
                </v>

                <v class="aok" v-else>
                    <v class="j2">{{ item.name }}</v>
                    <n @onShowControl="afM" :content="item.value" :showAll="showAll" :showFolderControl="false" v-if="showEllipsis && index === 0"></n>
                    <v :class="'aom ' + (showEllipsis && showAll ? '' : 'ellipsis')" v-else>{{ item.value }}</v>
                    <!-- parse <template is="hidden" data v-if="item.isHidden"></template> -->
                    <block name="hidden" v-if="(false) && (item.isHidden)">
                        <v class="ae2">不公开</v>
                    </block>
                </v>
            </v>
            <v
                @tap.native.stop.prevent="setDataBooleanChange($event, { path: 'showAll' })"
                class="d8 aoo"
                data-path="showAll"
                v-if="(showEllipsis && (itemList.length > 1 || (itemList[0].type === SIGN_UP_INFO_TYPE.THUMB && itemList[0].attachmentList.length >= 8))) || enableShowAll"
            >
                {{ showAll ? '收起' : '展开' }}
                <v :class="'d ' + (showAll ? 'zt' : '')"></v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_n from '../ee/a';
import g from '../bz/d';
import j from '../b6/b';
import a from '../bv/e';
var t = require('../../c');
(0, t.p)({
    b: [t.a],
    p: {
        applicationInfoList: [
            4,
            [],
            function (t) {
                this.afN(t);
            }
        ],
        showEllipsis: [2, false]
    },
    d: {
        SIGN_UP_INFO_TYPE: t.bU,
        itemList: [],
        isAudioPlaying: false,
        showAll: false,
        enableShowAll: false
    },
    lifetimes: {
        attached: function () {},
        detached: function () {
            if (this.innerAudioContext) {
                this.innerAudioContext.destroy();
            }
        }
    },
    m: {
        afM(e) {
            var { show: i } = (0, t.g)(e);
            this.s({
                enableShowAll: i
            });
        },
        afN(e) {
            var i = e.filter((t) => null !== t);
            i.forEach((e) => {
                switch (e.type) {
                    case t.bU.MUL_RADIO:
                        try {
                            e.formatValue = JSON.parse(e.value);
                            e.formatValueStr = e.formatValue.join('，');
                        } catch (t) {
                            console.log('CatchClause', t);
                            console.log('CatchClause', t);
                            e.formatValue = [];
                            e.formatValueStr = '';
                            this.$error({
                                e: t,
                                msg: 'format mulRadio fail'
                            });
                        }
                        break;
                    case t.bU.POSITION:
                        try {
                            var { name: i = '', address: n = '', latitude: o = '', longitude: r = '' } = JSON.parse(e.value);
                            e.formatValue = {
                                name: i,
                                address: n,
                                latitude: parseFloat(o),
                                longitude: parseFloat(r)
                            };
                        } catch (t) {
                            console.log('CatchClause', t);
                            console.log('CatchClause', t);
                            e.formatValue = {};
                            this.$error({
                                e: t,
                                msg: 'format position fail'
                            });
                        }
                        break;
                    case t.bU.AUDIO:
                        this.afO();
                        e.formatValue = Math.ceil((0, t.k)(e, 'audio.duration') / 1000);
                        break;
                    case t.bU.DATE:
                        e.value = t.N.formatTime(e.value, 'YYYY-MM-dd');
                }
            });
            (0, t.d2)(
                {
                    itemList: i
                },
                this
            ) ||
                this.s({
                    itemList: i
                });
        },
        afO() {
            this.innerAudioContext ||
                ((this.innerAudioContext = t.w.createInnerAudioContext()),
                this.innerAudioContext.onError((t) => {
                    this.$error({
                        msg: 'InnerAudioContext error',
                        e: t
                    });
                    this.mm();
                }),
                this.innerAudioContext.onPlay(() => {
                    this.s({
                        isAudioPlaying: true
                    });
                }),
                this.innerAudioContext.onStop(() => {
                    this.mm();
                }),
                this.innerAudioContext.onPause(() => {
                    this.mm();
                }),
                this.innerAudioContext.onEnded((t) => {
                    this.mm();
                }));
        },
        mm() {
            this.s({
                isAudioPlaying: false
            });
        },
        playAudio: (0, t.t)(
            (0, t._)(function (e) {
                var that = this;
                var n = (0, t.g)(e, 'src');
                if (that.innerAudioContext.src && that.innerAudioContext.src === n) {
                    if (!that.innerAudioContextCanplay) {
                        return;
                    }
                    that.innerAudioContext.stop();
                    that.innerAudioContext.play();
                } else {
                    that.innerAudioContext.src = n;
                    that.innerAudioContext.onCanplay(() => {
                        that.innerAudioContextCanplay = true;
                        that.innerAudioContext.play();
                    });
                }
                return (0, t.f)();
            }),
            500
        ),
        handlePreviewImg(e) {
            var { previewCurrent: i, previewUrls: n } = (0, t.g)(e);
            t.w.previewImage({
                current: (0, t.$)(i),
                urls: n.map(t.$)
            });
        }
    }
});
</script>
<style>
@import '@/e/cy/a.css';
</style>
