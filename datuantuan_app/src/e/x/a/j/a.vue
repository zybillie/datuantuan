<template>
    <view>
        <v class="hej" id="search-anchor-point" :style="'top: -' + (navBarHeight || 64) + 'px'"></v>
        <v :class="'t7 ' + (showSuggestion ? 'hek' : '')">
            <v class="aea search-class">
                <v @tap.native.stop.prevent="handleTap" :class="'ar1 search-area-class ' + (inputValue || focus ? 'lz' : 'ar9')">
                    <v class="gp"></v>
                    <block v-if="inputValue || focus">
                        <v @tap.native.stop.prevent="ignoreTap" class="ar6" v-if="focus">
                            <input
                                focus
                                @blur="handleBlur"
                                @confirm="handleSearch"
                                @focus="handleFocus"
                                @input="handleInput"
                                :class="'ar4 __' + inputClass"
                                cursorSpacing="40"
                                :placeholder="'开始日期'"
                                :placeholderStyle="placeholderStyle"
                                :value="inputValue"
                            />
                        </v>
                        <v class="hep" v-else>
                            <text v-if="selectType.type > 1">{{ selectType.name }}：</text>
                            <text>{{ inputValue }}</text>
                        </v>
                    </block>
                    <v :style="placeholderStyle" v-else>{{ '开始日期' }}</v>
                    <v @tap.native.stop.prevent="handleClear" class="ar_" v-if="inputValue"></v>
                    <v @tap.native.stop.prevent="handleSearch" class="ar7" v-if="!noBtn && (inputValue || focus)">搜索</v>
                </v>
                <slot></slot>
            </v>
            <v class="hem" v-if="showSuggestion">
                <v @tap.native.stop.prevent="oD($event, { item })" class="hen" :data-item="item" v-for="(item, index) in suggestionList" :key="index">
                    <v class="lj">{{ item.name }}：</v>

                    <v class="heo">{{ inputValue }}</v>

                    <v class="gze" v-if="selectType.type === item.type"></v>
                </v>
            </v>
            <v @touchmove.native="handleSearch" class="hel" v-if="showSuggestion"></v>
        </v>
    </view>
</template>

