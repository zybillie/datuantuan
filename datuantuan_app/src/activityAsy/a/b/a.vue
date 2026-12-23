<template>
    <view>
        <p slow @close="hide" :show="show">
            <v class="bk6" slot="body">
                <v @tap.native="hide" class="fp"></v>
                <v class="t">添加标签</v>
                <v class="afs h7">
                    <v class="bk-">
                        <v class="dl">
                            已选标签(
                            <text class="bla">{{ currentList.length }}</text>
                            /{{ ADD_LIMIT }})
                        </v>
                    </v>
                    <v class="ees">
                        <v class="f9" v-for="(item, index) in currentList" :key="index">
                            {{ item.labelName }}

                            <v @tap.native.stop.prevent="onRemoveLabel($event, { index })" class="aft" :data-index="index"></v>
                        </v>
                    </v>
                </v>
                <v class="afs c8o">
                    <scroll-view scrollY class="ble">
                        <v class="gb" v-if="baseLabelList.length">
                            <v class="blb">
                                <v class="dl">推荐标签</v>
                            </v>
                            <v
                                @tap.native="onAddLabel($event, { index, type: item.type })"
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
                                <v @tap.native="toggleEditMode" class="bkq" v-if="!readOnly">{{ editMode ? '完成' : '管理' }}</v>
                            </v>
                            <v @tap.native="showCreateDialog" :class="'f9 dr ' + (userLabelList.length ? '' : 'bld')" v-if="!readOnly">添加新标签</v>
                            <v
                                @tap.native="onAddLabel($event, { index })"
                                :class="'f9 ' + (item.using ? '' : 'blc')"
                                :data-index="index"
                                v-for="(item, index) in userLabelList"
                                :key="index"
                            >
                                {{ item.labelName }}

                                <v
                                    @tap.native.stop.prevent="onDelLabel($event, { labelName: item.labelName })"
                                    class="aft"
                                    :data-label-name="item.labelName"
                                    v-if="item.type === LIST_TYPE.USER && editMode"
                                ></v>
                            </v>
                        </v>
                    </scroll-view>
                </v>
                <v class="lf">
                    <v @tap.native="submitLabel" class="btn">保存</v>
                </v>
                <t></t>
            </v>
        </p>
        <c useDefaultBg @close="hideCreateDialog" closeType="inner" v-if="isShowCreateDialog">
            <v class="v2 create-label-dialog-container">
                <v class="cj">添加新标签</v>
                <v class="blf d27">
                    <input
                        data-force-render
                        focus
                        @blur="handleStandardBlur"
                        @input="L"
                        class="mz"
                        cursorSpacing="130"
                        :data-maxlength="textLength"
                        data-path="content"
                        placeholder="请输入标签名称"
                        placeholderClass="c"
                        type="text"
                        :value="content"
                    />
                    <v class="ka">{{ content.length }}/{{ textLength }}</v>
                </v>
                <v class="blg">
                    <v @tap.native="submit" class="uo">确定</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import __wtu_imp_t from '../../../e/b4/a/a';
