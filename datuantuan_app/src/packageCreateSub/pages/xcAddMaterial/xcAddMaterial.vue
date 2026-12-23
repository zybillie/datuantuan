<template>
    <view>
        <r style="display: contents">
            <el usePlace title="添加素材"></el>
            <v class="d6z">
                <textarea
                    autoHeight
                    @blur="handleStandardBlur"
                    @input="L"
                    @tap="standardLogClick"
                    class="ai0"
                    data-log="5511280"
                    data-path="momentsDesc"
                    maxlength="1500"
                    placeholder="请输入商品描述（选填）"
                    :value="momentsDesc"
                ></textarea>
                <ng
                    customPlay
                    :antiOptionRouteType="4"
                    :antiOptionType="23"
                    @onMediaChange="handleMediaChange"
                    :countOneLine="3"
                    :grap="24"
                    :itemHeight="190"
                    :itemWidth="190"
                    :length="10"
                    :list="momentsResourceList"
                    :logs="logs"
                ></ng>
                <v class="ok">
                    <v class="f9 efy" v-for="(item, index) in addLabelList" :key="index">
                        <v class="ef1">{{ item.labelName }}</v>

                        <v @tap.native="handleDelete($event, { index })" class="g0" :data-index="index"></v>
                    </v>
                </v>
                <v class="cxm">
                    <v class="f9 ef2" v-if="focus || labelValue">
                        <input @confirm="handleLabelConfirm" @input="handleInputLabel" class="v3" cursorSpacing="58" :focus="focus" :value="labelValue" />
                        <v @tap.native="handleLabelConfirm" class="c32">完成</v>
                    </v>
                    <block v-else>
                        <v @tap.native="handleToInput" class="f9 eau">
                            <v class="ax3"></v>
                            <v>添加搜索标签</v>
                        </v>
                        <block v-if="lastLabelList.length">
                            <v class="f9 efz ef0" v-if="usedLastLabel">已用上次标签</v>
                            <v @tap.native="handleAddLast" class="f9 efz" v-else>使用上次标签</v>
                        </block>
                    </block>
                </v>
                <v class="ef3" v-if="matchList.length">
                    <v @tap.native="handleAddCreatedLabel($event, { index })" class="f9 ef4" :data-index="index" v-for="(item, index) in matchList" :key="index">
                        {{ item.preMatchName }}

                        <text>{{ labelValue }}</text>

                        {{ item.lastMatchName }}
                    </v>
                </v>
                <v @tap.native="handleToLabel" class="gu" v-if="labelVolist.length">
                    <v>选择已有标签</v>
                    <v class="d"></v>
                </v>
            </v>
            <hw @confirm="handAddMaterial($event, { log: '5511286' })" data-log="5511286" okText="确认添加"></hw>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = require('../../$/a5');
