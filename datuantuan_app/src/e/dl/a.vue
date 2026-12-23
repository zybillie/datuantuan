<template>
    <view>
        <v class="aq9">
            <v class="alu">
                <a :src="supplyInfo.supplyAvatar || organizer.avatar" vClass="h"></a>
                <v class="amt">{{ supplyInfo.supplyUserName || organizer.userName }}</v>
            </v>
            <v class="dd">{{ supplyInfo.supplyUserNo ? '暂未提供图文素材' : '你暂未提供图文素材，素材可批量分享社群和朋友圈，也可同步帮卖团长' }}</v>
            <v @tap.native.stop.prevent="handleBtnClick" :class="'btn ' + (reminded ? 'ab' : '')">{{ util.getTitle(supplyInfo.supplyUserNo, reminded) }}</v>
        </v>
        <v @tap.native="close" class="ap9" v-if="showBottomArea"></v>
    </view>
</template>

<script>
import __wtu_imp_a from '../bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
(0, t.p)({
    p: {
        organizer: [3, {}],
        supplyInfo: [3, {}],
        collectionActivityNo: [0, ''],
        showBottomArea: [2, true],
        track: [0, '']
    },
    d: {
        reminded: false
    },
    lifetimes: {
        attached() {
            this.checkReminded();
            this.$impr({
                page_el_sn: this.track
            });
        }
    },
    m: {
        checkReminded() {
            try {
                var e = t.w.getStorageSync('113') || {};
                var { collectionActivityNo: a } = this;
                var r = e[a];
                this.s({
                    reminded: Date.now() < r
                });
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                this.$error({
                    e: e,
                    msg: 'remindCaptainAddMoments checkReminded error'
                });
            }
        },
        handleBtnClick: (0, t._)(function () {
            var a = false;
            var that = this;
            var { collectionActivityNo: i, supplyInfo: { supplyUserNo: c = '', supplyActivityNo: o = '' } = {} } = that;
            return (0, t.d)(
                function () {
                    if (c) {
                        return that.reminded
                            ? void (a = true)
                            : (0, t.f)(
                                  that
                                      .$baseRequest(
                                          e(
                                              e({}, t.eD),
                                              {},
                                              {
                                                  data: {
                                                      methodName: 'visitor_remind_add_material',
                                                      additionalParams: {
                                                          activityNo: o,
                                                          hostUserNo: c
                                                      }
                                                  }
                                              }
                                          )
                                      )
                                      .catch(t.e),
                                  function (e) {
                                      var { success: a } = e || {};
                                      if (a) {
                                          that.s({
                                              reminded: true
                                          });
                                          try {
                                              var c = t.w.getStorageSync('113') || {};
                                              var o = Date.now();
                                              Object.keys(c).forEach((e) => {
                                                  if (c[e] < o) {
                                                      delete c[e];
                                                  }
                                              });
                                              c[i] = o + 86400000;
                                              t.w.setStorageSync('113', c);
                                          } catch (e) {
                                              console.log('CatchClause', e);
                                              console.log('CatchClause', e);
                                              that.$error({
                                                  e: e,
                                                  msg: 'setStorageSync remindSupplyMap error'
                                              });
                                          }
                                      }
                                  }
                              );
                    }
                    that.t('forwardCreateMaterial');
                    var d = (0, t.ax)();
                    if (d && d.addMaterialShowcallback) {
                        d.addMaterialShowcallback();
                    }
                    that.close();
                    (0, t.O)({
                        url: t.L.addActivityFeaturedMaterial,
                        params: {
                            collection_activity_no: i
                        }
                    });
                },
                function (e) {
                    if (a) {
                        return e;
                    }
                    that.$click({
                        page_el_sn: that.track
                    });
                }
            );
        }),
        close() {
            this.t('close');
        }
    }
});
</script>
<style></style>
