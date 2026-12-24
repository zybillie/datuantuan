<template>
    <view>
        <r style="display: contents">
            <el usePlace title="添加标签"></el>
            <v class="be5">
                <v class="sticky-area" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                    <v class="t7">
                        <cq
                            backStyle="background-color: rgba(0,0,0,0.03)"
                            @onSearch="handleSearch"
                            externalClass="ar4"
                            placeholder="搜索标签"
                            placeholderStyle="color: #9C9C9C"
                            :searchValue="searchValue"
                        ></cq>
                    </v>
                    <v class="afs h7">
                        <v class="bk-">
                            <v class="dl">
                                已加标签(
                                <text class="bla">{{ selectedList.length }}</text>
                                /{{ ADD_LIMIT }})
                            </v>
                        </v>
                        <v class="ees">
                            <v class="f9" v-for="(item, index) in selectedList" :key="index">
                                {{ item }}

                                <v @tap.native.stop.prevent="handleLabelRemove($event, { index })" class="aft" :data-index="index"></v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="afs c8o">
                    <v class="gb" v-if="baseLabelList.length && !searchValue">
                        <v class="blb">
                            <v class="dl">推荐标签</v>
                        </v>
                        <v
                            @tap.native="handleLabelAdd($event, { index, type: item.type })"
                            :class="'f9 ' + (item.using ? '' : 'blc')"
                            :data-index="index"
                            :data-type="item.type"
                            v-for="(item, index) in baseLabelList"
                            :key="index"
                        >
                            {{ item.labelName }}
                        </v>
                    </v>
                    <v class="g2">
                        <v class="blb" v-if="userLabelList.length">
                            <v class="dl">自定义标签</v>
                            <v @tap.native="toggleLabelManageAuth" class="bkq" v-if="!$isGroupAdmin">{{ editMode ? '完成' : '管理' }}</v>
                        </v>
                        <s @loadMore="loadLabelList" :hasMore="hasMore" :loading="loading" noMoreBgColor="transparent" noMoreText="" style="width: 100%">
                            <v @tap.native="toggleCreateDialogShow" :class="'f9 dr ' + (userLabelList.length ? '' : 'bld')" v-if="!$isGroupAdmin && !searchValue">添加新标签</v>
                            <v
                                @tap.native="handleLabelAdd($event, { index, type: item.type })"
                                :class="'f9 ' + (item.using ? '' : 'blc')"
                                :data-index="index"
                                :data-type="item.type"
                                v-for="(item, index) in userLabelList"
                                :key="index"
                            >
                                {{ item.labelName }}

                                <v
                                    @tap.native.stop.prevent="handleLabelDelete($event, { labelName: item.labelName })"
                                    class="aft"
                                    :data-label-name="item.labelName"
                                    v-if="item.type === LIST_TYPE.USER && editMode"
                                ></v>
                            </v>
                        </s>
                        <v class="a9p" v-if="!userLabelList.length && searchValue">没有找到相关标签</v>
                    </v>
                </v>
            </v>
            <t deltaHeight="138"></t>
            <v class="ha">
                <v @tap.native="saveLabel" class="a71">保存</v>
                <t></t>
            </v>
            <c useDefaultBg @close="toggleCreateDialogShow" closeType="inner" v-if="showCreateDialog">
                <v class="v2">
                    <v class="cj">添加新标签</v>
                    <v class="blf d27">
                        <input
                            focus
                            @blur="handleLabelInput"
                            @input="handleLabelInput"
                            class="mz"
                            cursorSpacing="110"
                            placeholder="请输入标签名称"
                            placeholderClass="c"
                            type="text"
                            :value="inputValue"
                        />
                        <v class="ka">{{ inputValue.length }}/10</v>
                    </v>
                    <v class="blg">
                        <v @tap.native="handleLabelCreate" class="uo">确定添加</v>
                    </v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../@babel/runtime/a');
