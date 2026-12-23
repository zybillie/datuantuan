<template>
    <view>
        <v class="bt7">
            <v @tap.native="o_" :class="'bt5 ' + (richTextAble ? 'bt6' : '')" v-if="value && richTextAble && !showTextArea">
                <rich-text :nodes="richText"></rich-text>
            </v>
            <textarea
                autoHeight
                disableDefaultPadding
                @blur="onChange"
                @focus="onFocus"
                @input="onInput"
                @linechange="handleTextAreaLineChange"
                class="bt5"
                :focus="focused"
                :maxlength="maxLength"
                :placeholder="'开始日期'"
                placeholderClass="xb"
                :value="startDate"
                v-else
            ></textarea>
            <v class="bt8">
                <v class="bt9">{{ value.length }}</v>
                /{{ maxLength }}
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../c');
var t = require('./k7.js');
(0, e.p)({
    b: ['wx://form-field'],
    p: {
        maxLength: [1, 1000],
        placeholder: [0],
        richTextAble: [2, false],
        value: [
            0,
            void 0,
            function (e) {
                this.s({
                    richText: (0, t.g)(e)
                });
            }
        ]
    },
    d: {
        editValue: {
            text: '',
            richText: ''
        },
        focused: false,
        showTextArea: false
    },
    lifetimes: {
        attached() {
            this.o3();
        }
    },
    m: {
        onInput: (0, e.bV)(function (e) {
            var t;
            this.s({
                value: null === (t = null == e ? void 0 : e.detail) || void 0 === t ? void 0 : t.value
            });
        }, 200),
        onChange: function (e) {
            var i;
            var o;
            this.s({
                value: null === (i = null == e ? void 0 : e.detail) || void 0 === i ? void 0 : i.value,
                richText: (0, t.g)(null === (o = null == e ? void 0 : e.detail) || void 0 === o ? void 0 : o.value),
                showTextArea: false,
                focused: false
            });
            this.t('change', {
                value: e.detail.value
            });
        },
        o3(e) {
            if (void 0 === e) {
                e = false;
            }
            var { value: i } = this;
            'string' == typeof i || 'number' == typeof i
                ? this.s({
                      value: i,
                      richText: (0, t.g)(i),
                      showTextArea: e
                  })
                : this.s({
                      value: '',
                      richText: '',
                      showTextArea: e
                  });
        },
        onFocus() {
            this.s({
                showTextArea: true
            });
        },
        o_() {
            this.o3();
            this.s({
                showTextArea: true
            });
            setTimeout(() => {
                this.s({
                    focused: true
                });
            }, 300);
        }
    }
});
</script>
<style>
.bt5 {
    line-height: 46rpx;
    min-height: 282rpx;
    width: 100%;
}
.bt6 {
    overflow: scroll;
}
.xb {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 46rpx;
}
.bt7 {
    color: #58595b;
    padding-bottom: 54rpx;
    position: relative;
}
.bt7 .bt8 {
    align-items: center;
    bottom: 0;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 46rpx;
    position: absolute;
    right: 0;
}
.bt7 .bt9 {
    color: #58595b;
    font-size: 26rpx;
}
</style>
