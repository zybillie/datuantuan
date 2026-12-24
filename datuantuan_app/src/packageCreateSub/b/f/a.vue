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
                    <v class="c_a">价格区间</v>
                    <v class="a-m">
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            class="a6o eeq"
                            :data-max="maxPrice || 90000"
                            data-path="minPrice"
                            data-type="price"
                            placeholder="最低价"
                            placeholderClass="c"
                            type="digit"
                            :value="minPrice"
                        />
                        <v class="fl"></v>
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            class="a6o eeq"
                            data-max="90000"
                            :data-min="minPrice"
                            data-path="maxPrice"
                            :data-range-min="minPrice"
                            data-type="price"
                            placeholder="最高价"
                            placeholderClass="c"
                            type="digit"
                            :value="maxPrice"
                        />
                    </v>
                    <block v-for="(item, optionIndex) in optionList" :key="optionIndex">
                        <v class="c_a">
                            {{ item.title }}
                            <v class="d8t" v-if="item.isMul">
                                已选
                                <text class="eeo">{{ item.selectCount }}</text>
                                个
                            </v>
                        </v>

                        <v class="a-m">
                            <v
                                @tap.native="handleOptionSelect($event, { index, labelId: option.labelId, optionIndex })"
                                :class="'a6o ' + (option.isSelected || option.labelId === item.selectValue ? 'h7' : '')"
                                :data-index="index"
                                :data-label-id="option.labelId"
                                :data-option-index="optionIndex"
                                v-for="(option, index) in item.list"
                                :key="index"
                            >
                                {{ option.labelName }}
                            </v>
                            <v
                                @tap.native="handleChooseLabel($event, { optionIndex })"
                                class="a6o eep"
                                :data-option-index="optionIndex"
                                v-if="item.title === '标签' && item.list.length > 1"
                            >
                                更多标签
                                <a src="wx/f6db" vClass="a4u"></a>
                            </v>
                        </v>
                    </block>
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
import __wtu_imp_p from '../../../e/b7/c';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var l = require('../../../c');
var i = require('../../c');
var s = {
    labelName: '未分类',
    labelId: -1,
    only: true
};
var a = {
    minPrice: '',
    maxPrice: '',
    filterPriceType: '',
    onSaleStatus: '',
    labelIds: [],
    visibleType: '',
    momentsSource: ''
};
var n = [
    {
        title: '价格类型',
        name: 'filterPriceType',
        list: [
            {
                labelName: '无标价',
                labelId: 0
            },
            {
                labelName: '售价',
                labelId: 1
            },
            {
                labelName: '批发价',
                labelId: 2
            }
        ]
    },
    {
        title: '销售状态',
        name: 'onSaleStatus',
        list: [
            {
                labelName: '销售中',
                labelId: 1
            },
            {
                labelName: '已下架',
                labelId: 2
            }
        ]
    },
    {
        title: '标签',
        isMul: true,
        selectCount: 0,
        selectList: [],
        name: 'labelIds',
        list: [s]
    },
    {
        title: '权限',
        name: 'visibleType',
        list: [
            {
                labelName: '自己可见',
                labelId: 0
            },
            {
                labelName: '粉丝',
                labelId: 1
            }
        ]
    },
    {
        title: '来源',
        name: 'momentsSource',
        list: [
            {
                labelName: '自己发布',
                labelId: 0
            },
            {
                labelName: '转存他人',
                labelId: 1
            }
        ]
    }
];
var o = n.findIndex((e) => '标签' === e.title);
(0, l.p)({
    b: [l.a, l.s, i.x],
    p: {
        show: [2, false],
        userNo: [0, '']
    },
    d: t(
        {
            optionList: (0, l.dB)(n)
        },
        a
    ),
    lifetimes: {
        attached() {
            this.defaultOptionList = this.defaultOptionList || n;
            this.loadLabel();
            this.cancelEvent = l.J.listen(32, (i) => {
                var a = i.map((e) => e.labelId);
                i.forEach((e) => {
                    if (e.labelName) {
                        this.labelMap[e.labelId] = e;
                    }
                });
                this.s(
                    e(e(e({}, 'optionList[' + o + '].selectList', a), 'optionList[' + o + '].selectCount', i.length), 'optionList[' + o + '].list', [
                        s,
                        ...i
                            .map((e) =>
                                t(
                                    t({}, this.labelMap[e.labelId]),
                                    {},
                                    {
                                        isSelected: true
                                    }
                                )
                            )
                            .concat(
                                this.originLabels
                                    .filter((e) => -1 === a.indexOf(e.labelId))
                                    .map((e) =>
                                        t(
                                            t({}, e),
                                            {},
                                            {
                                                isSelected: false
                                            }
                                        )
                                    )
                            )
                            .slice(0, 13)
                    ])
                );
                l.J.cancelEvent(32);
            });
        },
        detached() {
            if (this.cancelEvent) {
                this.cancelEvent();
            }
        }
    },
    m: {
        loadLabel() {
            this.originLabels = [];
            this.labelMap = {};
            this.$baseRequest({
                url: '/api/ktt_gateway/moments/list_labels',
                $c: true,
                data: {
                    target_user_no: this.userNo
                }
            })
                .then((e) => {
                    var {
                        result: { labelVolist: t }
                    } = e;
                    var { optionList: i } = this;
                    var s = [this.defaultOptionList[o].list[0], ...t.slice(0, 13)];
                    this.originLabels = t;
                    this.labelMap = t.reduce((e, t) => ((e[t.labelId] = t), e), {});
                    this.defaultOptionList[o].list = s;
                    i[o].list = s;
                    this.s({
                        optionList: (0, l.dB)(i)
                    });
                })
                .catch(l.e);
        },
        handleOptionSelect(i) {
            var { labelId: s, optionIndex: a, index: n } = (0, l.g)(i);
            var { optionList: o } = this;
            var { isMul: r, list: c } = o[a];
            if (r) {
                var d = (0, l.k)(o, a + '.list.' + n) || {};
                var { isSelected: b, only: h } = d;
                var m = (0, l.k)(o, a + '.selectValue');
                var p = s === m || b;
                if (h) {
                    this.s(
                        e(
                            {},
                            'optionList[' + a + ']',
                            t(
                                t({}, o[a]),
                                {},
                                {
                                    selectValue: p ? '' : s,
                                    list: c.map((e) =>
                                        t(
                                            t({}, e),
                                            {},
                                            {
                                                isSelected: false
                                            }
                                        )
                                    ),
                                    selectList: [],
                                    selectCount: p ? 0 : 1
                                }
                            )
                        )
                    );
                } else {
                    var u = (0, l.k)(o, a + '.selectList');
                    p
                        ? u.splice(
                              u.findIndex((e) => e === s),
                              1
                          )
                        : u.push(s);
                    this.s(
                        e(
                            e(e(e({}, 'optionList[' + a + '].selectValue', ''), 'optionList[' + a + '].selectList', u), 'optionList[' + a + '].list[' + n + '].isSelected', !p),
                            'optionList[' + a + '].selectCount',
                            u.length
                        )
                    );
                }
            } else {
                this.s(e({}, 'optionList[' + a + '].selectValue', s === (0, l.k)(o, a + '.selectValue') ? '' : s));
            }
        },
        handleChooseLabel(e) {
            var { optionIndex: t } = (0, l.g)(e);
            var { optionList: i } = this;
            (0, l.O)({
                url: l.L.xcChooseLabel,
                params: {
                    labels: JSON.stringify(i[t].selectList),
                    user_no: this.userNo
                }
            });
        },
        handleReset() {
            this.s(
                t(
                    {
                        optionList: (0, l.dB)(this.defaultOptionList)
                    },
                    a
                )
            );
            this._xcFilterReset();
        },
        handleFilter() {
            var { optionList: e } = this;
            this.s(
                e.reduce(
                    (e, t) => {
                        var { selectValue: l, selectList: i, name: s, isMul: a } = t;
                        e[s] = a ? ('' !== l && void 0 !== l ? [l] : i) : '' !== l && void 0 !== l ? l : '';
                        return e;
                    },
                    {
                        show: false
                    }
                )
            );
            var { filterPriceType: i, labelIds: s, momentsSource: a, onSaleStatus: n, minPrice: o, maxPrice: r, visibleType: c } = this;
            var d = '';
            if (1 === s.length && -1 === s[0]) {
                d = true;
            }
            this.t('onFilter', {
                isFilter: !(
                    !Object.keys(
                        (0, l.r)(
                            t(
                                {
                                    filterPriceType: i,
                                    momentsSource: a,
                                    onSaleStatus: n,
                                    minPrice: o,
                                    maxPrice: r,
                                    visibleType: c
                                },
                                this._getFilterParams()
                            ),
                            {
                                clearEmptyString: true
                            }
                        )
                    ).length && !s.length
                ),
                filterParams: (0, l.r)(
                    t(
                        {
                            filterPriceType: i,
                            labelIds: d || !s.length ? '' : s,
                            momentsSource: a,
                            chooseNoLabel: d,
                            onSaleStatus: n,
                            minPrice: o ? Math.round(100 * o) : '',
                            maxPrice: r ? Math.round(100 * r) : '',
                            visibleType: c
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
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    justify-content: space-between;
    padding: 48rpx 34rpx 0 32rpx;
}
.eem .een .d8t {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
}
.eem .een .eeo {
    color: #151516;
}
.eem .een .a-m {
    align-items: center;
    display: flex;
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
.eem .een .eep {
    background-color: initial;
    color: #58595b;
}
.eem .een .a4u {
    display: inline-block;
    height: 20rpx;
    transform: rotate(90deg);
    vertical-align: middle;
    width: 28rpx;
}
.eem .een .eeq {
    margin-right: 0;
    width: 320rpx;
}
.eem .een .h7 {
    background-color: rgba(7, 193, 96, 0.08);
    color: var(--theme-color-green, #07c160);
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
</style>