var t = require('../../../c');
var s = require('../../$/a5');
var i = require('../../c');
var l = {
    BASE: 1,
    USER: 2
};
(0, s.p)({
    mixins: [t.gf],
    pageProperties: i.aa,
    pageNumber: 1,
    unique: '',
    data: {
        LIST_TYPE: l,
        ADD_LIMIT: 2,
        searchValue: '',
        selectedList: [],
        hasMore: true,
        loading: false,
        editMode: false,
        showCreateDialog: false,
        inputValue: '',
        baseLabelList: [],
        userLabelList: []
    },
    onLoadNoLogin() {
        this.handleLabelCreate = (0, t.t)(this.handleLabelCreate);
        this.handleLabelDelete = (0, t.t)(this.handleLabelDelete);
    },
    onLoad: (0, t._)(function () {
        var that = this;
        t.J.listen(
            100,
            (0, t._)(function (a) {
                var { labelList: s, unique: i } = a || {};
                that.unique = i;
                that.setData({
                    selectedList: s || []
                });
                that.loadLabelList({
                    showLoad: true
                });
                return (0, t.f)();
            })
        );
        return (0, t.f)();
    }),
    onUnload() {
        t.J.cancel(100);
    },
    toggleCreateDialogShow() {
        this.setData({
            showCreateDialog: !this.showCreateDialog
        });
    },
    toggleLabelManageAuth() {
        var { userLabelList: e = [], editMode: a } = this;
        if (e.some((e) => e.type === l.USER)) {
            this.setData({
                editMode: !a
            });
        } else {
            (0, t.h)({
                title: '暂无可管理标签',
                icon: 'none'
            });
        }
    },
    handleLabelAdd(e) {
        var s;
        var i;
        var { index: n, type: r } = (0, t.g)(e);
        var { baseLabelList: u = [], userLabelList: o = [], selectedList: L = [] } = this;
        if (r === l.USER) {
            (s = o), (i = 'userLabelList');
        } else {
            (s = u), (i = 'baseLabelList');
        }
        var { labelName: b, using: h } = s[n];
        if (b) {
            h
                ? this.setData(
                      a(
                          {
                              selectedList: L.filter((e) => e !== b)
                          },
                          i + '[' + n + '].using',
                          false
                      )
                  )
                : L.length >= 2
                ? (0, t.h)({
                      title: '最多只能添加2个标签',
                      icon: 'none'
                  })
                : (L.push(b), this.setData(a(a({}, i + '[' + n + '].using', true), 'selectedList', L)));
        }
    },
    handleLabelRemove(e) {
        var { index: a } = (0, t.g)(e);
        var { baseLabelList: s = [], userLabelList: i = [], selectedList: l = [] } = this;
        var [n] = l.splice(a, 1);
        var r = s.findIndex((e) => e.labelName === n);
        var u = {
            selectedList: l
        };
        if (r >= 0) {
            u['baseLabelList[' + r + '].using'] = false;
        } else {
            var o = i.findIndex((e) => e.labelName === n);
            if (o > -1) {
                u['userLabelList[' + o + '].using'] = false;
            }
        }
        this.setData(u);
    },
    handleLabelInput(e) {
        var { value: a = '' } = (0, t.g)(e);
        this.setData({
            inputValue: a
        });
    },
    handleSearch: (0, t.t)(function (e) {
        var { value: a } = (0, t.g)(e);
        this.setData({
            searchValue: a,
            hasMore: true
        });
        this.pageNumber = 1;
        this.loadLabelList();
    }),
    handleLabelCreate() {
        var { inputValue: a = '' } = this;
        if ((a = a.trim())) {
            a.length > 10
                ? (0, t.h)({
                      title: '标签不能超过10个字符',
                      icon: 'none'
                  })
                : this.$baseRequest(
                      e(
                          e({}, i.ab),
                          {},
                          {
                              data: {
                                  label: a
                              }
                          }
                      )
                  ).then(() => {
                      this.toggleCreateDialogShow();
                      this.setData({
                          inputValue: '',
                          hasMore: true
                      });
                      this.pageNumber = 1;
                      this.loadLabelList();
                      (0, t.h)({
                          title: '添加成功',
                          icon: 'none'
                      });
                  });
        }
    },
    handleLabelDelete(a) {
        var { labelName: s } = (0, t.g)(a);
        this.$baseRequest(
            e(
                e({}, i.ac),
                {},
                {
                    data: {
                        label: s
                    }
                }
            )
        ).then(() => {
            this.setData({
                hasMore: true,
                selectedList: this.selectedList.filter((e) => e !== s)
            });
            this.pageNumber = 1;
            this.loadLabelList();
            (0, t.h)({
                title: '删除成功',
                icon: 'none'
            });
        });
    },
    loadLabelList: (0, t._)(function (a) {
        var { showLoad: s = false } = void 0 === a ? {} : a;
        var that = this;
        var { hasMore: r, loading: u, searchValue: o = '', selectedList: L = [] } = that;
        if (r && !u) {
            if (s) {
                (0, t.i)();
            }
            that.setData({
                loading: true
            });
            return (0, t.G)(
                (0, t.o)(
                    function () {
                        return (0, t.d)(
                            function () {
                                return o
                                    ? (0, t.f)(
                                          that.$baseRequest(
                                              e(
                                                  e({}, i.ad),
                                                  {},
                                                  {
                                                      data: {
                                                          page_number: that.pageNumber,
                                                          page_size: 100,
                                                          keyword: o.trim()
                                                      }
                                                  }
                                              )
                                          ),
                                          function (e) {
                                              var { labelList: a = [] } = (e || {}).result || {};
                                              a = a.map((e) => ({
                                                  labelName: e,
                                                  type: l.USER,
                                                  using: L.some((a) => a === e)
                                              }));
                                              that.setData({
                                                  userLabelList: (1 === that.pageNumber ? [] : that.userLabelList).concat(a),
                                                  hasMore: !!a.length,
                                                  loading: false
                                              });
                                              that.pageNumber++;
                                          }
                                      )
                                    : (0, t.f)(
                                          that.$baseRequest(
                                              e(
                                                  e({}, i.ae),
                                                  {},
                                                  {
                                                      data: {
                                                          page_number: that.pageNumber,
                                                          page_size: 100
                                                      }
                                                  }
                                              )
                                          ),
                                          function (a) {
                                              var { predefinedLabels: t = [], labels: s = [] } = (a || {}).result || {};
                                              var i = t.map((e) => ({
                                                  labelName: e,
                                                  type: l.BASE,
                                                  using: L.some((a) => a === e)
                                              }));
                                              var r = s.map((e) => ({
                                                  labelName: e,
                                                  type: l.USER,
                                                  using: L.some((a) => a === e)
                                              }));
                                              var u = {
                                                  userLabelList: (1 === that.pageNumber ? [] : that.userLabelList).concat(r)
                                              };
                                              if (1 === that.pageNumber) {
                                                  u.baseLabelList = i;
                                              }
                                              s.length
                                                  ? ((u = e(
                                                        e({}, u),
                                                        {},
                                                        {
                                                            hasMore: true,
                                                            loading: false
                                                        }
                                                    )),
                                                    that.pageNumber++)
                                                  : (u = e(
                                                        e({}, u),
                                                        {},
                                                        {
                                                            hasMore: false,
                                                            loading: false
                                                        }
                                                    ));
                                              that.setData(u);
                                          }
                                      );
                            },
                            function () {
                                if (s) {
                                    (0, t.j)();
                                }
                            }
                        );
                    },
                    function () {
                        if (s) {
                            (0, t.j)(true);
                        }
                    }
                )
            );
        }
    }),
    saveLabel() {
        var { selectedList: e } = this;
        t.J.trigger(101, {
            labelList: e,
            unique: this.unique
        });
        (0, t.dy)();
    }
});
</script>
<style>
.sticky-area,
page {
    background-color: #fff;
}
.sticky-area {
    position: -webkit-sticky;
    position: sticky;
    z-index: 1;
}
.t7 {
    padding: 16rpx 32rpx;
}
.t7 .ar4 {
    margin: 0;
}
.afs {
    border-top: 1px solid rgba(0, 0, 0, 0.05);
    padding: 0 32rpx;
}
.afs.h7 {
    padding: 32rpx;
}
.afs .bk- {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.afs .bk- .bla {
    color: var(--theme-color-green, #07c160);
}
.afs .blb {
    color: #151516;
    font-size: 30rpx;
}
.afs .f9 {
    background-color: rgba(7, 193, 96, 0.12);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: 24rpx;
    height: 56rpx;
    line-height: 56rpx;
    margin: 24rpx 24rpx 0 0;
    padding: 0 24rpx;
    position: relative;
    text-align: center;
    width: auto;
}
.afs .f9.blc {
    background: rgba(0, 0, 0, 0.03);
    color: #58595b;
}
.afs .f9.dr {
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9d45.png.slim.png');
    background-position: 12rpx;
    background-repeat: no-repeat;
    background-size: 22rpx 22rpx;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    padding: 0 12rpx 0 42rpx;
}
.afs .f9.bld {
    margin-top: 0;
}
.afs .f9 .aft {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/07f3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 32rpx;
    height: 64rpx;
    position: absolute;
    right: 0;
    top: 0;
    transform: translate(50%, -50%);
    width: 64rpx;
}
.afs .gb {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 0;
}
.afs .g2 {
    padding: 32rpx 0 50rpx;
}
.afs .blb {
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    justify-content: space-between;
    justify-items: center;
    line-height: 1;
}
.afs .blb .bkq {
    color: var(--theme-color-green, #07c160);
    text-align: right;
    width: 144rpx;
}
.ha {
    background-color: #fff;
    bottom: 0;
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.03);
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 1;
}
.ha .a71 {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
}
.a9p,
.ha .a71 {
    text-align: center;
}
.a9p {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    padding: 66rpx 0;
}
.v2 {
    padding: 48rpx 0;
}
.v2 .cj {
    color: #151516;
    font-size: 34rpx;
    text-align: center;
}
.v2 .blf {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 90rpx;
    justify-content: space-between;
    margin: 48rpx auto 0;
    padding: 0 24rpx;
    width: 516rpx;
}
.v2 .blf .mz {
    color: #151516;
    font-size: 30rpx;
    line-height: 90rpx;
    width: 400rpx;
}
.v2 .blf .c {
    color: #9c9c9c;
    font-size: 30rpx;
}
.v2 .blf .ka {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 90rpx;
}
.v2 .blg {
    margin: 48rpx auto 0;
}
.v2 .blg .uo {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: auto;
    text-align: center;
    width: 516rpx;
}
</style>
