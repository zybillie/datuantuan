<template>
    <view>
        <text :class="item == keyword ? 'ex-cls-highlight' : ''" v-for="(item, index) in textArr" :key="index">{{ item }}</text>
    </view>
</template>

<script>
import __wtu_imp_a from '../../bv/e';
var t = require('../../../c');
var e = '%%';
(0, t.dY)({
    externalClasses: ['ex-cls-highlight'],
    properties: {
        text: {
            type: String,
            observer: 'textChanged'
        },
        keyword: {
            type: String,
            observer: 'keywordChanged'
        }
    },
    data: {
        textArr: [],
        skeyword: '',
        stext: ''
    },
    lifetimes: {},
    methods: {
        keywordChanged(t) {
            this.skeyword = t;
            this.manage();
        },
        textChanged(t) {
            this.stext = t;
            this.manage();
        },
        manage: function () {
            if (this.stext) {
                this.manageText(this.stext, this.skeyword || '');
            }
        },
        manageText: function (t, s) {
            if (s) {
                var a = t.split(e).map((t) =>
                    ((t, s) =>
                        t
                            .replace(new RegExp('' + s, 'g'), '%%' + s + e)
                            .split(e)
                            .filter((t) => '' !== t))(t, s)
                );
                var r = [];
                a.forEach((t, s) => {
                    r = 0 === s ? r.concat(t) : r.concat(e, t);
                });
                this.setData({
                    textArr: r
                });
            } else {
                this.setData({
                    textArr: [t]
                });
            }
        }
    }
});
</script>
<style></style>