import p from '../../../e/b7/c';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = {
    BASE: 1,
    USER: 2
};
(0, t.p)({
    b: [t.s],
    p: {
        show: [2, false],
        imageContentList: [4, []],
        imageContentMap: [3, {}],
        readOnly: [2, false],
        MediaType: [3, {}],
        scene: [0, ''],
        textLength: [1, 10],
        isActivityLabel: [2, false]
    },
    d: {
        LIST_TYPE: a,
        ADD_LIMIT: 5,
        currentList: [],
        editMode: false,
        isShowCreateDialog: false,
        content: '',
        baseLabelList: [],
        userLabelList: []
    },
    labelMap: {},
    lifetimes: {
        attached() {
            this.labelMap || (this.labelMap = {});
            this.LIST_TYPE = a;
            var e = this.getImageContent();
            if (e) {
                var t = [];
                (e.contentList || []).forEach((e) => {
                    if (this.labelMap[e]) {
                        this.labelMap[e].using = true;
                    } else {
                        this.labelMap[e] = {
                            labelName: e,
                            using: true
                        };
                    }
                    t.push(this.labelMap[e]);
                });
                this.s({
                    currentList: t
                });
            }
            this.queryLabelList();
        }
    },
    m: {
        getImageContent() {
            var { imageContentList: e, imageContentMap: t, MediaType: a } = this;
            if (e && e.length) {
                var i = e.find((e) => t[e].type === a.LABEL);
                return t[i];
            }
        },
        queryLabelList: (0, t._)(function () {
            var that = this;
            (0, t.i)();
            return (0, t.f)(that._overWriteGetTotalList().catch(t.e), function (a) {
                var { baseLabelList: i, userLabelList: l } = a || [];
                that.s({
                    baseLabelList: i,
                    userLabelList: l
                });
                (0, t.j)();
            });
        }),
        hide() {
            this.t('close');
        },
        toggleEditMode() {
            if (this.userLabelList.filter((e) => e.type === a.USER).length <= 0) {
                (0, t.h)({
                    title: '暂无可管理标签',
                    icon: 'none'
                });
                return void this.s({
                    editMode: false
                });
            }
            this.s({
                editMode: !this.editMode
            });
        },
        onDelLabel: (0, t.t)(
            (0, t._)(function (e) {
                var that = this;
                var { labelName: i } = (0, t.g)(e);
                (0, t.i)();
                return (0, t.f)(that._overWriteDeleteLabel(i).catch(t.e), function () {
                    (0, t.j)();
                    that.labelMap[i].using = false;
                    that.s({
                        currentList: that.currentList.filter((e) => e.labelName !== i)
                    });
                    that.queryLabelList();
                });
            })
        ),
        showCreateDialog() {
            this.s({
                isShowCreateDialog: true
            });
        },
        hideCreateDialog() {
            this.s({
                content: '',
                isShowCreateDialog: false
            });
        },
        submit: (0, t.t)(
            (0, t._)(function () {
                var that = this;
                var { textLength: a, content: i } = that;
                if (i && !(i.length > a)) {
                    (0, t.i)();
                    return (0, t.f)(that._overWriteCreateLabel(that.content).catch(t.e), function (a) {
                        that.hideCreateDialog();
                        (0, t.j)();
                        if (a) {
                            that.queryLabelList();
                        }
                    });
                }
                (0, t.h)({
                    title: i ? '标签字数不能超过' + a + '个' : '请输入标签名称',
                    icon: 'none'
                });
            })
        ),
        onAddLabel(i) {
            var { index: l, type: s } = (0, t.g)(i);
            var { userLabelList: r = [], baseLabelList: n = [], currentList: b = [] } = this;
            var L = ((s === a.BASE ? n : r)[l] || {}).labelName;
            if (L && this.labelMap[L]) {
                if (this.labelMap[L].using) {
                    var u = b.findIndex((e) => e.labelName === L);
                    if (u > -1) {
                        this.onRemoveLabel(i, u);
                    }
                } else if (b.length >= 5) {
                    (0, t.h)({
                        title: '最多只能添加5个标签',
                        icon: 'none'
                    });
                } else {
                    this.labelMap[L].using = true;
                    b.push(this.labelMap[L]);
                    var h = {};
                    s === a.BASE ? (h.baseLabelList = n.map((e) => this.labelMap[e.labelName])) : (h.userLabelList = r.map((e) => this.labelMap[e.labelName]));
                    this.s(
                        e(
                            {
                                currentList: b
                            },
                            h
                        )
                    );
                }
            }
        },
        onRemoveLabel(i, l) {
            var s = l > -1 ? l : (0, t.g)(i, 'index');
            var { userLabelList: r = [], baseLabelList: n = [], currentList: b = [] } = this;
            var L = b[s] || {};
            var { type: u, labelName: h } = L;
            if (h && this.labelMap[h]) {
                this.labelMap[h].using = false;
                b.splice(s, 1);
                var o = {};
                u === a.BASE ? (o.baseLabelList = n.map((e) => this.labelMap[e.labelName])) : (o.userLabelList = r.map((e) => this.labelMap[e.labelName]));
                this.s(
                    e(
                        e({}, o),
                        {},
                        {
                            currentList: b
                        }
                    )
                );
            }
        },
        submitLabel() {
            var { currentList: e } = this;
            var a = this.getImageContent();
            this.t('onSelected', {
                labelList: e.map((e) => e.labelName),
                unique: (0, t.k)(a || {}, 'unique')
            });
            this.hide();
        },
        handleLabelMap(e) {
            var t = e.labelName || '';
            this.labelMap[t] ? (this.labelMap[t].type = e.type) : (this.labelMap[t] = e);
            return this.labelMap[t];
        },
        _overWriteGetTotalList: (0, t._)(function () {
            var that = this;
            return that.isActivityLabel
                ? (0, t.f)(
                      that.$baseRequest({
                          url: '/api/ktt_group/activity_label/query_label_list',
                          $c: true
                      }),
                      function (t) {
                          var i = t.result || {};
                          var { baseLabelList: l = [], userLabelList: s = [] } = i;
                          return {
                              baseLabelList: l.map((t) =>
                                  that.handleLabelMap(
                                      e(
                                          e({}, t),
                                          {},
                                          {
                                              type: that.LIST_TYPE.BASE
                                          }
                                      )
                                  )
                              ),
                              userLabelList: s.map((t) =>
                                  that.handleLabelMap(
                                      e(
                                          e({}, t),
                                          {},
                                          {
                                              type: that.LIST_TYPE.USER
                                          }
                                      )
                                  )
                              )
                          };
                      }
                  )
                : (0, t.f)(
                      that.$baseRequest({
                          url: '/api/ktt_gateway/user/setting/self_label/material/query',
                          $c: true,
                          data: {
                              scene: that.scene || ''
                          }
                      }),
                      function (t) {
                          var i = t.result || {};
                          var { labels: l = [] } = i;
                          return l.reduce(
                              (t, i) => {
                                  var l = that.handleLabelMap(
                                      e(
                                          e({}, i),
                                          {},
                                          {
                                              labelName: i.text,
                                              type: i.isDefault ? that.LIST_TYPE.BASE : that.LIST_TYPE.USER
                                          }
                                      )
                                  );
                                  i.isDefault ? t.baseLabelList.push(l) : t.userLabelList.push(l);
                                  return t;
                              },
                              {
                                  baseLabelList: [],
                                  userLabelList: []
                              }
                          );
                      }
                  );
        }),
        _overWriteCreateLabel: (0, t._)(function (e) {
            var that = this;
            return that.isActivityLabel
                ? that.$baseRequest({
                      url: '/api/ktt_group/activity_label/create_label',
                      $c: true,
                      data: {
                          label_name: e
                      }
                  })
                : that.$baseRequest({
                      url: '/api/ktt_gateway/user/setting/self_label/material/add',
                      $c: true,
                      data: {
                          text: e,
                          scene: that.scene || ''
                      }
                  });
        }),
        _overWriteDeleteLabel: (0, t._)(function (e) {
            var that = this;
            return that.isActivityLabel
                ? that.$baseRequest({
                      url: '/api/ktt_group/activity_label/delete_label',
                      $c: true,
                      data: {
                          label_name: e
                      }
                  })
                : that.$baseRequest({
                      url: '/api/ktt_gateway/user/setting/self_label/material/del',
                      $c: true,
                      data: {
                          text: e,
                          scene: that.scene || ''
                      }
                  });
        })
    }
});
</script>
<style>
.bk6 {
    background-color: #fff;
    position: relative;
}
.bk6 .fp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    position: absolute;
    right: 16rpx;
    top: 0;
    width: 48rpx;
}
.bk6 .t {
    color: #151516;
    display: inline-block;
    font-size: 36rpx;
    font-weight: 700;
    height: 108rpx;
    line-height: 108rpx;
    padding: 0 32rpx;
}
.bk6 .afs {
    border-top: 1px solid rgba(0, 0, 0, 0.05);
}
.bk6 .afs.h7 {
    padding: 32rpx;
}
.bk6 .afs .bk- {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.bk6 .afs .bk- .bla {
    color: var(--theme-color-green, #07c160);
}
.bk6 .afs .blb {
    color: #151516;
    font-size: 30rpx;
}
.bk6 .afs .f9 {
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
.bk6 .afs .f9.blc {
    background-color: rgba(0, 0, 0, 0.03);
    color: #58595b;
}
.bk6 .afs .f9.dr {
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9d45.png.slim.png');
    background-position: 12rpx;
    background-repeat: no-repeat;
    background-size: 22rpx 22rpx;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    padding: 0 12rpx 0 42rpx;
}
.bk6 .afs .f9.bld {
    margin-top: 0;
}
.bk6 .afs .f9 .aft {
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
.bk6 .afs .gb {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 0;
}
.bk6 .afs .g2 {
    padding: 32rpx 0 50rpx;
}
.bk6 .afs .blb {
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    justify-content: space-between;
    justify-items: center;
    line-height: 1;
}
.bk6 .afs .blb .bkq {
    color: var(--theme-color-green, #07c160);
    text-align: right;
    width: 144rpx;
}
.bk6 .afs .ble {
    height: 602rpx;
    overflow: scroll;
    padding: 0 32rpx;
}
.bk6 .lf {
    border-top: 1px solid rgba(0, 0, 0, 0.05);
    padding-bottom: 24rpx;
    padding-top: 24rpx;
}
.bk6 .lf .btn {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: auto;
    text-align: center;
    width: 702rpx;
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
