<template>
    <view>
        <v class="a0u subscribe-bar-class" v-if="showSetBar && !barFreeze">
            <v class="d4">打开提醒，官方活动早知道</v>
            <v @tap.native="te" class="btn">设置</v>
            <v @tap.native="td" class="g0"></v>
        </v>
        <d8
            @changeSubscribeGuide="tf($event, { tagId: 'subscribeGuide' })"
            @onSubscribeChange="updateLockSubStatus($event, { tagId: 'subscribeGuide' })"
            @updateLockSubStatus="updateLockSubStatus($event, { tagId: 'subscribeGuide' })"
            guideSrc="https://promotion.pddpic.com/promo/ktt/wx/9f47.png.slim.png"
            id="subscribeGuide"
            scene="official_live_reminder"
            templateName="officialLiveReminder"
            :triggerSubscribe="triggerSubscribe"
            unAuthGuideSrc="https://promotion.pddpic.com/promo/ktt/wx/0b3b.gif"
        ></d8>
    </view>
</template>

<script>
import d8 from '../../mainAsy/a/cj';
import a from '../bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    externalClasses: ['subscribe-bar-class'],
    b: [],
    p: {},
    d: {
        barFreeze: false,
        showSetBar: false,
        triggerSubscribe: false,
        templateList: [],
        showSubscribeDialog: false
    },
    lifetimes: {
        attached() {
            this.getSubscribeData();
            this.tc();
        }
    },
    pageLifetimes: {
        show() {
            var e;
            if (null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$hasShow) {
                this.checkSettingBackCaptainSubscribe();
                this.getSubscribeData();
            }
        }
    },
    subscribeGuideComp: null,
    m: {
        getSubscribeData: (0, e._)(function () {
            var that = this;
            return (0, e.f)(e.cA.getInstance(), function (i) {
                var s = (0, e.k)((i = i || {}), 'templateVoMap.officialLiveReminder') || [];
                return (0, e.f)((0, e.F)(s), function (e) {
                    var { allAuth: i, mainSwitch: a, allAccept: r } = e;
                    that.s({
                        showSetBar: !i || !r || !a,
                        templateList: s
                    });
                });
            });
        }),
        tc() {
            var { lastTime: t } = e.w.getStorageSync('148') || {};
            var i = new Date().getTime();
            if (t && t > i) {
                this.s({
                    barFreeze: true
                });
            }
        },
        td() {
            var t = (0, e.C)();
            e.w.setStorageSync('148', {
                lastTime: t
            });
            this.s({
                showSetBar: false
            });
        },
        te() {
            this.s({
                triggerSubscribe: !this.triggerSubscribe
            });
        },
        checkSettingBackCaptainSubscribe() {
            var e;
            var t = this.getSubscribeGuideComp();
            if (t && (null === (e = null == t ? void 0 : t.data) || void 0 === e ? void 0 : e.showSubscribeGuidePanel)) {
                null == t || t.switchGuidePanel();
            }
        },
        tf(t) {
            var { showSubscribeGuide: i } = (0, e.g)(t);
            this.s({
                showSubscribeDialog: i
            });
        },
        getSubscribeGuideComp() {
            this.subscribeGuideComp || (this.subscribeGuideComp = this.zpSelectComponent('#subscribeGuide'));
            return this.subscribeGuideComp;
        },
        updateLockSubStatus(t) {
            var { isFollow: i } = (0, e.g)(t);
            if (i) {
                this.$showToast({
                    title: '订阅成功'
                });
            }
            this.s({
                showSetBar: false
            });
        }
    }
});
</script>
<style></style>
