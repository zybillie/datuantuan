Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.t = void 0;
var t = require('../../@babel/runtime/a');
var i = require('../../c');
var e = require('./ii.js');
exports.t = (0, i.b$)({
    b: [i.k5],
    initProperties: {
        operateTopicAcitivityIdx: -1,
        lastOperateTopicAcitivityIdx: -1
    },
    d: {
        operateTopicAcitivityItem: {}
    },
    m: {
        d7(t) {
            this.lastOperateTopicAcitivityIdx = this.operateTopicAcitivityIdx;
            var { operateTopicAcitivityItem: e, idx: o } = (0, i.g)(t);
            var { sort: c, showInPersonalPage: r } = e;
            var a = ['编辑专题', '删除专题'];
            a.unshift(r ? '从主页资源位移除' : '展示到主页资源位');
            a.unshift(c ? '取消置顶' : '设置为置顶');
            this.s({
                chooseMaskVisible: true,
                operatePanelType: i.gP.TOPIC,
                operateList: a,
                operateTopicAcitivityItem: e
            });
            this.operateTopicAcitivityIdx = o;
        },
        d8: (0, i._)(function (t) {
            var that = this;
            var { operateTopicAcitivityItem: o } = that;
            var { activityTopicNo: c } = o;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_topic/top',
                        $c: true,
                        $s: true,
                        data: {
                            topicNo: c,
                            isTop: +t
                        }
                    })
                    .catch(i.e),
                function (o) {
                    if (o && o.success) {
                        (0, i.h)({
                            title: +t ? '置顶成功' : '已取消置顶'
                        });
                        that._overWriteAfterTopicActivityTopChange(t);
                    }
                }
            );
        }),
        _overWriteAfterTopicActivityTopChange(i) {
            var { listName: e } = this._overWriteGetTopicOperateList();
            this.s(t({}, e + '[' + this.operateTopicAcitivityIdx + '].sort', i ? +new Date() : 0));
        },
        _overWriteAfterHomePageResourcesChange() {},
        d9: (0, i._)(function (e) {
            var that = this;
            var {
                operateTopicAcitivityItem: { activityTopicNo: c }
            } = that;
            return c
                ? (0, i.f)(
                      that
                          .$baseRequest({
                              url: '/api/ktt_group/activity_topic/set_topic_in_personal_page',
                              method: 'POST',
                              $c: true,
                              $s: true,
                              data: {
                                  topicNo: c,
                                  showInPersonalPage: e
                              }
                          })
                          .catch(i.e),
                      function (i) {
                          var { success: c } = i || {};
                          if (c) {
                              that.$showToast({
                                  title: e ? '已展示到主页资源位' : '已从主页资源位移除'
                              });
                              that._overWriteAfterHomePageResourcesChange();
                              var { listName: r } = that._overWriteGetTopicOperateList();
                              var a = t({}, r + '[' + that.operateTopicAcitivityIdx + '].showInPersonalPage', e);
                              if (that.operateTopicAcitivityIdx !== that.lastOperateTopicAcitivityIdx && that.lastOperateTopicAcitivityIdx > -1) {
                                  a[r + '[' + that.lastOperateTopicAcitivityIdx + '].showInPersonalPage'] = !e;
                              }
                              that.s(a);
                          }
                      }
                  )
                : that.$showToast({
                      title: '缺少关键信息，请稍后重试'
                  });
        }),
        _overWriteGetTopicOperateList: () => ({
            list: [],
            listName: 'topicActivityList'
        }),
        d_: (0, i._)(function (o) {
            var that = this;
            if (o) {
                return (0, i.f)(
                    (0, e.d)({
                        topic_no: o
                    }).catch(i.e),
                    function (i) {
                        var { result: { deleteResult: e = false } = {} } = i || {};
                        if (e) {
                            var { list: r, listName: a } = that._overWriteGetTopicOperateList();
                            var s = r.findIndex((t) => t.activityTopicNo === o);
                            if (s > -1) {
                                r.splice(s, 1);
                                that.s(t({}, a, r));
                            }
                        }
                    }
                );
            }
        }),
        ea: (0, i._)(function (t) {
            var that = this;
            var { type: o } = (0, i.g)(t);
            that.closeChooseMask();
            var {
                operateTopicAcitivityItem: { activityTopicNo: c }
            } = that;
            return (0, i.G)(
                (0, i.c3)(o, [
                    [
                        function () {
                            return '设置为置顶';
                        },
                        function () {
                            that.d8(true);
                        }
                    ],
                    [
                        function () {
                            return '取消置顶';
                        },
                        function () {
                            that.d8(false);
                        }
                    ],
                    [
                        function () {
                            return '从主页资源位移除';
                        },
                        function () {
                            that.d9(false);
                        }
                    ],
                    [
                        function () {
                            return '展示到主页资源位';
                        },
                        function () {
                            that.d9(true);
                        }
                    ],
                    [
                        function () {
                            return '编辑专题';
                        },
                        function () {
                            (0, i.O)({
                                url: i.L.topicActivity,
                                params: {
                                    activityTopicNo: c,
                                    mode: 10
                                }
                            });
                        }
                    ],
                    [
                        function () {
                            return '删除专题';
                        },
                        function () {
                            return (0, i.f)(
                                that.$showModal({
                                    content: '确认删除？',
                                    showCancel: true,
                                    cancelText: '取消',
                                    confirmText: '确定'
                                }),
                                function (t) {
                                    if (t.confirm) {
                                        that.d_(c);
                                    }
                                }
                            );
                        }
                    ]
                ])
            );
        })
    }
});
