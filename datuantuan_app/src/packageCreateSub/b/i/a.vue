<template>
    <view>
        <s @loadMore="ku" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="transparent" noMoreText="">
            <v class="ees" v-for="(item, index) in list" :key="index">
                <v class="eet">
                    <v class="due">{{ item.categoryName }}</v>
                    <v @tap.native="setDataBooleanChange($event, { path: 'list[' + index + '].fold' })" class="eew" :data-path="'list[' + index + '].fold'">
                        {{ item.fold ? '展开' : '收起' }}
                        <a src="wx/f6db" :vClass="'eex ' + (item.fold ? '' : 'eey')"></a>
                    </v>
                </v>

                <v :class="'eeu ' + (item.fold ? 'ccw' : '')" :style="'height: ' + (item.fold ? 0 : item.height) + 'rpx'">
                    <v
                        @tap.native="handleSelect($event, { id: label.labelId })"
                        :class="'f9 ' + (selectMap[label.labelId] ? 'gu' : '')"
                        :data-id="label.labelId"
                        v-for="(label, index1) in item.labelVolist"
                        :key="index1"
                    >
                        {{ label.labelName }}
                    </v>
                </v>
            </v>
        </s>
    </view>
</template>

<script>
import s from '../../../e/b4/h/b';
import a from '../../../e/bv/e';
var r = require('../../../c');
var e = require('../../c');
(0, r.p)({
    b: [e.a, r.a]
});
</script>
<style>
.ees {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    line-height: 1;
    padding: 40rpx 0 8rpx;
}
.eet {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 0 32rpx 32rpx;
}
.eet .due {
    font-size: 32rpx;
    font-weight: 700;
}
.eet .eew {
    color: #9c9c9c;
    font-weight: 28rpx;
}
.eet .eew .eex {
    display: inline-block;
    height: 24rpx;
    margin-left: 4rpx;
    transform: rotate(180deg);
    transition: all 0.2s ease-in-out;
    vertical-align: middle;
    width: 32rpx;
}
.eet .eew .eex.eey {
    transform: rotate(0);
}
.eeu {
    display: flex;
    flex-wrap: wrap;
    overflow: hidden;
    padding-bottom: 8rpx;
    padding-left: 32rpx;
    transition: all 0.4s ease-in-out;
}
.eeu.ccw {
    height: 0;
    padding-bottom: 0;
}
.eeu .f9 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 35rpx;
    color: #151516;
    font-size: 28rpx;
    height: 68rpx;
    line-height: 68rpx;
    margin-bottom: 24rpx;
    margin-right: 24rpx;
    overflow: hidden;
    padding: 0 10rpx;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 212rpx;
}
.eeu .f9.gu {
    background-color: rgba(7, 193, 96, 0.08);
    color: var(--theme-color-green, #07c160);
}
</style>
