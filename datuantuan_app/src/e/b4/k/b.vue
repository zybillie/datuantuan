<template>
    <view>
        <v class="aea ex-cls-search-class">
            <v @tap.native="handleTap" :class="'ar1 ex-cls-search-area-class ' + (inputValue || focusClone || isPlaceHolderAlignLeft ? 'ar2' : 'ar3')">
                <v class="gp ex-cls-search-icon-class"></v>
                <v @tap.native.stop.prevent="ignoreTap" class="ar6" v-if="inputValue || focusClone">
                    <input
                        @blur="handleBlur"
                        @confirm="handleSearch"
                        @focus="handleFocus"
                        @input="handleInput"
                        :class="'ar4 ex-cls-search-input-class __' + inputClass"
                        confirmType="search"
                        :cursorSpacing="cursorSpacing"
                        :focus="focusClone"
                        :placeholder="scrollPlaceholder"
                        :placeholderStyle="placeholderStyle"
                        type="search"
                        :value="inputValue"
                    />
                </v>
                <v :class="showScrollPlaceholder ? 'bu2' : ''" :style="placeholderStyle" v-else>
                    <swiper @animationfinish="changeIndex" class="kr" :current="current" interval="4000" v-if="showScrollPlaceholder && scrollList.length > 0">
                        <swiper-item @touchmove.stop.prevent="ignoreTap" class="l0" v-for="(item, index) in scrollList" :key="index">
                            <v class="bu3">{{ item }}</v>
                        </swiper-item>
                    </swiper>
                    <block v-else>{{ '开始日期' }}</block>
                </v>
                <v @tap.native.stop.prevent="handleClear" class="ar_ ex-cls-search-clear-btn-class" v-if="inputValue"></v>
            </v>
            <v @tap.native.stop.prevent="handleSearch" class="ar7 ex-cls-search-btn-class" v-if="!noBtn && (inputValue || focusClone)">搜索</v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../bv/e';
var e = require('../../../c');
var t = Behavior({
    methods: {
        handleFixUnicode(e) {
            try {
                var t = e.length;
                var a = JSON.stringify(e);
                if (t + 2 === a.length) {
                    return e;
                }
                var r = JSON.parse(a.replace(/((?:[^\\]|^)(?:\\\\)*)(\\u.{4})+/g, '$1'));
                r.length;
                return r;
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                return e;
            }
        }
    }
});
export default {
    components: {
        __wtu_imp_a: __wtu_imp_a
    },
    data() {
        return {
            inputValue: '',
            current: 0,
            scrollPlaceholder: '',
            scrollList: '',
            focusClone: false
        };
    },
    mixins: [t],
    externalClasses: [
        'ex-cls-search-class',
        'ex-cls-search-area-class',
        'ex-cls-search-icon-class',
        'ex-cls-search-input-class',
        'ex-cls-search-clear-btn-class',
        'ex-cls-search-btn-class'
    ],
    props: {
        showScrollPlaceholder: {
            type: Boolean,
            default: false
        },
        noBtn: {
            type: Boolean,
            default: false
        },
        inputClass: {
            type: String,
            default: ''
        },
        searchValue: {
            type: String,
            default: ''
        },
        placeholder: {
            type: String,
            default: ''
        },
        placeholderStyle: {
            type: String,
            default: ''
        },
        doesLiveSearch: {
            type: Boolean,
            default: false
        },
        onBlurSearch: {
            type: Boolean,
            default: true
        },
        cursorSpacing: {
            type: Number,
            default: 40
        },
        focus: {
            type: Boolean,
            default: false
        },
        isPlaceHolderAlignLeft: {
            type: Boolean,
            default: false
        },
        wordList: {
            type: Array,
            default: () => []
        }
    },
    methods: {
        getWordText(e) {
            return 'string' == typeof e ? e : null == e ? void 0 : e.value;
        },

        changeIndex(e) {
            if ('autoplay' === e.detail.source) {
                this.setData({
                    current: e.detail.current,
                    scrollPlaceholder: this.getWordText(this.wordList[e.detail.current])
                });
            }
        },

        ignoreTap() {},

        handleBlur() {
            this.setData(
                {
                    focusClone: false
                },
                () => {
                    if (this.onBlurSearch) {
                        this.triggerSearch();
                    }
                }
            );
            this.$emit('blur');
        },

        handleClear() {
            this.$emit('input', {
                detail: {
                    value: ''
                }
            });
            this.setData(
                {
                    inputValue: '',
                    focusClone: false
                },
                () => {
                    this.showScrollPlaceholder || this.triggerSearch();
                }
            );
        },

        handleFocus() {
            this.setData({
                focusClone: true
            });
            this.$emit('focus');
        },

        handleTap() {
            this.setData({
                focusClone: true
            });
        },

        handleSearch() {
            var { showScrollPlaceholder: e, inputValue: t, current: a, wordList: r } = this;
            var l = {
                focus: false
            };
            var s = e && '' === t;
            if (s) {
                l.inputValue = this.getWordText(r[a]);
            }
            this.setData(l, () => {
                this.triggerSearch(s ? r[a] : null);
            });
        },

        handleInput(e) {
            var { value: t } = e.detail;
            this.$emit('input', {
                detail: {
                    value: t
                }
            });
            this.setData(
                {
                    inputValue: t
                },
                () => {
                    if (this.doesLiveSearch) {
                        this.triggerSearch();
                    }
                }
            );
        },

        triggerSearch: (0, e.bV)(function (e) {
            var { inputValue: t = '' } = this;
            var a = this.handleFixUnicode(t.trim());
            this.$emit('onSearch', {
                detail: {
                    value: a,
                    ext: e
                }
            });
            this.setData({
                inputValue: a
            });
        })
    },
    created: function () {},
    watch: {
        searchValue: {
            handler: function (e) {
                this.setData({
                    inputValue: e
                });
            },

            immediate: true
        },

        wordList: {
            handler: function (e) {
                if (this.showScrollPlaceholder) {
                    var t = e.map(this.getWordText);
                    this.setData({
                        scrollList: t,
                        scrollPlaceholder: t[0] || ''
                    });
                }
            },

            immediate: true,
            deep: true
        },

        focus: {
            handler: function (newVal, oldVal) {
                this.focusClone = newVal;
            },

            immediate: true
        }
    }
};
</script>
<style></style>
