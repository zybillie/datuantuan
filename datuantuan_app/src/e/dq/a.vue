<template>
    <view>
        <v :class="'aea bys external-class __' + customClass + ' ' + (smallSize ? 'asc' : '') + ' ' + (btnSlot ? 'asd' : '')">
            <v @tap.native="handleTap" :class="'ar1 ' + (inputValue || focus || showCancel ? 'lz' : 'ar9') + ' ' + (showBorder ? 'ar8' : '')" :style="backStyle">
                <v class="gp"></v>
                <v @tap.native.stop.prevent="doNothing" class="ar6" v-if="inputValue || focus || showCancel">
                    <input
                        @blur="handleBlur"
                        @confirm="handleSearch"
                        @focus="handleFocus"
                        @input="handleInput"
                        class="ar4"
                        confirmType="search"
                        cursorSpacing="40"
                        :focus="focus"
                        :placeholder="placeholder"
                        :placeholderStyle="placeholderStyle"
                        type="search"
                        :value="inputValue"
                    />
                </v>
                <v class="v4" :style="placeholderStyle" v-else>{{ '开始日期' }}</v>
                <v @tap.native.stop.prevent="handleClear" class="ar_" v-if="inputValue"></v>
                <v @tap.native.stop.prevent="handleSearch" class="ar7" v-if="inputValue || focus">搜索</v>
                <v v-else-if="btnSlot">
                    <slot></slot>
                </v>
                <v @tap.native.stop.prevent="cancelUseSearch" class="ar7 u6" v-else-if="showCancel">取消</v>
            </v>
            <v @tap.native.stop.prevent="doNothing" class="ar-" v-if="focus"></v>
        </v>
    </view>
</template>

<script>
import a from '../bv/e';
var e = require('../../c');
(0, e.p)({
    externalClasses: ['external-class'],
    placeholder: '',
    p: {
        customClass: [0, ''],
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
        placeholder: [0, ''],
        placeholderStyle: [0, ''],
        showCancel: [2, false],
        showBorder: [2, false],
        backStyle: [0, ''],
        btnSlot: [2, false],
        smallSize: [2, false]
    },
    d: {
        focus: false,
        inputValue: ''
    },
    attached() {
        this.triggerSearch = (0, e.bV)(this.triggerSearch, 200);
    },
    m: {
        doNothing() {},
        handleFocus() {
            this.placeholder || (this.placeholder = this.placeholder);
            this.s({
                focus: true,
                placeholder: ''
            });
            this.t('onFocus');
        },
        handleBlur() {
            var e = this.placeholder || '';
            this.s(
                {
                    focus: false,
                    placeholder: e
                },
                () => {
                    this.triggerSearch();
                }
            );
        },
        handleTap() {
            this.placeholder || (this.placeholder = this.placeholder);
            this.s({
                focus: true,
                placeholder: ''
            });
        },
        handleSearch() {
            var e = this.placeholder || '';
            this.s(
                {
                    focus: false,
                    placeholder: e
                },
                () => {
                    this.triggerSearch();
                }
            );
        },
        handleClear() {
            var e = this.placeholder || '';
            this.s(
                {
                    inputValue: '',
                    focus: false,
                    placeholder: e
                },
                () => {
                    this.triggerSearch();
                }
            );
        },
        handleInput(a) {
            var l = (0, e.g)(a, 'value');
            this.s({
                inputValue: l
            });
        },
        cancelUseSearch() {
            this.t('cancelUseSearch');
        },
        triggerSearch() {
            var { inputValue: a = '' } = this;
            var l = (0, e.dX)(a.trim());
            this.t('onSearch', {
                value: l
            });
            this.s({
                inputValue: l
            });
        }
    }
});
</script>
<style></style>
