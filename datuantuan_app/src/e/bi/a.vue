<template>
    <view>
        <block v-if="openType === 'getPhoneNumber' && ($gray.forceSmsVerify || useSms)">
            <v @tap.native="ph" class="external-class" :style="customStyle">
                <slot></slot>
            </v>
            <v :class="'byi ' + (inModal ? 'z1' : '')" v-if="showSmsVerifyDialog">
                <cf @close="pi" @getPhoneNumber="getPhoneNumber"></cf>
            </v>
        </block>
        <button
            @getphonenumber="getPhoneNumber"
            @tap.stop.prevent="btnTap"
            class="external-class"
            :disabled="disabled"
            hoverClass="none"
            :openType="openType"
            :phoneNumberNoQuotaToast="false"
            :style="customStyle"
            v-else
        >
            <slot></slot>
        </button>
    </view>
</template>

<script>
import cf from './b/a';
import a from '../bv/e';
var e = require('../../c');
(0, e.p)({
    externalClasses: ['external-class'],
    options: {
        virtualHost: true
    },
    p: {
        openType: [0, 'getPhoneNumber'],
        customStyle: [0, ''],
        disabled: [2, false],
        inModal: [2, false]
    },
    d: {
        useSms: false,
        showSmsVerifyDialog: false,
        $gray: {
            forceSmsVerify: false
        }
    },
    lifetimes: {
        attached() {
            (0, e.b9)('2.21.2') ||
                this.s({
                    useSms: true
                });
        }
    },
    m: {
        getPhoneNumber(e) {
            if (1400001 === e.detail.errno) {
                this.$error({
                    e: 'getPhoneNumber need charge',
                    msg: 'getPhoneNumber error',
                    errorCode: 19216224
                });
                return void this.s(
                    {
                        useSms: true
                    },
                    () => {
                        this.ph();
                    }
                );
            }
            this.t('getPhoneNumber', e);
        },
        btnTap(e) {
            this.t('btnTap', e);
        },
        ph() {
            (0, e.K)({
                type: 'sms_verify_track',
                tags: {}
            });
            this.s({
                showSmsVerifyDialog: true
            });
        },
        pi() {
            this.s({
                showSmsVerifyDialog: false
            });
        }
    }
});
</script>
<style></style>
