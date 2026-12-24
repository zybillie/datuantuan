<template>
    <view>
        <v
            data-from-bg
            @tap.native="onClose"
            @touchmove.native.stop.prevent="move"
            :class="'ajd ' + (overHeader ? 'aje' : '') + ' ' + (overDialog ? 'ajf' : '') + ' ' + (lighterMask ? 'ajg' : '')"
            v-if="!wxModal || show"
        >
            <v @tap.native.stop.prevent="move" @touchmove.native.stop.prevent="move" class="ajh wrap-class">
                <v @tap.native.stop.prevent="onClose" class="bq close-class" v-if="showClose"></v>
                <v :class="'dd ' + (wxModal ? 'aji' : '') + ' content-class'">
                    <block v-if="title || content || customWXTitleSlot || customWXContentSlot">
                        <v class="ajj">
                            <slot v-if="customWXTitleSlot"></slot>
                            <v v-else-if="title">{{ '个人主页' }}</v>
                            <slot v-else-if="!customWXContentSlot"></slot>
                        </v>
                        <v :class="!title ? (content.length > 60 ? 'ajr' : 'ajq') : 'ajp'" v-if="content || !customWXTitleSlot">
                            <v v-if="content">{{ content }}</v>
                            <slot v-else-if="!customWXTitleSlot"></slot>
                        </v>
                    </block>
                    <slot v-else></slot>
                </v>
                <b8
                    inModal
                    @getPhoneNumber="getPhoneNumber"
                    @btnTap.stop.prevent="onConfirm"
                    externalClass="ajo high-light-class"
                    :openType="confirmOpenType"
                    style="display: contents"
                    v-if="highlightBtn && confirmText"
                >
                    {{ confirmText }}
                </b8>
                <block v-else>
                    <v :class="'ajk modal-opts-class ' + (buttonNoWrap ? 'ajl' : '')" v-if="cancelText || confirmText">
                        <block v-if="cancelText">
                            <button @tap.stop.prevent="onCancel" :class="'ajm _ ' + (wxModal ? 'ajn' : '') + ' cancel-class'" :openType="cancelOpenType" v-if="cancelOpenType">
                                {{ cancelText }}
                            </button>
                            <v @tap.native.stop.prevent="onCancel" :class="'ajm _ ' + (wxModal ? 'ajn' : '') + ' cancel-class'" v-else>{{ cancelText }}</v>
                        </block>
                        <b8
                            inModal
                            @getPhoneNumber="getPhoneNumber"
                            @btnTap.stop.prevent="onConfirm"
                            :customStyle="customButtonStyle"
                            :externalClass="'ajm aa ' + (wxModal ? 'ajn' : '') + ' confirm-class'"
                            :openType="confirmOpenType"
                            style="display: contents"
                        >
                            {{ confirmText }}
                        </b8>
                    </v>
                </block>
            </v>
        </v>
    </view>
</template>

<script>
import b8 from '../bi/a';
import a from '../bv/e';
var t = require('../../c');
(0, t.p)({
    externalClasses: ['content-class', 'wrap-class', 'cancel-class', 'confirm-class', 'modal-opts-class', 'close-class', 'high-light-class'],
    _wxModalEventId: '',
    p: {
        cancelText: String,
        confirmText: String,
        confirmOpenType: [0, ''],
        cancelOpenType: [0, ''],
        overHeader: [2, false],
        canBgClose: [2, false],
        overDialog: [2, false],
        wxModal: [2, false],
        title: [0, ''],
        content: [0, ''],
        customWXTitleSlot: [2, false],
        customWXContentSlot: [2, false],
        showClose: [2, false],
        show: [2, false],
        highlightBtn: [2, false],
        lighterMask: [2, false],
        buttonNoWrap: [2, false],
        customButtonStyle: [0, '']
    },
    d: {},
    m: {
        move() {},
        onClose(e) {
            var { fromBg: o } = (0, t.g)(e);
            (o && !this.canBgClose) ||
                (this._wxModalAction('close'),
                this.t('close', {
                    fromBg: o
                }));
        },
        onCancel() {
            this._wxModalAction('cancel');
            this.t('cancel');
        },
        onConfirm() {
            this._wxModalAction('confirm');
            this.t('confirm');
        },
        showModal(e) {
            var { title: o, content: n, cancelText: s, confirmText: c, highlightBtn: l, showClose: i, customButtonStyle: a, success: h, complete: r, confirmOpenType: m } = e;
            var d = {
                show: true,
                highlightBtn: l,
                showClose: i,
                title: o,
                content: n,
                cancelText: s,
                confirmText: c,
                customButtonStyle: a
            };
            if (m) {
                d.confirmOpenType = m;
            }
            this.s(d);
            this._wxModalEventId = '_wxModal_' + (0, t.bO)();
            return new Promise((e) => {
                t.J.listenOnce(this._wxModalEventId, (t) => {
                    this._wxModalEventId = '';
                    this.s({
                        show: false
                    });
                    if (h) {
                        h();
                    }
                    if (r) {
                        r();
                    }
                    e({
                        confirm: 'confirm' === t,
                        cancel: 'cancel' === t,
                        close: 'close' === t
                    });
                });
            });
        },
        _wxModalAction(e) {
            if (this._wxModalEventId) {
                t.J.triggerOnce(this._wxModalEventId, e);
            }
        },
        getPhoneNumber(t) {
            this.t('getPhoneNumber', t.detail);
        }
    }
});
</script>
<style></style>