var l = require('../../c');
var s = 6299884;
(0, t.p)({
    mixins: [a.hh, a.hm, l.c],
    pageProperties: l.X,
    data: {
        momentsDesc: '',
        momentsResourceList: [],
        activityNo: null,
        logs: {
            addMedia: '5511282'
        },
        addLabelList: [],
        matchList: [],
        labelValue: '',
        focus: false,
        labelVolist: [],
        labelMap: {},
        usedLastLabel: false,
        lastLabelList: [],
        notRelated: false
    },
    onLoadNoLogin() {
        this.queryAllLabel = (0, a.bM)(this.queryAllLabel);
    },
    onLoad() {
        var { collection_activity_no: e } = this.$query;
        this.setData({
            activityNo: e
        });
        this.$eventChannel.once(23, (e) => {
            var { momentsDesc: a, momentsResourceList: t, activityNo: l, notRelated: s } = e;
            this.setData({
                momentsDesc: a,
                momentsResourceList: t,
                activityNo: l,
                notRelated: s
            });
        });
        this.queryAllLabel();
        this.getCloudLabelList();
    },
    handleMediaChange(e) {
        var { list: t } = (0, a.g)(e);
        this.setData({
            momentsResourceList: t
        });
    },
    checkValid() {
        var e = new a.bN();
        var { momentsResourceList: t } = this;
        e.add(
            'minLength',
            t.filter((e) => {
                var { url: a } = e;
                return a;
            }),
            1,
            '请至少上传1张图片或1个视频'
        );
        var l = e.validate();
        return (
            !l ||
            (this.$showToast({
                title: l,
                icon: 'none'
            }),
            false)
        );
    },
    handAddMaterial: (0, a.bM)(
        (0, a._)(function (e) {
            var that = this;
            that.standardLogClick(e);
            var { momentsDesc: l, momentsResourceList: s, activityNo: i, addLabelList: n, labelMap: r, notRelated: d } = that;
            if (!(n.length > 10)) {
                var o = n.map((e) => {
                    var { labelId: a, labelName: t } = e;
                    return {
                        labelId: String(a || (r[t] || {}).labelId || ''),
                        labelName: t
                    };
                });
                that.createMoments(
                    that.getCreateParams({
                        momentsDesc: l,
                        momentsResourceList: s,
                        activityNo: d ? '' : i,
                        labelList: o
                    })
                )
                    .then(
                        (0, a._)(function (e) {
                            var {
                                result: { status: l }
                            } = e;
                            return (0, a.f)(that.getMomentsId(), function (e) {
                                that.$eventChannel.emit(42, {
                                    momentsId: e,
                                    status: l
                                });
                                that.$eventChannel.emit(43, {
                                    momentsId: e
                                });
                                if (o.length) {
                                    that.setCloudLabelList(o);
                                }
                                var s = i && that.isFromAddActivityFeaturedMaterial();
                                return (0, a.D)(function () {
                                    if (!s) {
                                        return (0, a.f)(
                                            (0, a.aj)({
                                                title: '素材添加成功'
                                            }),
                                            function () {
                                                (0, a.dy)();
                                            }
                                        );
                                    }
                                    (0, a.dy)();
                                });
                            });
                        })
                    )
                    .catch((e) => {
                        that.queryAllLabel();
                    });
                return (0, a.f)();
            }
            that.$showToast({
                title: '添加标签数量不能大于10个'
            });
        })
    ),
    handleDelete(e) {
        var { index: t } = (0, a.g)(e);
        var { addLabelList: l } = this;
        l.splice(t, 1);
        this.setData({
            addLabelList: l
        });
    },
    handleToInput() {
        this.$click({
            page_el_sn: 6166683
        });
        this.setData({
            focus: true,
            labelValue: ''
        });
    },
    handleAddCreatedLabel(e) {
        var { index: t } = (0, a.g)(e);
        var { addLabelList: l, matchList: s } = this;
        var i = s[t] || {};
        l.some((e) => e.labelName === i.labelName)
            ? this.$showToast({
                  title: '标签已添加'
              })
            : (l.push(i),
              this.setData({
                  focus: false,
                  matchList: [],
                  labelValue: '',
                  addLabelList: l
              }));
    },
    handleLabelConfirm(e) {
        var { value: t } = (0, a.g)(e);
        var l = (t || this.labelValue).trim();
        if (l) {
            if (l.length > 25) {
                this.$showToast({
                    title: '单个标签字数不能大于25'
                });
            } else {
                var { labelMap: s, addLabelList: i } = this;
                i.some((e) => e.labelName === l)
                    ? this.$showToast({
                          title: '标签已添加'
                      })
                    : (i.push(
                          s[l] || {
                              labelName: l
                          }
                      ),
                      this.setData({
                          addLabelList: i,
                          focus: false,
                          labelValue: '',
                          matchList: []
                      }));
            }
        } else {
            this.$showToast({
                title: '请输入标签内容'
            });
        }
    },
    handleInputLabel(e) {
        var { value: t } = (0, a.g)(e);
        var l = t.trim();
        var { labelVolist: s } = this;
        var i = s.filter((e) => {
            var { labelName: a } = e;
            var t = l.length;
            var s = a.indexOf(l);
            return !!(l && s >= 0) && ((e.preMatchName = a.substring(0, s)), (e.lastMatchName = a.substring(s + t)), true);
        });
        this.setData({
            labelValue: l,
            matchList: i
        });
    },
    handleToLabel() {
        this.$click({
            page_el_sn: 6166684
        });
        var { addLabelList: e } = this;
        var { init_with_none_material: t } = this.$query;
        var l = e.filter((e) => e.labelId).map((e) => e.labelId);
        this.$eventChannel.cancel(32);
        this.$addNextShowCallback(() => {
            this.$eventChannel.on(32, (a) => {
                this.setData({
                    addLabelList: e.filter((e) => !e.labelId).concat(a)
                });
            });
        });
        (0, a.O)({
            url: a.L.xcChooseLabel,
            params: {
                labels: JSON.stringify(l),
                init_with_none_material: t || ''
            }
        });
    },
    queryAllLabel: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/moments/list_labels',
                    $c: true
                })
                .catch(a.e),
            function (a) {
                var { result: { labelVolist: t } = {} } = a || {};
                if (null == t ? void 0 : t.length) {
                    var l = t.reduce((e, a) => {
                        var { labelName: t } = a;
                        e[t] = a;
                        return e;
                    }, {});
                    that.setData({
                        labelVolist: t,
                        labelMap: l
                    });
                }
            }
        );
    }),
    setCloudLabelList(t) {
        var l = t.map((e) => ({
            label_id: e.labelId,
            label_name: e.labelName
        }));
        this.$baseRequest(
            e(
                e({}, a.m),
                {},
                {
                    data: {
                        scene: 1002,
                        value: JSON.stringify(l)
                    }
                }
            )
        );
    },
    getCloudLabelList: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            that
                .$baseRequest(
                    e(
                        e({}, a.l),
                        {},
                        {
                            data: {
                                scene: 1002
                            }
                        }
                    )
                )
                .catch(a.e),
            function (e) {
                var { result: l } = e || {};
                if (l) {
                    var i = (JSON.parse(l) || [])
                        .filter((e) => (0, a.hI)(e))
                        .map((e) => ({
                            labelName: e.label_name,
                            labelId: e.label_id
                        }));
                    if (i.length) {
                        that.$impr({
                            page_el_sn: s
                        });
                    }
                    that.setData({
                        lastLabelList: i
                    });
                }
            }
        );
    }),
    handleAddLast() {
        this.$click({
            page_el_sn: s
        });
        var { addLabelList: e, lastLabelList: a } = this;
        var t = e.reduce((e, a) => ((e[a.labelName] = true), e), {});
        var l = a.filter((e) => {
            var { labelName: a } = e;
            return a && !t[a];
        });
        this.setData({
            addLabelList: e.concat(l),
            usedLastLabel: true
        });
    },
    isFromAddActivityFeaturedMaterial() {
        var e;
        var a;
        return (null === (a = null === (e = this.$currentPage.$referPage) || void 0 === e ? void 0 : e.pageProperties) || void 0 === a ? void 0 : a.page_name) === l.A.page_name;
    }
});
</script>
<style>
.d6z,
page {
    background-color: #fff;
}
.d6z {
    padding: 56rpx 64rpx 24rpx;
}
.d6z .ai0 {
    color: #151516;
    font-size: 32rpx;
    line-height: 42rpx;
    margin-bottom: 68rpx;
    max-height: 231rpx;
    min-height: 84rpx;
    width: 100%;
}
.f9 {
    align-items: center;
    border-radius: 25rpx;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    line-height: 50rpx;
    margin-bottom: 20rpx;
    margin-right: 20rpx;
    padding: 0 20rpx;
}
.f9.efy {
    background: rgba(0, 0, 0, 0.03);
    padding: 0 24rpx;
}
.f9.efz {
    background: rgba(7, 193, 96, 0.08);
    color: var(--theme-color-green, #07c160);
    padding: 0 32rpx;
}
.f9.ef0 {
    color: rgba(7, 193, 96, 0.5);
}
.ok {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    margin-top: 48rpx;
}
.ok .ef1 {
    color: #9c9c9c;
    max-width: 364rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ok .g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b4b6.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    margin-left: 8rpx;
    width: 34rpx;
}
.cxm {
    align-items: center;
    display: flex;
}
.cxm .f9 {
    border-radius: 29rpx;
    height: 58rpx;
    line-height: 58rpx;
}
.ef2 {
    border: 2rpx dashed var(--theme-color-green, #07c160);
}
.ef2 .v3 {
    color: #151516;
    width: 522rpx;
}
.ef2 .c32,
.ef2 .v3 {
    font-size: 26rpx;
    line-height: 50rpx;
}
.ef2 .c32 {
    flex-shrink: 0;
    padding-left: 20rpx;
}
.eau,
.ef2 .c32 {
    color: var(--theme-color-green, #07c160);
}
.eau {
    border: 2rpx dashed var(--theme-color-green, #07c160);
    justify-content: space-between;
}
.eau .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fc47.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    width: 32rpx;
}
.ef3 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 16rpx;
    padding: 24rpx 0 8rpx 24rpx;
    width: 100%;
}
.ef3 .ef4 {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    color: #58595b;
    max-width: 396rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ef3 .ef4 text {
    color: var(--theme-color-green, #07c160);
}
.gu {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.gu .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8070.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
</style>