<script>
import a from '../../../bv/e';
var e = require('../../../../c');
var { navBarHeight: t } = (0, e.H)();
var s = [
    {
        name: '全部',
        type: e.cG.ALL
    },
    {
        name: '跟团号',
        type: e.cG.NO,
        onlyNumber: true
    },
    {
        name: '手机号',
        type: e.cG.PHONE,
        onlyNumber: true
    },
    {
        name: '微信名',
        type: e.cG.WECHAT_NAME
    },
    {
        name: '姓名',
        type: e.cG.NAME
    },
    {
        name: '商品',
        type: e.cG.GOODS
    },
    {
        name: '订单号',
        type: e.cG.ORDER_SN,
        onlyOrderSn: true
    }
];
var i = {
    name: '快递单号',
    type: e.cG.TRACKING_NO
};
var o = /^[0-9]*$/;
var r = /^((PO-\d{6}-)|(\d{6}-))[-|0-9]*\d{4}$/;
(0, e.p)({
    externalClasses: ['search-class', 'search-area-class'],
    p: {
        noBtn: [2, false],
        inputClass: [0, ''],
        searchValue: [
            0,
            '',
            function (e) {
                this.s({
                    inputValue: e
                });
            }
        ],
        supportGoods: [2, true],
        supportOrderSn: [2, true],
        supportList: [4, []],
        placeholder: [0, '跟团号/手机/名称/商品/订单号'],
        placeholderStyle: [0, 'color: #9C9C9C'],
        autoFocus: [2, false]
    },
    d: {
        focus: false,
        inputValue: '',
        showSuggestion: false,
        navBarHeight: t || 64,
        suggestionList: [],
        selectType: {
            name: '全部',
            type: e.cG.ALL
        }
    },
    suggestionList: [],
    lifetimes: {
        attached() {
            this.triggerSearch = (0, e.bV)(this.triggerSearch, 300);
            var { supportGoods: t, supportList: o, autoFocus: r, supportOrderSn: a } = this;
            var l = [...s];
            t || (l = l.filter((t) => t.type !== e.cG.GOODS));
            a || (l = l.filter((t) => t.type !== e.cG.ORDER_SN));
            if ((null == o ? void 0 : o.length) > 0) {
                if (o.includes(e.cG.TRACKING_NO)) {
                    l.push(i);
                }
                l = o.map((e) => l.find((t) => t.type === e)).filter((e) => Boolean(e));
            }
            var n = l[0] || s[0];
            this.suggestionList = l;
            this.s({
                suggestionList: l,
                selectType: n
            });
            if (r) {
                this.handleFocus();
            }
        }
    },
    m: {
        ignoreTap() {},
        handleBlur() {
            this.showSuggestion ||
                this.s(
                    {
                        focus: false
                    },
                    () => {
                        this.oC();
                        this.triggerSearch();
                    }
                );
        },
        handleClear() {
            var e = this.suggestionList[0] || s[0];
            this.s(
                {
                    inputValue: '',
                    focus: false,
                    selectType: e
                },
                () => {
                    this.oC();
                    this.triggerSearch();
                }
            );
        },
        handleFocus() {
            this.s({
                focus: true
            });
        },
        handleTap() {
            var e = () => {
                var { inputValue: e } = this;
                this.s({
                    focus: true
                });
                if (e) {
                    this.oE(e);
                }
            };
            try {
                var t = uni.createSelectorQuery().in(this);
                t.select('#search-anchor-point').boundingClientRect();
                t.selectViewport().scrollOffset();
                t.exec((t) => {
                    var s;
                    var i = null == t ? void 0 : t[0];
                    var o = (null === (s = null == t ? void 0 : t[1]) || void 0 === s ? void 0 : s.scrollTop) || 0;
                    i
                        ? uni.pageScrollTo({
                              scrollTop: o + i.top,
                              duration: 300,
                              complete: () => {
                                  setTimeout(() => {
                                      e();
                                  }, 200);
                              }
                          })
                        : e();
                });
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                e();
            }
        },
        handleSearch() {
            this.s(
                {
                    focus: false
                },
                () => {
                    this.oC();
                    this.triggerSearch();
                }
            );
        },
        handleInput(t) {
            var s = (0, e.g)(t, 'value');
            if (s && s.length > 50) {
                (0, e.h)({
                    title: '字数超出限制',
                    icon: 'none'
                });
            }
            s = s.slice(0, 50);
            this.s(
                {
                    inputValue: s
                },
                () => {
                    this.oE(s);
                }
            );
        },
        oC() {
            this.s({
                showSuggestion: false
            });
        },
        oD(t) {
            var { item: s } = (0, e.g)(t);
            this.s(
                {
                    focus: false,
                    selectType: s,
                    showSuggestion: false
                },
                () => {
                    this.triggerSearch();
                }
            );
        },
        oE(e) {
            if (e) {
                var t = [...this.suggestionList];
                var i = this.selectType;
                o.test(e) || ((t = t.filter((e) => !e.onlyNumber)), i.onlyNumber && (i = s[0]));
                r.test(e) || ((t = t.filter((e) => !e.onlyOrderSn)), i.onlyOrderSn && (i = s[0]));
                this.s({
                    suggestionList: t,
                    selectType: i,
                    showSuggestion: true
                });
            } else {
                this.oC();
            }
        },
        triggerSearch() {
            var { inputValue: e = '', selectType: t } = this;
            var s = e.trim();
            this.t('onSearch', {
                value: s,
                type: t.type
            });
            this.s({
                inputValue: s
            });
        }
    }
});
</script>
<style></style>
