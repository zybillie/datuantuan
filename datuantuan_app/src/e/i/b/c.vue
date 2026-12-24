<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="customDateItem" v-if="false">
            <v
                @tap.native="nN($event, { key: 'startDate' })"
                :class="'bs8 ' + ((dataPicker.visible ? dataPicker.activeKey : '') === 'startDate' ? 'lz' : '')"
                :data-key="'startDate'"
            >
                <text class="bs9" v-if="startDate">{{ startDate }}</text>
                <text class="v4" v-else>{{ '开始日期' }}</text>
            </v>
        </block>
        <p slow @close="close" :customIndex="customIndex" :show="show" title="选择日期">
            <v class="bs5" slot="body" v-if="hasShowed">
                <v class="bs6">
                    <v class="ww">
                        <v
                            @tap.native="selectDefaultTime($event, { index })"
                            :class="'wx ' + (selectedDefaultDateItem && item.type === selectedDefaultDateItem.type && !isCustomTime ? 'lz' : '')"
                            :data-index="index"
                            v-for="(item, index) in defaultDateOptions"
                            :key="index"
                        >
                            {{ item.title }}
                        </v>
                    </v>
                    <v class="wy">
                        <v class="bs7">
                            <v class="t">自定义</v>
                            <v @tap.native="nM" class="xt"></v>
                        </v>
                        <v class="ad3">
                            <!-- parse <template is="customDateItem" :data="placeholder:'开始日期',key:'startDate',value:startDate,activeKey:dataPicker.visible?dataPicker.activeKey:''"></template> -->
                            <block name="customDateItem">
                                <v
                                    @tap.native="nN($event, { key: 'startDate' })"
                                    :class="'bs8 ' + ((dataPicker.visible ? dataPicker.activeKey : '') === 'startDate' ? 'lz' : '')"
                                    :data-key="'startDate'"
                                >
                                    <text class="bs9" v-if="startDate">{{ startDate }}</text>
                                    <text class="v4" v-else>{{ '开始日期' }}</text>
                                </v>
                            </block>
                            <v class="w5">
                                <v></v>
                            </v>
                            <!-- parse <template is="customDateItem" :data="placeholder:'结束日期',key:'endDate',value:endDate,activeKey:dataPicker.visible?dataPicker.activeKey:''"></template> -->
                            <block name="customDateItem" v-if="false">
                                <v
                                    @tap.native="nN($event, { key: 'startDate' })"
                                    :class="'bs8 ' + ((dataPicker.visible ? dataPicker.activeKey : '') === 'startDate' ? 'lz' : '')"
                                    :data-key="'startDate'"
                                >
                                    <text class="bs9" v-if="startDate">{{ startDate }}</text>
                                    <text class="v4" v-else>{{ '开始日期' }}</text>
                                </v>
                            </block>
                        </v>
                    </v>
                    <v class="bs_" v-if="dataPicker.visible">
                        <v class="bs-">{{ limitedTime ? '日期跨度不能超过180天' : '' }}</v>
                        <cb @change="nO" :initDateStr="dataPicker.initVal"></cb>
                    </v>
                    <v class="bta" v-else></v>
                </v>
                <v class="btb">
                    <v @tap.native="submitDate" class="lf">确定</v>
                </v>
                <t v-if="!hasTabBar"></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../b7/c';
