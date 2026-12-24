<template>
    <view>
        <p @close="setDataBooleanChange($event, { path: 'show' })" data-path="show" :show="show" title="筛选">
            <v class="eem" slot="body">
                <scroll-view scrollY class="een">
                    <v class="c_a">时间</v>
                    <v class="a-m">
                        <cb @change="changeStartTime" :value="startTimeStr">
                            <v :class="'a6o eeq ' + (startTimeStr ? '' : 'v4')">{{ startTimeStr ? startTimeStr : '开始日期' }}</v>
                        </cb>
                        <v class="fl"></v>
                        <cb @change="changeEndTime" :value="endTimeStr">
                            <v :class="'a6o eeq ' + (endTimeStr ? '' : 'v4')">{{ endTimeStr ? endTimeStr : '结束时间' }}</v>
                        </cb>
                    </v>
                    <v class="c_a">标签</v>
                    <s @loadMore="ku" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="transparent" noMoreText="">
                        <v class="ees" v-for="(item, index) in list" :key="index">
                            <v class="eet">
                                <v class="due">{{ item.categoryName }}</v>
                            </v>

                            <v class="eeu">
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
                </scroll-view>
                <v class="b4o">
                    <v @tap.native="handleReset" class="eer btn">重置</v>
                    <v @tap.native="handleFilter" class="uo btn">确定</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import cb from '../../$/cp';
import __wtu_imp_t from '../../../e/b4/a/a';
import p from '../../../e/b7/c';
import __wtu_imp_s from '../../../e/b4/h/b';
import a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var s = require('../../c');
(0, t.p)({
    b: [t.a, t.s, s.x, s.a],
    p: {
        show: [2, false],
        userNo: [0, '']
    },
    lifetimes: {
        attached() {}
    },
    m: {
        handleReset() {
            this._xcFilterReset();
            this.reset();
        },
        handleFilter() {
            var s = this.getSelectList().map((e) => e.labelId);
            var r = !s.length;
            this.s({
                show: false
            });
            this.t('onFilter', {
                isFilter: !(!Object.keys(this._getFilterParams()).length && !s.length),
                filterParams: (0, t.r)(
                    e(
                        {
                            labelIds: r ? '' : s,
                            chooseNoLabel: r
                        },
                        this._getFilterParams()
                    ),
                    {
                        clearEmptyString: true
                    }
                )
            });
        }
    }
});
</script>
<style>
.eem {
    background-color: #fff;
    font-size: 28rpx;
}
.eem .een {
    height: 902rpx;
    padding-bottom: 24rpx;
}
.eem .een .c_a {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    justify-content: space-between;
    line-height: 1;
    padding: 48rpx 34rpx 0 32rpx;
}
.eem .een .a-m,
.eem .een .c_a {
    align-items: center;
    display: flex;
}
.eem .een .a-m {
    flex-wrap: wrap;
    padding: 0 0 0 32rpx;
}
.eem .een .fl {
    background: rgba(0, 0, 0, 0.16);
    height: 2rpx;
    margin: 24rpx 11rpx 0;
    width: 22rpx;
}
.eem .een .a6o {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 35rpx;
    box-sizing: border-box;
    height: 68rpx;
    line-height: 68rpx;
    margin-right: 24rpx;
    margin-top: 24rpx;
    overflow: hidden;
    padding: 0 22rpx;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 212rpx;
}
.eem .een .eeq {
    margin-right: 0;
    width: 320rpx;
}
.eem .een .v4 {
    color: #9c9c9c;
}
.eem .b4o {
    justify-content: space-between;
    padding: 24rpx;
}
.eem .b4o,
.eem .b4o .btn {
    align-items: center;
    display: flex;
}
.eem .b4o .btn {
    border-radius: 8rpx;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    text-align: center;
    width: 340rpx;
}
.eem .b4o .eer {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.eem .b4o .uo {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.ees {
    line-height: 1;
    padding: 24rpx 0 8rpx;
}
.ees .eet {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 0 32rpx 32rpx;
}
.ees .eet .due {
    color: #9c9c9c;
    font-size: 28rpx;
}
.ees .eeu {
    display: flex;
    flex-wrap: wrap;
    overflow: hidden;
    padding-bottom: 8rpx;
    padding-left: 32rpx;
    transition: all 0.4s ease-in-out;
}
.ees .eeu .f9 {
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
.ees .eeu .f9.gu {
    background-color: rgba(7, 193, 96, 0.08);
    color: var(--theme-color-green, #07c160);
}
</style>