import __wtu_imp_t from '../../b4/a/a';
import cb from './b/a';
import __wtu_imp_a from '../../bv/e';
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var e = (t) => {
    var { startDate: e, endDate: s } = (0, a.d0)(t);
    return e && s
        ? {
              startDate: a.N.formatTime(e, 'YYYY-MM-dd'),
              startDateStamp: e,
              endDate: a.N.formatTime(s, 'YYYY-MM-dd'),
              endDateStamp: s
          }
        : {
              startDate: '',
              startDateStamp: -1 / 0,
              endDate: '',
              endDateStamp: 1 / 0
          };
};
(0, a.p)({
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t && !this.hasShowed) {
                    this.s({
                        hasShowed: true
                    });
                }
            }
        ],
        onlyFirstType: [2, false],
        limitedTime: [2, true]
    },
    d: {
        defaultDateOptions: [],
        selectedDefaultDateItem: null,
        isCustomTime: false,
        startDate: '',
        startDateStamp: -1 / 0,
        endDate: '',
        endDateStamp: 1 / 0,
        customIndex: {
            'z-index': 9999
        },
        hasTabBar: false,
        hasShowed: false,
        dataPicker: {
            visible: false,
            activeKey: '',
            initVal: ''
        }
    },
    lifetimes: {
        attached() {
            this.s({
                hasTabBar: (0, a.cZ)()
            });
        }
    },
    m: {
        close() {
            this.t('close');
        },
        _nJ(t) {
            var { onlyFirstType: e } = this;
            return {
                defaultDateOptions: a.c_.filter((a) => (e ? [t] : [t, 1, 2, 3]).includes(a.type)),
                selectedDefaultDateItem: a.c_.find((a) => a.type === t)
            };
        },
        resetData(a) {
            this.s(
                t(
                    t(
                        t({}, this._nJ(a)),
                        {},
                        {
                            isCustomTime: false
                        },
                        e(a)
                    ),
                    {},
                    {
                        dataPicker: {
                            visible: false,
                            activeKey: '',
                            initVal: ''
                        }
                    }
                )
            );
        },
        resetDataCustom(a, e) {
            if (void 0 === e) {
                e = 0;
            }
            this.s(
                t(
                    t(t({}, a), this._nJ(e)),
                    {},
                    {
                        isCustomTime: false
                    }
                )
            );
        },
        showToast(t) {
            this.$showToast({
                title: t
            });
        },
        nK() {
            this.s({
                selectedDefaultDateItem: null
            });
        },
        selectDefaultTime(s) {
            var { index: i } = (0, a.g)(s);
            var d = t(
                {
                    isCustomTime: false,
                    selectedDefaultDateItem: this.defaultDateOptions[i]
                },
                e(this.defaultDateOptions[i].type)
            );
            if (this.dataPicker.visible) {
                Object.assign(d, {
                    'dataPicker.initVal': d[this.dataPicker.activeKey]
                });
            }
            this.s(d);
        },
        nL() {
            var { startDate: t, endDate: e, startDateStamp: s, endDateStamp: i, limitedTime: d } = this;
            return t
                ? e
                    ? !(d && i - s > 180 * a.c$ && (this.showToast('日期范围不应大于180天'), 1))
                    : (this.showToast('结束日期不得为空'), false)
                : (this.showToast('开始日期不得为空'), false);
        },
        submitDate() {
            if (this.isCustomTime) {
                var { startDate: t, endDate: e, startDateStamp: s, endDateStamp: i } = this;
                if (!this.nL()) {
                    return;
                }
                this.t('changeTime', {
                    startDate: s,
                    endDate: i,
                    startDateStr: t,
                    endDateStr: e
                });
                this.close();
            } else {
                var { selectedDefaultDateItem: d } = this;
                var { type: r = 5 } = d;
                var { startDate: n, endDate: D } = (0, a.d0)(r);
                this.t('changeTime', {
                    displayLabel: d.displayLabel,
                    startDate: n,
                    endDate: D
                });
                this.close();
            }
        },
        nM() {
            this.s({
                isCustomTime: true,
                startDate: '',
                startDateStamp: -1 / 0,
                endDate: '',
                endDateStamp: 1 / 0,
                'dataPicker.initVal': ''
            });
        },
        nN(t) {
            var e = (0, a.g)(t, 'key');
            var s = {};
            if (!this[e]) {
                var i = this['startDate' === e ? 'endDate' : 'startDate'] || a.N.formatTime(Date.now(), 'YYYY-MM-dd');
                Object.assign(s, this.nP(i, e));
            }
            Object.assign(s, {
                dataPicker: {
                    visible: true,
                    activeKey: e,
                    initVal: s[e] || this[e]
                }
            });
            this.s(s);
        },
        nO(t) {
            var { dataPicker: e } = this;
            var { value: s } = (0, a.g)(t);
            this.s(
                Object.assign(this.nP(s, e.activeKey), {
                    isCustomTime: true
                })
            );
            this.nK();
        },
        nP(t, e) {
            var s = {};
            var i = (0, a.bW)(
                (function (t, a) {
                    if (void 0 === a) {
                        a = false;
                    }
                    return t.replace(/-/g, '/') + (a ? ' 00:00:00' : '');
                })(t, true)
            ).getTime();
            switch (e) {
                case 'startDate':
                    s.startDate = t;
                    s.startDateStamp = i;
                    if (i > this.endDateStamp) {
                        s.endDateStamp = i + a.c$ - 1;
                        s.endDate = t;
                    }
                    break;
                case 'endDate':
                    s.endDate = t;
                    s.endDateStamp = i + a.c$ - 1;
                    if (i < this.startDateStamp) {
                        s.startDateStamp = i;
                        s.startDate = t;
                    }
            }
            return s;
        }
    }
});
</script>
<style>
@import '@/e/i/b/c.css';
</style>
